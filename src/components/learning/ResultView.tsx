'use client'

import Link from 'next/link'
import { Button, ButtonLink, Card, Chip, ProgressRing } from '@/components/ui/primitives'
import type { AnswerMap, AttemptResult } from '@/hooks/useAttempt'
import type { PublicQuestion } from '@/services/attempt-grading'

interface Props {
  result: AttemptResult
  questions: PublicQuestion[]
  answers: AnswerMap
  placement?: boolean
  /** TCF-style lab (listening | reading): shows an estimated level instead of pass/fail. */
  lab?: string
  /** Free grammar practice: a friendly score, no pass or fail, and a way back to the topic notes. */
  drill?: { backHref: string; backLabel: string }
  onRetry: () => void
}

export function ResultView({ result, questions, answers, placement, lab, drill, onRetry }: Props) {
  const resultFor = new Map(result.results.map((r) => [r.questionId, r]))
  const good = lab || placement ? true : drill ? result.scorePercent >= 50 : !!result.passed

  const heading = drill ? (result.scorePercent >= 80 ? 'Solid' : result.scorePercent >= 50 ? 'Getting there' : 'Keep practising') : lab ? `Estimated level: ${result.estimatedLevel}` : placement ? `Start at ${result.appliedStageCode ?? result.estimatedStageCode}` : result.passed ? 'Passed' : 'Not yet'

  return (
    <div className="space-y-6">
      <Card className={`border-l-[6px] ${good ? 'border-l-accent' : 'border-l-danger'}`}>
        <div className="grid grid-cols-[1fr_auto] items-start gap-5">
          <div className="min-w-0">
            <h2 className={`text-3xl font-semibold sm:text-4xl ${good ? '' : 'text-danger'}`}>{heading}</h2>
            {drill ? (
              <p className="mt-3 text-ink-2">
                You got {result.correct ?? Math.round((result.scorePercent / 100) * questions.length)} of {result.total ?? questions.length} right. This practice does not affect your course progress, so use it as often as you like.
              </p>
            ) : lab ? (
              <div className="mt-3 space-y-3 text-ink-2">
                <p>
                  This is a rough platform estimate from {result.total ?? questions.length} {lab} questions. It is not a TCF score, a CEFR certificate or an NCLC level. The real test
                  has 39 questions and is scored differently, so use this to see where to work, not as a prediction.
                </p>
                {result.tally && (
                  <ul className="flex flex-wrap gap-2">
                    {Object.entries(result.tally).map(([lvl, t]) => (
                      <li key={lvl}>
                        <Chip tone={t.total > 0 && t.correct === t.total ? 'ok' : 'plain'}>
                          {lvl} {t.correct}/{t.total}
                        </Chip>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : placement ? (
              <div className="mt-3 space-y-3 text-ink-2">
                <p>
                  The test suggests stage <strong className="text-ink">{result.estimatedStageCode}</strong>. This is a platform estimate from a short test, not a CEFR
                  certificate or a TCF or NCLC result.
                </p>
                {result.capped && (
                  <p className="rounded-xl bg-warn-soft px-4 py-3 text-ink">
                    Lessons for {result.estimatedStageCode} are still being written, so you start at <strong>{result.appliedStageCode}</strong> for now.
                  </p>
                )}
                {result.tally && (
                  <ul className="flex flex-wrap gap-2">
                    {Object.entries(result.tally).map(([lvl, t]) => (
                      <li key={lvl}><Chip>{lvl} {t.correct}/{t.total}</Chip></li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <p className={`mt-3 ${result.passed ? 'text-ok' : 'text-ink-2'}`}>
                {result.passed
                  ? `You reached the ${result.passPercent}% you need to move on.`
                  : `You need ${result.passPercent}% to move on. Read the explanations below, then try again.`}
              </p>
            )}
          </div>
          <ProgressRing value={result.scorePercent} label="Your score" size={92}>
            <span className="text-2xl font-semibold tabular-nums">{result.scorePercent}%</span>
          </ProgressRing>
        </div>

        {result.sections && (
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="text-lg font-semibold">Your result by module</h3>
            <ul className="mt-3 space-y-2">
              {result.sections.map((s) => (
                <li key={s.moduleId} className="flex items-center justify-between gap-3">
                  <span className={s.weak ? 'font-semibold text-danger' : ''}>{s.title}</span>
                  <span className={`shrink-0 tabular-nums ${s.weak ? 'font-semibold text-danger' : 'text-ink-2'}`}>
                    {s.correct}/{s.total}
                    {s.weak ? ', revisit this module' : ''}
                  </span>
                </li>
              ))}
            </ul>
            {result.failedBecause === 'weak-section' && (
              <p className="mt-4 rounded-xl bg-warn-soft px-4 py-3">
                Your overall score was high enough, but one module is below the 50% floor. Revisit it, then retake the exam. Every module has to be understood before you move on.
              </p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {result.passed && result.next && <ButtonLink href={result.next.href}>Continue: {result.next.title}</ButtonLink>}
          {drill ? (
            <>
              <Button onClick={onRetry}>Another round</Button>
              <Link href={drill.backHref} className="px-2 py-2 font-medium text-ink-2 underline underline-offset-4 hover:text-ink">{drill.backLabel}</Link>
            </>
          ) : lab ? (
            <>
              <Button onClick={onRetry}>Another set</Button>
              <Link href="/practice" className="px-2 py-2 font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Back to practice</Link>
            </>
          ) : (
            <>
              {placement ? <ButtonLink href="/curriculum">Go to the course map</ButtonLink> : <Button tone={result.passed ? 'secondary' : 'primary'} onClick={onRetry}>Try again</Button>}
              {!placement && <Link href="/curriculum" className="px-2 py-2 font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Back to the course map</Link>}
            </>
          )}
        </div>
      </Card>

      <section aria-labelledby="review">
        <h2 id="review" className="mb-4 text-2xl font-semibold">Review</h2>
        <ol className="space-y-4">
          {questions.map((q, i) => {
            const r = resultFor.get(q.id)
            if (!r) return null
            const given = answers[q.id]
            const givenText = q.type === 'MCQ' ? q.options.find((o) => o.id === given?.optionId)?.text : given?.text
            const rightText = q.type === 'MCQ' ? q.options.find((o) => o.id === r.correctOptionId)?.text : r.correctAnswer
            return (
              <li key={q.id}>
                <div className={`rounded-2xl border border-line border-l-[6px] bg-surface p-5 sm:p-6 ${r.correct ? 'border-l-ok' : 'border-l-danger'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-ink-3">Question {i + 1}</span>
                    <Chip tone={r.correct ? 'ok' : 'danger'}>{r.correct ? 'Correct' : r.answered ? 'Incorrect' : 'Not answered'}</Chip>
                  </div>
                  {q.context && <p lang="fr" className="mt-3 whitespace-pre-line rounded-xl bg-surface-2 px-4 py-3 font-serif leading-7">{q.context}</p>}
                  {q.audioText && (
                    <p lang="fr" className="mt-3 rounded-xl bg-surface-2 px-4 py-3 font-serif leading-7">
                      <span className="font-sans font-semibold text-ink-2">Transcript. </span>
                      {q.audioText}
                    </p>
                  )}
                  <p className="mt-3 text-lg font-semibold leading-snug">{q.prompt}</p>
                  {!r.correct && (
                    <p className="mt-3 flex items-baseline gap-2">
                      <span className="text-sm text-ink-3">You wrote</span>
                      <span lang="fr" className="text-lg text-danger! line-through decoration-danger/70 decoration-2">{givenText || 'no answer'}</span>
                    </p>
                  )}
                  <p className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-sm text-ink-3">Answer</span>
                    <span lang="fr" className="text-lg font-semibold text-ok!">{rightText}</span>
                  </p>
                  <p className="mt-3 font-serif leading-7 text-ink-2">{r.feedback}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
