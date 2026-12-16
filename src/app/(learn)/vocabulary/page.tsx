import Link from 'next/link'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { ButtonLink, Card, PageHeader, Stat } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { vocabularyService } from '@/services/vocabulary.service'

export const metadata = { title: 'Vocabulary' }

export default async function VocabularyPage(props: PageProps<'/vocabulary'>) {
  const user = await requireUser()
  const sp = await props.searchParams
  const q = (typeof sp.q === 'string' ? sp.q : '').slice(0, 60)
  const page = Math.max(1, Number(typeof sp.page === 'string' ? sp.page : 1) || 1)
  const [o, bank] = await Promise.all([vocabularyService.overview(user.id), vocabularyService.browse(user.id, q, page)])
  const href = (p: number) => `/vocabulary?${new URLSearchParams({ ...(q ? { q } : {}), page: String(p) })}`

  return (
    <>
      <PageHeader title="Vocabulary" subtitle="Words and phrases from the lessons you have unlocked, reviewed with spaced repetition." />

      <Card className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-ink-3">Today</p>
            <p className="mt-1 text-xl font-semibold">
              {o.inNextSession > 0 ? `${o.inNextSession} cards ready` : 'You are all caught up'}
            </p>
            <p className="text-sm text-ink-2">
              {o.due} due for review · {o.newToday} new today (limit {o.perDay} a day, change it in Settings)
            </p>
          </div>
          {o.inNextSession > 0 && <ButtonLink href="/vocabulary/review">Start review</ButtonLink>}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-4 border-t border-line pt-4">
          <Stat label="Unlocked" value={o.unlocked} />
          <Stat label="Started" value={o.started} />
          <Stat label="Learned" value={o.learned} hint="Recalled correctly twice in a row" />
        </div>
      </Card>

      <h2 className="mb-3 text-lg font-semibold">Word bank</h2>
      <form method="get" action="/vocabulary" className="mb-4 flex gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search French or English"
          aria-label="Search vocabulary"
          className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm"
        />
        <button className="rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-surface-2">Search</button>
      </form>

      {bank.items.length === 0 ? (
        <Card><p className="text-sm text-ink-2">{q ? `Nothing matches “${q}”.` : 'No words unlocked yet. Start your first lesson.'}</p></Card>
      ) : (
        <Card className="divide-y divide-line p-0!">
          {bank.items.map((w) => (
            <div key={w.id} className="flex items-center gap-3 px-4 py-3">
              <SpeakButton text={w.fr} />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{w.fr}</p>
                <p className="text-sm text-ink-2">{w.en}</p>
              </div>
              <span className="shrink-0 rounded bg-surface-2 px-2 py-0.5 text-xs text-ink-2">
                {w.reps === null ? 'New' : w.reps >= 2 ? 'Learned' : 'Learning'}
              </span>
            </div>
          ))}
        </Card>
      )}

      {bank.pages > 1 && (
        <nav aria-label="Pages" className="mt-4 flex items-center justify-between text-sm">
          {bank.page > 1 ? <Link href={href(bank.page - 1)} className="underline underline-offset-2">← Previous</Link> : <span />}
          <span className="text-ink-3">Page {bank.page} of {bank.pages} · {bank.total} words</span>
          {bank.page < bank.pages ? <Link href={href(bank.page + 1)} className="underline underline-offset-2">Next →</Link> : <span />}
        </nav>
      )}
    </>
  )
}
