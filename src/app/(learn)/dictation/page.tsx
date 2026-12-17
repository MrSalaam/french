import { DictationSession } from '@/components/learning/DictationSession'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Dictation' }

export default async function DictationPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Dictation" subtitle="Listen to a phrase from your lessons and type what you hear. It trains your ear and your spelling together." />
      <DictationSession />
    </>
  )
}
