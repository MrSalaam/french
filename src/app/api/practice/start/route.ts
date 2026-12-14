import { NextResponse } from 'next/server'
import { startPracticeSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { practiceService } from '@/services/practice.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { lessonSlug } = await parseJson(req, startPracticeSchema)
    return NextResponse.json(await practiceService.start(user.id, lessonSlug))
  } catch (err) {
    return handleError(err)
  }
}
