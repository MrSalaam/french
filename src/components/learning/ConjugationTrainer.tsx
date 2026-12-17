'use client'

import { useRef, useState } from 'react'
import { Button, Card, ProgressBar } from '@/components/ui/primitives'
import { PERSONS, TENSES, acceptedForms, conjugate, cue, cueFor, type TenseId } from '@/domain/conjugation'
import { normaliseAnswer, stripAccents } from '@/domain/grading'
import { VERBS, type Verb } from '@/domain/verbs'

const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ']
const ROUND = 10

type VerbSet = 'all' | 'regular' | 'irregular'
type TenseChoice = TenseId | 'mixed'
interface Prompt { verb: Verb; tense: TenseId; person: number }
interface Miss { prompt: Prompt; given: string }

const pick = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const tenseLabel = (t: TenseId) => TENSES.find((x) => x.id === t)!.label

function buildRound(set: VerbSet, tense: TenseChoice): Prompt[] {
  const pool = VERBS.filter((v) => (set === 'all' ? true : set === 'regular' ? v.regular : !v.regular))
  const out: Prompt[] = []
  while (out.length < ROUND) {
    const verb = pick(pool)
    if (out.at(-1)?.verb === verb) continue // never the same verb twice in a row
    out.push({ verb, tense: tense === 'mixed' ? pick(TENSES.map((t) => t.id)) : tense, person: Math.floor(Math.random() * 6) })
  }
  return out
}

