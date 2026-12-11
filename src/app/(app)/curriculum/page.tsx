import type { Metadata } from 'next'
import Link from 'next/link'
import { ButtonLink, Card, PageHeader, ProgressBar } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getCurriculumForUser, type LessonView } from '@/services/curriculum.service'
import { userRepo } from '@/repositories/user.repo'

export const metadata: Metadata = { title: 'Curriculum' }

const STATE_LABEL: Record<LessonView['state'], string> = {
  LOCKED: 'Locked',
  AVAILABLE: 'Up next',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Complete',
}

function StateBadge({ state, label }: { state: LessonView['state']; label?: string }) {
  const tone =
    state === 'COMPLETED' ? 'bg-ok-soft text-ok' : state === 'LOCKED' ? 'bg-surface-2 text-ink-3' : 'bg-accent-soft text-accent'
  return <span className={`shrink-0 rounded px-2 py-0.5 text-xs font-medium ${tone}`}>{label ?? STATE_LABEL[state]}</span>
}

export default async function CurriculumPage() {
  const user = await requireUser()
  const [{ stages, overallPercent }, prefs] = await Promise.all([getCurriculumForUser(user.id), userRepo.getSettings(user.id)])
  const placed = !!prefs?.profile?.placedAt

  return (
    <>
      <PageHeader
        title="Curriculum"
        subtitle="Six stages from absolute beginner to B2. Each lesson unlocks when you pass the one before it, and each module ends with an assessment."
      />
      <div className="mb-8 max-w-md">
        <ProgressBar value={overallPercent} label="Overall curriculum progress" />
        <p className="mt-1 text-xs text-ink-3">{overallPercent}% of published lessons complete</p>
      </div>

      {!placed && (
        <Card className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-sm text-ink-2">
              <strong className="text-ink">Already know some French?</strong> A short placement test estimates where you should start. Complete
              beginners can skip it.
            </p>
            <ButtonLink href="/placement" tone="secondary">Take the placement test</ButtonLink>
          </div>
        </Card>
      )}

      <div className="space-y-8">
        {stages.map((stage) => (
          <section key={stage.code} aria-labelledby={`stage-${stage.code}`}>
            <div className="mb-3 flex items-baseline gap-3">
              <h2 id={`stage-${stage.code}`} className="text-xl font-semibold">
                {stage.code} <span className="font-normal text-ink-2">· {stage.title}</span>
              </h2>
              <span className="text-sm text-ink-3">{stage.percent}%</span>
            </div>
            <p className="mb-4 text-sm text-ink-2">{stage.description}</p>
            <div className="grid gap-4 md:grid-cols-2">
              {stage.modules.map((mod) => (
                <Card key={mod.id}>
                  <h3 className="font-semibold">{mod.title}</h3>
                  <p className="mt-1 text-sm text-ink-2">{mod.objective}</p>
                  {mod.lessons.length === 0 ? (
                    <p className="mt-3 rounded-lg bg-surface-2 px-3 py-2 text-sm text-ink-3">Lessons for this module are in preparation.</p>
                  ) : (
                    <ol className="mt-3 space-y-1.5">
                      {mod.lessons.map((l) => (
                        <li key={l.id} id={l.slug} className="flex items-center justify-between gap-3 text-sm">
                          {l.state === 'LOCKED' ? (
                            <span className="text-ink-3">{l.title}</span>
                          ) : (
                            <Link href={`/learn/${l.slug}`} className="underline-offset-2 hover:underline">{l.title}</Link>
                          )}
                          <StateBadge state={l.state} />
                        </li>
                      ))}
                    </ol>
                  )}
                  {mod.assessment && (
                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 text-sm">
                      {mod.assessment.state === 'LOCKED' ? (
                        <span className="text-ink-3">Module assessment</span>
                      ) : (
                        <Link href={`/assessment/${mod.id}`} className="font-medium text-accent underline-offset-2 hover:underline">Module assessment</Link>
                      )}
                      <StateBadge
                        state={mod.assessment.state}
                        label={mod.assessment.state === 'COMPLETED' ? 'Mastered' : mod.assessment.bestScore > 0 ? `Best ${mod.assessment.bestScore}%` : undefined}
                      />
                    </div>
                  )}
                </Card>
              ))}
            </div>
            {stage.exam && (
              <Card className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{stage.code} stage exam</h3>
                    <p className="text-sm text-ink-2">A mixed exam on the whole stage. Pass it to open the next stage.</p>
                  </div>
                  {stage.exam.state === 'LOCKED' ? (
                    <StateBadge state="LOCKED" label="Locked" />
                  ) : (
                    <div className="flex items-center gap-3">
                      <StateBadge state={stage.exam.state} label={stage.exam.state === 'COMPLETED' ? `Passed ${stage.exam.bestScore}%` : undefined} />
                      <ButtonLink href={`/exam/${stage.code}`} tone="secondary">{stage.exam.state === 'COMPLETED' ? 'Retake' : 'Start exam'}</ButtonLink>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
