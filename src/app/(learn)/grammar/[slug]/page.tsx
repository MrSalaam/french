import { notFound } from 'next/navigation'
import { AttemptRunner } from '@/components/learning/AttemptRunner'
import { LessonBlocks } from '@/components/learning/LessonBlocks'
import { BackLink, Card, Chip } from '@/components/ui/primitives'
import { HttpError } from '@/lib/http'
import { requireUser } from '@/lib/auth/session'
import { grammarService } from '@/services/grammar.service'

export async function generateMetadata(props: PageProps<'/grammar/[slug]'>) {
  const { slug } = await props.params
  return { title: `Grammar: ${slug.replace(/^[a-z0-9]+-/, '').replace(/-/g, ' ')}` }
}

export default async function GrammarTopicPage(props: PageProps<'/grammar/[slug]'>) {
  await requireUser()
  const { slug } = await props.params
  let topic
  try {
    topic = await grammarService.get(slug)
  } catch (e) {
    if (e instanceof HttpError && e.status === 404) notFound()
    throw e
  }

  return (
    <article className="max-w-2xl">
      <BackLink href="/grammar">Grammar</BackLink>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Chip tone="accent">{topic.stageCode}</Chip>
        <span className="text-sm text-ink-3">{topic.moduleTitle}</span>
      </div>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{topic.title}</h1>
      <p className="mt-3 max-w-[60ch] font-serif text-lg leading-8">{topic.objective}</p>
      <div className="mt-8">
        {topic.blocks.length > 0 ? <LessonBlocks blocks={topic.blocks} /> : <Card><p className="text-sm text-ink-2">No notes for this topic yet.</p></Card>}
      </div>
      <section aria-labelledby="drill" className="mt-14 border-t-2 border-danger/60 pt-8">
        <h2 id="drill" className="mb-4 text-2xl font-semibold">Practise this topic</h2>
        <AttemptRunner
          startUrl="/api/drills/start"
          submitBase="/api/assessments"
          startBody={{ lessonSlug: topic.slug }}
          startLabel="Start a round"
          intro="Eight questions on this topic, with an explanation for every answer. This practice never affects your course progress."
          drill={{ backHref: `/grammar/${topic.slug}`, backLabel: 'Back to the notes' }}
        />
      </section>
    </article>
  )
}
