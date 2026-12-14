import { NextResponse } from 'next/server'
import { startAssessmentSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { assessmentService } from '@/services/assessment.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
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
