import Link from 'next/link'
import { Chip, PageHeader } from '@/components/ui/primitives'
import { LAB_LEVELS, MOCK_SET_SIZE, type LabSkill } from '@/domain/lab'
import { requireUser } from '@/lib/auth/session'
import { labService } from '@/services/lab.service'

export const metadata = { title: 'Mock exams' }

const SKILLS: { skill: LabSkill; title: string; minutes: number; text: string }[] = [
  { skill: 'listening', title: 'Listening', minutes: 35, text: 'Compréhension orale. Each recording plays once, and you cannot go back.' },
  { skill: 'reading', title: 'Reading', minutes: 60, text: 'Compréhension écrite. Notices, messages and articles that get longer and harder.' },
]

const about = (level: string | null) => (!level || level === 'Below A1' ? 'below A1' : `about ${level}`)
const date = (d: Date) => d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })

/** Full-length, timed practice papers in the TCF Canada format, with a coarse estimate and a breakdown by level. */
export default async function MockPage() {
  const user = await requireUser()
  const entries = await Promise.all(SKILLS.map(async (s) => [s.skill, await labService.mockHistory(user.id, s.skill)] as const))
  const history = Object.fromEntries(entries) as Record<LabSkill, Awaited<ReturnType<typeof labService.mockHistory>>>

  return (
    <>
      <PageHeader title="Mock exams" subtitle={`Full papers with the real format: ${MOCK_SET_SIZE} questions each, the real time limit, rising difficulty. Take one every couple of weeks to see where you stand.`} />

      <div className="grid gap-4 sm:grid-cols-2">
        {SKILLS.map((s, i) => {
          const last = history[s.skill][0]
          return (
            <Link key={s.skill} href={`/mock/${s.skill}`} className={`flex min-h-52 flex-col rounded-2xl p-6 transition-transform hover:-translate-y-0.5 ${i === 0 ? 'bg-brand text-white' : 'bg-sun text-sun-ink'}`}>
              <h2 className="font-chunk text-3xl text-current">{s.title}</h2>
              <p className={`mt-1 flex-1 ${i === 0 ? 'text-white/85' : 'text-sun-ink/85'}`}>{s.text}</p>
              <p className="mt-4 text-sm font-semibold">{MOCK_SET_SIZE} questions · {s.minutes} minutes</p>
              <p className="mt-1 text-sm">{last ? `Last mock: ${about(last.level)}, ${last.scorePercent}% on ${date(last.at)}` : 'You have not taken one yet'}</p>
            </Link>
          )
        })}
      </div>

      {SKILLS.map((s) => {
        const list = history[s.skill]
        if (list.length === 0) return null
        return (
          <section key={s.skill} className="mt-10">
            <h2 className="font-chunk text-2xl">{s.title} history</h2>
            <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
              {list.map((h) => (
                <li key={h.at.toISOString()} className="px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-semibold text-ink">{date(h.at)}</span>
                    <span className="tabular-nums text-ink-2">{h.scorePercent}% correct</span>
                    <Chip tone="accent">{about(h.level)}</Chip>
                  </div>
                  {h.tally && (
                    <div className="mt-3 grid grid-cols-4 gap-3">
                      {LAB_LEVELS.map((lvl) => {
                        const t = h.tally![lvl]
                        const pct = t && t.total ? Math.round((t.correct / t.total) * 100) : 0
                        return (
                          <div key={lvl}>
                            <div className="flex items-baseline justify-between text-xs text-ink-3"><span className="font-semibold text-ink-2">{lvl}</span><span className="tabular-nums">{t?.correct ?? 0}/{t?.total ?? 0}</span></div>
                            <div role="progressbar" aria-label={`${lvl} questions correct`} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="mt-1 h-2.5 overflow-hidden rounded-full bg-surface-2">
                              <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <p className="mt-10 max-w-2xl text-sm text-ink-3">
        These papers are original practice written for this course, not past TCF papers. The level shown is a rough estimate from one sitting; it is not a TCF score, a CEFR certificate or an NCLC level, and finishing a level here does not guarantee any result on the real test. Speaking and writing are practised separately, with AI feedback.
      </p>
    </>
  )
}
