/**
 * Builds the dictionary rows from the Wiktionary French extract published by kaikki.org (CC BY-SA 4.0).
 *
 *   curl -o fr.jsonl https://kaikki.org/dictionary/French/kaikki.org-dictionary-French.jsonl
 *   npx tsx scripts/dictionary-build.ts fr.jsonl dictionary.jsonl
 *
 * Keeps the parts of speech a learner meets, drops obsolete and archaic senses, trims each entry to a few senses with one
 * translated example, and records inflected forms (mangeons, mangé) as short rows that point at their lemma.
 */
import { createReadStream, createWriteStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { dictionaryNorm } from '../src/domain/dictionary'

const [input, output] = process.argv.slice(2)
if (!input || !output) {
  console.error('usage: dictionary-build.ts <kaikki.jsonl> <out.jsonl>')
  process.exit(1)
}

const POS = new Set(['noun', 'verb', 'adj', 'adv', 'pron', 'prep', 'conj', 'intj', 'det', 'num', 'phrase', 'prep_phrase', 'proverb', 'particle', 'contraction', 'article'])
const DROP_TAGS = new Set(['obsolete', 'archaic', 'historical', 'dated', 'nonstandard', 'misspelling', 'proscribed', 'Louisiana', 'Cajun', 'Haiti', 'Belgium', 'Switzerland', 'Africa', 'Ivory-Coast', 'Mauritius', 'Réunion', 'Lorraine', 'Luxembourg'])
const LABELS = new Set(['colloquial', 'informal', 'slang', 'vulgar', 'offensive', 'figuratively', 'formal', 'literary', 'transitive', 'intransitive', 'reflexive', 'pronominal', 'rare', 'Quebec', 'Canada', 'countable', 'uncountable', 'plural-only', 'invariable'])
const GENDERS: Record<string, string> = { masculine: 'm', feminine: 'f' }

interface Sense {
  gloss: string
  labels?: string[]
  examples?: { fr: string; en: string }[]
}
interface Raw {
  word: string
  lang_code?: string
  pos: string
  sounds?: { ipa?: string }[]
  senses?: {
    glosses?: string[]
    tags?: string[]
    form_of?: { word: string }[]
    alt_of?: { word: string }[]
    examples?: { text?: string; translation?: string; english?: string }[]
  }[]
}

const cleanGloss = (g: string) => g.replace(/\s+/g, ' ').trim()
const ok = (w: string) => w.length > 0 && w.length <= 40 && !/[0-9]/.test(w) && w.split(' ').length <= 4

const out = createWriteStream(output)
const stats = { lemmas: 0, forms: 0, skipped: 0 }
const seenForms = new Set<string>()

const rl = createInterface({ input: createReadStream(input), crlfDelay: Infinity })
rl.on('line', (line) => {
  let e: Raw
  try {
    e = JSON.parse(line)
  } catch {
    return
  }
  if (e.lang_code !== 'fr' || !POS.has(e.pos) || !ok(e.word)) {
    stats.skipped++
    return
  }
  const senses = (e.senses ?? []).filter((s) => !(s.tags ?? []).some((t) => DROP_TAGS.has(t)))
  if (senses.length === 0) {
    stats.skipped++
    return
  }
  const ipa = e.sounds?.find((s) => s.ipa)?.ipa

  // An entry whose senses all say "form of X" is an inflected form: keep it as a pointer to its lemma.
  const formSenses = senses.filter((s) => s.form_of?.length || s.alt_of?.length)
  if (formSenses.length === senses.length) {
    const first = formSenses[0]
    const lemma = (first.form_of ?? first.alt_of)![0].word
    if (lemma === e.word) return
    const g = first.glosses ?? []
    const note = cleanGloss((g.length > 1 ? g[g.length - 1] : g[0] ?? '').replace(/:$/, ''))
    const key = `${e.word}|${lemma}`
    if (seenForms.has(key)) return
    seenForms.add(key)
    stats.forms++
    out.write(JSON.stringify({ word: e.word, norm: dictionaryNorm(e.word), pos: e.pos, senses: [], formOf: lemma, note: note.slice(0, 160), glosses: '' }) + '\n')
    return
  }

  const kept: Sense[] = []
  const genders = new Set<string>()
  for (const s of senses) {
    if (s.form_of?.length || s.alt_of?.length) continue
    const g = s.glosses ?? []
    if (g.length === 0) continue
    for (const t of s.tags ?? []) if (GENDERS[t]) genders.add(GENDERS[t])
    const gloss = cleanGloss(g.length > 1 && g[0].length < 50 ? `${g[0].replace(/:$/, '')}: ${g[g.length - 1]}` : g[g.length - 1])
    if (!gloss || kept.some((k) => k.gloss === gloss)) continue
    const labels = (s.tags ?? []).filter((t) => LABELS.has(t))
    const ex = (s.examples ?? []).find((x) => x.text && (x.translation || x.english) && x.text.length <= 140)
    kept.push({ gloss, ...(labels.length ? { labels } : {}), ...(ex ? { examples: [{ fr: ex.text!, en: (ex.translation ?? ex.english)! }] } : {}) })
    if (kept.length >= 6) break
  }
  if (kept.length === 0) return
  const gender = genders.size === 2 ? 'mf' : [...genders][0]
  stats.lemmas++
  out.write(
    JSON.stringify({
      word: e.word,
      norm: dictionaryNorm(e.word),
      pos: e.pos,
      gender,
      ipa,
      senses: kept,
      glosses: kept.slice(0, 4).map((k) => k.gloss).join('; ').slice(0, 400),
    }) + '\n'
  )
})
rl.on('close', () => {
  out.end()
  console.log(stats)
})
