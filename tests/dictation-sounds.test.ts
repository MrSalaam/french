import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { audioKey, normaliseSpeakText } from '@/lib/audio-key'
import { authService } from '@/services/auth.service'
import { cardsService } from '@/services/cards.service'
import { dictationService } from '@/services/dictation.service'
import { collectSpeakTexts } from '../content/audio-texts'
import { SOUND_GROUPS } from '../content/sounds'
import { CANADA_THEMES } from '../content/canada'

const A = { email: 'it-dict-a@example.com', password: 'correct-horse-1', displayName: 'Dict A' }
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-dict-' } } })
let a = ''

beforeAll(async () => {
  await clean()
  a = (await authService.register(A)).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

describe('sound drills (content)', () => {
  it('every set has two or three distinct words, and the groups have unique ids and a tip', () => {
    expect(new Set(SOUND_GROUPS.map((g) => g.id)).size).toBe(SOUND_GROUPS.length)
    for (const g of SOUND_GROUPS) {
      expect(g.tip.length, g.id).toBeGreaterThan(40)
      expect(g.sets.length, g.id).toBeGreaterThanOrEqual(4)
      for (const set of g.sets) {
        expect(set.length, `${g.id} ${set}`).toBeGreaterThanOrEqual(2)
        expect(set.length, `${g.id} ${set}`).toBeLessThanOrEqual(3)
        expect(new Set(set).size, `${g.id} ${set}`).toBe(set.length)
      }
    }
  })

  it('has a recording planned for every word, so a quiz never plays silence', () => {
    const planned = new Set(collectSpeakTexts().map((t) => audioKey(t)))
    for (const g of SOUND_GROUPS) for (const set of g.sets) for (const w of set) expect(planned.has(audioKey(normaliseSpeakText(w))), w).toBe(true)
  })
})

describe('life in Canada word list', () => {
  it('has unique themes, no duplicate entries, and a planned recording for each', () => {
    expect(new Set(CANADA_THEMES.map((t) => t.id)).size).toBe(CANADA_THEMES.length)
    const planned = new Set(collectSpeakTexts().map((t) => audioKey(t)))
    const seen = new Set<string>()
    for (const t of CANADA_THEMES) {
      expect(t.words.length, t.id).toBeGreaterThanOrEqual(10)
      for (const w of t.words) {
        expect(w.fr.trim(), w.fr).toBe(w.fr)
        expect(w.en.length, w.fr).toBeGreaterThan(0)
        expect(seen.has(w.fr), `duplicate ${w.fr}`).toBe(false)
        seen.add(w.fr)
        expect(planned.has(audioKey(normaliseSpeakText(w.fr))), w.fr).toBe(true)
      }
    }
  })
})

describe('dictation', () => {
  it('offers only usable phrases from lessons the student has unlocked', async () => {
    const phrases = await dictationService.session(a)
    expect(phrases.length).toBeGreaterThan(0)
    expect(phrases.length).toBeLessThanOrEqual(8)

    // A brand-new student has only the first lesson open.
    const firstLesson = await db.vocabularyItem.findMany({ where: { lesson: { slug: 'a11-alphabet' } }, select: { id: true } })
    expect(phrases.every((p) => firstLesson.some((f) => f.id === p.id))).toBe(true)
    for (const p of phrases) {
      expect(p.fr.length).toBeGreaterThanOrEqual(6)
      expect(p.fr.length).toBeLessThanOrEqual(80)
      expect(p.fr).not.toMatch(/[/()…]/)
      expect(p.en.length).toBeGreaterThan(0)
    }
    expect(new Set(phrases.map((p) => p.id)).size).toBe(phrases.length)
  })

  it('draws from more lessons once they are unlocked', async () => {
    const alphabet = await db.lesson.findUniqueOrThrow({ where: { slug: 'a11-alphabet' } })
    await db.lessonProgress.create({ data: { userId: a, lessonId: alphabet.id, status: 'COMPLETED', bestScore: 100 } })
    const seen = new Set<string>()
    for (let i = 0; i < 12; i++) for (const p of await dictationService.session(a)) seen.add(p.id)
    const unlockedAfter = await db.vocabularyItem.findMany({ where: { lesson: { slug: { in: ['a11-alphabet', 'a11-accents'] } } }, select: { id: true } })
    expect([...seen].every((id) => unlockedAfter.some((u) => u.id === id))).toBe(true)
    expect(seen.size).toBeGreaterThan(8)
  })
})

describe('flashcards', () => {
  it('deals a deck of clean cards from unlocked lessons only', async () => {
    const deck = await cardsService.deck(a)
    expect(deck.length).toBeGreaterThan(0)
    expect(deck.length).toBeLessThanOrEqual(20)
    const firstLesson = await db.vocabularyItem.findMany({ where: { lesson: { slug: { in: ['a11-alphabet', 'a11-accents'] } } }, select: { id: true } })
    expect(deck.every((c) => firstLesson.some((f) => f.id === c.id))).toBe(true)
    for (const c of deck) expect(c.fr + c.en).not.toMatch(/[/()…]/)
    expect(new Set(deck.map((c) => c.id)).size).toBe(deck.length)
  })
})
