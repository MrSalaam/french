'use client'

import { useMemo } from 'react'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { useAttempt } from '@/hooks/useAttempt'
import { QuestionView } from './QuestionView'
import { ResultView } from './ResultView'

interface Props {
  startUrl: string
  submitBase: string
  startBody: unknown
  startLabel: string
  intro?: string
  placement?: boolean
  drill?: { backHref: string; backLabel: string }
}

/** Start → answer one question at a time → submit for server grading → review. */
export function AttemptRunner({ startUrl, submitBase, startBody, startLabel, intro, placement, drill }: Props) {
  const body = useMemo(() => startBody, [startBody])
  const a = useAttempt(startUrl, submitBase, body)

  if (a.phase === 'idle' || a.phase === 'loading' || a.phase === 'error') {
    return (
      <Card>
        {intro && <p className="mb-4 text-ink-2">{intro}</p>}
        {a.error && <p role="alert" className="mb-4 rounded-lg bg-warn-soft px-3 py-2 text-sm text-danger">{a.error}</p>}
        <Button onClick={a.start} disabled={a.phase === 'loading'}>{a.phase === 'loading' ? 'Preparing…' : a.error ? 'Try again' : startLabel}</Button>
      </Card>
    )
  }

  if (a.phase === 'done' && a.result) {
    return <ResultView result={a.result} questions={a.questions} answers={a.answers} placement={placement} drill={drill} onRetry={a.start} />
  }

  const q = a.questions[a.index]
  const last = a.index === a.questions.length - 1
  const answered = (id: string) => {
    const v = a.answers[id]
    return !!(v?.optionId || v?.text?.trim())
  }
  const unanswered = a.questions.filter((x) => !answered(x.id)).length

  return (
    <Card>
      <div className="mb-6">
        <p className="mb-2 text-sm font-medium text-ink-3">Question {a.index + 1} of {a.questions.length}</p>
        <ProgressBar value={((a.index + 1) / a.questions.length) * 100} label="Progress through this set" />
      </div>
      <QuestionView key={q.id} q={q} value={a.answers[q.id]} onChange={(v) => a.setAnswer(q.id, v)} />
      {a.error && <p role="alert" className="mt-4 text-sm text-danger">{a.error}</p>}
      <div className="mt-6 flex items-center justify-between gap-3">
        <Button tone="secondary" disabled={a.index === 0} onClick={() => a.setIndex(a.index - 1)}>Back</Button>
        {last ? (
          <Button onClick={a.submit} disabled={a.phase === 'submitting'}>
            {a.phase === 'submitting' ? 'Marking…' : unanswered ? `Submit (${unanswered} unanswered)` : 'Submit'}
          </Button>
        ) : (
          <Button onClick={() => a.setIndex(a.index + 1)}>Next</Button>
        )}
      </div>
    </Card>
  )
}
