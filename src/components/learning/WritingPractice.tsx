'use client'

import { useState } from 'react'
import { FeedbackView } from '@/components/learning/FeedbackView'
import { Button, Card } from '@/components/ui/primitives'
import type { WritingFeedback } from '@/domain/feedback'
import { wordCount } from '@/domain/feedback'

interface Props {
  promptId: string
  min: number
  max: number
}

/** A box to write in, a live word count, and the AI teacher's feedback once you send it. */
export function WritingPractice({ promptId, min, max }: Props) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ feedback: WritingFeedback; text: string } | null>(null)
  const words = wordCount(text)
  const state = words === 0 ? 'text-ink-3' : words < min ? 'text-warn' : words > max ? 'text-warn' : 'text-ok'

  async function send() {
    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/writing', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ promptId, text }) })
      const data = (await res.json()) as { feedback?: WritingFeedback; error?: string }
      if (!res.ok || !data.feedback) throw new Error(data.error ?? 'Something went wrong.')
      setResult({ feedback: data.feedback, text })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  if (result) {
    return (
      <div>
        <FeedbackView feedback={result.feedback} original={result.text} kind="writing" />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => { setResult(null); setText(result.feedback.improved) }}>Revise my text</Button>
          <Button tone="secondary" onClick={() => { setResult(null); setText('') }}>Start again</Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <label htmlFor="writing-text" className="block font-semibold text-ink">Your answer, in French</label>
      <textarea
        id="writing-text"
        lang="fr"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={12}
        spellCheck={false}
        autoCapitalize="sentences"
        disabled={busy}
        className="mt-2 w-full rounded-2xl border-2 border-line-strong bg-surface p-4 font-serif text-lg leading-8 outline-none focus:border-accent disabled:opacity-70"
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className={`font-semibold tabular-nums ${state}`}>{words} {words === 1 ? 'word' : 'words'} · aim for {min} to {max}</p>
        <p className="text-ink-3">Accents matter: é è ê à ç î ô ù</p>
      </div>
      {error && <p role="alert" className="mt-3 text-danger">{error}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Button onClick={send} disabled={busy || words < 15}>{busy ? 'Your teacher is reading…' : 'Get feedback'}</Button>
        {busy && <p className="text-ink-3" role="status">This takes about ten seconds.</p>}
      </div>
      <Card className="mt-6 text-sm text-ink-3">The AI reads your text and suggests corrections. It can make mistakes, and its level estimate is a guide, not a TCF or NCLC result.</Card>
    </div>
  )
}
