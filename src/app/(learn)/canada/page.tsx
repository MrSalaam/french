import { CanadaWords } from '@/components/learning/CanadaWords'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { CANADA_THEMES } from '../../../../content/canada'

export const metadata = { title: 'Life in Canada' }

export default async function CanadaPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Life in Canada" subtitle="The French you need for immigration paperwork, work, housing, health and daily life, with Québec usage noted." />
      <CanadaWords themes={CANADA_THEMES} />
    </>
  )
}
