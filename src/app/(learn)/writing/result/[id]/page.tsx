import { notFound } from 'next/navigation'
import { FeedbackView } from '@/components/learning/FeedbackView'
import { BackLink } from '@/components/ui/primitives'
import type { SpeakingFeedback, WritingFeedback } from '@/domain/feedback'
import { requireUser } from '@/lib/auth/session'
import { feedbackService } from '@/services/feedback.service'

export default async function WritingResultPage(props: PageProps<'/writing/result/[id]'>) {
  const user = await requireUser()
  const { id } = await props.params
  const row = await feedbackService.findWriting(user.id, id).catch(() => null)
  if (!row) notFound()
  return (
    <div className="max-w-3xl">
      <BackLink href="/writing">All writing tasks</BackLink>
      <h1 className="font-chunk mt-4 mb-6 text-4xl">Your feedback</h1>
      <FeedbackView feedback={row.feedback as unknown as WritingFeedback & SpeakingFeedback} original={row.text} kind="writing" />
    </div>
  )
}
