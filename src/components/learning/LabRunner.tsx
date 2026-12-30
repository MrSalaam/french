'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { useAttempt } from '@/hooks/useAttempt'
import { speak } from '@/lib/speech'
import { QuestionView } from './QuestionView'
import { ResultView } from './ResultView'

type Skill = 'listening' | 'reading'
type Mode = 'exam' | 'practice'
export interface LabHistoryItem {
  at: string
  scorePercent: number
  level: string | null
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** The recording for one question. In exam conditions it plays once, like the real test. */
function LabAudio({ text, once }: { text: string; once: boolean }) {
  // The parent gives each question its own instance (key), so every recording starts unplayed.
  const [status, setStatus] = useState<'idle' | 'playing' | 'played'>('idle')

  const locked = once && status !== 'idle'
  const label = status === 'playing' ? 'Playing…' : status === 'played' ? (once ? 'Recording played' : 'Play again') : 'Play the recording'
  return (
    <div className="mb-5 rounded-lg border border-line bg-surface-2 p-4">
      <Button disabled={locked} onClick={() => speak(text, 0.85, { onStart: () => setStatus('playing'), onEnd: () => setStatus('played') })}>
        {status === 'idle' ? '▶ ' : ''}
        {label}
      </Button>
      <p className="mt-2 text-xs text-ink-3">
        {once ? 'In exam conditions you hear each recording once. Listen, then choose your answer.' : 'Practice mode: you can replay the recording.'}
      </p>
    </div>
  )
}

export function LabRunner({ skill, history, mock = false }: { skill: Skill; history: LabHistoryItem[]; mock?: boolean }) {
  const [mode, setMode] = useState<Mode>('exam')
  const body = useMemo(() => ({ skill, ...(mock && { mock: true }) }), [skill, mock])
  const a = useAttempt('/api/labs/start', '/api/assessments', body)
  const exam = mock || mode === 'exam'

  // Countdown (exam conditions only), derived from when the set started. When it reaches zero the set is
  // submitted as it stands, like the real test collecting the paper.
  const [now, setNow] = useState(() => Date.now())
  const running = a.phase === 'running' && exam
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [running])
  const left =
    running && a.startedAt && a.timeLimitSeconds
      ? Math.min(a.timeLimitSeconds, Math.max(0, Math.ceil((a.startedAt + a.timeLimitSeconds * 1000 - now) / 1000)))
      : null
  // A mock exam is long: warn before the page is closed or reloaded and the answers are lost.
  useEffect(() => {
    if (!mock || a.phase !== 'running') return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [mock, a.phase])
  const submitted = useRef(false)
  useEffect(() => {
    submitted.current = false
  }, [a.startedAt])
  const expired = left === 0
  useEffect(() => {
    if (expired && !submitted.current) {
      submitted.current = true
      a.submit()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- submit once when the clock runs out
  }, [expired])

  if (a.phase === 'idle' || a.phase === 'loading' || a.phase === 'error') {
    return (
      <div className="space-y-5">
        {mock ? (
          <Card>
            <h2 className="text-lg font-semibold">Before you start</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2">
              <li>39 questions in {skill === 'listening' ? '35' : '60'} minutes, the same as the real TCF Canada {skill} paper.</li>
              <li>The questions get harder as you go.</li>
              {skill === 'listening' && <li>Each recording plays once, so check your sound first.</li>}
              <li>You cannot go back to an earlier question.</li>
              <li>Do not refresh or close the page. When the time runs out, the exam is handed in as it stands.</li>
            </ul>
            {a.error && <p role="alert" className="mt-4 rounded-lg bg-warn-soft px-3 py-2 text-sm text-danger">{a.error}</p>}
            <div className="mt-5">
              <Button onClick={a.start} disabled={a.phase === 'loading'}>{a.phase === 'loading' ? 'Preparing…' : 'Start the mock exam'}</Button>
            </div>
          </Card>
        ) : (
        <Card>
          <h2 className="text-lg font-semibold">How would you like to practise?</h2>
          <div role="radiogroup" aria-label="Mode" className="mt-3 grid gap-3 sm:grid-cols-2">
            {(
              [
                ['exam', 'Exam conditions', skill === 'listening' ? 'Each recording plays once. Timed. No going back.' : 'Timed. No going back.'],
                ['practice', 'Practice', skill === 'listening' ? 'Replay recordings and go back. No timer.' : 'Go back to earlier questions. No timer.'],
              ] as const
            ).map(([m, title, text]) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-lg border px-4 py-3 text-left ${mode === m ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:bg-surface-2'}`}
              >
                <span className="block font-medium">{title}</span>
                <span className="block text-sm text-ink-2">{text}</span>
              </button>
            ))}
          </div>
          {a.error && <p role="alert" className="mt-4 rounded-lg bg-warn-soft px-3 py-2 text-sm text-danger">{a.error}</p>}
          <div className="mt-5">
            <Button onClick={a.start} disabled={a.phase === 'loading'}>{a.phase === 'loading' ? 'Preparing…' : `Start a 10-question set`}</Button>
          </div>
        </Card>
        )}
        {history.length > 0 && (
          <Card>
            <h2 className="text-lg font-semibold">Your recent sets</h2>
            <ul className="mt-3 divide-y divide-line text-sm">
              {history.map((h) => (
                <li key={h.at} className="flex items-center justify-between py-2">
                  <span className="text-ink-2">{new Date(h.at).toLocaleDateString()}</span>
                  <span className="tabular-nums">{h.scorePercent}%</span>
                  <span className="text-ink-2">{h.level ? `Estimated ${h.level}` : '—'}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    )
  }

  if (a.phase === 'done' && a.result) {
    return <ResultView result={a.result} questions={a.questions} answers={a.answers} lab={skill} onRetry={a.start} />
  }

  const q = a.questions[a.index]
  const last = a.index === a.questions.length - 1
  const unanswered = a.questions.filter((x) => !(a.answers[x.id]?.optionId)).length

  return (
    <Card>
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-ink-3">Question {a.index + 1} of {a.questions.length}</span>
          {left !== null && (
            <span role="timer" aria-label="Time left" className={`font-medium tabular-nums ${left <= 60 ? 'text-danger' : 'text-ink-2'}`}>
              {clock(left)}
            </span>
          )}
        </div>
        <ProgressBar value={((a.index + 1) / a.questions.length) * 100} label={mock ? "Progress through this exam" : "Progress through this set"} />
      </div>

      {skill === 'listening' && q.audioText && <LabAudio key={q.id} text={q.audioText} once={exam} />}
      <QuestionView key={q.id} q={q} hideAudio value={a.answers[q.id]} onChange={(v) => a.setAnswer(q.id, v)} />

      {a.error && <p role="alert" className="mt-4 text-sm text-danger">{a.error}</p>}
      <div className="mt-6 flex items-center justify-between gap-3">
        {exam ? <span /> : <Button tone="secondary" disabled={a.index === 0} onClick={() => a.setIndex(a.index - 1)}>Back</Button>}
        {last ? (
          <Button onClick={a.submit} disabled={a.phase === 'submitting'}>
            {a.phase === 'submitting' ? 'Marking…' : unanswered ? `Finish (${unanswered} unanswered)` : 'Finish'}
          </Button>
        ) : (
          <Button onClick={() => a.setIndex(a.index + 1)}>Next</Button>
        )}
      </div>
      <p className="mt-4 text-center text-xs text-ink-3">
        <Link href={mock ? '/mock' : '/practice'} className="underline underline-offset-2">Leave this {mock ? 'exam' : 'set'}</Link> (your answers will not be saved)
      </p>
    </Card>
  )
}
