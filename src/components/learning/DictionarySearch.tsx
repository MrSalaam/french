'use client'

import { useEffect, useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Card } from '@/components/ui/primitives'

interface Sense {
  gloss: string
  labels?: string[]
  examples?: { fr: string; en: string }[]
}
export interface Entry {
  word: string
  pos: string
  gender: string | null
  ipa: string | null
  senses: Sense[]
}
interface Form {
  word: string
  lemma: string
  note: string
}
interface Result {
  query: string
  entries: Entry[]
  forms: Form[]
  similar?: Entry[]
  byMeaning?: Entry[]
}

const POS: Record<string, string> = {
  noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', pron: 'pronoun', prep: 'preposition', conj: 'conjunction', intj: 'interjection',
  det: 'determiner', num: 'number', phrase: 'phrase', prep_phrase: 'phrase', proverb: 'proverb', particle: 'particle', contraction: 'contraction', article: 'article',
}
const GENDER: Record<string, string> = { m: 'masculine', f: 'feminine', mf: 'masculine or feminine' }

/** Adds a word to the student's words to practise, so it appears in "My weak words" flashcards and in today's session. */
function AddWord({ fr, en }: { fr: string; en: string }) {
  const [state, setState] = useState<'idle' | 'saving' | 'added' | 'failed'>('idle')
  async function add() {
    setState('saving')
    try {
      const res = await fetch('/api/words/mark', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fr, en }) })
      setState(res.ok ? 'added' : 'failed')
    } catch {
      setState('failed')
    }
  }
  return (
    <button
      type="button"
      onClick={add}
      disabled={state === 'saving' || state === 'added'}
      className="ml-auto inline-flex min-h-9 items-center rounded-full border border-line px-3 text-sm font-semibold text-accent hover:bg-surface-2 disabled:text-ink-3"
    >
      {state === 'added' ? 'Added to your words' : state === 'failed' ? 'Try again' : 'Add to my words'}
    </button>
  )
}

