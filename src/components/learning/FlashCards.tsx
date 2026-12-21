'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { SoundToggle, XpPop, useReward } from '@/components/learning/Reward'
import { audioUnlocked, speak } from '@/lib/speech'

interface Word {
  id: string
  fr: string
  en: string
}
type Direction = 'fr-en' | 'en-fr' | 'mixed'
interface Flash {
  word: Word
  /** Which side is shown first. */
  front: 'fr' | 'en'
}

const SECONDS = [5, 10, 20]
const SIZES = [{ n: 20, label: '20 cards' }, { n: 50, label: '50 cards' }, { n: 100, label: '100 cards' }, { n: 0, label: 'Every word' }]
const SOURCES = [{ id: 'course', label: 'My lessons' }, { id: 'canada', label: 'Life in Canada' }, { id: 'weak', label: 'My weak words' }]
const DIRECTIONS: { id: Direction; label: string }[] = [
  { id: 'fr-en', label: 'French to English' },
  { id: 'en-fr', label: 'English to French' },
  { id: 'mixed', label: 'Mixed' },
]

function build(words: Word[], dir: Direction): Flash[] {
  return words.map((word) => ({ word, front: dir === 'mixed' ? (Math.random() < 0.5 ? 'fr' : 'en') : dir === 'fr-en' ? 'fr' : 'en' }))
}

