export type QType = 'MCQ' | 'TYPED' | 'ORDER'

export interface GradableQuestion {
  id: string
  type: QType
  acceptedAnswers: string[]
  options: { id: string; isCorrect: boolean; feedback: string | null }[]
  explanation: string
}

/** What the student submitted for one question. Exactly one field is relevant per question type. */
export interface Answer {
  optionId?: string
  text?: string
}

export interface QuestionResult {
  questionId: string
  correct: boolean
  /** TYPED only: right letters, wrong accents. Marked incorrect, but the student is told why. */
  accentOnly?: boolean
  answered: boolean
  feedback: string
}

/** Case, surrounding whitespace, final punctuation and apostrophe style are ignored. Accents are NOT. */
export function normaliseAnswer(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[«»"“”]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([?!:;])/g, '$1')
    .trim()
    .replace(/[.?!…,;:]+$/g, '')
    .trim()
}

export const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')

export function gradeQuestion(q: GradableQuestion, answer: Answer | undefined): QuestionResult {
  const base = { questionId: q.id }

  if (q.type === 'MCQ') {
    if (!answer?.optionId) return { ...base, correct: false, answered: false, feedback: q.explanation }
    const chosen = q.options.find((o) => o.id === answer.optionId)
    const correct = chosen?.isCorrect === true
    return { ...base, correct, answered: true, feedback: (!correct && chosen?.feedback) || q.explanation }
  }

  const given = normaliseAnswer(answer?.text ?? '')
  if (!given) return { ...base, correct: false, answered: false, feedback: q.explanation }
  const accepted = q.acceptedAnswers.map(normaliseAnswer)
  if (accepted.includes(given)) return { ...base, correct: true, answered: true, feedback: q.explanation }

  if (q.type === 'TYPED' && accepted.some((a) => stripAccents(a) === stripAccents(given))) {
    return {
      ...base,
      correct: false,
      accentOnly: true,
      answered: true,
      feedback: `Almost — check your accents. ${q.explanation}`,
    }
  }
  return { ...base, correct: false, answered: true, feedback: q.explanation }
}

export function gradeAttempt(questions: GradableQuestion[], answers: Record<string, Answer>) {
  const results = questions.map((q) => gradeQuestion(q, answers[q.id]))
  const correct = results.filter((r) => r.correct).length
  const scorePercent = questions.length === 0 ? 0 : Math.round((correct / questions.length) * 100)
  return { results, correct, total: questions.length, scorePercent }
}

/**
 * Picks `n` questions, preferring ones the student has not seen recently, then topping up from the rest.
 * `rng` is injectable so selection is testable.
 */
export function pickQuestions<T extends { id: string }>(
  pool: T[],
  n: number,
  seen: Set<string>,
  rng: () => number = Math.random,
): T[] {
  const shuffle = (a: T[]) => {
    const out = [...a]
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[out[i], out[j]] = [out[j], out[i]]
    }
    return out
  }
  const fresh = shuffle(pool.filter((q) => !seen.has(q.id)))
  const stale = shuffle(pool.filter((q) => seen.has(q.id)))
  return [...fresh, ...stale].slice(0, n)
}
