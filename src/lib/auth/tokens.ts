import { createHash, randomBytes } from 'node:crypto'

export const SESSION_COOKIE = 'fs_session'
export const SESSION_DAYS = 30

/** Opaque random token given to the browser. Only its hash is stored, so a DB leak cannot be replayed. */
export function newSessionToken(): string {
  return randomBytes(32).toString('base64url')
}

export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

export function sessionExpiry(from = new Date()): Date {
  return new Date(from.getTime() + SESSION_DAYS * 24 * 60 * 60 * 1000)
}
