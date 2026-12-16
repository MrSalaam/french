'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { GRADES, previewLabel, type CardState, type Grade } from '@/domain/srs'
import { audioUnlocked, speak } from '@/lib/speech'

interface FlashCard {
  id: string
  fr: string
  en: string
  note: string | null
  isNew: boolean
  state: CardState
}

const GRADE_LABEL: Record<Grade, string> = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' }
const GRADE_HINT: Record<Grade, string> = { again: 'I did not know it', hard: 'I barely knew it', good: 'I knew it', easy: 'Too easy' }

/** One flashcard at a time: hear and read the French, recall the meaning, then grade yourself. */
export function FlashcardSession() {
  const [queue, setQueue] = useState<FlashCard[] | null>(null)
  const [total, setTotal] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [stats, setStats] = useState({ reviewed: 0, knew: 0, again: 0 })
  const [error, setError] = useState<string | null>(null)
  const [requeued, setRequeued] = useState<Set<string>>(new Set())

  useEffect(() => {
    let cancelled = false
    fetch('/api/vocabulary/session')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load your cards.'))))
      .then((d: { cards: FlashCard[] }) => {
        if (cancelled) return
        setQueue(d.cards)
        setTotal(d.cards.length)
      })
      .catch((e: Error) => !cancelled && setError(e.message))
    return () => {
      cancelled = true
    }
  }, [])

  const current = queue?.[0]

  // Say the word when a card appears (after the first tap on the page, browsers allow this).
  useEffect(() => {
    if (current && audioUnlocked()) speak(current.fr)
  }, [current])

  const grade = useCallback(
    (g: Grade) => {
      if (!queue || !queue[0] || !revealed) return
      const card = queue[0]
      fetch('/api/vocabulary/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: card.id, grade: g }),
      }).then((r) => {
        if (!r.ok) setError('A review could not be saved. Check your connection.')
      }, () => setError('A review could not be saved. Check your connection.'))

      setStats((s) => ({ reviewed: s.reviewed + 1, knew: s.knew + (g === 'again' ? 0 : 1), again: s.again + (g === 'again' ? 1 : 0) }))
      setRevealed(false)
      // A forgotten card comes back once more in this session.
      const again = g === 'again' && !requeued.has(card.id)
      if (again) setRequeued((r) => new Set(r).add(card.id))
      setQueue((q) => (q ? [...q.slice(1), ...(again ? [card] : [])] : q))
    },
    [queue, revealed, requeued],
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setRevealed(true)
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        grade(GRADES[Number(e.key) - 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [revealed, grade])

  if (error && !queue) return <Card><p role="alert" className="text-sm text-danger">{error}</p></Card>
  if (!queue) return <Card><p className="text-sm text-ink-2">Loading your cards…</p></Card>

  if (!current) {
    return (
      <Card>
        <h2 className="text-xl font-semibold">{total === 0 ? 'Nothing to study right now' : 'Session complete'}</h2>
        <p className="mt-2 text-ink-2">
          {total === 0
            ? 'You have no cards due and today’s new-word allowance is used up. New cards also unlock as you complete lessons.'
            : `${stats.reviewed} reviews: ${stats.knew} remembered, ${stats.again} to see again soon.`}
        </p>
        {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/vocabulary" className="inline-flex items-center rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-surface-2">Back to vocabulary</Link>
          {total > 0 && <Button onClick={() => window.location.reload()}>Study more</Button>}
        </div>
      </Card>
    )
  }

  const done = Math.min(stats.reviewed, total)
  return (
    <div className="mx-auto max-w-xl">
      <ProgressBar value={total ? Math.round((done / total) * 100) : 0} label="Session progress" />
      <p className="mb-4 mt-2 text-sm text-ink-3">
        {queue.length} left · {current.isNew ? 'New word' : 'Review'}
      </p>
      <Card>
        <div className="flex items-start justify-between gap-3">
          <p className="text-2xl font-semibold leading-snug sm:text-3xl">{current.fr}</p>
          <SpeakButton text={current.fr} />
        </div>
        {revealed ? (
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-xl text-ink">{current.en}</p>
            {current.note && <p className="mt-2 text-sm text-ink-2">{current.note}</p>}
          </div>
        ) : (
          <p className="mt-6 text-sm text-ink-3">Try to recall the meaning, then reveal it.</p>
        )}
      </Card>

      <div className="mt-5">
        {!revealed ? (
          <Button className="w-full" onClick={() => setRevealed(true)}>
            Show answer <span className="ml-2 hidden text-xs opacity-70 sm:inline">(Space)</span>
          </Button>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GRADES.map((g, i) => (
              <button
                key={g}
                onClick={() => grade(g)}
                className="rounded-lg border border-line bg-surface px-3 py-3 text-center hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span className="block text-sm font-semibold">
                  {GRADE_LABEL[g]} <span className="hidden text-xs font-normal text-ink-3 sm:inline">({i + 1})</span>
                </span>
                <span className="block text-xs text-ink-2">{previewLabel(current.state, g)}</span>
                <span className="mt-0.5 hidden text-[11px] text-ink-3 sm:block">{GRADE_HINT[g]}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
    </div>
  )
}
