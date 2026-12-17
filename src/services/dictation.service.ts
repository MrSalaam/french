import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { unlockedLessonIds } from './vocabulary.service'

const ROUND = 8
// Long enough to be worth transcribing, short enough to hold in memory after one or two listens.
const MIN_CHARS = 6
const MAX_CHARS = 80

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export const dictationService = {
  /**
   * Phrases for a dictation round, drawn from the lessons the student has unlocked, so they only transcribe French
   * they have met. Paired forms ("le père / la mère") and fragments with brackets are skipped.
   */
  async session(userId: string) {
    const lessonIds = await unlockedLessonIds(userId)
    const rows = await vocabularyRepo.phrasesFor(lessonIds)
    const usable = rows.filter((r) => r.fr.length >= MIN_CHARS && r.fr.length <= MAX_CHARS && !/[/()…]/.test(r.fr))
    return shuffled(usable).slice(0, ROUND)
  },
}
