import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { cardsService, DECK_SIZES, type DeckSource } from '@/services/cards.service'

export async function GET(req: Request) {
  try {
    const user = await requireApiUser()
    const p = new URL(req.url).searchParams
    const size = Number(p.get('size') ?? 20)
    const raw = p.get('source')
    const source: DeckSource = raw === 'canada' ? 'canada' : raw === 'weak' ? 'weak' : 'course'
    const ok = (DECK_SIZES as readonly number[]).includes(size) ? size : 20
    return NextResponse.json({ cards: await cardsService.deck(user.id, ok, source) })
  } catch (err) {
    return handleError(err)
  }
}
