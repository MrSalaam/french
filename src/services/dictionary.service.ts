import { dictionaryNorm } from '@/domain/dictionary'
import { dictionaryRepo, type EntryRow } from '@/repositories/dictionary.repo'

export interface SenseView {
  gloss: string
  labels?: string[]
  examples?: { fr: string; en: string }[]
}
export interface EntryView {
  word: string
  pos: string
  gender: string | null
  ipa: string | null
  senses: SenseView[]
}
export interface FormView {
  word: string
  lemma: string
  note: string
}
export interface WordLookup {
  query: string
  entries: EntryView[]
  /** How the typed word relates to a headword: "first-person plural present indicative of manger". */
  forms: FormView[]
}
export interface SearchResult extends WordLookup {
  /** Headwords that start with the text. */
  similar: EntryView[]
  /** Headwords whose English meanings match. */
  byMeaning: EntryView[]
}

const POS_NAMES: Record<string, string> = {
  noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', pron: 'pronoun', prep: 'preposition', conj: 'conjunction', intj: 'interjection',
  det: 'determiner', num: 'number', phrase: 'phrase', prep_phrase: 'phrase', proverb: 'proverb', particle: 'particle', contraction: 'contraction', article: 'article',
}
export const posName = (pos: string) => POS_NAMES[pos] ?? pos

const view = (r: EntryRow): EntryView => ({ word: r.word, pos: r.pos, gender: r.gender, ipa: r.ipa, senses: Array.isArray(r.senses) ? (r.senses as SenseView[]) : [] })

async function lookupNorm(norm: string, query: string): Promise<WordLookup> {
  const rows = await dictionaryRepo.exact(norm)
  const direct = rows.filter((r) => !r.formOf)
  const formRows = rows.filter((r) => r.formOf)
  // Grammatical forms first ("first-person singular present of avoir"); "alternative form of" last.
  const weak = (n: string) => /^(alternative|obsolete|nonstandard|misspelling)/i.test(n)
  const forms: FormView[] = formRows.map((r) => ({ word: r.word, lemma: r.formOf!, note: r.note ?? '' })).sort((a, b) => Number(weak(a.note)) - Number(weak(b.note)))
  // A form shows its headword's meanings too, unless that headword is already listed.
  const have = new Set(direct.map((r) => `${r.word}|${r.pos}`))
  const lemmaRows = (await dictionaryRepo.lemmas([...new Set(formRows.map((r) => r.formOf!))])).filter((r) => !have.has(`${r.word}|${r.pos}`))
  return { query, entries: [...direct, ...lemmaRows].map(view), forms }
}

const cleanQuery = (q: string) => q.replace(/\s+/g, ' ').trim().slice(0, 60)

export const dictionaryService = {
  /** One word, for tapping a word in a lesson. Tries the whole word, then the word without a trailing hyphenated part. */
  async word(raw: string): Promise<WordLookup> {
    const query = cleanQuery(raw)
    const norm = dictionaryNorm(query)
    if (!norm) return { query, entries: [], forms: [] }
    return lookupNorm(norm, query)
  },

  /** The dictionary search: French to English (headword and forms) and English to French (meanings), in one answer. */
  async search(raw: string): Promise<SearchResult> {
    const query = cleanQuery(raw)
    const norm = dictionaryNorm(query)
    if (norm.length < 2) return { query, entries: [], forms: [], similar: [], byMeaning: [] }
    const [found, similar, meaning] = await Promise.all([lookupNorm(norm, query), dictionaryRepo.prefix(norm, 12), dictionaryRepo.byMeaning(query, 15)])
    const shown = new Set(found.entries.map((e) => `${e.word}|${e.pos}`))
    return {
      ...found,
      similar: similar.map(view).filter((e) => !shown.has(`${e.word}|${e.pos}`)).slice(0, 10),
      byMeaning: meaning.map(view).filter((e) => !shown.has(`${e.word}|${e.pos}`)),
    }
  },
}
