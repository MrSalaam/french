'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { normaliseAnswer, stripAccents } from '@/domain/grading'
import { XpPop, useReward } from '@/components/learning/Reward'
import { audioUnlocked, speak } from '@/lib/speech'

interface Phrase {
  id: string
  fr: string
  en: string
}
const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']

/** Hear a phrase, type it. Checked in the browser: it is practice, with no score to protect. */
export function DictationSession() {
  const [phrases, setPhrases] = useState<Phrase[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [i, setI] = useState(0)
  const [given, setGiven] = useState('')
  const [verdict, setVerdict] = useState<null | 'right' | 'accent' | 'wrong'>(null)
  const [showMeaning, setShowMeaning] = useState(false)
  const [misses, setMisses] = useState<{ phrase: Phrase; given: string }[]>([])
  const [right, setRight] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const [combo, setCombo] = useState(0)
  const { last, report } = useReward()

  const fetchRound = useCallback(() => {
    fetch('/api/dictation/session')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load your phrases.'))))
      .then((d: { phrases: Phrase[] }) => {
        setPhrases(d.phrases)
        setI(0)
        setGiven('')
        setVerdict(null)
        setShowMeaning(false)
        setMisses([])
        setRight(0)
      })
      .catch((e: Error) => setError(e.message))
  }, [])
  // The page opens with a round already loading.
  useEffect(() => {
    fetchRound()
  }, [fetchRound])
  function again() {
    setPhrases(null)
    setError(null)
    fetchRound()
  }

  const current = phrases?.[i]
  // Play each phrase as it appears, once the student has tapped the page (browsers block sound before that).
  useEffect(() => {
    if (current && audioUnlocked()) speak(current.fr)
  }, [current])

  if (error) return <Card><p role="alert" className="text-danger">{error}</p></Card>
  if (!phrases) return <Card><p className="text-ink-2">Loading your phrases…</p></Card>
  if (phrases.length === 0) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold">No phrases yet</h2>
        <p className="mt-2 text-ink-2">Dictation uses phrases from lessons you have unlocked. Start a lesson and they will appear here.</p>
        <div className="mt-4"><Link href="/" className="font-semibold text-accent underline underline-offset-4">Go to your next lesson</Link></div>
      </Card>
    )
  }

  if (!current) {
    return (
      <Card>
        <h2 className="text-3xl font-semibold">{right} of {phrases.length}</h2>
        <p className="mt-2 text-ink-2">{misses.length === 0 ? 'Every phrase correct.' : 'Listen again to these:'}</p>
        {misses.length > 0 && (
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
            {misses.map((m) => (
              <li key={m.phrase.id} className="flex items-start gap-3 px-4 py-3">
                <SpeakButton text={m.phrase.fr} />
                <div className="min-w-0">
                  <p lang="fr" className="text-danger! line-through decoration-danger/70">{m.given || 'no answer'}</p>
                  <p lang="fr" className="text-lg font-semibold text-ok!">{m.phrase.fr}</p>
                  <p className="text-sm text-ink-2">{m.phrase.en}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={again}>Another round</Button>
          <Link href="/practice" className="px-2 py-2 font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Back to practice</Link>
        </div>
      </Card>
    )
  }

  function check() {
    const g = normaliseAnswer(given)
    const want = normaliseAnswer(current!.fr)
    const ok = g === want
    const almost = !ok && g !== '' && stripAccents(g) === stripAccents(want)
    setVerdict(ok ? 'right' : almost ? 'accent' : 'wrong')
    void report({ kind: 'dictation', ok: ok || almost, accentOnly: almost, combo, fr: current!.fr, en: current!.en })
    setCombo((c) => (ok ? c + 1 : 0))
    if (ok) setRight((n) => n + 1)
    else setMisses((m) => [...m, { phrase: current!, given }])
  }
  function next() {
    setI((n) => n + 1)
    setGiven('')
    setVerdict(null)
    setShowMeaning(false)
    window.setTimeout(() => input.current?.focus(), 0)
  }

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex-1"><ProgressBar value={(i / phrases.length) * 100} label="Round progress" /></div>
        <p className="relative text-sm text-ink-3">{i + 1} of {phrases.length}<XpPop reward={last} /></p>
      </div>
      <Card>
        <p className="text-ink-2">Listen, then type exactly what you hear.</p>
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={() => speak(current.fr)}
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform hover:bg-accent-deep active:scale-95"
            aria-label="Play the phrase"
          >
            <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          </button>
          <p className="text-ink-3">Press to play. You can listen as many times as you like.</p>
        </div>

        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault()
            if (verdict === null) check()
            else next()
          }}
        >
          <input
            ref={input}
            autoFocus
            lang="fr"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="What you heard"
            value={given}
            disabled={verdict !== null}
            onChange={(e) => setGiven(e.target.value)}
            className="min-h-14 w-full rounded-xl border-2 border-line bg-surface px-4 py-2 text-xl outline-none focus:border-accent disabled:opacity-70"
          />
          {verdict === null && (
            <div className="mt-3 flex flex-wrap gap-2" aria-label="Accent keys">
              {ACCENTS.map((c) => (
                <button key={c} type="button" onClick={() => { setGiven((g) => g + c); input.current?.focus() }} className="h-11 w-11 rounded-lg border border-line bg-surface text-lg hover:bg-surface-2">
                  {c}
                </button>
              ))}
            </div>
          )}
          {verdict !== null && (
            <div role="status" className={`mt-4 rounded-xl px-4 py-3 ${verdict === 'right' ? 'bg-ok-soft text-ok' : 'bg-danger-soft text-danger'}`}>
              <p>{verdict === 'right' ? 'Correct.' : verdict === 'accent' ? 'Almost: check the accents.' : 'Not quite.'}</p>
              {verdict !== 'right' && <p lang="fr" className="mt-1 text-lg font-semibold text-ok!">{current.fr}</p>}
              <p className="mt-1 text-ink-2">{current.en}</p>
            </div>
          )}
          {verdict === null && (
            <button type="button" onClick={() => setShowMeaning((s) => !s)} className="mt-3 text-sm font-medium text-ink-2 underline underline-offset-4 hover:text-ink">
              {showMeaning ? 'Hide the meaning' : 'Show the meaning'}
            </button>
          )}
          {verdict === null && showMeaning && <p className="mt-1 text-ink-2">{current.en}</p>}
          <div className="mt-5">
            <Button type="submit" className="w-full sm:w-auto">{verdict === null ? 'Check' : i === phrases.length - 1 ? 'See results' : 'Next'}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
