import { env } from '@/lib/env'

export class AiUnavailableError extends Error {}

/** If the configured model is overloaded (it often is on the free tier), the lighter model usually answers at once. */
const FALLBACK_MODEL = 'gemini-flash-lite-latest'
/** A student should not wait more than this for one model before we try the next. */
const MODEL_TIMEOUT_MS = 20_000

type Part = { text: string } | { inlineData: { mimeType: string; data: string } }
interface Options {
  system?: string
  json?: boolean
  temperature?: number
}

async function call(parts: Part[], opts: Options): Promise<string> {
  if (!env.GEMINI_API_KEY) throw new AiUnavailableError('GEMINI_API_KEY is not set')
  const models = [...new Set([env.GEMINI_MODEL, FALLBACK_MODEL])]
  let last = 'no model answered'
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
          body: JSON.stringify({
            ...(opts.system && { systemInstruction: { parts: [{ text: opts.system }] } }),
            contents: [{ role: 'user', parts }],
            generationConfig: { temperature: opts.temperature ?? 0.4, ...(opts.json && { responseMimeType: 'application/json' }) },
          }),
          signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
        })
        if (res.status === 429 || res.status === 503) {
          last = `${model} is busy (${res.status})`
          await sleep(800 * (attempt + 1))
          continue
        }
        if (!res.ok) throw new AiUnavailableError(`Gemini request failed (${res.status}): ${(await res.text()).slice(0, 200)}`)
        const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
        const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('')
        if (text) return text
        last = `${model} returned an empty response`
        break
      } catch (e) {
        if (e instanceof AiUnavailableError) throw e
        last = `${model} did not answer in time`
        break
      }
    }
  }
  throw new AiUnavailableError(`Gemini is unavailable: ${last}`)
}

/** Minimal Gemini client. Server-side only: the key never reaches the browser. */
export function generateText(prompt: string, opts: Options = {}): Promise<string> {
  return call([{ text: prompt }], opts)
}

/** Like generateText, but the prompt comes with an audio clip (WAV, MP3, OGG, FLAC or AAC) the model can listen to. */
export function generateFromAudio(prompt: string, audio: { base64: string; mime: string }, opts: Options = {}): Promise<string> {
  return call([{ text: prompt }, { inlineData: { mimeType: audio.mime, data: audio.base64 } }], { temperature: 0.3, ...opts })
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
