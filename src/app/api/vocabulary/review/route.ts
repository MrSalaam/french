import { NextResponse } from 'next/server'
import { vocabularyReviewSchema } from '@/domain/validation'
import { assertSameOrigin, handleError, parseJson } from '@/lib/http'
import { requireApiUser } from '@/lib/auth/session'
import { vocabularyService } from '@/services/vocabulary.service'

export async function POST(req: Request) {
  try {
    assertSameOrigin(req)
    const user = await requireApiUser()
    const { itemId, grade } = await parseJson(req, vocabularyReviewSchema)
    return NextResponse.json(await vocabularyService.review(user.id, itemId, grade))
  } catch (err) {
    return handleError(err)
  }
}