/** Timed flashcards: see one side, recall the other before the clock runs out, then say whether you knew it. */
export function FlashCards({ initialSource = 'course' }: { initialSource?: string }) {
  const [words, setWords] = useState<Word[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dir, setDir] = useState<Direction>('fr-en')
  const [seconds, setSeconds] = useState(10)
  const [size, setSize] = useState(50)
  const [source, setSource] = useState(initialSource)
  const [combo, setCombo] = useState(0)
  const { last, report } = useReward()
  const [loading, setLoading] = useState(false)
  const [deck, setDeck] = useState<Flash[] | null>(null)
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [deadline, setDeadline] = useState(0)
  const [now, setNow] = useState(0)
  const [known, setKnown] = useState<Flash[]>([])
  const [learning, setLearning] = useState<Flash[]>([])

  const card = deck?.[i]
  const left = flipped ? 0 : Math.max(0, Math.ceil((deadline - now) / 1000))

  // One ticking clock per card; it stops once the answer is showing.
  useEffect(() => {
    if (!card || flipped) return
    const id = window.setInterval(() => {
      const t = Date.now()
      setNow(t)
      if (t >= deadline) {
        setTimedOut(true)
        setFlipped(true)
      }
    }, 200)
    return () => window.clearInterval(id)
  }, [card, flipped, deadline])

  function show(c: Flash | undefined) {
    const t = Date.now()
    setFlipped(false)
    setTimedOut(false)
    setNow(t)
    setDeadline(t + seconds * 1000)
    if (c?.front === 'fr' && audioUnlocked()) speak(c.word.fr)
  }
  function start() {
    setLoading(true)
    setError(null)
    fetch(`/api/cards/session?size=${size}&source=${source}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load your cards.'))))
      .then((d: { cards: Word[] }) => {
        setWords(d.cards)
        if (d.cards.length === 0) return
        const deckNow = build(d.cards, dir)
        setDeck(deckNow)
        setI(0)
        setKnown([])
        setLearning([])
        show(deckNow[0])
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }
  function rate(knew: boolean) {
    if (!card || !deck) return
    void report({ kind: 'flash', ok: knew, combo, fr: card.word.fr, en: card.word.en })
    setCombo((c) => (knew ? c + 1 : 0))
    if (knew) setKnown((k) => [...k, card])
    else setLearning((l) => [...l, card])
    setI((n) => n + 1)
    show(deck[i + 1])
  }
  function again() {
    setDeck(null)
    setWords(null)
  }

  if (error) return <Card><p role="alert" className="text-danger">{error}</p></Card>
  if (words && words.length === 0) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold">No cards yet</h2>
        <p className="mt-2 text-ink-2">There are no words to deal yet. Start a lesson and they will appear here, or try the Life in Canada words.</p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link href="/" className="font-semibold text-accent underline underline-offset-4">Go to your next lesson</Link>
          <button type="button" onClick={again} className="font-semibold text-ink-2 underline underline-offset-4">Change the setup</button>
        </div>
      </Card>
    )
  }

  if (!deck) {
    const pill = (on: boolean) => `min-h-11 rounded-full border-2 px-4 font-medium ${on ? 'border-accent bg-accent-soft text-ink' : 'border-line bg-surface text-ink-2 hover:text-ink'}`
    return (
      <Card className="max-w-xl">
        <fieldset>
          <legend className="font-medium">Words from</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SOURCES.map((c) => (
              <button key={c.id} type="button" aria-pressed={source === c.id} onClick={() => setSource(c.id)} className={pill(source === c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4">
          <legend className="font-medium">Deck size</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SIZES.map((c) => (
              <button key={c.n} type="button" aria-pressed={size === c.n} onClick={() => setSize(c.n)} className={pill(size === c.n)}>
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4">
          <legend className="font-medium">Direction</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {DIRECTIONS.map((c) => (
              <button key={c.id} type="button" aria-pressed={dir === c.id} onClick={() => setDir(c.id)} className={pill(dir === c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4">
          <legend className="font-medium">Time for each card</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SECONDS.map((s) => (
              <button key={s} type="button" aria-pressed={seconds === s} onClick={() => setSeconds(s)} className={pill(seconds === s)}>
                {s} seconds
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6"><Button onClick={start} disabled={loading}>{loading ? 'Dealing…' : 'Start'}</Button></div>
      </Card>
    )
  }

  if (!card) {
    return (
      <Card>
        <h2 className="text-3xl font-semibold">{known.length} of {deck.length} known</h2>
        <p className="mt-2 text-ink-2">{learning.length === 0 ? 'You knew every word.' : 'Words to keep working on:'}</p>
        {learning.length > 0 && (
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
            {learning.map((c) => (
              <li key={c.word.id} className="flex items-start gap-3 px-4 py-3">
                <SpeakButton text={c.word.fr} />
                <div className="min-w-0">
                  <p lang="fr" className="text-lg font-semibold">{c.word.fr}</p>
                  <p className="text-ink-2">{c.word.en}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        {known.length > 0 && (
          <details className="mt-4">
            <summary className="cursor-pointer font-medium text-ink-2">Words you know ({known.length})</summary>
            <ul className="mt-2 space-y-1 text-ink-2">
              {known.map((c) => (
                <li key={c.word.id}><span lang="fr" className="font-medium text-ink">{c.word.fr}</span>: {c.word.en}</li>
              ))}
            </ul>
          </details>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={again}>New deck</Button>
          <Link href="/practice" className="px-2 py-2 font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Back to practice</Link>
        </div>
      </Card>
    )
  }

  const frontText = card.front === 'fr' ? card.word.fr : card.word.en
  const backText = card.front === 'fr' ? card.word.en : card.word.fr
  const urgent = !flipped && left <= 3

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex-1"><ProgressBar value={(i / deck.length) * 100} label="Deck progress" /></div>
        <p className="text-sm text-ink-3">{i + 1} of {deck.length}</p>
        <SoundToggle />
      </div>
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <div className="relative flex items-center justify-between">
          <p className="text-sm text-ink-3">{card.front === 'fr' ? 'French to English' : 'English to French'}</p>
          <XpPop reward={last} />
          <p className={`text-xl font-semibold tabular-nums ${urgent ? 'text-danger' : 'text-ink-2'}`} role="timer" aria-label={flipped ? 'Answer showing' : `${left} seconds left`}>
            {flipped ? (timedOut ? 'Time' : '') : left}
          </p>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
          <div className={`h-full rounded-full ${urgent ? 'bg-danger' : 'bg-accent'}`} style={{ width: flipped ? '0%' : `${Math.min(100, (left / seconds) * 100)}%`, transition: 'width 1s linear' }} />
        </div>

        <div className="flex min-h-40 flex-col items-center justify-center gap-4 py-6 text-center">
          <p lang={card.front} className="text-3xl font-semibold sm:text-4xl">{frontText}</p>
          {card.front === 'fr' && <SpeakButton text={card.word.fr} />}
          {flipped && (
            <div className="w-full border-t border-line pt-4">
              <p lang={card.front === 'fr' ? 'en' : 'fr'} className="text-2xl font-semibold text-accent">{backText}</p>
              {card.front === 'en' && <div className="mt-3 flex justify-center"><SpeakButton text={card.word.fr} /></div>}
              {timedOut && <p className="mt-2 text-sm text-danger">Time ran out.</p>}
            </div>
          )}
        </div>

        {!flipped ? (
          <Button className="w-full" onClick={() => setFlipped(true)}>Show answer</Button>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Button tone="secondary" onClick={() => rate(false)}>Still learning</Button>
            <Button onClick={() => rate(true)}>I knew it</Button>
          </div>
        )}
      </div>
    </div>
  )
}
