'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { Confetti, SoundToggle, XpPop, useReward } from '@/components/learning/Reward'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { normaliseAnswer } from '@/domain/grading'
import { sfx } from '@/lib/sfx'

interface Q {
  prompt: string
  sentence: string
  tokens: string[]
  why: string
}

/** Build the French sentence by tapping its words in order. */
export function SentenceBuilder() {
  const [qs, setQs] = useState<Q[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number[]>([])
  const [verdict, setVerdict] = useState<null | boolean>(null)
  const [right, setRight] = useState(0)
  const [combo, setCombo] = useState(0)
  const [xp, setXp] = useState(0)
  const { last, report } = useReward()

  const load = useCallback(() => {
    fetch('/api/games/build')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Could not load the game.'))))
      .then((d: { questions: Q[] }) => setQs(d.questions))
      .catch((e: Error) => setError(e.message))
  }, [])
  useEffect(() => {
    load()
  }, [load])

  function again() {
    setQs(null)
    setI(0)
    setPicked([])
    setVerdict(null)
    setRight(0)
    setCombo(0)
    setXp(0)
    load()
  }

  if (error) return <Card><p role="alert" className="text-danger">{error}</p></Card>
  if (!qs) return <Card><p className="text-ink-2">Loading sentences…</p></Card>
  if (qs.length === 0) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold">No sentences yet</h2>
        <p className="mt-2 text-ink-2">Sentence building uses word-order exercises from lessons you have unlocked. Start a lesson and come back.</p>
        <div className="mt-4"><Link href="/" className="font-semibold text-accent underline underline-offset-4">Go to your next lesson</Link></div>
      </Card>
    )
  }

  const q = qs[i]
  if (!q) {
    return (
      <div className="max-w-xl">
        <Confetti />
        <section className="pop-in rounded-3xl bg-brand p-7 text-center text-white sm:p-10">
          <p className="text-sm font-semibold text-white/80">Round complete</p>
          <p className="font-chunk mt-2 text-7xl text-sun">{right} of {qs.length}</p>
          <p className="text-lg text-white/85">+{xp} XP</p>
        </section>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={again}>Another round</Button>
          <Link href="/practice" className="inline-flex min-h-11 items-center px-3 font-semibold text-ink-2 underline underline-offset-4 hover:text-ink">Back to practice</Link>
        </div>
      </div>
    )
  }

  const built = picked.map((t) => q.tokens[t]).join(' ')
  async function check() {
    const ok = normaliseAnswer(built) === normaliseAnswer(q.sentence)
    setVerdict(ok)
    if (ok) setRight((n) => n + 1)
    const before = combo
    setCombo(ok ? before + 1 : 0)
    const reward = await report({ kind: 'build', ok, combo: before })
    if (reward) setXp((n) => n + reward.awarded)
  }
  function next() {
    if (i + 1 >= qs!.length) sfx.done()
    setI((n) => n + 1)
    setPicked([])
    setVerdict(null)
  }

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center gap-3">
        <Link href="/practice" aria-label="Leave the game" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-2 hover:text-ink">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </Link>
        <div className="flex-1"><ProgressBar value={(i / qs.length) * 100} label="Round progress" /></div>
        <SoundToggle />
      </div>
      <div className="relative mb-3 flex items-center justify-between text-sm">
        <span className="font-semibold text-ink-3">{i + 1} of {qs.length}</span>
        <span className={`rounded-full px-3 py-1 font-semibold ${combo >= 2 ? 'bg-sun text-sun-ink' : 'bg-surface-2 text-ink-3'}`}>{combo >= 2 ? `${combo} in a row` : 'Combo'}</span>
        <XpPop reward={last} />
      </div>

      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-7">
        <p className="text-sm font-semibold text-ink-3">Put the words in order</p>
        <p className="mt-1 text-xl font-semibold text-ink">{q.prompt.replace(/^Put the words in order:\s*/i, '')}</p>

        <div className="mt-5 flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-line-strong p-3" aria-label="Your sentence">
          {picked.length === 0 && <span className="text-ink-3">Tap the words below</span>}
          {picked.map((t, k) => (
            <button key={k} type="button" lang="fr" disabled={verdict !== null} onClick={() => setPicked((p) => p.filter((_, x) => x !== k))} className="min-h-11 rounded-full bg-accent px-4 text-lg font-semibold !text-accent-ink hover:bg-accent-deep disabled:opacity-80">
              {q.tokens[t]}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Words">
          {q.tokens.map((t, k) => (
            <button key={k} type="button" lang="fr" disabled={picked.includes(k) || verdict !== null} onClick={() => setPicked((p) => [...p, k])} className="min-h-11 rounded-full border-2 border-line bg-surface px-4 text-lg font-semibold hover:border-accent/60 disabled:opacity-30">
              {t}
            </button>
          ))}
        </div>

        {verdict !== null && (
          <div role="status" className={`mt-5 rounded-2xl px-4 py-3 ${verdict ? 'bg-ok-soft text-ok' : 'bg-danger-soft text-danger'}`}>
            <p className="font-semibold">{verdict ? 'Correct.' : 'Not quite.'}</p>
            {!verdict && <p lang="fr" className="mt-1 text-lg font-semibold">{q.sentence}</p>}
            <p className="mt-1 flex items-center gap-2 text-ink-2"><SpeakButton text={q.sentence} />{q.why}</p>
          </div>
        )}

        <div className="mt-5 grid grid-cols-[auto_1fr] gap-3">
          <Button tone="secondary" disabled={verdict !== null || picked.length === 0} onClick={() => setPicked([])}>Clear</Button>
          {verdict === null ? <Button disabled={picked.length !== q.tokens.length} onClick={() => void check()}>Check</Button> : <Button autoFocus onClick={next}>{i + 1 >= qs.length ? 'Finish' : 'Continue'}</Button>}
        </div>
      </div>
    </div>
  )
}
