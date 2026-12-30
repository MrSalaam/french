'use client'

import { useCallback, useState } from 'react'
import type { PublicQuestion, RevealedResult } from '@/services/attempt-grading'

export type AnswerMap = Record<string, { optionId?: string; text?: string }>

export interface AttemptResult {
  scorePercent: number
  results: RevealedResult[]
  passed?: boolean
  passPercent?: number
  next?: { title: string; href: string; kind: string } | null
  // placement only
  kind?: 'MODULE' | 'PLACEMENT' | 'STAGE' | 'LAB' | 'DRILL' | 'MOCK'
  failedBecause?: 'score' | 'weak-section' | null
  sections?: { moduleId: string; title: string; correct: number; total: number; weak: boolean }[]
  estimatedStageCode?: string
  appliedStageCode?: string
  capped?: boolean
  tally?: Record<string, { correct: number; total: number }>
  // labs only
  skill?: string
  estimatedLevel?: string
  // drills
  correct?: number
  total?: number
}

type Phase = 'idle' | 'loading' | 'running' | 'submitting' | 'done' | 'error'

/** Drives one graded attempt: start on the server, collect answers locally, submit, show the revealed result. */
export function useAttempt(startUrl: string, submitBase: string, startBody: unknown) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<string | null>(null)
  const [attemptId, setAttemptId] = useState('')
  const [questions, setQuestions] = useState<PublicQuestion[]>([])
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [index, setIndex] = useState(0)
  const [result, setResult] = useState<AttemptResult | null>(null)
  const [timeLimitSeconds, setTimeLimitSeconds] = useState<number | null>(null)
  const [startedAt, setStartedAt] = useState<number | null>(null)

  const post = useCallback(async (url: string, body: unknown) => {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error((data as { error?: string }).error ?? 'Something went wrong. Please try again.')
    return data
  }, [])

  const start = useCallback(async () => {
    setPhase('loading')
    setError(null)
    try {
      const data = await post(startUrl, startBody)
      setAttemptId(data.attemptId)
      setTimeLimitSeconds(data.timeLimitSeconds ?? null)
      setStartedAt(Date.now())
      setQuestions(data.questions)
      setAnswers({})
      setIndex(0)
      setResult(null)
      setPhase('running')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start.')
      setPhase('error')
    }
  }, [post, startUrl, startBody])

  const submit = useCallback(async () => {
    setPhase('submitting')
    try {
      setResult(await post(`${submitBase}/${attemptId}/submit`, { answers }))
      setPhase('done')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not submit.')
      setPhase('running')
    }
  }, [post, submitBase, attemptId, answers])

  const setAnswer = (qid: string, a: { optionId?: string; text?: string }) => setAnswers((s) => ({ ...s, [qid]: a }))

  return { phase, error, questions, answers, index, setIndex, result, start, submit, setAnswer, timeLimitSeconds, startedAt }
}