/** One dictionary entry: the word, how it is said, and its meanings with an example. */
export function EntryCard({ e, compact = false, onOpen }: { e: Entry; compact?: boolean; onOpen?: (word: string) => void }) {
  const senses = compact ? e.senses.slice(0, 2) : e.senses
  return (
    <article className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <SpeakButton text={e.word} />
        {onOpen ? (
          <button type="button" lang="fr" onClick={() => onOpen(e.word)} className="font-chunk text-2xl hover:underline">{e.word}</button>
        ) : (
          <h3 lang="fr" className="font-chunk text-2xl !text-accent">{e.word}</h3>
        )}
        <span className="rounded-full bg-accent-soft px-3 py-0.5 text-xs font-semibold text-accent">{POS[e.pos] ?? e.pos}</span>
        {e.gender && <span className="rounded-full bg-surface-2 px-3 py-0.5 text-xs font-semibold text-ink-2">{GENDER[e.gender]}</span>}
        {e.ipa && <span className="text-sm text-ink-3">{e.ipa}</span>}
        {e.senses[0] && <AddWord fr={e.word} en={e.senses[0].gloss} />}
      </div>
      <ol className="mt-3 space-y-3">
        {senses.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-ink-2">{i + 1}</span>
            <div className="min-w-0">
              <p className="text-ink">
                {s.labels?.length ? <span className="mr-2 text-sm italic text-ink-3">{s.labels.join(', ')}</span> : null}
                {s.gloss}
              </p>
              {!compact && s.examples?.[0] && (
                <p className="mt-1 text-sm">
                  <span lang="fr">{s.examples[0].fr}</span>
                  <span className="text-ink-3"> — {s.examples[0].en}</span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

/** Dictionary search: type French to see meanings (and which word an inflected form belongs to), or English to find French words. */
export function DictionarySearch({ initial }: { initial: string }) {
  const [q, setQ] = useState(initial)
  const [result, setResult] = useState<Result | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const text = q.trim()
    if (text.length < 2) return
    const ctrl = new AbortController()
    const t = window.setTimeout(() => {
      setBusy(true)
      fetch(`/api/dictionary/search?q=${encodeURIComponent(text)}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('The dictionary could not be reached.'))))
        .then((d: Result) => {
          setResult(d)
          setError(null)
          window.history.replaceState(null, '', `/dictionary?q=${encodeURIComponent(text)}`)
        })
        .catch((e: Error) => {
          if (e.name !== 'AbortError') setError(e.message)
        })
        .finally(() => setBusy(false))
    }, 250)
    return () => {
      window.clearTimeout(t)
      ctrl.abort()
    }
  }, [q])

  const open = (word: string) => setQ(word)
  const typed = q.trim().length >= 2
  const r = typed ? result : null
  const nothing = r && r.entries.length === 0 && r.forms.length === 0 && !r.similar?.length && !r.byMeaning?.length

  return (
    <div>
      <label className="block font-semibold text-ink" htmlFor="dict-q">
        Look up a French or English word
      </label>
      <input
        id="dict-q"
        type="search"
        autoFocus
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="mangeons, maison, to shop, travail…"
        className="mt-2 min-h-14 w-full rounded-full border border-line-strong bg-surface px-6 text-lg outline-none focus:border-accent"
      />
      <p className="mt-2 text-sm text-ink-3" role="status">{busy ? 'Searching…' : typed ? '' : 'Type at least two letters. Accents are optional.'}</p>
      {error && <p role="alert" className="mt-2 text-danger">{error}</p>}

      {nothing && (
        <Card className="mt-6"><p className="text-ink-2">Nothing found for “{r.query}”. Check the spelling, or try the English meaning.</p></Card>
      )}

      {r && r.forms.length > 0 && (
        <Section title="This form">
          {r.forms.slice(0, 6).map((f, i) => (
            <div key={i} className="rounded-2xl border border-line bg-surface p-5">
              <p>
                <span lang="fr" className="font-semibold">{f.word}</span>
                <span className="text-ink-2">: {f.note || 'a form'} of </span>
                <button type="button" lang="fr" onClick={() => open(f.lemma)} className="font-semibold underline underline-offset-4">{f.lemma}</button>
              </p>
            </div>
          ))}
        </Section>
      )}

      {r && r.entries.length > 0 && (
        <Section title={r.forms.length ? 'Meanings' : 'Meanings'}>
          {r.entries.map((e, i) => (
            <EntryCard key={`${e.word}-${e.pos}-${i}`} e={e} />
          ))}
        </Section>
      )}

      {r?.byMeaning && r.byMeaning.length > 0 && (
        <Section title={`French words meaning “${r.query}”`}>
          {r.byMeaning.map((e, i) => (
            <EntryCard key={`m-${e.word}-${e.pos}-${i}`} e={e} compact onOpen={open} />
          ))}
        </Section>
      )}

      {r?.similar && r.similar.length > 0 && (
        <Section title="Words that start the same way">
          <ul className="flex flex-wrap gap-2">
            {r.similar.map((e, i) => (
              <li key={`${e.word}-${e.pos}-${i}`}>
                <button type="button" lang="fr" onClick={() => open(e.word)} className="rounded-full border border-line bg-surface px-4 py-2 font-semibold hover:bg-surface-2">
                  {e.word}
                </button>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <p className="mt-10 text-sm text-ink-3">
        Dictionary data from <a className="underline underline-offset-4" href="https://en.wiktionary.org" target="_blank" rel="noreferrer">Wiktionary</a>, prepared by{' '}
        <a className="underline underline-offset-4" href="https://kaikki.org" target="_blank" rel="noreferrer">kaikki.org</a>, and used under the{' '}
        <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> licence. Wiktionary is written by volunteers, so check an important word in a second source.
      </p>
    </div>
  )
}
