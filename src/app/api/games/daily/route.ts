import { NextResponse } from 'next/server'
import { z } from 'zod'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { gamesService } from '@/services/games.service'

export async function GET() {
  try {
    const user = await requireApiUser()
    return NextResponse.json(await gamesService.daily(user.id))
  } catch (err) {
    return handleError(err)
  }
}

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { score } = await parseJson(req, z.object({ score: z.number().int().min(0).max(5) }))
    return NextResponse.json(await gamesService.submitDaily(user.id, score))
  } catch (err) {
    return handleError(err)
  }
}
