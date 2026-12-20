import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { dictionaryNorm, frenchWords } from '@/domain/dictionary'
import { dictionaryService } from '@/services/dictionary.service'

const rows = [
  { word: 'zorbler', pos: 'verb', senses: [{ gloss: 'to wibble about happily', examples: [{ fr: 'Il zorble.', en: 'He wibbles.' }] }], glosses: 'to wibble about happily' },
  { word: 'zorblons', pos: 'verb', senses: [], formOf: 'zorbler', note: 'first-person plural present indicative', glosses: '' },
  { word: 'élan-zorbe', pos: 'noun', gender: 'm', senses: [{ gloss: 'a gloriously wibbly moose' }], glosses: 'a gloriously wibbly moose' },
].map((r) => ({ ...r, norm: dictionaryNorm(r.word) }))

beforeAll(async () => {
  await db.dictionaryEntry.deleteMany({ where: { norm: { in: rows.map((r) => r.norm) } } })
  await db.dictionaryEntry.createMany({ data: rows })
})
afterAll(async () => {
  await db.dictionaryEntry.deleteMany({ where: { norm: { in: rows.map((r) => r.norm) } } })
  await db.$disconnect()
})

describe('dictionary text helpers', () => {
  it('folds accents, ligatures, case and curly apostrophes', () => {
    expect(dictionaryNorm('Être')).toBe('etre')
    expect(dictionaryNorm('cœur')).toBe('coeur')
    expect(dictionaryNorm('L’été')).toBe("l'ete")
  })
  it('finds the words in a French sentence, without elisions', () => {
    expect(frenchWords('Je m’appelle Ada, c’est peut-être là.')).toEqual(['Je', 'm', 'appelle', 'Ada', 'c', 'est', 'peut-être', 'là'])
  })
})

describe('dictionary lookups', () => {
  it('shows an inflected form together with its headword and meanings', async () => {
    const r = await dictionaryService.word('zorblons')
    expect(r.forms).toEqual([{ word: 'zorblons', lemma: 'zorbler', note: 'first-person plural present indicative' }])
    expect(r.entries.map((e) => e.word)).toEqual(['zorbler'])
    expect(r.entries[0].senses[0].gloss).toContain('wibble')
  })

  it('finds words without accents typed, and prefixes', async () => {
    const r = await dictionaryService.search('elan-zorbe')
    expect(r.entries.map((e) => e.word)).toContain('élan-zorbe')
    const p = await dictionaryService.search('zorbl')
    expect(p.similar.map((e) => e.word)).toContain('zorbler')
  })

  it('finds French words by their English meaning', async () => {
    const r = await dictionaryService.search('wibbly moose')
    expect(r.byMeaning.map((e) => e.word)).toContain('élan-zorbe')
  })

  it('returns nothing for a very short or unknown query', async () => {
    expect((await dictionaryService.search('z')).entries).toEqual([])
    expect((await dictionaryService.word('qqqqxxxx')).entries).toEqual([])
  })
})
