'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SpeakButton } from '@/components/learning/SpeakButton'
import { Confetti, SoundToggle, XpPop, useReward, type Reward } from '@/components/learning/Reward'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { normaliseAnswer, stripAccents } from '@/domain/grading'
import { sfx } from '@/lib/sfx'
import { audioUnlocked, speak } from '@/lib/speech'

type Step =
  | { kind: 'card'; id: string; fr: string; en: string; note: string | null; isNew: boolean }
  | { kind: 'quiz'; prompt: string; audio: string | null; options: { text: string; correct: boolean }[]; why: string }
  | { kind: 'listen'; fr: string; en: string; options: string[] }
  | { kind: 'dictation'; fr: string; en: string }

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']
const GRADES = [
  { id: 'again', label: 'Again', tone: 'secondary' as const },
  { id: 'hard', label: 'Hard', tone: 'secondary' as const },
  { id: 'good', label: 'Good', tone: 'primary' as const },
  { id: 'easy', label: 'Easy', tone: 'sun' as const },
]

/** Today's session: a mixed run of word cards, questions, listening and dictation, with points, a combo and a finish. */
export function DailySession() {
  const [plan, setPlan] = useState<{ steps: Step[]; minutes: number } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const [i, setI] = useState(0)
  const [combo, setCombo] = useState(0)
  const [right, setRight] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [xp, setXp] = useState(0)
  const [levelNow, setLevelNow] = useState<Reward['level'] | null>(null)
  const [levelUps, setLevelUps] = useState(0)
  const [quests, setQuests] = useState<{ id: string; title: string; bonus: number }[]>([])
  const { last, report } = useReward()

  const load = useCallback(() => {
    fetch('/api/session/plan')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not build your session.'))))
      .then((p: { steps: Step[]; minutes: number }) => setPlan(p))
      .catch((e: Error) => setError(e.message))
  }, [])
  useEffect(() => {
    load()
  }, [load])

  const take = useCallback((reward: Reward | null) => {
    if (!reward) return
    setXp((n) => n + reward.awarded)
    setLevelNow(reward.level)
    if (reward.leveledUp) setLevelUps((n) => n + 1)
    if (reward.questsDone.length) setQuests((q) => [...q, ...reward.questsDone])
  }, [])

  function again() {
    setPlan(null)
    setStarted(false)
    setI(0)
    setCombo(0)
    setRight(0)
    setAnswered(0)
    setXp(0)
    setLevelUps(0)
    setQuests([])
    load()
  }

  if (error) return <Card><p role="alert" className="text-danger">{error}</p></Card>
  if (!plan) return <Card><p className="text-ink-2">Building your session…</p></Card>
  if (plan.steps.length === 0) {
    return (
      <Card>
        <h2 className="text-2xl font-semibold">Nothing to practise yet</h2>
        <p className="mt-2 text-ink-2">Start the first lesson and your session will fill with words and questions.</p>
        <div className="mt-4"><Link href="/" className="font-semibold text-accent underline underline-offset-4">Go to your next lesson</Link></div>
      </Card>
    )
  }

  if (!started) {
    const counts = plan.steps.reduce<Record<string, number>>((m, s) => ({ ...m, [s.kind]: (m[s.kind] ?? 0) + 1 }), {})
    return (
      <section className="relative overflow-hidden rounded-3xl bg-brand p-6 text-white sm:p-10">
        <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-ink">About {plan.minutes} {plan.minutes === 1 ? 'minute' : 'minutes'}</span>
        <h2 className="font-chunk mt-4 text-4xl !text-white sm:text-6xl">Ready?</h2>
        <p className="mt-3 max-w-md text-lg text-white/85">
          {[counts.card && `${counts.card} word cards`, counts.quiz && `${counts.quiz} questions`, counts.listen && `${counts.listen} listening`, counts.dictation && `${counts.dictation} dictation`].filter(Boolean).join(', ')}.
          Keep a run of correct answers going for bonus points.
        </p>
        <button
          type="button"
          onClick={() => {
            sfx.right()
            setStarted(true)
          }}
          className="mt-7 inline-flex h-14 items-center justify-center rounded-full bg-sun px-9 text-lg font-semibold text-sun-ink hover:brightness-95"
        >
          Start
        </button>
      </section>
    )
  }

  const step = plan.steps[i]
  const finished = !step

  function next() {
    setI((n) => n + 1)
  }
  function scored(ok: boolean) {
    setAnswered((n) => n + 1)
    if (ok) setRight((n) => n + 1)
    setCombo((c) => (ok ? c + 1 : 0))
  }

  if (finished) return <Summary right={right} answered={answered} xp={xp} level={levelNow} levelUps={levelUps} quests={quests} onAgain={again} />

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center gap-3">
        <Link href="/" aria-label="Leave the session" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-2 hover:text-ink">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </Link>
        <div className="flex-1"><ProgressBar value={(i / plan.steps.length) * 100} label="Session progress" /></div>
        <SoundToggle />
      </div>
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-semibold text-ink-3">{i + 1} of {plan.steps.length}</span>
        <span className="relative flex items-center gap-3">
          <span className={`rounded-full px-3 py-1 font-semibold ${combo >= 2 ? 'bg-sun text-sun-ink' : 'bg-surface-2 text-ink-3'}`}>{combo >= 2 ? `${combo} in a row` : 'Combo'}</span>
          <span className="font-semibold tabular-nums text-ink">{xp} XP</span>
          <XpPop reward={last} />
        </span>
      </div>

      <div key={i} className="pop-in rounded-3xl border border-line bg-surface p-5 sm:p-7">
        {step.kind === 'card' && <CardStep step={step} onDone={(ok, reward) => { take(reward); scored(ok); }} onNext={next} />}
        {step.kind === 'quiz' && <QuizStep step={step} combo={combo} report={report} onDone={(ok, reward) => { take(reward); scored(ok) }} onNext={next} />}
        {step.kind === 'listen' && <ListenStep step={step} combo={combo} report={report} onDone={(ok, reward) => { take(reward); scored(ok) }} onNext={next} />}
        {step.kind === 'dictation' && <DictationStep step={step} combo={combo} report={report} onDone={(ok, reward) => { take(reward); scored(ok) }} onNext={next} />}
      </div>
    </div>
  )
}

