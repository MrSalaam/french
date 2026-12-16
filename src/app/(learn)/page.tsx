import type { Metadata } from 'next'
import { ButtonLink, Card, ProgressBar } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getDashboard } from '@/services/dashboard.service'

export const metadata: Metadata = { title: 'Learn' }

const minutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`)

/** The front door: one clear next step, today's progress, and nothing else competing for attention. */
export default async function LearnHome() {
  const user = await requireUser()
  const d = await getDashboard(user.id)
  const firstVisit = d.totalMinutes === 0 && d.lessonsCompleted === 0
  const goalPercent = d.dailyGoalMinutes > 0 ? Math.min(100, Math.round((d.todayMinutes / d.dailyGoalMinutes) * 100)) : 0
  const cta = d.next?.kind === 'exam' ? 'Start stage exam' : d.next?.kind === 'assessment' ? 'Start assessment' : firstVisit ? 'Begin' : 'Continue'

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-sm text-ink-3">
        Stage {d.currentStage} · Working toward NCLC {d.targetNclc}
        {d.daysToExam !== null ? ` · ${Math.max(d.daysToExam, 0)} days to your exam` : ''}
      </p>
      <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Bonjour, {d.displayName || 'étudiant'}</h1>

      <Card className="mt-8">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-3">{firstVisit ? 'Start here' : 'Up next'}</p>
        {d.next ? (
          <>
            <h2 className="mt-2 text-2xl font-semibold">{d.next.title}</h2>
            <p className="mt-1 text-ink-2">
              {d.next.stageCode} · {d.next.moduleTitle} · about {d.next.minutes} min
            </p>
            <div className="mt-6">
              <ButtonLink href={d.next.href}>{cta}</ButtonLink>
            </div>
          </>
        ) : (
          <h2 className="mt-2 text-2xl font-semibold">You have completed every published lesson.</h2>
        )}
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-3">Today</p>
          <p className="mt-1 text-xl font-semibold">{minutes(d.todayMinutes)}</p>
          <p className="mb-3 text-sm text-ink-3">Goal {minutes(d.dailyGoalMinutes)}</p>
          <ProgressBar value={goalPercent} label="Today’s study goal" />
        </Card>
        <Card>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-3">Course</p>
          <p className="mt-1 text-xl font-semibold">{d.overallPercent}% complete</p>
          <p className="mb-3 text-sm text-ink-3">
            {d.lessonsCompleted} of {d.lessonsTotal} lessons · streak {d.streak} {d.streak === 1 ? 'day' : 'days'}
          </p>
          <ProgressBar value={d.overallPercent} label="Course progress" />
        </Card>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/curriculum" tone="secondary">Course map</ButtonLink>
        {firstVisit && <ButtonLink href="/placement" tone="secondary">Already know some French? Take the placement test</ButtonLink>}
      </div>
    </div>
  )
}
