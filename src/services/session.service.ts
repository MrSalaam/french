import { dictationService } from './dictation.service'
import { unlockedLessonIds, vocabularyService } from './vocabulary.service'
import { practiceRepo } from '@/repositories/practice.repo'
import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { xpRepo } from '@/repositories/xp.repo'

export type Step =
  | { kind: 'card'; id: string; fr: string; en: string; note: string | null; isNew: boolean }
  | { kind: 'quiz'; prompt: string; audio: string | null; options: { text: string; correct: boolean }[]; why: string }
  | { kind: 'listen'; fr: string; en: string; options: string[] }
  | { kind: 'dictation'; fr: string; en: string }

const CARDS = 8
const QUIZ = 3
const LISTEN = 3
const DICTATION = 2

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Mix the kinds so the session never repeats the same exercise too many times in a row. */
function interleave(groups: Step[][]): Step[] {
  const out: Step[] = []
  const queues = groups.map((g) => [...g]).sort((a, b) => b.length - a.length)
  while (queues.some((q) => q.length)) {
    for (const q of queues) {
      const s = q.shift()
      if (s) out.push(s)
    }
  }
  return out
}

const clean = (fr: string, en: string) => fr.length >= 2 && fr.length <= 32 && en.length <= 60 && !/[/()…]/.test(fr + en)

export const sessionService = {
  /**
   * Today's session: due and new word cards, a few quiz questions from lessons the student has unlocked, a few
   * listen-and-choose words (including words they have been missing), and a couple of dictation phrases.
   */
  async plan(userId: string): Promise<{ steps: Step[]; minutes: number }> {
    const lessonIds = await unlockedLessonIds(userId)
    const [cardRows, pool, phrases, weak, dictation] = await Promise.all([
      vocabularyService.session(userId),
      practiceRepo.mcqPool(lessonIds, 120),
      vocabularyRepo.phrasesFor(lessonIds),
      xpRepo.weakWords(userId, 6),
      dictationService.session(userId),
    ])

    const cards: Step[] = cardRows.slice(0, CARDS).map((c) => ({ kind: 'card', id: c.id, fr: c.fr, en: c.en, note: c.note, isNew: c.isNew }))

    const quiz: Step[] = shuffled(pool.filter((q) => q.options.length >= 3 && q.options.filter((o) => o.isCorrect).length === 1))
      .slice(0, QUIZ)
      .map((q) => ({ kind: 'quiz', prompt: q.prompt, audio: q.audioText, options: shuffled(q.options.map((o) => ({ text: o.text, correct: o.isCorrect }))), why: q.explanation }))

    const usable = phrases.filter((p) => clean(p.fr, p.en))
    const known = new Set(cardRows.map((c) => c.fr))
    const chosen = [...weak.filter((w) => clean(w.fr, w.en)).slice(0, 2), ...shuffled(usable.filter((p) => !known.has(p.fr))).slice(0, LISTEN)].slice(0, LISTEN + 1)
    const meanings = [...new Set(usable.map((p) => p.en))]
    const listen: Step[] = chosen.map((w) => {
      const wrong = shuffled(meanings.filter((m) => m !== w.en)).slice(0, 3)
      return { kind: 'listen', fr: w.fr, en: w.en, options: shuffled([w.en, ...wrong]) }
    })

    const dict: Step[] = dictation.slice(0, DICTATION).map((p) => ({ kind: 'dictation', fr: p.fr, en: p.en }))

    const steps = interleave([cards, quiz, listen, dict])
    // About 12 seconds a card, 25 a question, 15 a listening word, 40 a dictation phrase.
    const seconds = cards.length * 12 + quiz.length * 25 + listen.length * 15 + dict.length * 40
    return { steps, minutes: Math.max(1, Math.round(seconds / 60)) }
  },
}