type Report = ReturnType<typeof useReward>['report']
interface StepProps<S> {
  step: S
  onDone: (ok: boolean, reward: Reward | null) => void
  onNext: () => void
}

function NextButton({ onNext, label = 'Continue' }: { onNext: () => void; label?: string }) {
  return <Button autoFocus className="mt-5 w-full" onClick={onNext}>{label}</Button>
}

function CardStep({ step, onDone, onNext }: StepProps<Extract<Step, { kind: 'card' }>>) {
  const [shown, setShown] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (audioUnlocked()) speak(step.fr)
  }, [step.fr])

  async function grade(g: string) {
    if (busy) return
    setBusy(true)
    const ok = g !== 'again'
    if (ok) sfx.right()
    else sfx.wrong()
    let reward: Reward | null = null
    try {
      const res = await fetch('/api/vocabulary/review', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ itemId: step.id, grade: g }) })
      if (res.ok) reward = ((await res.json()) as { reward: Reward }).reward
    } catch {
      // The schedule is saved server-side; if this fails the card simply comes back sooner.
    }
    onDone(ok, reward)
    onNext()
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink-3">{step.isNew ? 'New word' : 'Word review'}</p>
      <div className="flex min-h-36 flex-col items-center justify-center gap-3 py-4 text-center">
        <p lang="fr" className="font-chunk text-4xl sm:text-5xl">{step.fr}</p>
        <SpeakButton text={step.fr} />
        {shown && (
          <div className="mt-2 w-full border-t border-line pt-4">
            <p className="text-2xl font-semibold text-ink">{step.en}</p>
            {step.note && <p className="mt-1 text-sm text-ink-3">{step.note}</p>}
          </div>
        )}
      </div>
      {!shown ? (
        <Button className="w-full" onClick={() => setShown(true)}>Show answer</Button>
      ) : (
        <div>
          <p className="mb-2 text-center text-sm text-ink-3">How well did you know it?</p>
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map((g) => (
              <Button key={g.id} tone={g.tone} className="!px-2" disabled={busy} onClick={() => grade(g.id)}>{g.label}</Button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function QuizStep({ step, combo, report, onDone, onNext }: StepProps<Extract<Step, { kind: 'quiz' }>> & { combo: number; report: Report }) {
  const [chosen, setChosen] = useState<number | null>(null)
  useEffect(() => {
    if (step.audio && audioUnlocked()) speak(step.audio)
  }, [step.audio])

  async function pick(idx: number) {
    if (chosen !== null) return
    setChosen(idx)
    const ok = step.options[idx].correct
    onDone(ok, await report({ kind: 'quiz', ok, combo }))
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink-3">Question</p>
      <div className="mt-2 flex items-start gap-3">
        {step.audio && <SpeakButton text={step.audio} />}
        <p className="text-xl font-semibold text-ink">{step.prompt}</p>
      </div>
      <div className="mt-5 grid gap-3" role="group" aria-label="Choices">
        {step.options.map((o, idx) => {
          const state = chosen === null ? 'idle' : o.correct ? 'right' : idx === chosen ? 'wrong' : 'idle'
          return (
            <button
              key={idx}
              type="button"
              disabled={chosen !== null}
              onClick={() => pick(idx)}
              className={`min-h-14 rounded-2xl border-2 px-4 py-3 text-left text-lg font-medium ${state === 'right' ? 'border-ok bg-ok-soft text-ok' : state === 'wrong' ? 'border-danger bg-danger-soft text-danger line-through' : 'border-line bg-surface hover:border-accent/50 hover:bg-surface-2'} disabled:cursor-default`}
            >
              {o.text}
            </button>
          )
        })}
      </div>
      {chosen !== null && (
        <div role="status">
          <p className={`mt-4 font-semibold ${step.options[chosen].correct ? 'text-ok' : 'text-danger'}`}>{step.options[chosen].correct ? 'Correct.' : 'Not quite.'}</p>
          <p className="mt-1 text-ink-2">{step.why}</p>
          <NextButton onNext={onNext} />
        </div>
      )}
    </div>
  )
}

function ListenStep({ step, combo, report, onDone, onNext }: StepProps<Extract<Step, { kind: 'listen' }>> & { combo: number; report: Report }) {
  const [chosen, setChosen] = useState<string | null>(null)
  useEffect(() => {
    if (audioUnlocked()) speak(step.fr)
  }, [step.fr])

  async function pick(en: string) {
    if (chosen) return
    setChosen(en)
    const ok = en === step.en
    onDone(ok, await report({ kind: 'listen', ok, combo, fr: step.fr, en: step.en }))
  }

  return (
    <div>
      <p className="text-sm font-semibold text-ink-3">Listen, then choose the meaning</p>
      <div className="mt-4 flex items-center gap-4">
        <button type="button" onClick={() => speak(step.fr)} aria-label="Play the word" className="flex size-20 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink hover:bg-accent-deep active:scale-95">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
        </button>
        <p className="text-ink-3">Press to hear it again.</p>
      </div>
      <div className="mt-5 grid gap-3" role="group" aria-label="Choices">
        {step.options.map((o) => {
          const state = !chosen ? 'idle' : o === step.en ? 'right' : o === chosen ? 'wrong' : 'idle'
          return (
            <button
              key={o}
              type="button"
              disabled={!!chosen}
              onClick={() => pick(o)}
              className={`min-h-14 rounded-2xl border-2 px-4 py-3 text-left text-lg font-medium ${state === 'right' ? 'border-ok bg-ok-soft text-ok' : state === 'wrong' ? 'border-danger bg-danger-soft text-danger line-through' : 'border-line bg-surface hover:border-accent/50 hover:bg-surface-2'} disabled:cursor-default`}
            >
              {o}
            </button>
          )
        })}
      </div>
      {chosen && (
        <div role="status">
          <p className="mt-4"><span lang="fr" className="font-semibold">{step.fr}</span> <span className="text-ink-2">means {step.en}.</span></p>
          <NextButton onNext={onNext} />
        </div>
      )}
    </div>
  )
}

function DictationStep({ step, combo, report, onDone, onNext }: StepProps<Extract<Step, { kind: 'dictation' }>> & { combo: number; report: Report }) {
  const [given, setGiven] = useState('')
  const [verdict, setVerdict] = useState<null | 'right' | 'accent' | 'wrong'>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (audioUnlocked()) speak(step.fr)
  }, [step.fr])

  async function check() {
    const g = normaliseAnswer(given)
    const want = normaliseAnswer(step.fr)
    const ok = g === want
    const almost = !ok && g !== '' && stripAccents(g) === stripAccents(want)
    setVerdict(ok ? 'right' : almost ? 'accent' : 'wrong')
    onDone(ok, await report({ kind: 'dictation', ok: ok || almost, accentOnly: almost, combo, fr: step.fr, en: step.en }))
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (verdict === null) void check()
        else onNext()
      }}
    >
      <p className="text-sm font-semibold text-ink-3">Listen, then type what you hear</p>
      <div className="mt-4 flex items-center gap-4">
        <button type="button" onClick={() => speak(step.fr)} aria-label="Play the phrase" className="flex size-20 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink hover:bg-accent-deep active:scale-95">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
        </button>
        <p className="text-ink-3">Listen as often as you like.</p>
      </div>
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
        className="mt-5 min-h-14 w-full rounded-2xl border-2 border-line bg-surface px-4 py-2 text-xl outline-none focus:border-accent disabled:opacity-70"
      />
      {verdict === null && (
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Accent keys">
          {ACCENTS.map((c) => (
            <button key={c} type="button" onClick={() => { setGiven((g) => g + c); input.current?.focus() }} className="size-11 rounded-xl border border-line bg-surface text-lg hover:bg-surface-2">{c}</button>
          ))}
        </div>
      )}
      {verdict !== null && (
        <div role="status" className={`mt-4 rounded-2xl px-4 py-3 ${verdict === 'right' ? 'bg-ok-soft text-ok' : verdict === 'accent' ? 'bg-warn-soft text-warn' : 'bg-danger-soft text-danger'}`}>
          <p className="font-semibold">{verdict === 'right' ? 'Correct.' : verdict === 'accent' ? 'Almost: check the accents.' : 'Not quite.'}</p>
          {verdict !== 'right' && <p lang="fr" className="mt-1 text-lg font-semibold">{step.fr}</p>}
          <p className="mt-1 text-ink-2">{step.en}</p>
        </div>
      )}
      <Button type="submit" className="mt-5 w-full">{verdict === null ? 'Check' : 'Continue'}</Button>
    </form>
  )
}

