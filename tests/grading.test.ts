import { describe, expect, it } from 'vitest'
import { gradeAttempt, gradeQuestion, normaliseAnswer, pickQuestions, type GradableQuestion } from '@/domain/grading'
import { emptyTally, estimateStage } from '@/domain/placement'
import { blocksSchema } from '@/domain/content-blocks'

const mcq: GradableQuestion = {
  id: 'q1', type: 'MCQ', acceptedAnswers: [], explanation: 'Être agrees with the subject.',
  options: [
    { id: 'o1', isCorrect: false, feedback: 'That is the je form.' },
    { id: 'o2', isCorrect: true, feedback: null },
  ],
}
const typed: GradableQuestion = { id: 'q2', type: 'TYPED', acceptedAnswers: ['Je m’appelle Marie', "je m'appelle marie"], options: [], explanation: 'Reflexive verb.' }
const order: GradableQuestion = { id: 'q3', type: 'ORDER', acceptedAnswers: ["J'habite à Paris."], options: [], explanation: 'Subject, verb, place.' }

describe('normaliseAnswer', () => {
  it('ignores case, spacing, final punctuation and apostrophe style but keeps accents', () => {
    expect(normaliseAnswer('  Où   est-ce ?  ')).toBe('où est-ce')
    expect(normaliseAnswer('Je m’appelle Léa.')).toBe("je m'appelle léa")
    expect(normaliseAnswer('élève')).not.toBe(normaliseAnswer('eleve'))
  })
})

describe('gradeQuestion', () => {
  it('grades MCQ by option id and returns option-specific feedback when wrong', () => {
    expect(gradeQuestion(mcq, { optionId: 'o2' }).correct).toBe(true)
    const wrong = gradeQuestion(mcq, { optionId: 'o1' })
    expect(wrong.correct).toBe(false)
    expect(wrong.feedback).toBe('That is the je form.')
  })
  it('treats a missing or unknown answer as wrong, never as correct', () => {
    expect(gradeQuestion(mcq, undefined)).toMatchObject({ correct: false, answered: false })
    expect(gradeQuestion(mcq, { optionId: 'not-an-option' }).correct).toBe(false)
    expect(gradeQuestion(typed, { text: '   ' })).toMatchObject({ correct: false, answered: false })
  })
  it('accepts any listed typed answer, ignoring case and punctuation', () => {
    expect(gradeQuestion(typed, { text: 'JE M\'APPELLE MARIE.' }).correct).toBe(true)
  })
  it('marks accent-only mistakes wrong but explains them', () => {
    const r = gradeQuestion({ ...typed, acceptedAnswers: ['élève'] }, { text: 'eleve' })
    expect(r).toMatchObject({ correct: false, accentOnly: true })
    expect(r.feedback).toContain('accents')
  })
  it('grades word-order answers from the joined tokens', () => {
    expect(gradeQuestion(order, { text: "J'habite à Paris" }).correct).toBe(true)
    expect(gradeQuestion(order, { text: "Paris à J'habite" }).correct).toBe(false)
  })
})

describe('gradeAttempt', () => {
  it('scores unanswered questions as wrong', () => {
    const r = gradeAttempt([mcq, typed], { q1: { optionId: 'o2' } })
    expect(r).toMatchObject({ correct: 1, total: 2, scorePercent: 50 })
  })
  it('handles an empty attempt without dividing by zero', () => {
    expect(gradeAttempt([], {}).scorePercent).toBe(0)
  })
})

describe('pickQuestions', () => {
  const pool = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }))
  it('prefers questions the student has not seen', () => {
    const picked = pickQuestions(pool, 3, new Set(['a', 'b']), () => 0.5).map((q) => q.id)
    expect(picked).toHaveLength(3)
    expect(picked.sort()).toEqual(['c', 'd', 'e'])
  })
  it('tops up with seen questions when the pool is small and never duplicates', () => {
    const picked = pickQuestions(pool, 5, new Set(['a', 'b', 'c']), () => 0.3).map((q) => q.id)
    expect(new Set(picked).size).toBe(5)
  })
})

describe('placement estimate', () => {
  const t = (a: number, b: number, c: number, d: number) => ({
    A1: { correct: a, total: 6 }, A2: { correct: b, total: 6 }, B1: { correct: c, total: 6 }, B2: { correct: d, total: 6 },
  })
  it('starts a weak student at A1.1', () => expect(estimateStage(t(2, 0, 0, 0)).stage).toBe(1))
  it('places progressively higher with consecutive passed blocks', () => {
    expect(estimateStage(t(6, 2, 0, 0)).stage).toBe(2)
    expect(estimateStage(t(6, 6, 2, 0)).stage).toBe(4)
    expect(estimateStage(t(6, 6, 6, 2)).stage).toBe(5)
    expect(estimateStage(t(6, 6, 6, 6)).stage).toBe(6)
  })
  it('does not skip a failed block because a later one was lucky', () => {
    expect(estimateStage(t(2, 6, 6, 6)).stage).toBe(1)
  })
  it('handles untaken blocks', () => expect(estimateStage(emptyTally()).stage).toBe(1))
})

describe('content blocks', () => {
  it('accepts valid blocks and rejects malformed ones', () => {
    expect(blocksSchema.safeParse([{ type: 'text', body: 'Hello' }]).success).toBe(true)
    expect(blocksSchema.safeParse([{ type: 'phrases', items: [] }]).success).toBe(false)
    expect(blocksSchema.safeParse([{ type: 'unknown' }]).success).toBe(false)
    expect(blocksSchema.safeParse([]).success).toBe(false)
  })
})

import { evaluateStageExam, questionsPerModule } from '@/domain/stage-exam'

describe('stage exam rules', () => {
  const s = (moduleId: string, correct: number, total: number) => ({ moduleId, correct, total })

  it('spreads questions evenly with a minimum per module', () => {
    expect(questionsPerModule(4)).toBe(8)
    expect(questionsPerModule(9)).toBe(4)
    expect(questionsPerModule(20)).toBe(3)
    expect(questionsPerModule(0)).toBe(0)
  })

  it('passes with a high overall score and no weak section', () => {
    const v = evaluateStageExam([s('a', 8, 8), s('b', 7, 8), s('c', 7, 8), s('d', 6, 8)], 80)
    expect(v).toMatchObject({ passed: true, overallPercent: 88, weakModuleIds: [], failedBecause: null })
  })

  it('fails on a weak section even when the overall score is high', () => {
    const v = evaluateStageExam([s('a', 8, 8), s('b', 8, 8), s('c', 8, 8), s('d', 2, 8)], 80)
    expect(v).toMatchObject({ passed: false, overallPercent: 81, failedBecause: 'weak-section' }) // 81% overall, but one module at 25%
    const v2 = evaluateStageExam([s('a', 8, 8), s('b', 8, 8), s('c', 8, 8), s('d', 3, 8)], 70)
    expect(v2).toMatchObject({ passed: false, weakModuleIds: ['d'], failedBecause: 'weak-section' })
  })

  it('fails on a low overall score', () => {
    expect(evaluateStageExam([s('a', 5, 8), s('b', 5, 8)], 80)).toMatchObject({ passed: false, failedBecause: 'score' })
  })

  it('handles an empty exam', () => {
    expect(evaluateStageExam([], 80).passed).toBe(false)
  })
})
