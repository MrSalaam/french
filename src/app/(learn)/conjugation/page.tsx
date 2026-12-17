import { ConjugationTrainer } from '@/components/learning/ConjugationTrainer'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Conjugation' }

export default async function ConjugationPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Conjugation" subtitle="Practise verb forms in eight tenses and moods, or look up the full table for any verb." />
      <ConjugationTrainer />
    </>
  )
}
