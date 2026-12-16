import Link from 'next/link'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Practice' }

const TOOLS = [
  { href: '/listening', title: 'Listening lab', text: 'TCF-style recordings with multiple-choice questions. Exam conditions or relaxed practice.' },
  { href: '/reading', title: 'Reading lab', text: 'TCF-style texts with multiple-choice questions, from A1 to B2.' },
  { href: '/vocabulary', title: 'Vocabulary', text: 'Flashcards with spaced repetition, and a searchable word bank.' },
  { href: '/grammar', title: 'Grammar', text: 'Every grammar explanation in the course, searchable in English or French.' },
]

export default async function PracticePage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Practice" subtitle="Skill practice beyond the course lessons." />
      <div className="grid gap-4 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="rounded-xl border border-line bg-surface p-5 hover:bg-surface-2">
            <h2 className="text-lg font-semibold">{t.title}</h2>
            <p className="mt-1 text-sm text-ink-2">{t.text}</p>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-3">Speaking and writing practice, TCF mock exams and the study planner are still to come.</p>
    </>
  )
}
