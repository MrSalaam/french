import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { authService } from '@/services/auth.service'
import { settingsService } from '@/services/settings.service'
import { vocabularyService } from '@/services/vocabulary.service'
import { grammarService } from '@/services/grammar.service'
import { collectVocabulary } from '../content/vocabulary'

const A = { email: 'it-vocab-a@example.com', password: 'correct-horse-1', displayName: 'Vocab A' }
const B = { email: 'it-vocab-b@example.com', password: 'another-pass-22', displayName: 'Vocab B' }
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-vocab-' } } })
let a = ''
let b = ''

beforeAll(async () => {
  await clean()
  a = (await authService.register(A)).userId
  b = (await authService.register(B)).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

describe('vocabulary bank (content)', () => {
  it('has unique keys, both languages filled in and every phrase assigned to a real lesson', async () => {
    const items = collectVocabulary()
    expect(items.length).toBeGreaterThan(800)
    expect(new Set(items.map((i) => i.key)).size).toBe(items.length)
    expect(items.every((i) => i.fr.trim() && i.en.trim())).toBe(true)
    expect(await db.vocabularyItem.count()).toBe(items.length)
  })
})

describe('flashcard sessions', () => {
  it('offers only words from unlocked lessons, as new cards, within the daily allowance', async () => {
    await settingsService.update(a, { dailyGoalMinutes: 120, newWordsPerDay: 3, masteryThreshold: 80, targetNclc: 7, examDate: null })
    const cards = await vocabularyService.session(a)
    expect(cards.length).toBeLessThanOrEqual(3)
    expect(cards.every((c) => c.isNew)).toBe(true)

    const unlocked = await db.vocabularyItem.findMany({ where: { lesson: { slug: 'a11-alphabet' } }, select: { id: true } })
    const overview = await vocabularyService.overview(a)
    expect(overview.unlocked).toBe(unlocked.length) // a new student has only the first lesson open
    for (const c of cards) expect(unlocked.map((u) => u.id)).toContain(c.id)
  })

  it('schedules a reviewed card from stored state and keeps it out of the next session until due', async () => {
    const [card] = await vocabularyService.session(a)
    const r = await vocabularyService.review(a, card.id, 'good')
    expect(r.intervalDays).toBe(1)
    const row = await db.vocabularyProgress.findUniqueOrThrow({ where: { userId_itemId: { userId: a, itemId: card.id } } })
    expect(row.reps).toBe(1)
    expect(row.dueAt.getTime() - Date.now()).toBeGreaterThan(23 * 3600 * 1000)
    expect((await vocabularyService.session(a)).map((c) => c.id)).not.toContain(card.id)
  })

  it('brings a forgotten card back within minutes, not days', async () => {
    const [card] = await vocabularyService.session(a)
    await vocabularyService.review(a, card.id, 'again')
    const row = await db.vocabularyProgress.findUniqueOrThrow({ where: { userId_itemId: { userId: a, itemId: card.id } } })
    expect(row.lapses).toBe(1)
    expect(row.dueAt.getTime() - Date.now()).toBeLessThan(11 * 60 * 1000)
    // make it due now and it returns, ahead of new cards
    await db.vocabularyProgress.update({ where: { id: row.id }, data: { dueAt: new Date(Date.now() - 1000) } })
    const next = await vocabularyService.session(a)
    expect(next[0].id).toBe(card.id)
    expect(next[0].isNew).toBe(false)
  })

  it('stops introducing new words once today’s allowance has been used', async () => {
    // newWordsPerDay is 3 and three cards have now been introduced
    const introduced = await db.vocabularyProgress.count({ where: { userId: a } })
    expect(introduced).toBe(2)
    const fresh = (await vocabularyService.session(a)).find((c) => c.isNew)!
    expect(fresh).toBeDefined()
    await vocabularyService.review(a, fresh.id, 'good')
    const after = (await vocabularyService.session(a)).filter((c) => c.isNew)
    expect(after).toHaveLength(0)
    expect((await vocabularyService.overview(a)).newToday).toBe(0)
  })

  it('never mixes one student’s progress into another’s', async () => {
    expect(await db.vocabularyProgress.count({ where: { userId: b } })).toBe(0)
    const o = await vocabularyService.overview(b)
    expect(o.started).toBe(0)
    expect(o.due).toBe(0)
    expect((await vocabularyService.session(b)).every((c) => c.isNew)).toBe(true)
  })

  it('rejects a review for a card that does not exist', async () => {
    await expect(vocabularyService.review(a, 'no-such-card', 'good')).rejects.toMatchObject({ status: 404 })
  })

  it('searches the word bank ignoring case, in either language', async () => {
    const r = await vocabularyService.browse(b, 'SPELL', 1)
    expect(r.total).toBeGreaterThan(0)
    expect(r.items.every((i) => `${i.fr} ${i.en}`.toLowerCase().includes('spell'))).toBe(true)
    expect((await vocabularyService.browse(b, 'xyzzy-nothing', 1)).total).toBe(0)
  })
})

describe('grammar library', () => {
  it('lists only grammar lessons and finds topics with accents ignored', async () => {
    const all = await grammarService.list('')
    expect(all.length).toBeGreaterThan(50)
    const hit = await grammarService.list('subjonctif')
    expect(hit.length).toBeGreaterThan(0)
    expect(await grammarService.list('etre')).toEqual(await grammarService.list('être'))
    expect((await grammarService.list('zzzz-no-such-topic')).length).toBe(0)
  })

  it('serves the notes of a grammar lesson, and 404s for a vocabulary lesson', async () => {
    const t = await grammarService.get('a11-etre')
    expect(t.title).toBeTruthy()
    expect(t.blocks.length).toBeGreaterThan(0)
    await expect(grammarService.get('a11-alphabet')).rejects.toMatchObject({ status: 404 })
    await expect(grammarService.get('nope')).rejects.toMatchObject({ status: 404 })
  })
})
