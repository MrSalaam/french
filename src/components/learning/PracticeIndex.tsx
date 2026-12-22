import Link from 'next/link'
import { Chip } from '@/components/ui/primitives'
import type { PracticePrompt } from '../../../content/practice-prompts'

interface Props {
  kind: 'writing' | 'speaking'
  prompts: PracticePrompt[]
  history: { id: string; promptId: string; at: string; level: string }[]
  allowance: { used: number; limit: number }
}

const TONES = ['border border-line bg-surface text-ink', 'bg-sun text-sun-ink', 'bg-brand text-white', 'bg-sky text-sky-ink']
const SUB = ['text-ink-3', 'text-sun-ink/80', 'text-white/80', 'text-sky-ink/80']

/** The tasks to choose from, grouped by level, with your recent attempts underneath. */
export function PracticeIndex({ kind, prompts, history, allowance }: Props) {
  const unit = kind === 'writing' ? 'words' : 'seconds'
  const byLevel = (['A2', 'B1', 'B2'] as const).map((level) => ({ level, items: prompts.filter((p) => p.level === level) }))
  const title = (id: string) => prompts.find((p) => p.id === id)?.title ?? 'Practice task'
  return (
    <div>
      <p className="text-ink-3">{allowance.used} of {allowance.limit} feedback requests used today.</p>
      {byLevel.map(({ level, items }) => (
        <section key={level} className="mt-8">
          <h2 className="font-chunk text-2xl">{level}</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {items.map((p, i) => (
              <Link key={p.id} href={`/${kind}/${p.id}`} className={`flex min-h-40 flex-col rounded-2xl p-5 transition-transform hover:-translate-y-0.5 ${TONES[i % TONES.length]}`}>
                <h3 className="text-xl font-semibold text-current">{p.title}</h3>
                <p className={`mt-1 line-clamp-3 flex-1 ${SUB[i % SUB.length]}`}>{p.task}</p>
                <p className="mt-3 text-sm font-semibold">{p.min} to {p.max} {unit}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
      {history.length > 0 && (
        <section className="mt-12">
          <h2 className="font-chunk text-2xl">Your recent attempts</h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {history.map((h) => (
              <li key={h.id}>
                <Link href={`/${kind}/result/${h.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface-2">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-ink">{title(h.promptId)}</span>
                    <span className="text-sm text-ink-3">{new Date(h.at).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}</span>
                  </span>
                  {h.level && <Chip tone="accent">about {h.level}</Chip>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
