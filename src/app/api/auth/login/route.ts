import { NextResponse } from 'next/server'
import { loginSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { setSessionCookie } from '@/lib/auth/session'
import { authService } from '@/services/auth.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const input = await parseJson(req, loginSchema)
    const { token, expiresAt } = await authService.login(input)
    await setSessionCookie(token, expiresAt)
    return NextResponse.json({ ok: true })
  } catch (err) {
    return handleError(err)
  }
}
