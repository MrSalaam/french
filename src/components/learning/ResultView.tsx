'use client'

import Link from 'next/link'
import { Button, ButtonLink, Card } from '@/components/ui/primitives'
import type { AnswerMap, AttemptResult } from '@/hooks/useAttempt'
import type { PublicQuestion } from '@/services/attempt-grading'

interface Props {
  result: AttemptResult
  questions: PublicQuestion[]
  answers: AnswerMap
  placement?: boolean
  /** TCF-style lab (listening | reading): shows an estimated level instead of pass/fail. */
  lab?: string
  onRetry: () => void
}

export function ResultView({ result, questions, answers, placement, lab, onRetry }: Props) {
  const resultFor = new Map(result.results.map((r) => [r.questionId, r]))

  return (
    <div className="space-y-5">
      <Card>
        <p className="text-xs font-medium uppercase tracking-wide text-ink-3">Your result</p>
        <p className="mt-1 font-display text-4xl font-semibold tabular-nums">{result.scorePercent}%</p>
        {lab ? (
          <div className="mt-2 space-y-3 text-sm text-ink-2">
            <p>
              Estimated working level in {lab}: <strong className="text-base text-ink">{result.estimatedLevel}</strong>
            </p>
            <p>
              This is a rough platform estimate from ten questions. It is not a TCF score, a CEFR certificate or an NCLC level, and the real
              test is longer (39 questions) and scored differently.
            </p>
            {result.tally && (
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {Object.entries(result.tally).map(([lvl, t]) => (
                  <li key={lvl}>
                    <span className="font-medium text-ink">{lvl}</span> {t.correct}/{t.total}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : placement ? (
          <div className="mt-2 space-y-2 text-sm text-ink-2">
            <p>
              Estimated starting stage: <strong>{result.estimatedStageCode}</strong>. This is a platform estimate from a short test, not a CEFR
              certificate or a TCF/NCLC result.
            </p>
            {result.capped && (
              <p className="rounded-lg bg-warn-soft px-3 py-2 text-ink">
                Lessons for {result.estimatedStageCode} are still being written, so you start at <strong>{result.appliedStageCode}</strong> for now.
              </p>
            )}
            {result.tally && (
              <ul className="flex flex-wrap gap-x-4">
                {Object.entries(result.tally).map(([lvl, t]) => <li key={lvl}>{lvl}: {t.correct}/{t.total}</li>)}
              </ul>
            )}
          </div>
        ) : (
          <p className={`mt-2 text-sm font-medium ${result.passed ? 'text-ok' : 'text-danger'}`}>
            {result.passed ? `Passed — you reached the ${result.passPercent}% mastery requirement.` : `Not yet — you need ${result.passPercent}% to move on. Review the explanations below and try again.`}
          </p>
        )}
        {result.sections && (
          <div className="mt-4">
            <p className="text-sm font-medium">Your result by module</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {result.sections.map((s) => (
                <li key={s.moduleId} className="flex items-center justify-between gap-3">
                  <span className={s.weak ? 'font-medium text-danger' : ''}>{s.title}</span>
                  <span className={`shrink-0 tabular-nums ${s.weak ? 'text-danger' : 'text-ink-2'}`}>{s.correct}/{s.total}{s.weak ? ' — revisit this module' : ''}</span>
                </li>
              ))}
            </ul>
            {result.failedBecause === 'weak-section' && (
              <p className="mt-3 rounded-lg bg-warn-soft px-3 py-2 text-sm">Your overall score was high enough, but one module is below the 50% floor. Revisit it, then retake the exam — every module has to be understood before you move on.</p>
            )}
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          {result.passed && result.next && <ButtonLink href={result.next.href}>Continue: {result.next.title}</ButtonLink>}
          {lab ? (
            <>
              <Button onClick={onRetry}>Another set</Button>
              <Link href="/practice" className="self-center text-sm text-ink-2 underline underline-offset-2">Back to practice</Link>
            </>
          ) : (
            <>
              {placement ? <ButtonLink href="/curriculum">Go to course map</ButtonLink> : <Button tone={result.passed ? 'secondary' : 'primary'} onClick={onRetry}>Try again</Button>}
              {!placement && <Link href="/curriculum" className="self-center text-sm text-ink-2 underline underline-offset-2">Back to course map</Link>}
            </>
          )}
        </div>
      </Card>

      <h2 className="text-lg font-semibold">Review</h2>
      <ol className="space-y-3">
        {questions.map((q, i) => {
          const r = resultFor.get(q.id)
          if (!r) return null
          const given = answers[q.id]
          const givenText = q.type === 'MCQ' ? q.options.find((o) => o.id === given?.optionId)?.text : given?.text
          const rightText = q.type === 'MCQ' ? q.options.find((o) => o.id === r.correctOptionId)?.text : r.correctAnswer
          return (
            <li key={q.id}>
              <Card className={r.correct ? 'border-ok/40' : 'border-danger/40'}>
                <p className="text-sm text-ink-3">{i + 1}. {r.correct ? 'Correct' : r.answered ? 'Incorrect' : 'Not answered'}</p>
                {q.context && <p lang="fr" className="mt-2 whitespace-pre-line rounded bg-surface-2 px-3 py-2 text-sm text-ink-2">{q.context}</p>}
                {q.audioText && (
                  <p lang="fr" className="mt-2 rounded bg-surface-2 px-3 py-2 text-sm text-ink-2">
                    <span className="font-medium text-ink">Transcript: </span>
                    {q.audioText}
                  </p>
                )}
                <p className="mt-1 font-medium">{q.prompt}</p>
                {!r.correct && <p className="mt-2 text-sm">Your answer: <span lang="fr" className="text-danger">{givenText || '—'}</span></p>}
                <p className="text-sm">Correct answer: <span lang="fr" className="font-medium text-ok">{rightText}</span></p>
                <p className="mt-2 text-sm text-ink-2">{r.feedback}</p>
              </Card>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
