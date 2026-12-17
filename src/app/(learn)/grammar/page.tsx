import Link from 'next/link'
import { Card, PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { grammarService } from '@/services/grammar.service'

export const metadata = { title: 'Grammar' }

export default async function GrammarPage(props: PageProps<'/grammar'>) {
  await requireUser()
  const sp = await props.searchParams
  const q = (typeof sp.q === 'string' ? sp.q : '').slice(0, 60)
  const entries = await grammarService.list(q)

  // Group by stage, keeping teaching order.
  const groups = new Map<string, typeof entries>()
  for (const e of entries) groups.set(e.stageCode, [...(groups.get(e.stageCode) ?? []), e])

  return (
    <>
      <PageHeader title="Grammar" subtitle="Every grammar explanation in the course, in one place. Read any topic at any time." />
      <form method="get" action="/grammar" className="mb-6 flex gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search, e.g. subjonctif, être, depuis…"
          aria-label="Search grammar"
          className="min-h-12 min-w-0 flex-1 rounded-xl border-2 border-line bg-surface px-4 py-2 text-base outline-none focus:border-accent"
        />
        <button className="min-h-12 rounded-xl border border-line bg-surface px-5 font-semibold hover:bg-surface-2">Search</button>
      </form>

      {entries.length === 0 ? (
        <Card><p className="text-sm text-ink-2">Nothing matches “{q}”.</p></Card>
      ) : (
        [...groups.entries()].map(([stage, items]) => (
          <section key={stage} className="mb-8">
            <h2 className="mb-3 text-lg font-semibold">Stage {stage}</h2>
            <Card className="divide-y divide-line p-0!">
              {items.map((e) => (
                <Link key={e.slug} href={`/grammar/${e.slug}`} className="block px-4 py-3 hover:bg-surface-2">
                  <p className="font-medium">{e.title}</p>
                  <p className="text-sm text-ink-2">{e.objective}</p>
                  <p className="mt-0.5 text-xs text-ink-3">{e.moduleTitle}</p>
                </Link>
              ))}
            </Card>
          </section>
        ))
      )}
    </>
  )
}
