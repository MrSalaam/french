import { NextResponse } from 'next/server'
import { startPracticeSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, HttpError, parseJson } from '@/lib/http'
import { rateLimit } from '@/lib/rate-limit'
import { requireApiUser } from '@/lib/auth/session'
import { practiceService } from '@/services/practice.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    if (!rateLimit(`practice-start:${user.id}`, 120, 60 * 60 * 1000).ok) throw new HttpError(429, 'Slow down a little and try again soon.')
    const { lessonSlug } = await parseJson(req, startPracticeSchema)
    return NextResponse.json(await practiceService.start(user.id, lessonSlug))
  } catch (err) {
    return handleError(err)
  }
}
