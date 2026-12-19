import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { unlockedLessonIds } from './vocabulary.service'

const DECK = 20

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export const cardsService = {
  /** A random deck from the lessons the student has unlocked. Entries with alternatives or fragments are skipped: they do not make a clean card. */
  async deck(userId: string) {
    const lessonIds = await unlockedLessonIds(userId)
    const rows = await vocabularyRepo.phrasesFor(lessonIds)
    const usable = rows.filter((r) => r.fr.length <= 60 && r.en.length <= 80 && !/[/()…]/.test(r.fr + r.en))
    return shuffled(usable).slice(0, DECK)
  },
}
