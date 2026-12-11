import { NextResponse } from 'next/server'
import { startAssessmentSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, HttpError, parseJson } from '@/lib/http'
import { rateLimit } from '@/lib/rate-limit'
import { requireApiUser } from '@/lib/auth/session'
import { assessmentService } from '@/services/assessment.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    if (!rateLimit(`assessment-start:${user.id}`, 30, 60 * 60 * 1000).ok) throw new HttpError(429, 'Too many assessment attempts. Try again later.')
    const body = await parseJson(req, startAssessmentSchema)
    const data =
      'moduleId' in body
        ? await assessmentService.startModule(user.id, body.moduleId)
        : 'stageCode' in body
          ? await assessmentService.startStage(user.id, body.stageCode)
          : await assessmentService.startPlacement(user.id)
    return NextResponse.json(data)
  } catch (err) {
    return handleError(err)
  }
}
