import { NextResponse } from 'next/server'
import { practiceResultSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { xpService } from '@/services/xp.service'

/** One practice answer: returns the reward to show. XP is capped per day on the server. */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const body = await parseJson(req, practiceResultSchema)
    return NextResponse.json(await xpService.record(user.id, body))
  } catch (err) {
    return handleError(err)
  }
}
