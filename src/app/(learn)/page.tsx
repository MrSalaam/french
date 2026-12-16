import type { Metadata } from 'next'
import Link from 'next/link'
import { ButtonLink, Card, Chip, ProgressRing } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getDashboard } from '@/services/dashboard.service'
import { vocabularyService } from '@/services/vocabulary.service'

export const metadata: Metadata = { title: 'Learn' }

const minutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`)

/** The front door: today's date written like the top of a cahier page, one clear next step, and small signs of progress. */
export default async function LearnHome() {
  const user = await requireUser()
  const [d, words] = await Promise.all([getDashboard(user.id), vocabularyService.overview(user.id)])
  const firstVisit = d.totalMinutes === 0 && d.lessonsCompleted === 0
  const goalPercent = d.dailyGoalMinutes > 0 ? Math.min(100, Math.round((d.todayMinutes / d.dailyGoalMinutes) * 100)) : 0
  const cta = d.next?.kind === 'exam' ? 'Start stage exam' : d.next?.kind === 'assessment' ? 'Start assessment' : firstVisit ? 'Begin the course' : 'Continue'
  // The date is written the way a French pupil heads a page: "mardi 16 décembre".
  const today = new Date().toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="max-w-2xl">
      <p lang="fr" className="date-rule inline-block pb-3 font-hand text-4xl leading-none sm:text-5xl">
        {today}
      </p>
      <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">Bonjour, {d.displayName || 'étudiant'}.</h1>
      <p className="mt-2 text-ink-2">
        You are in stage {d.currentStage}, working toward NCLC {d.targetNclc}
        {d.daysToExam !== null ? `, with ${Math.max(d.daysToExam, 0)} days until your exam` : ''}.
      </p>

      <section aria-label="Next step" className="mt-9 overflow-hidden rounded-2xl border border-line border-l-[6px] border-l-accent bg-surface p-6 sm:p-7">
        {d.next ? (
          <div className="grid grid-cols-[1fr_auto] items-start gap-4 sm:items-center">
            <div className="min-w-0">
              <Chip tone={firstVisit ? 'marker' : 'accent'}>{firstVisit ? 'Start here' : 'Up next'}</Chip>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{d.next.title}</h2>
              <p className="mt-1 text-ink-2">
                Stage {d.next.stageCode}, {d.next.moduleTitle}. About {d.next.minutes} minutes.
              </p>
            </div>
            <div className="sm:hidden">
              <ProgressRing value={d.overallPercent} label="Course progress" size={64}>
                <span className="text-sm font-semibold tabular-nums">{d.overallPercent}%</span>
              </ProgressRing>
            </div>
            <div className="hidden sm:block">
              <ProgressRing value={d.overallPercent} label="Course progress" size={104}>
                <span className="text-2xl font-semibold tabular-nums">{d.overallPercent}%</span>
                <span className="text-xs text-ink-3">of the course</span>
              </ProgressRing>
            </div>
            <div className="col-span-2 mt-1">
              <ButtonLink href={d.next.href}>{cta}</ButtonLink>
            </div>
          </div>
        ) : (
          <h2 className="text-2xl font-semibold">You have completed every published lesson.</h2>
        )}
      </section>

      <section aria-label="This week" className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold">This week</h2>
          <p className="text-sm text-ink-2">{d.streak > 0 ? `${d.streak} ${d.streak === 1 ? 'day' : 'days'} in a row` : 'Study today to start a streak'}</p>
        </div>
        <ol className="mt-4 grid grid-cols-7 gap-2">
          {d.week.map((day, i) => (
            <li key={i} className="flex flex-col items-center gap-1.5">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold sm:h-11 sm:w-11 ${
                  day.studied ? 'bg-accent text-accent-ink' : day.today ? 'border-2 border-dashed border-accent text-accent' : 'bg-surface-2 text-ink-3'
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

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card className="flex items-center gap-5">
          <ProgressRing value={goalPercent} label="Today's study goal" size={72}>
            <span className="text-base font-semibold tabular-nums">{goalPercent}%</span>
          </ProgressRing>
          <div>
            <h2 className="text-lg font-semibold">Today</h2>
            <p className="text-sm text-ink-2">
              {minutes(d.todayMinutes)} of {minutes(d.dailyGoalMinutes)}
            </p>
          </div>
        </Card>
        <Link href="/vocabulary" className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 hover:bg-surface-2 sm:p-6">
          <div>
            <h2 className="text-lg font-semibold">Words to review</h2>
            <p className="text-sm text-ink-2">
              {words.inNextSession > 0 ? `${words.inNextSession} cards ready` : 'You are all caught up'}
            </p>
          </div>
          <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-lg font-semibold text-accent tabular-nums">
            {words.inNextSession}
          </span>
        </Link>
      </div>

      {firstVisit && (
        <p className="mt-8 text-ink-2">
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
