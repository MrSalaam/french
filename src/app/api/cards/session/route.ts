import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { cardsService } from '@/services/cards.service'

export async function GET() {
  try {
    const user = await requireApiUser()
    return NextResponse.json({ cards: await cardsService.deck(user.id) })
  } catch (err) {
    return handleError(err)
  }
}
