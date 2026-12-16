'use client'

import { useEffect } from 'react'
import { audioUnlocked, speak } from '@/lib/speech'
import type { PublicQuestion } from '@/services/attempt-grading'
import { SpeakButton } from './SpeakButton'

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']
type Value = { optionId?: string; text?: string } | undefined

export function QuestionView({ q, value, onChange, hideAudio }: { q: PublicQuestion; value: Value; onChange: (v: { optionId?: string; text?: string }) => void; hideAudio?: boolean }) {
  // Listening-style items speak automatically when they appear.
  useEffect(() => {
    // Mobile browsers block speech until the student has tapped once; the speaker button covers the rest.
    if (q.audioText && !hideAudio && audioUnlocked()) speak(q.audioText)
  }, [q.id, q.audioText, hideAudio])

  return (
    <div>
      {q.context && (
        <blockquote lang="fr" className="mb-4 whitespace-pre-line rounded-lg border-l-4 border-accent bg-accent-soft px-4 py-3 text-sm leading-relaxed">
          {q.context}
        </blockquote>
      )}
      <div className="flex items-start gap-3">
        {q.audioText && !hideAudio && <SpeakButton text={q.audioText} label="the audio" />}
        <h2 className="text-lg font-semibold leading-snug">{q.prompt}</h2>
      </div>

      {q.type === 'MCQ' && (
        <div role="radiogroup" aria-label="Answer choices" className="mt-4 grid gap-2.5">
          {q.options.map((o) => {
            const on = value?.optionId === o.id
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange({ optionId: o.id })}
                className={`rounded-lg border px-4 py-3 text-left ${on ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:bg-surface-2'}`}
              >
                {o.text}
              </button>
            )
          })}
        </div>
      )}

      {q.type === 'TYPED' && (
        <div className="mt-4">
          <input
            lang="fr"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Your answer in French"
            value={value?.text ?? ''}
            onChange={(e) => onChange({ text: e.target.value })}
            className="w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-base outline-none focus:border-accent"
          />
          <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Accent keys">
            {ACCENTS.map((c) => (
              <button key={c} type="button" onClick={() => onChange({ text: (value?.text ?? '') + c })} className="h-9 w-9 rounded-md border border-line bg-surface text-base hover:bg-surface-2">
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
    <div className="mt-4">
      <div aria-label="Your sentence" className="flex min-h-[3rem] flex-wrap gap-2 rounded-lg border border-dashed border-line p-2">
        {used.length === 0 && <span className="px-1 py-1.5 text-sm text-ink-3">Tap the words in order</span>}
        {used.map((ti, n) => (
          <button key={n} type="button" lang="fr" onClick={() => emit(used.filter((_, k) => k !== n))} className="rounded-md bg-accent-soft px-3 py-1.5 text-accent">
            {q.tokens[ti]}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {q.tokens.map((t, ti) => (
          <button key={ti} type="button" lang="fr" disabled={used.includes(ti)} onClick={() => emit([...used, ti])} className="rounded-md border border-line bg-surface px-3 py-1.5 hover:bg-surface-2 disabled:opacity-30">
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
