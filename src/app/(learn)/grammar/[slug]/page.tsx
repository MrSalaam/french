import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LessonBlocks } from '@/components/learning/LessonBlocks'
import { ButtonLink, Card } from '@/components/ui/primitives'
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
    <article className="mx-auto max-w-3xl">
      <Link href="/grammar" className="text-sm text-ink-2 underline underline-offset-2">← Grammar</Link>
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-3">{topic.stageCode} · {topic.moduleTitle}</p>
      <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{topic.title}</h1>
      <p className="mt-2 text-ink-2">{topic.objective}</p>
      <div className="mt-8">
        {topic.blocks.length > 0 ? <LessonBlocks blocks={topic.blocks} /> : <Card><p className="text-sm text-ink-2">No notes for this topic yet.</p></Card>}
      </div>
      <div className="mt-10">
        <ButtonLink href={`/learn/${topic.slug}`} tone="secondary">Practise this topic in the course</ButtonLink>
        <p className="mt-2 text-xs text-ink-3">The practice opens once you have reached this lesson.</p>
      </div>
    </article>
  )
}
