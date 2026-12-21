import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { xpRepo } from '@/repositories/xp.repo'
import { unlockedLessonIds } from './vocabulary.service'
import { CANADA_THEMES } from '../../content/canada'

export type DeckSource = 'course' | 'canada' | 'weak'
/** How many cards a deck may hold; `0` means every card available. */
export const DECK_SIZES = [20, 50, 100, 0] as const

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
const clean = (r: { fr: string; en: string }) => r.fr.length <= 60 && r.en.length <= 80 && !/[/()…]/.test(r.fr + r.en)

export const cardsService = {
  /**
   * A random deck. `course` draws from the lessons the student has unlocked; `canada` from the Life in Canada
   * word list. Entries with alternatives or fragments are skipped: they do not make a clean card.
   */
  async deck(userId: string, size: number = 20, source: DeckSource = 'course') {
    const rows =
      source === 'canada'
        ? CANADA_THEMES.flatMap((t) => t.words.map((w) => ({ id: `canada:${w.fr}`, fr: w.fr, en: w.en })))
        : source === 'weak'
          ? (await xpRepo.weakWords(userId, 200)).map((w) => ({ id: `weak:${w.fr}`, fr: w.fr, en: w.en }))
          : await vocabularyRepo.phrasesFor(await unlockedLessonIds(userId))
    const usable = shuffled(rows.filter(clean))
    return size > 0 ? usable.slice(0, size) : usable
  },
}
