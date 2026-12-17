import { BackLink, Chip } from '@/components/ui/primitives'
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
    <article className="max-w-2xl">
      <BackLink href="/curriculum">Course map</BackLink>
      <div className="mt-5"><Chip tone="accent">Module assessment</Chip></div>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{mod.title}</h1>
      <p className="mb-8 mt-3 max-w-[60ch] font-serif text-lg leading-8">{mod.objective}</p>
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
