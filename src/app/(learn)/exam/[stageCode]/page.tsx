import { BackLink, Chip } from '@/components/ui/primitives'
import { notFound, redirect } from 'next/navigation'
import { AttemptRunner } from '@/components/learning/AttemptRunner'
import { requireUser } from '@/lib/auth/session'
import { getCurriculumForUser } from '@/services/curriculum.service'

export const metadata = { title: 'Stage exam' }

export default async function StageExamPage(props: PageProps<'/exam/[stageCode]'>) {
  const user = await requireUser()
  const { stageCode } = await props.params
  const { stages, masteryThreshold } = await getCurriculumForUser(user.id)
  const stage = stages.find((s) => s.code === stageCode)
  if (!stage?.exam) notFound()
  if (stage.exam.state === 'LOCKED') redirect('/curriculum')

  return (
    <article className="max-w-2xl">
      <BackLink href="/curriculum">Course map</BackLink>
      <div className="mt-5"><Chip tone="accent">Stage exam</Chip></div>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{stage.code}, {stage.title}</h1>
      <p className="mb-8 mt-3 max-w-[60ch] font-serif text-lg leading-8">
        A mixed exam covering every module of this stage. To move on you need {masteryThreshold}% overall <strong>and</strong> at least 50% in
        each module, so one strong area cannot hide a weak one. Your result shows which modules to revisit.
      </p>
      <AttemptRunner
        startUrl="/api/assessments/start"
        submitBase="/api/assessments"
        startBody={{ stageCode }}
        startLabel="Start stage exam"
        intro={`About ${stage.exam.questionCount} questions. Take your time and answer without looking at the lessons.${stage.exam.bestScore > 0 ? ` Your best passing score: ${stage.exam.bestScore}%.` : ''}`}
      />
    </article>
  )
}
