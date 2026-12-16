/**
 * Generates a recording for every French text the app can speak and stores it in the AudioClip table.
 * Safe to re-run: texts that already have a clip are skipped.
 *
 *   npx tsx scripts/generate-audio.ts --list-voices   # check the voice name is available to your key
 *   npx tsx scripts/generate-audio.ts --limit 5       # try a few first
 *   npx tsx scripts/generate-audio.ts                 # all missing clips
 *
 * Needs GOOGLE_TTS_API_KEY (Cloud Text-to-Speech API) in .env. Uses DATABASE_URL (dev DB by default;
 * export it to target production).
 */
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/generated/prisma/client'
import { collectSpeakTexts } from '../content/audio-texts'
import { AUDIO_LANGUAGE, AUDIO_VOICE, audioKey } from '../src/lib/audio-key'

const API = 'https://texttospeech.googleapis.com/v1'
const CONCURRENCY = 4
// Slightly slower than natural speech: these recordings are for learners, and TCF recordings are clear.
const SPEAKING_RATE = 0.92
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) })
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const headers = () => ({ 'Content-Type': 'application/json', 'X-Goog-Api-Key': process.env.GOOGLE_TTS_API_KEY! })

class FatalError extends Error {}

async function synthesise(text: string): Promise<Buffer> {
  for (let attempt = 1; attempt <= 6; attempt++) {
    let res: Response
    try {
      res = await fetch(`${API}/text:synthesize`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({
          input: { text },
          voice: { languageCode: AUDIO_LANGUAGE, name: AUDIO_VOICE },
          audioConfig: { audioEncoding: 'MP3', speakingRate: SPEAKING_RATE, sampleRateHertz: 24000 },
        }),
      })
    } catch {
      await sleep(2000 * attempt)
      continue
    }
    if (res.ok) {
      const j = (await res.json()) as { audioContent?: string }
      if (j.audioContent) return Buffer.from(j.audioContent, 'base64')
      throw new Error('empty audioContent')
    }
    const body = (await res.text()).replace(/\s+/g, ' ').slice(0, 300)
    // 400/401/403/404 will not fix themselves on retry (bad voice, API not enabled, key restricted, billing off).
    if ([400, 401, 403, 404].includes(res.status)) throw new FatalError(`Google TTS ${res.status}: ${body}`)
    await sleep(Math.min(3000 * attempt, 20000)) // 429 / 5xx: back off and retry
  }
  throw new Error('gave up after 6 attempts')
}

async function listVoices() {
  const res = await fetch(`${API}/voices?languageCode=${AUDIO_LANGUAGE}`, { headers: headers() })
  const text = await res.text()
  if (!res.ok) throw new FatalError(`Google TTS ${res.status}: ${text.replace(/\s+/g, ' ').slice(0, 300)}`)
  const voices = (JSON.parse(text) as { voices?: { name: string; ssmlGender: string }[] }).voices ?? []
  console.log(`${voices.length} voices for ${AUDIO_LANGUAGE}:`)
  for (const v of voices) console.log(`  ${v.name} (${v.ssmlGender})${v.name === AUDIO_VOICE ? '   <- configured' : ''}`)
  if (!voices.some((v) => v.name === AUDIO_VOICE)) console.log(`\nWARNING: ${AUDIO_VOICE} is not in this list. Change AUDIO_VOICE in src/lib/audio-key.ts.`)
}

async function main() {
  if (!process.env.GOOGLE_TTS_API_KEY) throw new Error('GOOGLE_TTS_API_KEY is not set in .env')
  if (process.argv.includes('--list-voices')) return listVoices()

  const limitArg = process.argv.indexOf('--limit')
  const limit = limitArg > -1 ? Number(process.argv[limitArg + 1]) : Infinity

  const texts = collectSpeakTexts()
  const have = new Set((await db.audioClip.findMany({ select: { key: true } })).map((c) => c.key))
  const todo = texts.filter((t) => !have.has(audioKey(t))).slice(0, limit)
  console.log(`${texts.length} texts, ${have.size} already recorded, generating ${todo.length} with ${AUDIO_VOICE}`)

  let done = 0
  let fatal: Error | null = null
  const failed: string[] = []
  const queue = [...todo]
  const started = Date.now()

  async function worker() {
    while (queue.length && !fatal) {
      const text = queue.shift()!
      try {
        const mp3 = new Uint8Array(await synthesise(text))
        await db.audioClip.upsert({
          where: { key: audioKey(text) },
          update: {},
          // Google returns MP3 at a constant ~32 kbit/s, so the byte size gives a good duration estimate.
          create: { key: audioKey(text), text, voice: AUDIO_VOICE, mime: 'audio/mpeg', data: mp3, durationMs: Math.round((mp3.byteLength * 8) / 32) },
        })
        done++
        if (done % 25 === 0 || done === todo.length) {
          const per = (Date.now() - started) / done / 1000
          console.log(`  ${done}/${todo.length} (~${Math.round((per * (todo.length - done)) / 60)} min left)`)
        }
      } catch (e) {
        if (e instanceof FatalError) fatal = e
        else {
          failed.push(text)
          console.error(`  failed: “${text.slice(0, 50)}” — ${(e as Error).message}`)
        }
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))

  if (fatal) console.error(`\nStopped: ${(fatal as Error).message}`)
  const total = await db.audioClip.count()
  console.log(`Done: ${done} generated, ${failed.length} failed, ${total} clips in the database.`)
  if (failed.length || fatal) process.exitCode = 1
}

main()
  .catch((e) => {
    console.error(e.message)
    process.exitCode = 1
  })
  .finally(() => db.$disconnect())
