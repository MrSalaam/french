import { NextResponse } from 'next/server'
import { z } from 'zod'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { feedbackService } from '@/services/feedback.service'

const schema = z.object({ promptId: z.string().min(1).max(40), text: z.string().min(1).max(4000) })

/** Feedback on a piece of writing. */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { promptId, text } = await parseJson(req, schema)
    return NextResponse.json(await feedbackService.submitWriting(user.id, promptId, text))
  } catch (err) {
    return handleError(err)
  }
}
