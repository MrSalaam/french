import { LabRunner } from '@/components/learning/LabRunner'
import { LAB_SECONDS } from '@/domain/lab'
import { requireUser } from '@/lib/auth/session'
import { labService } from '@/services/lab.service'

const COPY = {
  listening: {
    title: 'Listening lab',
    lead: 'Compréhension orale, TCF style: you hear a short recording, then answer a multiple-choice question in French.',
    real: 'On the real TCF Canada you answer 39 questions in 35 minutes, and each recording is played once.',
  },
  reading: {
    title: 'Reading lab',
    lead: 'Compréhension écrite, TCF style: you read a short text, then answer a multiple-choice question in French.',
    real: 'On the real TCF Canada you answer 39 questions in 60 minutes.',
  },
} as const

/** Shared page for the listening and reading labs: what it is, the real format, then the runner. */
export async function LabPage({ skill }: { skill: 'listening' | 'reading' }) {
  const user = await requireUser()
  const history = (await labService.history(user.id, skill)).map((h) => ({ ...h, at: h.at.toISOString() }))
  const c = COPY[skill]
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold sm:text-3xl">{c.title}</h1>
      <p className="mt-2 text-ink-2">{c.lead}</p>
      <p className="mt-2 text-sm text-ink-3">
        {c.real} A set here has 10 questions that get harder as you go (A1 to B2), and in exam conditions you have{' '}
        {Math.round(LAB_SECONDS[skill] / 60)} minutes. The questions are original, written for this course, so they are practice, not past papers.
      </p>
      <div className="mt-6">
        <LabRunner skill={skill} history={history} />
      </div>
    </div>
  )
}
