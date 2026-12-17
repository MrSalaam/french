import { BackLink } from '@/components/ui/primitives'
import { FlashcardSession } from '@/components/learning/FlashcardSession'

export const metadata = { title: 'Review words' }

export default function VocabularyReviewPage() {
  return (
    <div className="max-w-xl">
      <BackLink href="/vocabulary">Vocabulary</BackLink>
      <h1 className="mb-6 mt-4 text-4xl font-semibold">Review words</h1>
      <FlashcardSession />
    </div>
  )
}
