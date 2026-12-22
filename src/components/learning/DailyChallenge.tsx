'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Confetti, SoundToggle } from '@/components/learning/Reward'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { sfx } from '@/lib/sfx'

interface Question {
  prompt: string
  options: { text: string; correct: boolean }[]
  why: string
}
type State = { done: true; score: number; total: number } | { done: false; day: number; band: string; questions: Question[] }
interface Finished {
  awarded: number
  level: { level: number; into: number; span: number; percent: number }
  leveledUp: boolean
}

const dateLabel = () => new Date().toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })

/** The same five questions for every student each day, played once, with a result you can share. */
export function DailyChallenge() {
  const [state, setState] = useState<State | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [marks, setMarks] = useState<boolean[]>([])
  const [finished, setFinished] = useState<Finished | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetch('/api/games/daily')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load today’s challenge.'))))
      .then((d: State) => setState(d))
      .catch((e: Error) => setError(e.message))
  }, [])

  async function finish(all: boolean[]) {
    const score = all.filter(Boolean).length
    sfx.done()
    try {
      const res = await fetch('/api/games/daily', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ score }) })
      if (res.ok) setFinished((await res.json()) as Finished)
      else setFinished({ awarded: 0, level: { level: 0, into: 0, span: 1, percent: 0 }, leveledUp: false })
    } catch {
      setFinished({ awarded: 0, level: { level: 0, into: 0, span: 1, percent: 0 }, leveledUp: false })
    }
  }

  async function share(score: number, total: number, squares: boolean[]) {
    const row = squares.map((s) => (s ? '🟩' : '⬛')).join('')
    const text = `École daily, ${dateLabel()}\n${row} ${score}/${total}\n${window.location.origin}`
    try {
      if (navigator.share) await navigator.share({ text })
      else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
      }
    } catch {
      // The student closed the share sheet, or the browser refused the clipboard: nothing to do.
    }
  }

  if (error) return <Card><p role="alert" className="text-danger">{error}</p></Card>
  if (!state) return <Card><p className="text-ink-2">Loading today’s challenge…</p></Card>

  if (state.done) {
    const squares = Array.from({ length: state.total }, (_, k) => k < state.score)
    return (
      <div className="max-w-xl">
        <section className="rounded-3xl bg-brand p-7 text-center text-white sm:p-10">
          <p className="text-sm font-semibold text-white/80">Today’s challenge is done</p>
          <p className="font-chunk mt-2 text-7xl text-sun">{state.score} of {state.total}</p>
          <p className="mt-2 text-lg text-white/85">Come back tomorrow for five new questions, the same ones everyone at your level gets.</p>
        </section>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => void share(state.score, state.total, squares)}>{copied ? 'Copied' : 'Share my result'}</Button>
          <Link href="/session" className="inline-flex min-h-11 items-center px-3 font-semibold text-ink-2 underline underline-offset-4 hover:text-ink">Practise in today’s session</Link>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <section className="rounded-3xl bg-brand p-6 text-white sm:p-10">
        <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-ink">{dateLabel()} · Level {state.band}</span>
        <h2 className="font-chunk mt-4 text-4xl !text-white sm:text-6xl">Daily challenge</h2>
        <p className="mt-3 max-w-md text-lg text-white/85">Five questions, the same for everyone at your level today. You can play once, so take your time.</p>
        <button type="button" onClick={() => setStarted(true)} className="mt-7 inline-flex h-14 items-center justify-center rounded-full bg-sun px-9 text-lg font-semibold text-sun-ink hover:brightness-95">Start</button>
      </section>
    )
  }

  const count = state.questions.length
  const q = state.questions[i]
  if (!q) {
    const score = marks.filter(Boolean).length
    return (
      <div className="max-w-xl">
        <Confetti />
        <section className="pop-in rounded-3xl bg-brand p-7 text-center text-white sm:p-10">
          <p className="text-sm font-semibold text-white/80">Challenge complete</p>
          <p className="font-chunk mt-2 text-7xl text-sun">{score} of {marks.length}</p>
          <p className="mt-1 text-2xl tracking-widest" aria-hidden="true">{marks.map((m) => (m ? '🟩' : '⬛')).join('')}</p>
          {finished && finished.awarded > 0 && <p className="mt-3 text-lg text-white/85">+{finished.awarded} XP{finished.leveledUp ? ` · level ${finished.level.level}!` : ''}</p>}
        </section>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => void share(score, marks.length, marks)}>{copied ? 'Copied' : 'Share my result'}</Button>
          <Link href="/" className="inline-flex min-h-11 items-center px-3 font-semibold text-ink-2 underline underline-offset-4 hover:text-ink">Back home</Link>
        </div>
      </div>
    )
  }

  function pick(idx: number) {
    if (chosen !== null) return
    setChosen(idx)
    const ok = q.options[idx].correct
    if (ok) sfx.right(marks.filter(Boolean).length)
    else sfx.wrong()
    setMarks((m) => [...m, ok])
  }
  function next() {
    const all = marks
    setChosen(null)
    setI((n) => n + 1)
    if (i + 1 >= count) void finish(all)
  }

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex-1"><ProgressBar value={(i / state.questions.length) * 100} label="Challenge progress" /></div>
        <SoundToggle />
      </div>
      <p className="mb-3 text-sm font-semibold text-ink-3">Question {i + 1} of {state.questions.length}</p>
      <div key={i} className="pop-in rounded-3xl border border-line bg-surface p-5 sm:p-7">
        <p className="text-xl font-semibold text-ink">{q.prompt}</p>
        <div className="mt-5 grid gap-3" role="group" aria-label="Choices">
          {q.options.map((o, idx) => {
            const st = chosen === null ? 'idle' : o.correct ? 'right' : idx === chosen ? 'wrong' : 'idle'
            return (
              <button
                key={idx}
                type="button"
                disabled={chosen !== null}
                onClick={() => pick(idx)}
                className={`min-h-14 rounded-2xl border-2 px-4 py-3 text-left text-lg font-medium ${st === 'right' ? 'border-ok bg-ok-soft text-ok' : st === 'wrong' ? 'border-danger bg-danger-soft text-danger line-through' : 'border-line bg-surface hover:border-accent/50 hover:bg-surface-2'} disabled:cursor-default`}
              >
                {o.text}
              </button>
            )
          })}
        </div>
        {chosen !== null && (
          <div role="status">
            <p className={`mt-4 font-semibold ${q.options[chosen].correct ? 'text-ok' : 'text-danger'}`}>{q.options[chosen].correct ? 'Correct.' : 'Not quite.'}</p>
            <p className="mt-1 text-ink-2">{q.why}</p>
            <Button autoFocus className="mt-5 w-full" onClick={next}>{i + 1 >= state.questions.length ? 'Finish' : 'Continue'}</Button>
          </div>
        )}
      </div>
    </div>
  )
}
