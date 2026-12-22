import { NextResponse } from 'next/server'
import { assertSameOrigin, handleError, HttpError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { feedbackService } from '@/services/feedback.service'

/** Feedback on a spoken answer. The body is the recording as a WAV file; the task and length come in the query string. */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const url = new URL(req.url)
    const promptId = url.searchParams.get('promptId') ?? ''
    const seconds = Number(url.searchParams.get('seconds'))
    if (!promptId || !Number.isFinite(seconds)) throw new HttpError(400, 'Missing task or length')
    const type = (req.headers.get('content-type') ?? 'audio/wav').split(';')[0].trim()
    if (!['audio/wav', 'audio/mpeg', 'audio/ogg', 'audio/flac'].includes(type)) throw new HttpError(415, 'Unsupported audio type')
    const wav = Buffer.from(await req.arrayBuffer())
    if (wav.length < 1000) throw new HttpError(400, 'The recording was empty')
    return NextResponse.json(await feedbackService.submitSpeaking(user.id, promptId, wav, Math.round(seconds), type))
  } catch (err) {
    return handleError(err)
  }
}
