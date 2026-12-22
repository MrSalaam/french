import { mcq, order, typed, type QuestionSeed } from '../types'
import generated from './generated.json'

type Gen =
  | { type: 'MCQ'; prompt: string; correct: string; wrong: string[]; why: string }
  | { type: 'TYPED'; prompt: string; accept: string[]; why: string }
  | { type: 'ORDER'; prompt: string; sentence: string; tokens: string[]; why: string }

/**
 * Extra practice questions written by the AI from each lesson's text and kept only when a second, independent pass
 * answered them the same way (scripts/questions-generate.ts). Machine-written and machine-checked, not teacher-reviewed.
 */
export function generatedQuestions(slug: string, existing: QuestionSeed[]): QuestionSeed[] {
  const have = new Set(existing.map((q) => q.prompt.trim().toLowerCase()))
  const list = ((generated as unknown as Record<string, Gen[]>)[slug] ?? []).filter((g) => {
    const key = g.prompt.trim().toLowerCase()
    if (have.has(key)) return false
    have.add(key)
    return true
  })
  return list.map((g) => (g.type === 'MCQ' ? mcq(g.prompt, g.correct, g.wrong, g.why) : g.type === 'TYPED' ? typed(g.prompt, g.accept, g.why) : order(g.prompt, g.sentence, g.tokens, g.why)))
}
