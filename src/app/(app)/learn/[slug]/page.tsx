import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { AttemptRunner } from '@/components/learning/AttemptRunner'
import { LessonBlocks } from '@/components/learning/LessonBlocks'
import { Card } from '@/components/ui/primitives'
import { HttpError } from '@/lib/http'
import { requireUser } from '@/lib/auth/session'
import { getLessonForUser } from '@/services/lesson.service'

export async function generateMetadata(props: PageProps<'/learn/[slug]'>) {
  const { slug } = await props.params
  return { title: slug.replace(/^a11-/, '').replace(/-/g, ' ') }
}

export default async function LessonPage(props: PageProps<'/learn/[slug]'>) {
  const user = await requireUser()
  const { slug } = await props.params

  let lesson
  try {
    lesson = await getLessonForUser(user.id, slug)
  } catch (e) {
    if (e instanceof HttpError && e.status === 404) notFound()
    if (e instanceof HttpError && e.status === 403) redirect('/curriculum')
    throw e
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/curriculum" className="text-sm text-ink-2 underline underline-offset-2">← Curriculum</Link>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-3">
        {lesson.stageCode} · {lesson.moduleTitle} · about {lesson.minutes} min
      </p>
      <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{lesson.title}</h1>
      <p className="mt-2 text-ink-2"><strong className="font-medium text-ink">By the end of this lesson:</strong> {lesson.objective}</p>

      <div className="mt-8">
        {lesson.blocks.length > 0 ? (
          <LessonBlocks blocks={lesson.blocks} />
        ) : (
          <Card><p className="text-sm text-ink-2">This lesson has no teaching notes. Use the practice below to review the topic.</p></Card>
        )}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Practice</h2>
      <AttemptRunner
        startUrl="/api/practice/start"
        submitBase="/api/practice"
        startBody={{ lessonSlug: slug }}
        startLabel={lesson.bestScore > 0 ? 'Practise again' : 'Start practice'}
        intro={`Answer every question, then submit to see your score and explanations. You need ${lesson.passPercent}% to unlock the next lesson.${lesson.bestScore > 0 ? ` Your best so far: ${lesson.bestScore}%.` : ''}`}
      />
    </article>
  )
}
