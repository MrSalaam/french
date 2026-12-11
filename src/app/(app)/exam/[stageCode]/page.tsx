import Link from 'next/link'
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
    <article className="mx-auto max-w-3xl">
      <Link href="/curriculum" className="text-sm text-ink-2 underline underline-offset-2">← Curriculum</Link>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-3">Stage exam</p>
      <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{stage.code} · {stage.title}</h1>
      <p className="mb-8 mt-2 text-ink-2">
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
