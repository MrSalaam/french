import { NextResponse } from 'next/server'
import { settingsSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, HttpError, parseJson } from '@/lib/http'
import { getCurrentUser } from '@/lib/auth/session'
import { settingsService } from '@/services/settings.service'

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user) throw new HttpError(401, 'Not signed in')
    return NextResponse.json(await settingsService.get(user.id))
  } catch (err) {
    return handleError(err)
  }
}

export async function PUT(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await getCurrentUser()
    if (!user) throw new HttpError(401, 'Not signed in')
    const input = await parseJson(req, settingsSchema)
    await settingsService.update(user.id, input) // always the session user; the body never names a user id
    return NextResponse.json({ ok: true })
  } catch (err) {
    return handleError(err)
  }
}
