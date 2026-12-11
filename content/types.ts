import type { Block } from '../src/domain/content-blocks'

export type QuestionSeed =
  | { type: 'MCQ'; prompt: string; options: string[]; why: string; audio?: string; level?: string; context?: string }
  | { type: 'TYPED'; prompt: string; accept: string[]; why: string; audio?: string; context?: string }
  | { type: 'ORDER'; prompt: string; sentence: string; tokens: string[]; why: string }

export interface LessonContentSeed {
  blocks: Block[]
  /** Practice pool for this lesson. Aim for more than the 8 shown per attempt so retries vary. */
  questions: QuestionSeed[]
}

/** Multiple choice. The correct answer is always written FIRST; the server shuffles options per attempt. */
export const mcq = (prompt: string, correct: string, wrong: string[], why: string, extra: { audio?: string; level?: string; context?: string } = {}): QuestionSeed => ({
  type: 'MCQ',
  prompt,
  options: [correct, ...wrong],
  why,
  ...extra,
})

export const typed = (prompt: string, accept: string | string[], why: string, audio?: string): QuestionSeed => ({
  type: 'TYPED',
  prompt,
  accept: Array.isArray(accept) ? accept : [accept],
  why,
  audio,
})

/** Word-order exercise. `tokens` are the words of `sentence` (punctuation may be its own token). */
export const order = (prompt: string, sentence: string, tokens: string[], why: string): QuestionSeed => ({
  type: 'ORDER',
  prompt,
  sentence,
  tokens,
  why,
})
