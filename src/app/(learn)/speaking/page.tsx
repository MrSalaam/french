import { PracticeIndex } from '@/components/learning/PracticeIndex'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { feedbackService } from '@/services/feedback.service'

export const metadata = { title: 'Speaking' }

export default async function SpeakingPage() {
  const user = await requireUser()
  const [history, allowance] = await Promise.all([feedbackService.history(user.id), feedbackService.allowance(user.id)])
  return (
    <>
      <PageHeader title="Speaking" subtitle="Record your answer and get feedback from an AI teacher: what it heard, corrections and next steps." />
      <PracticeIndex kind="speaking" prompts={feedbackService.speakingPrompts()} history={history.speaking} allowance={allowance} />
    </>
  )
}
