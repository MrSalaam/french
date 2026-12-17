import { NextResponse } from 'next/server'
import { drillStartSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { drillService } from '@/services/drill.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { lessonSlug } = await parseJson(req, drillStartSchema)
    return NextResponse.json(await drillService.start(user.id, lessonSlug))
  } catch (err) {
    return handleError(err)
  }
}
