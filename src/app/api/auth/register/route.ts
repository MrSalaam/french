import { NextResponse } from 'next/server'
import { registerSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { setSessionCookie } from '@/lib/auth/session'
import { authService } from '@/services/auth.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const input = await parseJson(req, registerSchema)
    const { token, expiresAt } = await authService.register(input)
    await setSessionCookie(token, expiresAt)
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (err) {
    return handleError(err)
  }
}
