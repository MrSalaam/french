import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { sessionService } from '@/services/session.service'

export async function GET() {
  try {
    const user = await requireApiUser()
    return NextResponse.json(await sessionService.plan(user.id))
  } catch (err) {
    return handleError(err)
  }
}
