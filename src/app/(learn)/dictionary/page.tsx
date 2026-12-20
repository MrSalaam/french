import { DictionarySearch } from '@/components/learning/DictionarySearch'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Dictionary' }

export default async function DictionaryPage(props: PageProps<'/dictionary'>) {
  await requireUser()
  const sp = await props.searchParams
  const q = (typeof sp.q === 'string' ? sp.q : '').slice(0, 60)
  return (
    <>
      <PageHeader title="Dictionary" subtitle="Look up any French word, including verb forms like mangeons, or search by an English meaning." />
      <DictionarySearch initial={q} />
    </>
  )
}
