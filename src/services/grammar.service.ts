import { blocksSchema, type Block } from '@/domain/content-blocks'
import { HttpError } from '@/lib/http'
import { grammarRepo } from '@/repositories/grammar.repo'

export interface GrammarEntry {
  slug: string
  title: string
  objective: string
  moduleTitle: string
  stageCode: string
}

const parse = (raw: unknown): Block[] => {
  const r = blocksSchema.safeParse(raw)
  return r.success ? r.data : []
}

/** Plain text of a lesson's notes, so a search for “passé composé” also finds lessons that only mention it in a table. */
const textOf = (blocks: Block[]) =>
  blocks
    .map((b) => {
      switch (b.type) {
        case 'text': return `${b.title ?? ''} ${b.body}`
        case 'phrases': return b.items.map((i) => `${i.fr} ${i.en} ${i.note ?? ''}`).join(' ')
        case 'table': return `${b.title ?? ''} ${b.head.join(' ')} ${b.rows.flat().join(' ')}`
        case 'dialogue': return b.lines.map((l) => `${l.fr} ${l.en}`).join(' ')
        case 'tip': return b.body
        case 'mistake': return `${b.wrong} ${b.right} ${b.why}`
      }
    })
    .join(' ')

const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// The notes are written in English, but learners search by the French name of a topic.
const FRENCH_TERMS: Record<string, string> = {
  subjonctif: 'subjunctive',
  conditionnel: 'conditional',
  passif: 'passive',
  gerondif: 'gerund',
  'participe present': 'present participle',
  'participe passe': 'past participle',
  impératif: 'imperative',
  imperatif: 'imperative',
  'discours indirect': 'reported speech',
  'pronoms relatifs': 'relative pronouns',
  relatifs: 'relative',
  comparatif: 'comparative',
  superlatif: 'superlative',
  negation: 'negation',
  adjectifs: 'adjective',
  adverbes: 'adverb',
  articles: 'article',
  pronoms: 'pronoun',
  prepositions: 'preposition',
  verbes: 'verb',
  nombres: 'number',
  genre: 'gender',
  pluriel: 'plural',
  questions: 'question',
  'futur antérieur': 'future perfect',
  'futur anterieur': 'future perfect',
}
const searchTerms = (q: string) => {
  const needle = fold(q.trim())
  const extra = Object.entries(FRENCH_TERMS).filter(([fr]) => needle.includes(fold(fr))).map(([, en]) => en)
  return needle ? [needle, ...extra] : []
}

export const grammarService = {
  /** The library index, optionally filtered. Accents are ignored in the search (“etre” finds “être”). */
  async list(q: string): Promise<GrammarEntry[]> {
    const rows = await grammarRepo.lessons()
    const terms = searchTerms(q)
    return rows
      .filter((r) => {
        if (terms.length === 0) return true
        const text = fold(`${r.title} ${r.objective} ${r.module.title} ${textOf(parse(r.content?.blocks))}`)
        return terms.some((t) => text.includes(t))
      })
      .map((r) => ({ slug: r.slug, title: r.title, objective: r.objective, moduleTitle: r.module.title, stageCode: r.module.stage.code }))
  },

  async get(slug: string) {
    const r = await grammarRepo.bySlug(slug)
    if (!r) throw new HttpError(404, 'Not found')
    return {
      slug: r.slug,
      title: r.title,
      objective: r.objective,
      moduleTitle: r.module.title,
      stageCode: r.module.stage.code,
      blocks: parse(r.content?.blocks),
    }
  },
}
