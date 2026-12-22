import { PracticeIndex } from '@/components/learning/PracticeIndex'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { feedbackService } from '@/services/feedback.service'

export const metadata = { title: 'Writing' }

export default async function WritingPage() {
  const user = await requireUser()
  const [history, allowance] = await Promise.all([feedbackService.history(user.id), feedbackService.allowance(user.id)])
  return (
    <>
      <PageHeader title="Writing" subtitle="Write in French and get feedback from an AI teacher: corrections, a better version and next steps." />
      <PracticeIndex kind="writing" prompts={feedbackService.writingPrompts()} history={history.writing} allowance={allowance} />
    </>
  )
}
