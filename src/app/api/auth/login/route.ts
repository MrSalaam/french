import { NextResponse } from 'next/server'
import { loginSchema } from '@/domain/validation'
import { assertSameOrigin, clientIp, handleError, HttpError, parseJson } from '@/lib/http'
import { rateLimit } from '@/lib/rate-limit'
import { setSessionCookie } from '@/lib/auth/session'
import { authService } from '@/services/auth.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const input = await parseJson(req, loginSchema)
    // Limit per IP+email so one attacker cannot lock out a victim from everywhere.
    const limit = rateLimit(`login:${clientIp(req)}:${input.email}`, 8, 15 * 60 * 1000)
    if (!limit.ok) throw new HttpError(429, 'Too many attempts. Try again later.', { 'Retry-After': String(limit.retryAfterSec) })
    const { token, expiresAt } = await authService.login(input)
    await setSessionCookie(token, expiresAt)
    return NextResponse.json({ ok: true })
  } catch (err) {
    return handleError(err)
  }
}
