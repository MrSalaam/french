/**
 * Generates a recording for every French text the app can speak and stores it in the AudioClip table.
 * Safe to re-run: texts that already have a clip are skipped.
 *
 *   npx tsx scripts/generate-audio.ts            # all missing clips
 *   npx tsx scripts/generate-audio.ts --limit 5  # try a few first
 *
 * Uses DATABASE_URL (dev DB by default; export it to target production) and GEMINI_API_KEY.
 */
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/generated/prisma/client'
import { collectSpeakTexts } from '../content/audio-texts'
import { AUDIO_VOICE, audioKey } from '../src/lib/audio-key'

const MODEL = process.env.GEMINI_TTS_MODEL ?? 'gemini-3.8-flash-tts'
const CONCURRENCY = 3
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) })
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

class QuotaError extends Error {}

/** Gemini returns a WAV file (24 kHz, mono, 16-bit). Find the PCM samples and the sample rate. */
function readWav(buf: Buffer) {
  const rate = buf.readUInt32LE(24)
  let offset = 12
  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4)
    const size = buf.readUInt32LE(offset + 4)
    if (id === 'data') {
      const bytes = buf.subarray(offset + 8, offset + 8 + Math.min(size, buf.length - offset - 8))
      const samples = new Int16Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + (bytes.length & ~1)))
      return { rate, samples }
    }
    offset += 8 + size + (size & 1)
  }
  throw new Error('WAV has no data chunk')
}

async function toMp3(samples: Int16Array, rate: number): Promise<Buffer> {
  // lamejs is ESM-only, so it has to be loaded with a dynamic import under tsx.
  const { Mp3Encoder } = await import('@breezystack/lamejs')
  const enc = new Mp3Encoder(1, rate, 64)
  const parts: Uint8Array[] = []
  for (let i = 0; i < samples.length; i += 1152) {
    const chunk = enc.encodeBuffer(samples.subarray(i, i + 1152))
    if (chunk.length) parts.push(chunk)
  }
  const tail = enc.flush()
  if (tail.length) parts.push(tail)
  return Buffer.concat(parts)
}

async function synthesise(text: string): Promise<Buffer> {
  for (let attempt = 1; attempt <= 8; attempt++) {
    let res: Response
    try {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY! },
        // Plain text only: any instruction ("say calmly…") is read aloud by the model.
        body: JSON.stringify({
          contents: [{ parts: [{ text }] }],
          generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: AUDIO_VOICE } } } },
        }),
      })
    } catch {
      await sleep(2000 * attempt)
      continue
    }
    if (res.ok) {
      const j = (await res.json()) as { candidates?: { content?: { parts?: { inlineData?: { data: string } }[] } }[] }
      const data = j.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data
      if (data) return Buffer.from(data, 'base64')
      await sleep(1500 * attempt) // occasionally the model returns no audio; try again
      continue
    }
    const body = await res.text()
    // Only a per-day limit is final; per-minute 429s just need a pause (honour the suggested retry delay).
    if (res.status === 429 && /PerDay|per day|daily/i.test(body)) throw new QuotaError(body.slice(0, 300))
    if (res.status === 429 || res.status >= 500) {
      const hinted = /"retryDelay":\s*"(\d+(?:\.\d+)?)s"/.exec(body)
      if (attempt === 1) console.error(`  rate limited (${res.status}): ${body.replace(/\s+/g, ' ').slice(0, 220)}`)
      await sleep(hinted ? Math.ceil(Number(hinted[1]) * 1000) + 500 : Math.min(4000 * attempt, 30000))
      continue
    }
    throw new Error(`Gemini ${res.status}: ${body.slice(0, 200)}`)
  }
  throw new Error('gave up after 8 attempts')
}

async function main() {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not set')
  const limitArg = process.argv.indexOf('--limit')
  const limit = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity

  const texts = collectSpeakTexts()
  const have = new Set((await db.audioClip.findMany({ select: { key: true } })).map((c) => c.key))
  const todo = texts.filter((t) => !have.has(audioKey(t))).slice(0, limit)
  console.log(`${texts.length} texts, ${have.size} already recorded, generating ${todo.length} with ${MODEL}`)

  let done = 0
  const failed: string[] = []
  let quota = false
  const queue = [...todo]
  const started = Date.now()

  async function worker() {
    while (queue.length && !quota) {
      const text = queue.shift()!
      try {
        const { rate, samples } = readWav(await synthesise(text))
        const mp3 = new Uint8Array(await toMp3(samples, rate))
        await db.audioClip.upsert({
          where: { key: audioKey(text) },
          update: {},
          create: { key: audioKey(text), text, voice: AUDIO_VOICE, mime: 'audio/mpeg', data: mp3, durationMs: Math.round((samples.length / rate) * 1000) },
        })
        done++
        if (done % 20 === 0 || done === todo.length) {
          const per = (Date.now() - started) / done / 1000
          console.log(`  ${done}/${todo.length} (${per.toFixed(1)}s each, ~${Math.round((per * (todo.length - done)) / 60)} min left)`)
        }
      } catch (e) {
        if (e instanceof QuotaError) {
          quota = true
          console.error('Daily quota reached; stopping. Re-run later to continue.', (e as Error).message)
        } else {
          failed.push(text)
          console.error(`  failed: “${text.slice(0, 50)}” — ${(e as Error).message}`)
        }
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))

  const total = await db.audioClip.count()
  console.log(`Done: ${done} generated, ${failed.length} failed, ${total} clips in the database.`)
  if (failed.length || quota) process.exitCode = 1
}

main().finally(() => db.$disconnect())
