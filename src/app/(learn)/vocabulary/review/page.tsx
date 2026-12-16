import Link from 'next/link'
import { FlashcardSession } from '@/components/learning/FlashcardSession'

export const metadata = { title: 'Review words' }

export default function VocabularyReviewPage() {
  return (
    <div className="mx-auto max-w-xl">
      <Link href="/vocabulary" className="text-sm text-ink-2 underline underline-offset-2">← Vocabulary</Link>
      <h1 className="mb-6 mt-4 text-2xl font-semibold sm:text-3xl">Review words</h1>
      <FlashcardSession />
    </div>
  )
}
