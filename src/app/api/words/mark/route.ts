import { NextResponse } from 'next/server'
import { wordMarkSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { xpService } from '@/services/xp.service'

/** Add a word to the student's "words to practise". */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { fr, en } = await parseJson(req, wordMarkSchema)
    await xpService.addWord(user.id, fr, en)
    return NextResponse.json({ ok: true })
  } catch (err) {
    return handleError(err)
  }
}
