import { NextResponse } from 'next/server'
import { handleError } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { dictionaryService } from '@/services/dictionary.service'

export async function GET(req: Request) {
  try {
    await requireApiUser()
    const q = new URL(req.url).searchParams.get('q') ?? ''
    return NextResponse.json(await dictionaryService.search(q))
  } catch (err) {
    return handleError(err)
  }
}
