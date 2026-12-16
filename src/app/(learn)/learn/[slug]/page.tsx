import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { AttemptRunner } from '@/components/learning/AttemptRunner'
import { LessonBlocks } from '@/components/learning/LessonBlocks'
import { Card, Chip } from '@/components/ui/primitives'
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
    <article className="max-w-2xl">
      <Link href="/curriculum" className="inline-flex items-center gap-1 text-sm font-medium text-ink-2 hover:text-ink">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        Course map
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Chip tone="accent">{lesson.stageCode}</Chip>
        <span className="text-sm text-ink-3">{lesson.moduleTitle}</span>
        <Chip>{lesson.minutes} min</Chip>
      </div>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{lesson.title}</h1>
      <p className="mt-4 max-w-[60ch] font-serif text-lg leading-8">
        <span className="marker font-semibold">By the end of this lesson</span> you will be able to {lesson.objective.charAt(0).toLowerCase() + lesson.objective.slice(1)}
      </p>

      <div className="mt-10">
        {lesson.blocks.length > 0 ? (
          <LessonBlocks blocks={lesson.blocks} />
        ) : (
          <Card><p className="text-ink-2">This lesson has no teaching notes. Use the practice below to review the topic.</p></Card>
        )}
      </div>

      <section aria-labelledby="practice" className="mt-14 border-t-2 border-danger/60 pt-8">
        <h2 id="practice" className="mb-4 text-2xl font-semibold">Practice</h2>
        <AttemptRunner
          startUrl="/api/practice/start"
          submitBase="/api/practice"
          startBody={{ lessonSlug: slug }}
          startLabel={lesson.bestScore > 0 ? 'Practise again' : 'Start practice'}
          intro={`Answer every question, then submit to see your score and explanations. You need ${lesson.passPercent}% to unlock the next lesson.${lesson.bestScore > 0 ? ` Your best so far: ${lesson.bestScore}%.` : ''}`}
        />
      </section>
    </article>
  )
}
