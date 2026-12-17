import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { dictationService } from '@/services/dictation.service'

export async function GET() {
  try {
    const user = await requireApiUser()
    return NextResponse.json({ phrases: await dictationService.session(user.id) })
  } catch (err) {
    return handleError(err)
  }
}
