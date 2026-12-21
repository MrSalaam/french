'use client'

import { useEffect, useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { XpPop, useReward } from '@/components/learning/Reward'
import { audioUnlocked, speak } from '@/lib/speech'

export interface SoundGroupView {
  id: string
  title: string
  tip: string
  sets: string[][]
}
interface Question {
  heard: string
  options: string[]
  set: string[]
  group: string
}
const ROUND = 10
const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const shuffle = <T,>(a: T[]): T[] => [...a].sort(() => Math.random() - 0.5)

function buildRound(groups: SoundGroupView[]): Question[] {
  const sets = groups.flatMap((g) => g.sets.map((set) => ({ set, group: g.title })))
  const out: Question[] = []
  while (out.length < ROUND) {
    const { set, group } = pick(sets)
    const heard = pick(set)
    if (out.at(-1)?.heard === heard) continue
    out.push({ heard, options: shuffle(set), set, group })
  }
  return out
}

/** A guide to each sound, then a listening quiz: hear one word, pick which it was. */
export function SoundTrainer({ groups }: { groups: SoundGroupView[] }) {
  const [scope, setScope] = useState<string>('all')
  const [round, setRound] = useState<Question[] | null>(null)
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const [right, setRight] = useState(0)
  const [misses, setMisses] = useState<Question[]>([])
  const [combo, setCombo] = useState(0)
  const { last, report } = useReward()

  function start() {
    setRound(buildRound(scope === 'all' ? groups : groups.filter((g) => g.id === scope)))
    setI(0)
    setChosen(null)
    setRight(0)
    setMisses([])
  }

  const q = round?.[i]
  useEffect(() => {
    if (q && audioUnlocked()) speak(q.heard)
  }, [q])

  if (round && !q) {
    return (
      <Card>
        <h2 className="text-3xl font-semibold">{right} of {round.length}</h2>
        <p className="mt-2 text-ink-2">{misses.length === 0 ? 'You heard every difference.' : 'These pairs are worth another listen:'}</p>
        {misses.length > 0 && (
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
            {misses.map((m, k) => (
              <li key={k} className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
                {m.set.map((w) => (
                  <span key={w} className="flex items-center gap-2">
                    <SpeakButton text={w} />
                    <span lang="fr" className="text-lg font-semibold">{w}</span>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={start}>Another round</Button>
          <Button tone="secondary" onClick={() => setRound(null)}>Back to the guide</Button>
        </div>
      </Card>
    )
  }

  if (round && q) {
    function choose(w: string) {
      if (chosen) return
      setChosen(w)
      void report({ kind: 'sounds', ok: w === q!.heard, combo })
      setCombo((c) => (w === q!.heard ? c + 1 : 0))
      if (w === q!.heard) setRight((n) => n + 1)
      else setMisses((m) => [...m, q!])
    }
    return (
      <div className="max-w-xl">
        <div className="mb-4 flex items-center gap-4">
          <div className="flex-1"><ProgressBar value={(i / round.length) * 100} label="Round progress" /></div>
          <p className="relative text-sm text-ink-3">{i + 1} of {round.length}<XpPop reward={last} /></p>
        </div>
        <Card>
          <p className="text-ink-2">{q.group}. Which word did you hear?</p>
          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={() => speak(q.heard)}
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform hover:bg-accent-deep active:scale-95"
              aria-label="Play the word"
            >
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            </button>
            <p className="text-ink-3">Press to play. Listen as often as you like.</p>
          </div>
          <div className="mt-5 grid gap-3" role="group" aria-label="Choices">
            {q.options.map((w) => {
              const isHeard = w === q.heard
              const state = !chosen ? 'idle' : isHeard ? 'right' : w === chosen ? 'wrong' : 'idle'
              return (
                <button
                  key={w}
                  type="button"
                  lang="fr"
                  disabled={!!chosen}
                  onClick={() => choose(w)}
                  className={`min-h-14 rounded-xl border-2 px-4 py-3 text-left text-xl font-medium ${
                    state === 'right' ? 'border-ok bg-ok-soft text-ok!' : state === 'wrong' ? 'border-danger bg-danger-soft text-danger! line-through' : 'border-line bg-surface hover:border-accent/50 hover:bg-surface-2'
                  } disabled:cursor-default`}
                >
                  {w}
                </button>
              )
            })}
          </div>
          {chosen && (
            <div className="mt-5">
              <p className={chosen === q.heard ? 'text-ok' : 'text-danger'} role="status">
                {chosen === q.heard ? 'Correct.' : `Not quite: you heard “${q.heard}”.`}
              </p>
              <p className="mt-2 text-sm text-ink-3">Hear them side by side:</p>
              <div className="mt-1 flex flex-wrap gap-4">
                {q.set.map((w) => (
                  <span key={w} className="flex items-center gap-2">
                    <SpeakButton text={w} />
                    <span lang="fr" className="font-semibold">{w}</span>
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <Button
                  onClick={() => {
                    setI((n) => n + 1)
                    setChosen(null)
                  }}
                >
                  {i === round.length - 1 ? 'See results' : 'Next'}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    )
  }

  return (
    <div>
      <Card className="mb-8">
        <h2 className="text-xl font-semibold">Test your ear</h2>
        <p className="mt-1 text-ink-2">You hear one word and choose which of the look-alike words it was. {ROUND} questions a round.</p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="block font-medium">
            Sounds
            <select value={scope} onChange={(e) => setScope(e.target.value)} className="mt-1.5 block min-h-12 rounded-xl border-2 border-line bg-surface px-3 text-base">
              <option value="all">All sounds, mixed</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
            </select>
          </label>
          <Button onClick={start}>Start</Button>
        </div>
      </Card>

      <h2 className="mb-4 text-2xl font-semibold">The sounds</h2>
      <div className="space-y-4">
        {groups.map((g) => (
          <Card key={g.id}>
            <h3 className="text-xl font-semibold">{g.title}</h3>
            <p className="mt-2 max-w-[65ch] font-serif leading-7">{g.tip}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {g.sets.map((set) => (
                <li key={set.join('-')} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-surface-2 px-3 py-2.5">
                  {set.map((w) => (
                    <span key={w} className="flex items-center gap-2">
                      <SpeakButton text={w} />
                      <span lang="fr" className="font-semibold">{w}</span>
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
