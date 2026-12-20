import type { Metadata } from 'next'
import Link from 'next/link'
import { ProgressRing } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getDashboard } from '@/services/dashboard.service'
import { vocabularyService } from '@/services/vocabulary.service'

export const metadata: Metadata = { title: 'Learn' }

const minutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`)

// Quick ways in, in the public pages' flat caption colours: white, sun, brand blue, sky.
const shortcuts = [
  { href: '/cards', label: 'Flashcards', text: 'Timed word cards', tone: 'bg-surface text-ink border border-line', sub: 'text-ink-3' },
  { href: '/listening', label: 'Listening', text: 'TCF-style sets', tone: 'bg-sun text-sun-ink', sub: 'text-sun-ink/80' },
  { href: '/dictation', label: 'Dictation', text: 'Hear it, type it', tone: 'bg-brand text-white', sub: 'text-white/80' },
  { href: '/conjugation', label: 'Conjugation', text: 'Verbs in every tense', tone: 'bg-sky text-sky-ink', sub: 'text-sky-ink/80' },
]

/** The front door: a greeting, one big next step on a flat brand panel, and small signs of progress and quick ways in. */
export default async function LearnHome() {
  const user = await requireUser()
  const [d, words] = await Promise.all([getDashboard(user.id), vocabularyService.overview(user.id)])
  const firstVisit = d.totalMinutes === 0 && d.lessonsCompleted === 0
  const goalPercent = d.dailyGoalMinutes > 0 ? Math.min(100, Math.round((d.todayMinutes / d.dailyGoalMinutes) * 100)) : 0
  const cta = d.next?.kind === 'exam' ? 'Start stage exam' : d.next?.kind === 'assessment' ? 'Start assessment' : firstVisit ? 'Begin the course' : 'Continue'
  const today = new Date().toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div>
      <p lang="fr" className="text-base font-semibold !text-ink-3 first-letter:uppercase">{today}</p>
      <h1 className="font-chunk mt-1 text-4xl sm:text-6xl">Bonjour, {d.displayName || 'étudiant'}.</h1>
      <p className="mt-3 max-w-xl text-lg text-ink-3">
        Stage {d.currentStage}, heading for NCLC {d.targetNclc}
        {d.daysToExam !== null ? `. ${Math.max(d.daysToExam, 0)} days until your exam.` : '.'}
      </p>

      <section aria-label="Next step" className="relative mt-8 overflow-hidden rounded-3xl bg-brand p-6 sm:p-10">
        {d.next ? (
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="min-w-0 max-w-xl">
              <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-ink">{firstVisit ? 'Start here' : 'Next stop'}</span>
              <h2 className="font-chunk mt-4 text-3xl !text-white sm:text-5xl">{d.next.title}</h2>
              <p className="mt-3 text-lg text-white/85">
                Stage {d.next.stageCode} · {d.next.moduleTitle} · about {d.next.minutes} minutes
              </p>
              <Link href={d.next.href} className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-[#002fa6] hover:bg-white/90 dark:text-neutral-900">
                {cta}
              </Link>
            </div>
            <div className="hidden flex-col items-end gap-7 lg:flex">
              <ProgressRing value={d.overallPercent} label="Course progress" size={150} track="rgba(255,255,255,0.2)" bar="#ffc800">
                <span className="font-chunk text-4xl text-white tabular-nums">{d.overallPercent}%</span>
                <span className="text-xs text-white/80">of the course</span>
              </ProgressRing>
              <div className="sticker flex w-64 -rotate-2 items-center gap-3 rounded-2xl bg-sun p-3 text-sun-ink">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#333] font-chunk text-lg text-white tabular-nums">{words.inNextSession}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">Words to review</p>
                  <p className="truncate text-sm">{words.inNextSession > 0 ? 'Ready for you now' : 'All caught up'}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <h2 className="font-chunk relative text-3xl !text-white">You have completed every published lesson.</h2>
        )}
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Link href="/vocabulary" className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 hover:bg-surface-2 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold">Words to review</h2>
            <p className="text-ink-3">{words.inNextSession > 0 ? 'Cards ready for you now' : 'You are all caught up'}</p>
          </div>
          <span className="font-chunk flex size-14 shrink-0 items-center justify-center rounded-full bg-sun text-2xl text-sun-ink tabular-nums">{words.inNextSession}</span>
        </Link>

        <section className="flex items-center gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <ProgressRing value={goalPercent} label="Today's study goal" size={72} bar="var(--sun)">
            <span className="text-base font-semibold tabular-nums text-ink">{goalPercent}%</span>
          </ProgressRing>
          <div>
            <h2 className="text-lg font-semibold">Today</h2>
            <p className="text-ink-3">
              {minutes(d.todayMinutes)} of {minutes(d.dailyGoalMinutes)}
            </p>
          </div>
        </section>

        <section aria-label="This week" className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">This week</h2>
            <p className="text-sm text-ink-3">{d.streak > 0 ? `${d.streak} ${d.streak === 1 ? 'day' : 'days'} in a row` : 'Start a streak'}</p>
          </div>
          <ol className="mt-3 grid grid-cols-7 gap-1.5">
            {d.week.map((day, i) => (
              <li key={i} className="flex flex-col items-center gap-1">
                <span
                  className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold ${
                    day.studied ? 'bg-sun text-sun-ink' : day.today ? 'border-2 border-dashed border-accent text-accent' : 'bg-surface-2 text-ink-3'
                  }`}
                  aria-label={`${day.label}: ${day.studied ? 'studied' : day.today ? 'today, not yet' : 'no study'}`}
                >
                  {day.studied ? '✓' : ''}
                </span>
                <span aria-hidden="true" className={`text-xs ${day.today ? 'font-semibold text-ink' : 'text-ink-3'}`}>{day.label}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <h2 className="font-chunk mt-12 text-3xl">Quick practice</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {shortcuts.map((s) => (
          <Link key={s.href} href={s.href} className={`flex min-h-36 flex-col justify-end rounded-2xl p-5 transition-transform hover:-translate-y-0.5 ${s.tone}`}>
            <span className="text-xl font-semibold">{s.label}</span>
            <span className={`text-sm ${s.sub}`}>{s.text}</span>
          </Link>
        ))}
      </div>

      {firstVisit && (
        <p className="mt-8 text-ink-3">
          Already know some French?{' '}
          <Link href="/placement" className="font-semibold text-accent underline underline-offset-4">
            Take the placement test
          </Link>{' '}
          to start in the right place.
        </p>
      )}
    </div>
  )
}
