import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { AttemptRunner } from '@/components/learning/AttemptRunner'
import { requireUser } from '@/lib/auth/session'
import { getCurriculumForUser } from '@/services/curriculum.service'

export const metadata = { title: 'Module assessment' }

export default async function AssessmentPage(props: PageProps<'/assessment/[moduleId]'>) {
  const user = await requireUser()
  const { moduleId } = await props.params
  const { stages, masteryThreshold } = await getCurriculumForUser(user.id)
  const mod = stages.flatMap((s) => s.modules).find((m) => m.id === moduleId)
  if (!mod?.assessment) notFound()
  if (mod.assessment.state === 'LOCKED') redirect('/curriculum')

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/curriculum" className="text-sm text-ink-2 underline underline-offset-2">← Curriculum</Link>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-3">Module assessment</p>
      <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{mod.title}</h1>
      <p className="mb-8 mt-2 text-ink-2">{mod.objective}</p>
      <AttemptRunner
        startUrl="/api/assessments/start"
        submitBase="/api/assessments"
        startBody={{ moduleId }}
        startLabel="Start assessment"
        intro={`${mod.assessment.questionCount} questions covering the whole module. You need ${masteryThreshold}% to master it and unlock the next module.${mod.assessment.bestScore > 0 ? ` Your best so far: ${mod.assessment.bestScore}%.` : ''}`}
      />
    </article>
  )
}
