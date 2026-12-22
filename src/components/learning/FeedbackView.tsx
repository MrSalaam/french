import { SpeakButton } from '@/components/learning/SpeakButton'
import { Card, Chip } from '@/components/ui/primitives'
import type { SpeakingFeedback, WritingFeedback } from '@/domain/feedback'

const LABELS: Record<string, string> = { task: 'Task', vocabulary: 'Vocabulary', grammar: 'Grammar', coherence: 'Organisation', fluency: 'Fluency' }

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-semibold text-ink">{label}</span>
        <span className="tabular-nums text-ink-3">{value} of 5</span>
      </div>
      <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={5} className="mt-1 h-3 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent" style={{ width: `${(value / 5) * 100}%` }} />
      </div>
    </div>
  )
}

/** The feedback on a writing or speaking answer. The estimate is the AI's guess, never an official score. */
export function FeedbackView({ feedback, original, kind }: { feedback: WritingFeedback | SpeakingFeedback; original: string; kind: 'writing' | 'speaking' }) {
  const speaking = kind === 'speaking'
  const sp = feedback as SpeakingFeedback
  const wr = feedback as WritingFeedback
  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-brand p-6 text-white sm:p-8">
        <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-ink">Reads like about {feedback.level}</span>
        <p className="mt-4 text-lg text-white/90">{feedback.summary}</p>
        <p className="mt-3 text-sm text-white/70">An AI teacher’s estimate to guide your practice. It is not a TCF or NCLC score and it can make mistakes.</p>
      </section>

      <Card>
        <h2 className="text-lg font-semibold">Scores</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {Object.entries(feedback.scores).map(([k, v]) => (
            <ScoreBar key={k} label={LABELS[k] ?? k} value={v} />
          ))}
        </div>
      </Card>

      {feedback.corrections.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold">What to fix</h2>
          <ul className="mt-3 space-y-4">
            {feedback.corrections.map((c, i) => (
              <li key={i} className="border-l-4 border-sun pl-4">
                <p lang="fr" className="text-danger! line-through decoration-danger/60">{c.original}</p>
                <p lang="fr" className="font-semibold text-ok!">{c.corrected}</p>
                <p className="mt-1 text-ink-2">{c.why}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {speaking && sp.pronunciation.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold">Pronunciation</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
            {sp.pronunciation.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-3">Pronunciation notes from a recording are approximate. Compare with the Sounds practice for the sounds that matter most.</p>
        </Card>
      )}

      <Card>
        <h2 className="text-lg font-semibold">{speaking ? 'What the AI heard' : 'Your text'}</h2>
        <p lang="fr" className="mt-2 whitespace-pre-line font-serif leading-8">{speaking ? sp.transcript : original}</p>
      </Card>

      {!speaking && (
        <Card>
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">A corrected version</h2>
            <SpeakButton text={wr.improved.slice(0, 400)} />
          </div>
          <p lang="fr" className="mt-2 whitespace-pre-line font-serif leading-8">{wr.improved}</p>
        </Card>
      )}

      <Card>
        <h2 className="text-lg font-semibold">Next steps</h2>
        <ul className="mt-3 space-y-2">
          {feedback.tips.map((t, i) => (
            <li key={i} className="flex gap-3"><Chip tone="sun">{i + 1}</Chip><span className="text-ink-2">{t}</span></li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
