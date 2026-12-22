import { MatchGame } from '@/components/learning/MatchGame'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Word match' }

export default async function MatchPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Word match" subtitle="Pair each French word with its English meaning, against the clock." />
      <MatchGame />
    </>
  )
}
