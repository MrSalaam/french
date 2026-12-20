'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { frenchWords } from '@/domain/dictionary'
import { EntryCard, type Entry } from '@/components/learning/DictionarySearch'
import { SpeakButton } from '@/components/learning/SpeakButton'

interface Lookup {
  query: string
  entries: Entry[]
  forms: { word: string; lemma: string; note: string }[]
}

/** French text whose words can be tapped for a meaning. Used inside a <WordLookup> area. */
export function Words({ text }: { text: string }) {
  const words = new Set(frenchWords(text))
  if (words.size === 0) return <>{text}</>
  const parts = text.split(/([\p{L}]+(?:-[\p{L}]+)*)/u)
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} data-word={p} className="cursor-pointer underline decoration-accent/35 decoration-dotted underline-offset-4 hover:decoration-accent">
            {p}
          </span>
        ) : (
          p
        )
      )}
    </>
  )
}

/**
 * Wrap lesson content in this and any <Words> inside becomes tappable: a card slides up with the word's meaning.
 * One listener for the whole area, so a long lesson does not carry a handler per word.
 */
export function WordLookup({ children }: { children: ReactNode }) {
  const [word, setWord] = useState<string | null>(null)
  const [data, setData] = useState<Lookup | null>(null)
  const [error, setError] = useState(false)

  const close = useCallback(() => {
    setWord(null)
    setData(null)
    setError(false)
  }, [])

  useEffect(() => {
    if (!word) return
    const ctrl = new AbortController()
    fetch(`/api/dictionary/word?w=${encodeURIComponent(word)}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('lookup failed'))))
      .then((d: Lookup) => setData(d))
      .catch((e: Error) => {
        if (e.name !== 'AbortError') setError(true)
      })
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', esc)
    return () => {
      ctrl.abort()
      window.removeEventListener('keydown', esc)
    }
  }, [word, close])

  return (
    <div
      onClick={(e) => {
        const hit = (e.target as HTMLElement).closest<HTMLElement>('[data-word]')
        if (!hit) return
        setData(null)
        setError(false)
        setWord(hit.dataset.word ?? null)
      }}
    >
      {children}
      {word && (
        <div role="dialog" aria-label={`Meaning of ${word}`} className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[28rem] sm:px-0 lg:pb-3">
          <div className="max-h-[70vh] overflow-y-auto rounded-3xl border border-line bg-surface p-4 shadow-[0_8px_32px_-8px_rgb(0_0_0/0.35)] max-lg:mb-16">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SpeakButton text={word} />
                <p lang="fr" className="font-chunk text-xl">{word}</p>
              </div>
              <button type="button" onClick={close} aria-label="Close" className="flex size-10 items-center justify-center rounded-full text-ink-2 hover:bg-surface-2">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            {!data && !error && <p className="text-ink-3" role="status">Looking it up…</p>}
            {error && <p role="alert" className="text-danger">The dictionary could not be reached. Try again in a moment.</p>}
            {data && data.entries.length === 0 && data.forms.length === 0 && <p className="text-ink-2">No entry for “{word}”. Try the dictionary for a fuller search.</p>}
            {data && data.forms.length > 0 && (
              <ul className="mb-3 space-y-1 text-sm text-ink-2">
                {data.forms.slice(0, 3).map((f, i) => (
                  <li key={i}>
                    <span lang="fr" className="font-semibold">{f.word}</span>: {f.note || 'a form'} of <span lang="fr" className="font-semibold">{f.lemma}</span>
                  </li>
                ))}
              </ul>
            )}
            {data && data.entries.length > 0 && (
              <div className="space-y-3">
                {data.entries.slice(0, 3).map((e, i) => (
                  <EntryCard key={`${e.word}-${e.pos}-${i}`} e={e} compact />
                ))}
              </div>
            )}
            <Link href={`/dictionary?q=${encodeURIComponent(word)}`} className="mt-4 inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm font-semibold text-accent hover:bg-surface-2">
              Open in the dictionary
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
