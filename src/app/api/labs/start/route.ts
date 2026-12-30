import { NextResponse } from 'next/server'
import { labStartSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { labService } from '@/services/lab.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { skill, mock } = await parseJson(req, labStartSchema)
    return NextResponse.json(await labService.start(user.id, skill, mock === true))
  } catch (err) {
    return handleError(err)
  }
}
