import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { vocabularyService } from '@/services/vocabulary.service'

export async function GET() {
  try {
    const user = await requireApiUser()
    return NextResponse.json({ cards: await vocabularyService.session(user.id) })
  } catch (err) {
    return handleError(err)
  }
}