function Summary({ right, answered, xp, level, levelUps, quests, onAgain }: { right: number; answered: number; xp: number; level: Reward['level'] | null; levelUps: number; quests: { id: string; title: string; bonus: number }[]; onAgain: () => void }) {
  useEffect(() => {
    sfx.done()
  }, [])
  const percent = answered ? Math.round((right / answered) * 100) : 0
  return (
    <div className="max-w-xl">
      <Confetti />
      <section className="pop-in relative overflow-hidden rounded-3xl bg-brand p-7 text-center text-white sm:p-10">
        <p className="text-sm font-semibold text-white/80">Session complete</p>
        <p className="font-chunk mt-2 text-7xl text-sun">+{xp}</p>
        <p className="text-lg text-white/85">XP earned</p>
        <div className="mt-6 grid grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl bg-white/10 p-4"><p className="text-sm text-white/75">Correct</p><p className="font-chunk text-3xl">{right} of {answered}</p></div>
          <div className="rounded-2xl bg-white/10 p-4"><p className="text-sm text-white/75">Accuracy</p><p className="font-chunk text-3xl">{percent}%</p></div>
        </div>
        {level && (
          <div className="mt-5 text-left">
            <div className="flex items-baseline justify-between text-sm"><span className="font-semibold">Level {level.level}{levelUps > 0 ? ' · level up!' : ''}</span><span className="text-white/75">{level.into} of {level.span} XP</span></div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-sun" style={{ width: `${level.percent}%` }} /></div>
          </div>
        )}
      </section>
      {quests.length > 0 && (
        <Card className="pop-in mt-4">
          <h2 className="text-lg font-semibold">Quests completed</h2>
          <ul className="mt-2 space-y-1">
            {quests.map((q) => (
              <li key={q.id} className="flex items-center justify-between gap-3"><span>✓ {q.title}</span><span className="font-semibold text-ok">+{q.bonus} XP</span></li>
            ))}
          </ul>
        </Card>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={onAgain}>Another round</Button>
        <Link href="/" className="inline-flex min-h-11 items-center px-3 font-semibold text-ink-2 underline underline-offset-4 hover:text-ink">Back home</Link>
      </div>
    </div>
  )
}
