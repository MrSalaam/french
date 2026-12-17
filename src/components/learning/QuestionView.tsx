'use client'

import { useEffect } from 'react'
import { audioUnlocked, speak } from '@/lib/speech'
import type { PublicQuestion } from '@/services/attempt-grading'
import { SpeakButton } from './SpeakButton'

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']
const LETTERS = ['A', 'B', 'C', 'D', 'E']
type Value = { optionId?: string; text?: string } | undefined

export function QuestionView({ q, value, onChange, hideAudio }: { q: PublicQuestion; value: Value; onChange: (v: { optionId?: string; text?: string }) => void; hideAudio?: boolean }) {
  // Listening-style items speak automatically when they appear.
  useEffect(() => {
    // Mobile browsers block speech until the student has tapped once; the speaker button covers the rest.
    if (q.audioText && !hideAudio && audioUnlocked()) speak(q.audioText)
  }, [q.id, q.audioText, hideAudio])

  // Keyboard: press 1–4 (or A–D) to choose an option.
  useEffect(() => {
    if (q.type !== 'MCQ') return
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return
      const i = /^[1-5]$/.test(e.key) ? Number(e.key) - 1 : LETTERS.indexOf(e.key.toUpperCase())
      if (i >= 0 && i < q.options.length) onChange({ optionId: q.options[i].id })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [q, onChange])

  return (
    <div>
      {q.context && (
        <blockquote lang="fr" className="mb-5 whitespace-pre-line rounded-xl border-l-[5px] border-accent bg-accent-soft px-5 py-4 font-serif text-[1.0625rem] leading-8">
          {q.context}
        </blockquote>
      )}
      <div className="flex items-start gap-3">
        {q.audioText && !hideAudio && <SpeakButton text={q.audioText} label="the audio" />}
        <h2 className="text-xl font-semibold leading-snug sm:text-2xl">{q.prompt}</h2>
      </div>

      {q.type === 'MCQ' && (
        <div role="radiogroup" aria-label="Answer choices" className="mt-5 grid gap-3">
          {q.options.map((o, i) => {
            const on = value?.optionId === o.id
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange({ optionId: o.id })}
                className={`flex min-h-14 items-center gap-3.5 rounded-xl border-2 px-4 py-3 text-left transition-colors ${
                  on ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent/50 hover:bg-surface-2'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${on ? 'bg-accent text-accent-ink' : 'bg-surface-2 text-ink-3'}`}
                >
                  {LETTERS[i]}
                </span>
                <span className="text-lg leading-snug">{o.text}</span>
              </button>
            )
          })}
        </div>
      )}

      {q.type === 'TYPED' && (
        <div className="mt-5">
          <input
            lang="fr"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Your answer in French"
            value={value?.text ?? ''}
            onChange={(e) => onChange({ text: e.target.value })}
            className="min-h-14 w-full rounded-xl border-2 border-line bg-surface px-4 py-3 text-xl outline-none focus:border-accent"
          />
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Accent keys">
            {ACCENTS.map((c) => (
              <button key={c} type="button" onClick={() => onChange({ text: (value?.text ?? '') + c })} className="h-11 w-11 rounded-lg border border-line bg-surface text-lg hover:bg-surface-2">
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {q.type === 'ORDER' && <OrderInput q={q} value={value} onChange={onChange} />}
    </div>
  )
}

function OrderInput({ q, value, onChange }: { q: PublicQuestion; value: Value; onChange: (v: { text: string }) => void }) {
  // The answer is stored as the sentence itself (words joined by spaces) so the server grades it like typed text.
  const emit = (idx: number[]) => onChange({ text: idx.map((i) => q.tokens[i]).join(' ') })
  const words = (value?.text ?? '').trim() ? (value?.text ?? '').split(' ') : []
  // Map displayed words back to unused token indexes (tokens may repeat).
  const used: number[] = []
  for (const w of words) {
    const i = q.tokens.findIndex((t, ti) => t === w && !used.includes(ti))
    if (i >= 0) used.push(i)
  }

  return (
    <div className="mt-5">
      <div aria-label="Your sentence" className="flex min-h-16 flex-wrap gap-2 rounded-xl border-2 border-dashed border-line bg-surface p-3">
        {used.length === 0 && <span className="px-1 py-2 text-ink-3">Tap the words in order</span>}
        {used.map((ti, n) => (
          <button key={n} type="button" lang="fr" onClick={() => emit(used.filter((_, k) => k !== n))} className="min-h-11 rounded-lg bg-accent-soft px-3.5 py-2 text-lg font-medium">
            {q.tokens[ti]}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {q.tokens.map((t, ti) => (
          <button key={ti} type="button" lang="fr" disabled={used.includes(ti)} onClick={() => emit([...used, ti])} className="min-h-11 rounded-lg border border-line bg-surface px-3.5 py-2 text-lg font-medium hover:bg-surface-2 disabled:opacity-30">
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
