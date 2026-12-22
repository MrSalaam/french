import { dayNumber, seededShuffle } from '@/domain/random'
import { levelFor } from '@/domain/xp'
import { HttpError } from '@/lib/http'
import { practiceRepo } from '@/repositories/practice.repo'
import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { xpRepo } from '@/repositories/xp.repo'
import { unlockedLessonIds } from './vocabulary.service'
import { xpService } from './xp.service'

export const DAILY_QUESTIONS = 5
const PAIRS = 6
const ROUNDS = 3
const BUILD = 8

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export interface DailyQuestion {
  prompt: string
  options: { text: string; correct: boolean }[]
  why: string
}

export const gamesService = {
  /** Rounds of word pairs for the matching game: short words and phrases from unlocked lessons, each pair unique. */
  async matchRounds(userId: string): Promise<{ id: string; fr: string; en: string }[][]> {
    const rows = await vocabularyRepo.phrasesFor(await unlockedLessonIds(userId))
    const seenEn = new Set<string>()
    const usable = shuffled(rows.filter((r) => r.fr.length <= 24 && r.en.length <= 30 && !/[/()…]/.test(r.fr + r.en))).filter((r) => {
      if (seenEn.has(r.en)) return false
      seenEn.add(r.en)
      return true
    })
    const rounds: { id: string; fr: string; en: string }[][] = []
    for (let i = 0; i + 4 <= usable.length && rounds.length < ROUNDS; i += PAIRS) rounds.push(usable.slice(i, i + PAIRS))
    return rounds
  },

  /** Word-order questions from unlocked lessons, for the sentence builder. */
  async buildQuestions(userId: string) {
    const pool = await practiceRepo.orderPool(await unlockedLessonIds(userId), 150)
    return shuffled(pool.filter((q) => q.acceptedAnswers[0] && q.tokens.length >= 3))
      .slice(0, BUILD)
      .map((q) => ({ prompt: q.prompt, sentence: q.acceptedAnswers[0], tokens: shuffled(q.tokens), why: q.explanation }))
  },

  /** The daily challenge: the same five questions for every student on a given day, playable once. */
  async daily(userId: string): Promise<{ done: true; score: number; total: number } | { done: false; day: number; questions: DailyQuestion[] }> {
    const played = await xpRepo.todayDaily(userId)
    if (played) return { done: true, score: Math.max(0, Math.round((played.amount - 20) / 10)), total: DAILY_QUESTIONS }
    const day = dayNumber()
    const pool = (await practiceRepo.dailyPool()).filter((q) => q.options.length >= 3 && q.options.filter((o) => o.isCorrect).length === 1)
    const questions = seededShuffle(pool, day)
      .slice(0, DAILY_QUESTIONS)
      .map((q, i) => ({ prompt: q.prompt, options: seededShuffle(q.options.map((o) => ({ text: o.text, correct: o.isCorrect })), day * 31 + i), why: q.explanation }))
    return { done: false, day, questions }
  },

  async submitDaily(userId: string, score: number) {
    if (await xpRepo.todayDaily(userId)) throw new HttpError(409, 'You have already played today’s challenge')
    const s = Math.max(0, Math.min(DAILY_QUESTIONS, Math.floor(score)))
    const before = await xpRepo.total(userId)
    const amount = 20 + 10 * s
    await xpService.award(userId, 'daily', amount)
    await xpRepo.addStudySeconds(userId, 90, 'vocabulary')
    const total = before + amount
    return { awarded: amount, score: s, total: DAILY_QUESTIONS, level: levelFor(total), leveledUp: levelFor(total).level > levelFor(before).level }
  },
}
