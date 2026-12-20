import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { dictionaryService } from '@/services/dictionary.service'

export async function GET(req: Request) {
  try {
    await requireApiUser()
    const w = new URL(req.url).searchParams.get('w') ?? ''
    return NextResponse.json(await dictionaryService.word(w), { headers: { 'Cache-Control': 'private, max-age=3600' } })
  } catch (err) {
    return handleError(err)
  }
}
