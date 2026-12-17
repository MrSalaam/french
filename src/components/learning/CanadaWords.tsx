'use client'

import { useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Card } from '@/components/ui/primitives'
import { stripAccents } from '@/domain/grading'

export interface CanadaThemeView {
  id: string
  title: string
  intro: string
  words: { fr: string; en: string; note?: string }[]
}

const fold = (s: string) => stripAccents(s.toLowerCase())

/** A searchable reference of life-in-Canada vocabulary, grouped by situation, with audio. */
export function CanadaWords({ themes }: { themes: CanadaThemeView[] }) {
  const [q, setQ] = useState('')
  const [theme, setTheme] = useState('all')
  const needle = fold(q.trim())

  const shown = themes
    .filter((t) => theme === 'all' || t.id === theme)
    .map((t) => ({ ...t, words: t.words.filter((w) => !needle || fold(w.fr).includes(needle) || fold(w.en).includes(needle)) }))
    .filter((t) => t.words.length > 0)
  const count = shown.reduce((n, t) => n + t.words.length, 0)

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="block min-w-60 flex-1 font-medium">
          Search in French or English
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="mt-1.5 block min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-base outline-none focus:border-accent"
          />
        </label>
        <label className="block font-medium">
          Situation
          <select value={theme} onChange={(e) => setTheme(e.target.value)} className="mt-1.5 block min-h-12 rounded-xl border-2 border-line bg-surface px-3 text-base">
            <option value="all">All situations</option>
            {themes.map((t) => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 text-sm text-ink-3" role="status">{count} {count === 1 ? 'entry' : 'entries'}</p>

      {shown.length === 0 && <Card className="mt-4"><p className="text-ink-2">Nothing matches “{q}”. Try a shorter word or the English meaning.</p></Card>}
      <div className="mt-4 space-y-6">
        {shown.map((t) => (
          <section key={t.id} aria-labelledby={`c-${t.id}`}>
            <h2 id={`c-${t.id}`} className="text-2xl font-semibold">{t.title}</h2>
            <p className="mt-1 text-ink-2">{t.intro}</p>
            <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
              {t.words.map((w) => (
                <li key={w.fr} className="flex items-start gap-3 px-4 py-3">
                  <SpeakButton text={w.fr} />
                  <div className="min-w-0">
                    <p lang="fr" className="text-lg font-semibold">{w.fr}</p>
                    <p className="text-ink-2">{w.en}</p>
                    {w.note && <p className="mt-1 text-sm text-ink-3">{w.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
