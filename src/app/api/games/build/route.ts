import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { gamesService } from '@/services/games.service'

export async function GET() {
  try {
    const user = await requireApiUser()
    return NextResponse.json({ questions: await gamesService.buildQuestions(user.id) })
  } catch (err) {
    return handleError(err)
  }
}
