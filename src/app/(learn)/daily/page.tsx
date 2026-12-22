import { DailyChallenge } from '@/components/learning/DailyChallenge'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Daily challenge' }

export default async function DailyPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Daily challenge" subtitle="Five questions, the same for everyone today. One try." />
      <DailyChallenge />
    </>
  )
}
