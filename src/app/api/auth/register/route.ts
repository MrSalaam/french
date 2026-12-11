import { NextResponse } from 'next/server'
import { registerSchema } from '@/domain/validation'
import { assertSameOrigin, clientIp, handleError, HttpError, parseJson } from '@/lib/http'
import { rateLimit } from '@/lib/rate-limit'
import { setSessionCookie } from '@/lib/auth/session'
import { authService } from '@/services/auth.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const limit = rateLimit(`register:${clientIp(req)}`, 5, 60 * 60 * 1000)
    if (!limit.ok) throw new HttpError(429, 'Too many sign-ups. Try again later.', { 'Retry-After': String(limit.retryAfterSec) })
    const input = await parseJson(req, registerSchema)
    const { token, expiresAt } = await authService.register(input)
    await setSessionCookie(token, expiresAt)
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (err) {
    return handleError(err)
  }
}
