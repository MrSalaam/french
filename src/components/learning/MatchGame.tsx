'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { Confetti, SoundToggle, XpPop, useReward } from '@/components/learning/Reward'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { sfx } from '@/lib/sfx'
import { audioUnlocked, speak } from '@/lib/speech'

interface Pair {
  id: string
  fr: string
  en: string
}
const shuffled = <T,>(a: T[]): T[] => [...a].sort(() => Math.random() - 0.5)

/** Match each French word with its English meaning, round after round, against the clock. */
export function MatchGame() {
  const [rounds, setRounds] = useState<Pair[][] | null>(null)
  const [band, setBand] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [r, setR] = useState(0)
  const [started, setStarted] = useState(false)
  const [left, setLeft] = useState<Pair[]>([])
  const [right, setRight] = useState<Pair[]>([])
  const [pickL, setPickL] = useState<string | null>(null)
  const [pickR, setPickR] = useState<string | null>(null)
  const [matched, setMatched] = useState<Set<string>>(new Set())
  const [wrong, setWrong] = useState<string[]>([])
  const [combo, setCombo] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [xp, setXp] = useState(0)
  const [startedAt, setStartedAt] = useState(0)
  const [now, setNow] = useState(0)
  const [finishedAt, setFinishedAt] = useState<number | null>(null)
  const { last, report } = useReward()

  const load = useCallback(() => {
    fetch('/api/games/match')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Could not load the game.'))))
      .then((d: { level: { band: string }; rounds: Pair[][] }) => {
        setBand(d.level.band)
        setRounds(d.rounds)
      })
      .catch((e: Error) => setError(e.message))
  }, [])
  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    if (!started || finishedAt) return
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [started, finishedAt])

  const deal = useCallback((pairs: Pair[]) => {
    setLeft(shuffled(pairs))
    setRight(shuffled(pairs))
    setMatched(new Set())
    setPickL(null)
    setPickR(null)
  }, [])

  function begin() {
    if (!rounds?.length) return
    deal(rounds[0])
    const t = Date.now()
    setStartedAt(t)
    setNow(t)
    setStarted(true)
  }

  function again() {
    setRounds(null)
    setStarted(false)
    setR(0)
    setCombo(0)
    setMistakes(0)
    setXp(0)
    setFinishedAt(null)
    load()
  }

  async function settle(l: string, rt: string) {
    const pair = rounds![r].find((p) => p.id === l)!
    if (l === rt) {
      const before = combo
      setCombo(before + 1)
      const nextMatched = new Set(matched).add(l)
      setMatched(nextMatched)
      setPickL(null)
      setPickR(null)
      const reward = await report({ kind: 'match', ok: true, combo: before, fr: pair.fr, en: pair.en })
      if (reward) setXp((n) => n + reward.awarded)
      if (nextMatched.size === rounds![r].length) {
        window.setTimeout(() => {
          if (r + 1 < rounds!.length) {
            setR(r + 1)
            deal(rounds![r + 1])
          } else {
            setFinishedAt(Date.now())
            sfx.done()
          }
        }, 550)
      }
    } else {
      setCombo(0)
      setMistakes((n) => n + 1)
      setWrong([l, rt])
      window.setTimeout(() => {
        setWrong([])
        setPickL(null)
        setPickR(null)
      }, 500)
      const reward = await report({ kind: 'match', ok: false, fr: pair.fr, en: pair.en })
      if (reward) setXp((n) => n + reward.awarded)
    }
  }

  function chooseL(id: string, fr: string) {
    if (matched.has(id) || wrong.length) return
    if (audioUnlocked()) speak(fr)
    setPickL(id)
    if (pickR) void settle(id, pickR)
  }
  function chooseR(id: string) {
    if (matched.has(id) || wrong.length) return
    setPickR(id)
    if (pickL) void settle(pickL, id)
  }

  if (error) return <Card><p role="alert" className="text-danger">{error}</p></Card>
  if (!rounds) return <Card><p className="text-ink-2">Dealing the cards…</p></Card>
  if (rounds.length === 0) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold">Not enough words yet</h2>
        <p className="mt-2 text-ink-2">Match needs a few words from your lessons. Start a lesson and come back.</p>
        <div className="mt-4"><Link href="/" className="font-semibold text-accent underline underline-offset-4">Go to your next lesson</Link></div>
      </Card>
    )
  }

  if (!started) {
    return (
      <section className="rounded-3xl bg-brand p-6 text-white sm:p-10">
        <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-ink">Level {band} · {rounds[0].length} pairs a round · {rounds.length} {rounds.length === 1 ? 'round' : 'rounds'}</span>
        <h2 className="font-chunk mt-4 text-4xl !text-white sm:text-6xl">Match the words</h2>
        <p className="mt-3 max-w-md text-lg text-white/85">Tap a French word, then its English meaning. The pairs get longer and more numerous as you move up the course. Beat the clock and keep a run going for bonus points.</p>
        <button type="button" onClick={begin} className="mt-7 inline-flex h-14 items-center justify-center rounded-full bg-sun px-9 text-lg font-semibold text-sun-ink hover:brightness-95">Start</button>
      </section>
    )
  }

  if (finishedAt) {
    const secs = Math.round((finishedAt - startedAt) / 1000)
    return (
      <div className="max-w-xl">
        <Confetti />
        <section className="pop-in rounded-3xl bg-brand p-7 text-center text-white sm:p-10">
          <p className="text-sm font-semibold text-white/80">All matched</p>
          <p className="font-chunk mt-2 text-7xl text-sun">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</p>
          <p className="text-lg text-white/85">{mistakes === 0 ? 'No mistakes. Perfect.' : `${mistakes} ${mistakes === 1 ? 'mistake' : 'mistakes'}`} · +{xp} XP</p>
        </section>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={again}>Play again</Button>
          <Link href="/practice" className="inline-flex min-h-11 items-center px-3 font-semibold text-ink-2 underline underline-offset-4 hover:text-ink">Back to practice</Link>
        </div>
      </div>
    )
  }

  const round = rounds[r]
  const secs = Math.max(0, Math.round((now - startedAt) / 1000))
  const cell = (state: 'idle' | 'picked' | 'done' | 'wrong') =>
    `min-h-16 w-full rounded-2xl border-2 px-3 py-2 text-center text-lg font-semibold transition-colors ${
      state === 'done' ? 'border-ok bg-ok-soft text-ok opacity-60' : state === 'wrong' ? 'border-danger bg-danger-soft text-danger' : state === 'picked' ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent/50'
    }`

  return (
    <div className="max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <Link href="/practice" aria-label="Leave the game" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-2 hover:text-ink">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </Link>
        <div className="flex-1"><ProgressBar value={(r * 100) / rounds.length + (matched.size / round.length) * (100 / rounds.length)} label="Game progress" /></div>
        <SoundToggle />
      </div>
      <div className="relative mb-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-ink-3">Round {r + 1} of {rounds.length}</span>
        <span className="flex items-center gap-3">
          <span className={`rounded-full px-3 py-1 font-semibold ${combo >= 2 ? 'bg-sun text-sun-ink' : 'bg-surface-2 text-ink-3'}`}>{combo >= 2 ? `${combo} in a row` : 'Combo'}</span>
          <span className="font-semibold tabular-nums text-ink">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</span>
        </span>
        <XpPop reward={last} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <div className="space-y-3" role="group" aria-label="French">
          {left.map((p) => (
            <button key={p.id} type="button" lang="fr" disabled={matched.has(p.id)} onClick={() => chooseL(p.id, p.fr)} className={cell(matched.has(p.id) ? 'done' : wrong.includes(p.id) && pickL === p.id ? 'wrong' : pickL === p.id ? 'picked' : 'idle')}>{p.fr}</button>
          ))}
        </div>
        <div className="space-y-3" role="group" aria-label="English">
          {right.map((p) => (
            <button key={p.id} type="button" disabled={matched.has(p.id)} onClick={() => chooseR(p.id)} className={cell(matched.has(p.id) ? 'done' : wrong.includes(p.id) && pickR === p.id ? 'wrong' : pickR === p.id ? 'picked' : 'idle')}>{p.en}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
