import { gameLevel, type GameLevel } from '@/domain/levels'
import { dayNumber, seededShuffle } from '@/domain/random'
import { levelFor } from '@/domain/xp'
import { HttpError } from '@/lib/http'
import { practiceRepo } from '@/repositories/practice.repo'
import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { userRepo } from '@/repositories/user.repo'
import { xpRepo } from '@/repositories/xp.repo'
import { unlockedLessonIds } from './vocabulary.service'
import { xpService } from './xp.service'

export const DAILY_QUESTIONS = 5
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
  async levelFor(userId: string): Promise<GameLevel> {
    const prefs = await userRepo.getSettings(userId)
    return gameLevel(prefs?.profile?.currentStage ?? 1)
  },

  /**
   * Rounds of word pairs for the matching game. The pairs get harder with the student's stage: more pairs a round,
   * longer words and phrases, and a bigger share from the lessons they have just reached. Words they have been
   * missing are mixed in at every level.
   */
  async matchRounds(userId: string): Promise<{ level: GameLevel; rounds: { id: string; fr: string; en: string }[][] }> {
    const level = await this.levelFor(userId)
    const [rows, weak] = await Promise.all([vocabularyRepo.phrasesOrdered(await unlockedLessonIds(userId)), xpRepo.weakWords(userId, 12)])
    const fits = (r: { fr: string; en: string }) => r.fr.length >= 2 && r.fr.length <= level.maxFr && r.en.length <= level.maxEn && !/[/()…]/.test(r.fr + r.en)
    const seenEn = new Set<string>()
    const unique = (r: { fr: string; en: string }) => (seenEn.has(r.en) ? false : (seenEn.add(r.en), true))

    const usable = rows.filter(fits)
    // The newest part of the course counts as "recent"; the pool is drawn from it more often at higher levels.
    const cut = Math.floor(usable.length * (1 - Math.max(0.25, level.recent / 2)))
    const recent = shuffled(usable.slice(cut))
    const older = shuffled(usable.slice(0, cut))
    const missed = weak.filter(fits).map((w) => ({ id: `weak:${w.fr}`, fr: w.fr, en: w.en }))
    const pool: { id: string; fr: string; en: string }[] = []
    const want = level.pairs * ROUNDS
    while (pool.length < want && (recent.length || older.length || missed.length)) {
      const roll = Math.random()
      const next = roll < 0.15 && missed.length ? missed.shift() : roll < 0.15 + level.recent * 0.85 && recent.length ? recent.shift() : older.length ? older.shift() : recent.shift() ?? missed.shift()
      if (next && unique(next)) pool.push(next)
    }
    const rounds: { id: string; fr: string; en: string }[][] = []
    for (let i = 0; i + 4 <= pool.length && rounds.length < ROUNDS; i += level.pairs) rounds.push(pool.slice(i, i + level.pairs))
    return { level, rounds }
  },

  /** Word-order questions from unlocked lessons, for the sentence builder. */
  async buildQuestions(userId: string) {
    const pool = await practiceRepo.orderPool(await unlockedLessonIds(userId), 150)
    return shuffled(pool.filter((q) => q.acceptedAnswers[0] && q.tokens.length >= 3))
      .slice(0, BUILD)
      .map((q) => ({ prompt: q.prompt, sentence: q.acceptedAnswers[0], tokens: shuffled(q.tokens), why: q.explanation }))
  },

  /** The daily challenge: the same five questions for every student on a given day, playable once. */
  async daily(userId: string): Promise<{ done: true; score: number; total: number } | { done: false; day: number; band: string; questions: DailyQuestion[] }> {
    const played = await xpRepo.todayDaily(userId)
    if (played) return { done: true, score: Math.max(0, Math.round((played.amount - 20) / 10)), total: DAILY_QUESTIONS }
    const day = dayNumber()
    const level = await this.levelFor(userId)
    const pool = (await practiceRepo.dailyPool(level.stages)).filter((q) => q.options.length >= 3 && q.options.filter((o) => o.isCorrect).length === 1)
    // The same questions for everyone at the same level on the same day: the seed includes the level.
    const questions = seededShuffle(pool, day * 7 + level.stages[0])
      .slice(0, DAILY_QUESTIONS)
      .map((q, i) => ({ prompt: q.prompt, options: seededShuffle(q.options.map((o) => ({ text: o.text, correct: o.isCorrect })), day * 31 + i + level.stages[0]), why: q.explanation }))
    return { done: false, day, band: level.band, questions }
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
