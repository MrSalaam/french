import { FlashCards } from '@/components/learning/FlashCards'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Flashcards' }

export default async function CardsPage(props: PageProps<'/cards'>) {
  await requireUser()
  const sp = await props.searchParams
  const initialSource = sp.source === 'weak' ? 'weak' : 'course'
  return (
    <>
      <PageHeader title="Flashcards" subtitle="Race the clock: recall each word from French to English, English to French, or both, then say whether you knew it." />
      <FlashCards initialSource={initialSource} />
    </>
  )
}
