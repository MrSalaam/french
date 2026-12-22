import { SentenceBuilder } from '@/components/learning/SentenceBuilder'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Sentence builder' }

export default async function BuildPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Sentence builder" subtitle="Tap the words in the right order to build the French sentence." />
      <SentenceBuilder />
    </>
  )
}
