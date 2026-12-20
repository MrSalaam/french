import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ButtonLink, Chip, PageHeader, ProgressBar } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getCurriculumForUser, type LessonView, type ModuleView, type StageView } from '@/services/curriculum.service'
import { userRepo } from '@/repositories/user.repo'

export const metadata: Metadata = { title: 'Course map' }

type State = LessonView['state']

const open = (s: State) => s === 'AVAILABLE' || s === 'IN_PROGRESS'

/** A lesson's state at a glance: done, your turn, or not yet. */
function StatusMark({ state }: { state: State }) {
  if (state === 'COMPLETED')
    return (
      <span aria-label="Complete" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ok text-white">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
      </span>
    )
  if (open(state))
    return (
      <span aria-label={state === 'IN_PROGRESS' ? 'In progress' : 'Up next'} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[3px] border-accent bg-surface">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
      </span>
    )
  return (
    <span aria-label="Locked" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink-3">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
    </span>
  )
}

function Chevron({ group }: { group: 'stage' | 'mod' }) {
  // Named groups: a module's chevron must follow the module, not the stage that contains it.
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 text-ink-3 transition-transform ${group === 'stage' ? 'group-open/stage:rotate-180' : 'group-open/mod:rotate-180'}`}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function Row({ state, href, children, aside }: { state: State; href?: string; children: ReactNode; aside?: ReactNode }) {
  const body = (
    <>
      <StatusMark state={state} />
      <span className={`min-w-0 flex-1 ${state === 'LOCKED' ? 'text-ink-3' : ''} ${open(state) ? 'font-semibold' : ''}`}>{children}</span>
      {aside}
    </>
  )
  const cls = 'flex min-h-12 items-center gap-3 rounded-2xl px-3 py-2'
  return href && state !== 'LOCKED' ? (
    <Link href={href} className={`${cls} hover:bg-surface-2`}>{body}</Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

function ModuleBlock({ mod, defaultOpen }: { mod: ModuleView; defaultOpen: boolean }) {
  const done = mod.lessons.filter((l) => l.state === 'COMPLETED').length
  const empty = mod.lessons.length === 0
  return (
    <details open={defaultOpen} className="group/mod">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 marker:hidden hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold">{mod.title}</h3>
          <p className="text-sm text-ink-3">{empty ? 'Lessons are being written' : `${done} of ${mod.lessons.length} lessons complete`}</p>
        </div>
        <Chevron group="mod" />
      </summary>
      <div className="px-2 pb-4">
        {empty ? (
          <p className="mx-2 rounded-xl bg-surface-2 px-4 py-3 text-sm text-ink-2">{mod.objective}</p>
        ) : (
          <>
            <p className="px-3 pb-2 text-sm text-ink-2">{mod.objective}</p>
            <ol>
              {mod.lessons.map((l) => (
                <li key={l.id} id={l.slug}>
                  <Row state={l.state} href={`/learn/${l.slug}`} aside={<span className="shrink-0 text-xs text-ink-3">{l.minutes} min</span>}>
                    {l.title}
                  </Row>
                </li>
              ))}
              {mod.assessment && (
                <li className="mt-1 border-t border-line pt-1">
                  <Row
                    state={mod.assessment.state}
                    href={`/assessment/${mod.id}`}
                    aside={
                      mod.assessment.state === 'COMPLETED' ? <Chip tone="ok">Mastered</Chip> : mod.assessment.bestScore > 0 ? <Chip>Best {mod.assessment.bestScore}%</Chip> : undefined
                    }
                  >
                    Module assessment
                  </Row>
                </li>
              )}
            </ol>
          </>
        )}
      </div>
    </details>
  )
}

function StageBlock({ stage, defaultOpen, currentModuleId }: { stage: StageView; defaultOpen: boolean; currentModuleId: string | null }) {
  const lessons = stage.modules.flatMap((m) => m.lessons)
  const done = lessons.filter((l) => l.state === 'COMPLETED').length
  return (
    <details open={defaultOpen} id={`stage-${stage.code}`} className="group/stage overflow-hidden rounded-2xl border border-line bg-surface">
      <summary className="flex cursor-pointer list-none items-center gap-4 p-5 marker:hidden hover:bg-surface-2 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent font-display text-2xl font-extrabold text-accent-ink sm:h-16 sm:w-20 sm:text-3xl">{stage.code}</span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold sm:text-xl">{stage.title}</h2>
          <div className="mt-2 flex items-center gap-3">
            <div className="max-w-48 flex-1">
              <ProgressBar value={stage.percent} label={`${stage.code} progress`} />
            </div>
            <span className="text-sm text-ink-3">{lessons.length ? `${done} of ${lessons.length}` : 'Coming soon'}</span>
          </div>
        </div>
        <Chevron group="stage" />
      </summary>
      <div className="border-t border-line">
        <p className="px-5 pb-1 pt-4 text-ink-2 sm:px-6">{stage.description}</p>
        <div className="divide-y divide-line">
          {stage.modules.map((m) => (
            <ModuleBlock key={m.id} mod={m} defaultOpen={m.id === currentModuleId} />
          ))}
        </div>
        {stage.exam && (
          <div className="border-t border-line bg-surface-2/60 px-2 py-2">
            <Row
              state={stage.exam.state}
              href={`/exam/${stage.code}`}
              aside={stage.exam.state === 'COMPLETED' ? <Chip tone="ok">Passed {stage.exam.bestScore}%</Chip> : undefined}
            >
              <span className="block">{stage.code} stage exam</span>
              <span className="block text-sm font-normal text-ink-3">A mixed exam on the whole stage. Pass it to open the next stage.</span>
            </Row>
          </div>
        )}
      </div>
    </details>
  )
}

export default async function CurriculumPage() {
  const user = await requireUser()
  const [{ stages, overallPercent }, prefs] = await Promise.all([getCurriculumForUser(user.id), userRepo.getSettings(user.id)])
  const placed = !!prefs?.profile?.placedAt

  // Open the stage and module you are working in, so the map starts where you are.
  const currentStage = stages.find((s) => s.modules.some((m) => m.lessons.some((l) => open(l.state)) || (m.assessment && open(m.assessment.state))) || (s.exam && open(s.exam.state)))
  const currentModule = currentStage?.modules.find((m) => m.lessons.some((l) => open(l.state)) || (m.assessment && open(m.assessment.state))) ?? null

  return (
    <>
      <PageHeader title="Course map" subtitle="Six stages from absolute beginner to B2. Each lesson unlocks when you pass the one before it, and each module ends with an assessment." />
      <div className="mb-8 flex max-w-md items-center gap-4">
        <div className="flex-1">
          <ProgressBar value={overallPercent} label="Overall curriculum progress" />
        </div>
        <p className="text-sm text-ink-2">{overallPercent}% complete</p>
      </div>

      {!placed && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5">
          <p className="max-w-lg text-ink-2">
            <span className="marker font-semibold text-ink">Already know some French?</span> A short placement test finds where you should start. Complete beginners can skip it.
          </p>
          <ButtonLink href="/placement" tone="secondary">Take the placement test</ButtonLink>
        </div>
      )}

      <div className="space-y-4">
        {stages.map((stage) => (
          <StageBlock key={stage.code} stage={stage} defaultOpen={stage.code === currentStage?.code} currentModuleId={currentModule?.id ?? null} />
        ))}
      </div>
    </>
  )
}
