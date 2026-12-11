import { env } from '@/lib/env'

export class AiUnavailableError extends Error {}

/** Minimal Gemini client. Server-side only: the key never reaches the browser. */
export async function generateText(prompt: string, opts: { system?: string; json?: boolean } = {}): Promise<string> {
  if (!env.GEMINI_API_KEY) throw new AiUnavailableError('GEMINI_API_KEY is not set')
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL}:generateContent`
  const res = await fetchWithRetry(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
    body: JSON.stringify({
      ...(opts.system && { systemInstruction: { parts: [{ text: opts.system }] } }),
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.4, ...(opts.json && { responseMimeType: 'application/json' }) },
    }),
  })
  if (!res.ok) throw new AiUnavailableError(`Gemini request failed (${res.status}): ${(await res.text()).slice(0, 200)}`)
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('')
  if (!text) throw new AiUnavailableError('Gemini returned an empty response')
  return text
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Retries transient overload (429/503) with backoff; everything else is returned to the caller as-is. */
async function fetchWithRetry(url: string, init: RequestInit, attempts = 4): Promise<Response> {
  let res = await fetch(url, init)
  for (let i = 1; i < attempts && (res.status === 429 || res.status === 503); i++) {
    await sleep(1500 * 2 ** (i - 1))
    res = await fetch(url, init)
  }
  return res
}
