import { db } from '@/lib/db'

export interface EntryRow {
  id: number
  word: string
  pos: string
  gender: string | null
  ipa: string | null
  senses: unknown
  formOf: string | null
  note: string | null
}

const select = { id: true, word: true, pos: true, gender: true, ipa: true, senses: true, formOf: true, note: true } as const

export const dictionaryRepo = {
  /** Every entry whose accent-free form matches exactly. */
  exact(norm: string): Promise<EntryRow[]> {
    return db.dictionaryEntry.findMany({ where: { norm }, select, take: 40, orderBy: { id: 'asc' } })
  },

  /** Headwords (not inflected forms) with these exact spellings. */
  lemmas(words: string[]): Promise<EntryRow[]> {
    if (words.length === 0) return Promise.resolve([])
    return db.dictionaryEntry.findMany({ where: { word: { in: words }, formOf: null }, select, take: 60, orderBy: { id: 'asc' } })
  },

  /** Headwords that start with the text, shortest first. */
  prefix(norm: string, take: number): Promise<EntryRow[]> {
    return db.dictionaryEntry.findMany({ where: { norm: { startsWith: norm }, formOf: null }, select, take, orderBy: [{ norm: 'asc' }, { id: 'asc' }] })
  },

  /** Headwords whose English meanings match the words typed, best match first. */
  async byMeaning(query: string, take: number): Promise<EntryRow[]> {
    return db.$queryRaw<EntryRow[]>`
      SELECT id, word, pos, gender, ipa, senses, "formOf", note
      FROM "DictionaryEntry"
      WHERE "formOf" IS NULL AND "glossesTsv" @@ plainto_tsquery('english', ${query})
      ORDER BY ts_rank("glossesTsv", plainto_tsquery('english', ${query})) DESC, length(word) ASC
      LIMIT ${take}`
  },
}
