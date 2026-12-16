import { AUDIO_KEY_PATTERN } from '@/lib/audio-key'
import { parseByteRange } from '@/lib/http-range'
import { audioRepo } from '@/repositories/audio.repo'

// Public on purpose: clips are static French phrases from the curriculum, not user data. The key is a
// hash of the text, so a clip can only be fetched if it was generated; nothing here calls an AI service.
// `private`, not `public`: if Vercel's edge cached the whole file it would answer Range requests with a plain 200,
// and iOS Safari needs a 206. The browser still caches each clip for a year, and a clip is only ~10 KB.
const CACHE = 'private, max-age=31536000, immutable'

export async function GET(req: Request, ctx: { params: Promise<{ key: string }> }) {
  const { key } = await ctx.params
  if (!AUDIO_KEY_PATTERN.test(key)) return new Response('Not found', { status: 404 })
  const clip = await audioRepo.findByKey(key)
  if (!clip) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'public, max-age=60' } })

  const bytes = clip.data
  const size = bytes.byteLength
  const base = { 'Content-Type': clip.mime, 'Accept-Ranges': 'bytes', 'Cache-Control': CACHE }
  const range = parseByteRange(req.headers.get('range'), size)

  if (range === 'unsatisfiable') return new Response(null, { status: 416, headers: { ...base, 'Content-Range': `bytes */${size}` } })
  if (range) {
    const part = bytes.subarray(range.start, range.end + 1)
    return new Response(part as unknown as BodyInit, {
      status: 206,
      headers: { ...base, 'Content-Range': `bytes ${range.start}-${range.end}/${size}`, 'Content-Length': String(part.byteLength) },
    })
  }
  return new Response(bytes as unknown as BodyInit, { headers: { ...base, 'Content-Length': String(size) } })
}
