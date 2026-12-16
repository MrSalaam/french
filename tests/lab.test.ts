import { describe, expect, it } from 'vitest'
import { LAB_LADDER, LAB_SECONDS, LAB_SET_SIZE, composeLabSet, emptyLabTally, estimateLabLevel, type LabTally } from '@/domain/lab'

const tally = (a: [number, number], b: [number, number], c: [number, number], d: [number, number]): LabTally => ({
  A1: { correct: a[0], total: a[1] },
  A2: { correct: b[0], total: b[1] },
  B1: { correct: c[0], total: c[1] },
  B2: { correct: d[0], total: d[1] },
})

describe('lab level estimate', () => {
  it('reports the highest level secured, needing 60% at every level up to it', () => {
    expect(estimateLabLevel(tally([2, 2], [3, 3], [3, 3], [2, 2]))).toBe('B2')
    expect(estimateLabLevel(tally([2, 2], [3, 3], [2, 3], [1, 2]))).toBe('B1') // B2 needs both of its 2 questions
    expect(estimateLabLevel(tally([2, 2], [2, 3], [1, 3], [0, 2]))).toBe('A2')
    expect(estimateLabLevel(tally([2, 2], [1, 3], [3, 3], [2, 2]))).toBe('A1')
  })

  it('does not credit a high level after failing a lower one', () => {
    expect(estimateLabLevel(tally([1, 2], [3, 3], [3, 3], [2, 2]))).toBe('Below A1')
  })

  it('handles an empty tally', () => {
    expect(estimateLabLevel(emptyLabTally())).toBe('Below A1')
  })
})

describe('lab timing and ladder', () => {
  it('scales the official TCF timing to the set size', () => {
    expect(LAB_SET_SIZE).toBe(10)
    expect(LAB_SECONDS.listening).toBe(538) // 35 min × 10/39
    expect(LAB_SECONDS.reading).toBe(923) // 60 min × 10/39
  })
})

describe('composing a set', () => {
  const pool = (['A1', 'A2', 'B1', 'B2'] as const).flatMap((level) => Array.from({ length: 6 }, (_, i) => ({ id: `${level}-${i}`, level })))
  const counts = (set: { level: string | null }[]) => Object.fromEntries(['A1', 'A2', 'B1', 'B2'].map((l) => [l, set.filter((q) => q.level === l).length]))

  it('draws the ladder per level, easiest first, without duplicates', () => {
    const set = composeLabSet(pool, new Set())
    expect(set).toHaveLength(10)
    expect(counts(set)).toEqual(LAB_LADDER)
    expect(new Set(set.map((q) => q.id)).size).toBe(10)
    expect(set.map((q) => q.level)).toEqual(['A1', 'A1', 'A2', 'A2', 'A2', 'B1', 'B1', 'B1', 'B2', 'B2'])
  })

  it('prefers questions the student has not seen recently', () => {
    const seen = new Set(pool.filter((q) => q.id.endsWith('0') || q.id.endsWith('1')).map((q) => q.id))
    const set = composeLabSet(pool, seen)
    expect(set.every((q) => !seen.has(q.id))).toBe(true)
  })

  it('falls back to seen questions and fills a thin level from elsewhere', () => {
    const thin = pool.filter((q) => q.level !== 'B2' || q.id === 'B2-0')
    const set = composeLabSet(thin, new Set(['A1-0']))
    expect(set).toHaveLength(10)
    expect(new Set(set.map((q) => q.id)).size).toBe(10)
    expect(set.map((q) => q.level)).toEqual([...set.map((q) => q.level)].sort())
  })
})
