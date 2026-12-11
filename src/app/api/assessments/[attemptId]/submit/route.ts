import { NextResponse } from 'next/server'
import { answersSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { assessmentService } from '@/services/assessment.service'

export async function POST(req: Request, ctx: { params: Promise<{ attemptId: string }> }) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { attemptId } = await ctx.params
    const { answers } = await parseJson(req, answersSchema)
    return NextResponse.json(await assessmentService.submit(user.id, attemptId, answers))
  } catch (err) {
    return handleError(err)
  }
}
