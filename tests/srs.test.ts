import { describe, expect, it } from 'vitest'
import { NEW_CARD, isLearned, previewLabel, schedule, type CardState } from '@/domain/srs'

const NOW = new Date('2026-12-16T12:00:00Z')
const days = (d: Date) => Math.round((d.getTime() - NOW.getTime()) / 86_400_000)

describe('spaced repetition scheduler', () => {
  it('walks a card through 1 day, 6 days, then ease-based intervals when answered well', () => {
    const a = schedule(NEW_CARD, 'good', NOW)
    expect(a.intervalDays).toBe(1)
    expect(days(a.dueAt)).toBe(1)
    const b = schedule(a, 'good', NOW)
    expect(b.intervalDays).toBe(6)
    const c = schedule(b, 'good', NOW)
    expect(c.intervalDays).toBe(15) // 6 × 2.5
    expect(c.reps).toBe(3)
  })

  it('brings a failed card back in minutes, resets its streak and makes it harder', () => {
    const learned: CardState = { ease: 2.5, intervalDays: 15, reps: 3, lapses: 0 }
    const r = schedule(learned, 'again', NOW)
    expect(r.reps).toBe(0)
    expect(r.lapses).toBe(1)
    expect(r.intervalDays).toBe(0)
    expect(r.ease).toBe(2.3)
    expect(r.dueAt.getTime() - NOW.getTime()).toBe(10 * 60 * 1000)
  })

  it('never lets ease fall below 1.3, however many times a card is forgotten', () => {
    let s: CardState = NEW_CARD
    for (let i = 0; i < 20; i++) s = schedule(s, 'again', NOW)
    expect(s.ease).toBe(1.3)
    expect(s.lapses).toBe(20)
  })

  it('orders the intervals hard < good < easy', () => {
    const base: CardState = { ease: 2.5, intervalDays: 10, reps: 4, lapses: 0 }
    const [hard, good, easy] = (['hard', 'good', 'easy'] as const).map((g) => schedule(base, g, NOW).intervalDays)
    expect(hard).toBeLessThan(good)
    expect(good).toBeLessThan(easy)
    expect(hard).toBeGreaterThan(base.intervalDays)
  })

  it('raises ease on easy answers and lowers it on hard ones', () => {
    const base: CardState = { ease: 2.5, intervalDays: 6, reps: 2, lapses: 0 }
    expect(schedule(base, 'easy', NOW).ease).toBeGreaterThan(2.5)
    expect(schedule(base, 'hard', NOW).ease).toBeLessThan(2.5)
    expect(schedule(base, 'good', NOW).ease).toBe(2.5)
  })

  it('captions buttons with the real next interval and treats two correct recalls as learned', () => {
    expect(previewLabel(NEW_CARD, 'again')).toBe('10 min')
    expect(previewLabel(NEW_CARD, 'good')).toBe('1 d')
    expect(previewLabel({ ease: 2.5, intervalDays: 200, reps: 8, lapses: 0 }, 'good')).toBe('1.4 y')
    expect(isLearned({ reps: 1 })).toBe(false)
    expect(isLearned({ reps: 2 })).toBe(true)
  })
})
