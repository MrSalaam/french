import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { authService } from '@/services/auth.service'
import { HttpError } from '@/lib/http'
import { SESSION_COOKIE } from './tokens'

export async function setSessionCookie(token: string, expiresAt: Date) {
  const jar = await cookies()
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  })
}

export async function clearSessionCookie() {
  const jar = await cookies()
  const token = jar.get(SESSION_COOKIE)?.value
  if (token) await authService.logout(token)
  jar.delete(SESSION_COOKIE)
}

/** Current user or null. Memoised per request so layout + page share one DB lookup. */
export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  return token ? authService.userFromToken(token) : null
})

/** Server-side authorisation gate for pages and route handlers. */
export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return user
}

/** For route handlers: 401 instead of a redirect. */
export async function requireApiUser() {
  const user = await getCurrentUser()
  if (!user) throw new HttpError(401, 'Not signed in')
  return user
}
