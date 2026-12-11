import { NextResponse } from 'next/server'
import { assertSameOrigin, handleError } from '@/lib/http'
import { clearSessionCookie } from '@/lib/auth/session'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    await clearSessionCookie()
    return NextResponse.json({ ok: true })
  } catch (err) {
    return handleError(err)
  }
}
