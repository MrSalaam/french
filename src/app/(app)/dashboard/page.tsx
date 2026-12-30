import type { Metadata } from 'next'
import Link from 'next/link'
import { Card, ButtonLink, EmptyState, PageHeader, ProgressBar, Stat } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getDashboard } from '@/services/dashboard.service'

export const metadata: Metadata = { title: 'Dashboard' }

const SKILLS = [
  { key: 'listening', label: 'Listening', href: '/listening' },
  { key: 'reading', label: 'Reading', href: '/reading' },
  { key: 'speaking', label: 'Speaking', href: '/speaking' },
  { key: 'writing', label: 'Writing', href: '/writing' },
] as const

export default async function DashboardPage() {
  const user = await requireUser()
  const d = await getDashboard(user.id)
  const hours = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`)

  return (
    <>
      <PageHeader
        title={`Bonjour, ${d.displayName || 'étudiant'}`}
        subtitle={`Stage ${d.currentStage} · Working toward NCLC ${d.targetNclc}${d.daysToExam !== null ? ` · ${Math.max(d.daysToExam, 0)} days to your exam` : ''}`}
      />

      <Card className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold">Continue learning</h2>
            {d.next ? (
              <>
                <h2 className="mt-1 text-lg font-semibold">{d.next.title}</h2>
                <p className="text-sm text-ink-2">
                  {d.next.stageCode} · {d.next.moduleTitle} · about {d.next.minutes} min
                </p>
              </>
            ) : (
              <h2 className="mt-1 text-lg font-semibold">You have completed every published lesson.</h2>
            )}
          </div>
          {d.next && <ButtonLink href={d.next.href}>{d.next.kind === 'exam' ? 'Start stage exam' : d.next.kind === 'assessment' ? 'Start assessment' : 'Start lesson'}</ButtonLink>}
        </div>
        <div className="mt-4">
          <ProgressBar value={d.overallPercent} label="Overall curriculum progress" />
          <p className="mt-1.5 text-xs text-ink-3">
            {d.lessonsCompleted} of {d.lessonsTotal} published lessons complete ({d.overallPercent}%)
          </p>
        </div>
      </Card>

      <div className="mb-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card><Stat label="Today" value={hours(d.todayMinutes)} hint={`Goal ${hours(d.dailyGoalMinutes)}`} /></Card>
        <Card><Stat label="This week" value={hours(d.weekMinutes)} /></Card>
        <Card><Stat label="Study streak" value={`${d.streak} ${d.streak === 1 ? 'day' : 'days'}`} /></Card>
        <Card><Stat label="Total time" value={hours(d.totalMinutes)} /></Card>
      </div>

      <h2 className="mb-3 text-lg font-semibold">Four-skill performance</h2>
      <Card className="mb-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => {
            const r = d.skills[s.key]
            return (
              <div key={s.key}>
                <p className="font-medium">{s.label}</p>
                {r ? (
                  <>
                    <p className="font-chunk text-2xl text-ink">{r.level ? (r.level === 'Below A1' ? 'Below A1' : `About ${r.level}`) : 'Practised'}</p>
                    <p className="text-sm text-ink-3">Latest of {r.count} · {new Date(r.at).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}</p>
                  </>
                ) : (
                  <p className="text-sm text-ink-3">No results yet. <Link href={s.href} className="font-semibold text-accent underline underline-offset-4">Try one</Link></p>
                )}
              </div>
            )
          })}
        </div>
        <p className="mt-4 text-sm text-ink-2">
          Each skill shows the level your latest practice reads like. These are platform estimates (the writing and speaking ones come from an AI teacher), not official TCF results, and finishing a level does not guarantee NCLC {d.targetNclc}.
        </p>
      </Card>

      <h2 className="mb-3 text-lg font-semibold">Recommended next</h2>
      {d.totalMinutes === 0 ? (
        <EmptyState title="Start your first session">
          {d.next
            ? `Begin with “${d.next.title}”. Recommendations will adapt to your results as you study.`
            : 'Recommendations will adapt to your results as you study.'}
        </EmptyState>
      ) : (
        <EmptyState title="Keep going">Personalised recommendations unlock once graded exercises are available.</EmptyState>
      )}
    </>
  )
}