/** Practise conjugation, or look a verb up. Checked in the browser: there is no score to protect. */
export function ConjugationTrainer() {
  const [tab, setTab] = useState<'practise' | 'lookup'>('practise')
  return (
    <div>
      <div role="tablist" aria-label="Conjugation" className="mb-6 inline-flex rounded-xl border border-line bg-surface p-1">
        {(
          [
            ['practise', 'Practise'],
            ['lookup', 'Look up a verb'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`min-h-10 rounded-lg px-4 font-semibold ${tab === id ? 'bg-accent text-accent-ink' : 'text-ink-2 hover:text-ink'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === 'practise' ? <Practise /> : <Lookup />}
    </div>
  )
}

function Practise() {
  const [set, setSet] = useState<VerbSet>('all')
  const [tense, setTense] = useState<TenseChoice>('present')
  const [round, setRound] = useState<Prompt[] | null>(null)
  const [i, setI] = useState(0)
  const [given, setGiven] = useState('')
  const [verdict, setVerdict] = useState<null | 'right' | 'accent' | 'wrong'>(null)
  const [misses, setMisses] = useState<Miss[]>([])
  const [right, setRight] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  function start() {
    setRound(buildRound(set, tense))
    setI(0)
    setGiven('')
    setVerdict(null)
    setMisses([])
    setRight(0)
  }

  if (!round) {
    return (
      <Card>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block font-medium">
            Tense
            <select value={tense} onChange={(e) => setTense(e.target.value as TenseChoice)} className="mt-1.5 min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-base">
              {TENSES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
              <option value="mixed">All tenses, mixed</option>
            </select>
          </label>
          <label className="block font-medium">
            Verbs
            <select value={set} onChange={(e) => setSet(e.target.value as VerbSet)} className="mt-1.5 min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-base">
              <option value="all">All {VERBS.length} verbs</option>
              <option value="regular">Regular verbs only</option>
              <option value="irregular">Irregular verbs only</option>
            </select>
          </label>
        </div>
        <p className="mt-4 text-ink-2">{ROUND} prompts. Type the verb form for the person shown, without the pronoun. For the passé composé, include the helper verb (ai mangé).</p>
        <div className="mt-5">
          <Button onClick={start}>Start</Button>
        </div>
      </Card>
    )
  }

  const done = i >= round.length
  if (done) {
    return (
      <Card>
        <h2 className="text-3xl font-semibold">{right} of {round.length}</h2>
        <p className="mt-2 text-ink-2">{misses.length === 0 ? 'Every form correct.' : 'These are worth another look:'}</p>
        {misses.length > 0 && (
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
            {misses.map((m, k) => {
              const answer = acceptedForms(m.prompt.verb, m.prompt.tense, m.prompt.person)[0]
              return (
                <li key={k} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                  <span>
                    <span lang="fr" className="font-semibold">{m.prompt.verb.inf}</span> <span className="text-ink-3">{tenseLabel(m.prompt.tense)}, {PERSONS[m.prompt.person]}</span>
                  </span>
                  <span>
                    <span lang="fr" className="text-danger! line-through decoration-danger/70">{m.given || 'no answer'}</span>{' '}
                    <span lang="fr" className="font-semibold text-ok!">{answer}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={start}>Another round</Button>
          <Button tone="secondary" onClick={() => setRound(null)}>Change settings</Button>
        </div>
      </Card>
    )
  }

  const p = round[i]
  const accepted = acceptedForms(p.verb, p.tense, p.person)
  const shown = conjugate(p.verb, p.tense)[p.person]

  function check() {
    const g = normaliseAnswer(given)
    const ok = accepted.some((a) => normaliseAnswer(a) === g)
    const almost = !ok && g !== '' && accepted.some((a) => stripAccents(normaliseAnswer(a)) === stripAccents(g))
    setVerdict(ok ? 'right' : almost ? 'accent' : 'wrong')
    if (ok) setRight((n) => n + 1)
    else setMisses((m) => [...m, { prompt: p, given }])
  }
  function next() {
    setI((n) => n + 1)
    setGiven('')
    setVerdict(null)
    window.setTimeout(() => input.current?.focus(), 0)
  }

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex items-center gap-4">
        <div className="flex-1"><ProgressBar value={(i / round.length) * 100} label="Round progress" /></div>
        <p className="text-sm text-ink-3">{i + 1} of {round.length}</p>
      </div>
      <Card>
        <p className="text-ink-3">Conjugate in the {tenseLabel(p.tense).toLowerCase()}</p>
        <h2 lang="fr" className="mt-1 text-4xl font-semibold">{p.verb.inf}</h2>
        <p className="text-ink-2">{p.verb.en}</p>
        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault()
            if (verdict === null) check()
            else next()
          }}
        >
          <div className="flex items-center gap-3">
            <span lang="fr" className="shrink-0 text-xl font-semibold">{cueFor(p.tense, shown, p.person)}</span>
            <input
              ref={input}
              autoFocus
              lang="fr"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label={`${PERSONS[p.person]} form`}
              value={given}
              disabled={verdict !== null}
              onChange={(e) => setGiven(e.target.value)}
              className="min-h-14 w-full min-w-0 rounded-xl border-2 border-line bg-surface px-4 py-2 text-xl outline-none focus:border-accent disabled:opacity-70"
            />
          </div>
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
            <p role="status" className={`mt-4 rounded-xl px-4 py-3 ${verdict === 'right' ? 'bg-ok-soft text-ok' : 'bg-danger-soft text-danger'}`}>
              {verdict === 'right' ? 'Correct.' : verdict === 'accent' ? 'Almost: check the accents. It is ' : 'Not quite. It is '}
              {verdict !== 'right' && <span lang="fr" className="font-semibold text-ok!">{accepted[0]}</span>}
              {verdict !== 'right' && accepted.length > 1 && <span className="text-ink-2"> (agreement: {accepted.slice(1).join(', ')})</span>}
            </p>
          )}
          <div className="mt-5">
            <Button type="submit" className="w-full sm:w-auto">{verdict === null ? 'Check' : i === round.length - 1 ? 'See results' : 'Next'}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

function Lookup() {
  const sorted = [...VERBS].sort((a, b) => a.inf.localeCompare(b.inf, 'fr'))
  const [inf, setInf] = useState('aller')
  const v = VERBS.find((x) => x.inf === inf) ?? sorted[0]
  return (
    <div>
      <label className="block max-w-sm font-medium">
        Verb
        <select value={inf} onChange={(e) => setInf(e.target.value)} className="mt-1.5 min-h-12 w-full rounded-xl border-2 border-line bg-surface px-3 text-base">
          {sorted.map((x) => (
            <option key={x.inf} value={x.inf}>{x.inf}, {x.en}</option>
          ))}
        </select>
      </label>
      <p className="mt-3 text-ink-2">
        <span lang="fr" className="font-semibold">{v.inf}</span>: {v.en}. Past participle <span lang="fr" className="font-semibold">{v.participle}</span>, with {v.aux === 'être' ? 'être' : 'avoir'} in the passé composé.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="bg-surface-2 text-left text-sm text-ink-2">
              {TENSES.map((t) => (
                <th key={t.id} scope="col" className="px-4 py-3 font-semibold">{t.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {PERSONS.map((_, p) => (
              <tr key={p}>
                {TENSES.map((t) => {
                  const f = conjugate(v, t.id)[p]
                  const c = t.id === 'subjonctif' ? cueFor(t.id, f, p) : cue(f, p)
                  return (
                    <td key={t.id} lang="fr" className="px-4 py-2.5 align-top">
                      <span className="text-ink-3!">{c}</span>
                      {c.endsWith('’') ? '' : ' '}
                      <span className="font-medium">{f}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink-3">Verbs conjugated with être agree with the subject in the passé composé (je suis allé or allée).</p>
    </div>
  )
}
