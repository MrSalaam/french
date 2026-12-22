import { notFound } from 'next/navigation'
import { SpeakingPractice } from '@/components/learning/SpeakingPractice'
import { BackLink, Chip } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { feedbackService } from '@/services/feedback.service'

export default async function SpeakingTaskPage(props: PageProps<'/speaking/[promptId]'>) {
  await requireUser()
  const { promptId } = await props.params
  const prompt = feedbackService.speakingPrompts().find((p) => p.id === promptId)
  if (!prompt) notFound()
  return (
    <div className="max-w-3xl">
      <BackLink href="/speaking">All speaking tasks</BackLink>
      <div className="mt-4 flex items-center gap-3"><Chip tone="accent">{prompt.level}</Chip></div>
      <h1 className="font-chunk mt-2 text-4xl sm:text-5xl">{prompt.title}</h1>
      <p className="mt-3 text-lg text-ink-2">{prompt.task}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {prompt.tips.map((t) => (
          <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-sm text-ink-2">{t}</li>
        ))}
      </ul>
      <div className="mt-8"><SpeakingPractice promptId={prompt.id} min={prompt.min} max={prompt.max} /></div>
    </div>
  )
}
