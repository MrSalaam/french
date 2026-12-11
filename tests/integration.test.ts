import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { hashToken } from '@/lib/auth/tokens'
import { authService } from '@/services/auth.service'
import { settingsService } from '@/services/settings.service'
import { getCurriculumForUser } from '@/services/curriculum.service'
import { getDashboard } from '@/services/dashboard.service'

const A = { email: 'it-alice@example.com', password: 'correct-horse-1', displayName: 'Alice' }
const B = { email: 'it-bob@example.com', password: 'another-pass-22', displayName: 'Bob' }
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-' } } })

let aliceId = ''
let bobId = ''

beforeAll(async () => {
  await clean()
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

describe('authentication', () => {
  it('registers a student with default profile, settings and goal', async () => {
    const r = await authService.register(A)
    aliceId = r.userId
    const row = await db.user.findUnique({ where: { id: aliceId }, include: { profile: true, settings: true, goal: true } })
    expect(row?.role).toBe('STUDENT')
    expect(row?.profile?.displayName).toBe('Alice')
    expect(row?.settings?.masteryThreshold).toBe(80)
    expect(row?.goal?.targetNclc).toBe(7)
    expect(row?.passwordHash).not.toContain(A.password)
  })

  it('rejects a duplicate email', async () => {
    await expect(authService.register(A)).rejects.toMatchObject({ status: 409 })
  })

  it('logs in with the right password only, with the same error for unknown users', async () => {
    await expect(authService.login({ email: A.email, password: 'wrong-password-1' })).rejects.toMatchObject({ status: 401 })
    await expect(authService.login({ email: 'it-nobody@example.com', password: 'whatever-1234' })).rejects.toMatchObject({ status: 401 })
    const ok = await authService.login({ email: A.email, password: A.password })
    expect(ok.userId).toBe(aliceId)
  })

  it('stores only a hash of the session token and resolves the user from the raw token', async () => {
    const { token } = await authService.login({ email: A.email, password: A.password })
    expect(await db.session.count({ where: { tokenHash: token } })).toBe(0)
    expect(await db.session.count({ where: { tokenHash: hashToken(token) } })).toBe(1)
    expect((await authService.userFromToken(token))?.id).toBe(aliceId)
  })

  it('invalidates a session on logout and when expired', async () => {
    const { token } = await authService.login({ email: A.email, password: A.password })
    await authService.logout(token)
    expect(await authService.userFromToken(token)).toBeNull()

    const again = await authService.login({ email: A.email, password: A.password })
    await db.session.updateMany({ where: { tokenHash: hashToken(again.token) }, data: { expiresAt: new Date(Date.now() - 1000) } })
    expect(await authService.userFromToken(again.token)).toBeNull()
  })
})

describe('settings and data isolation', () => {
  it('persists settings per user without affecting another student', async () => {
    bobId = (await authService.register(B)).userId
    await settingsService.update(aliceId, {
      dailyGoalMinutes: 90, newWordsPerDay: 5, masteryThreshold: 70, targetNclc: 8, examDate: '2027-03-01',
    })
    const alice = await settingsService.get(aliceId)
    const bob = await settingsService.get(bobId)
    expect(alice).toMatchObject({ dailyGoalMinutes: 90, masteryThreshold: 70, targetNclc: 8, examDate: '2027-03-01' })
    expect(bob).toMatchObject({ dailyGoalMinutes: 120, masteryThreshold: 80, targetNclc: 7, examDate: null })
  })
})

describe('curriculum and progress', () => {
  it('only the first lesson is open for a new student; everything after is locked', async () => {
    const { stages, next } = await getCurriculumForUser(bobId)
    expect(stages.map((s) => s.code)).toEqual(['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1', 'B2'])
    const lessons = stages.flatMap((s) => s.modules.flatMap((m) => m.lessons))
    expect(lessons.filter((l) => l.state === 'AVAILABLE')).toHaveLength(1)
    expect(lessons.filter((l) => l.state === 'LOCKED')).toHaveLength(lessons.length - 1)
    expect(next?.href).toBe('/learn/a11-alphabet')
  })

  it('unlocks the next lesson when the first is passed, honouring this student’s threshold', async () => {
    const first = await db.lesson.findUniqueOrThrow({ where: { slug: 'a11-alphabet' } })
    // Alice's threshold is 70, Bob's is 80; both score 75.
    for (const userId of [aliceId, bobId]) {
      await db.lessonProgress.create({ data: { userId, lessonId: first.id, status: 'COMPLETED', bestScore: 75 } })
    }
    expect((await getCurriculumForUser(aliceId)).next?.href).toBe('/learn/a11-accents')
    expect((await getCurriculumForUser(bobId)).next?.href).toBe('/learn/a11-alphabet')
  })

  it('does not leak one student’s progress into another’s dashboard', async () => {
    const a = await getDashboard(aliceId)
    const b = await getDashboard(bobId)
    expect(a.lessonsCompleted).toBe(1)
    expect(b.lessonsCompleted).toBe(0)
    expect(a.displayName).toBe('Alice')
  })

  it('reports real study time and streak from stored sessions', async () => {
    await db.studySession.create({ data: { userId: aliceId, seconds: 1800, skill: 'listening' } })
    const a = await getDashboard(aliceId)
    expect(a.todayMinutes).toBe(30)
    expect(a.streak).toBe(1)
    expect((await getDashboard(bobId)).totalMinutes).toBe(0)
  })

  it('never shows unpublished content', async () => {
    await db.lesson.update({ where: { slug: 'a11-accents' }, data: { status: 'DRAFT' } })
    try {
      const lessons = (await getCurriculumForUser(aliceId)).stages.flatMap((s) => s.modules.flatMap((m) => m.lessons))
      expect(lessons.find((l) => l.slug === 'a11-accents')).toBeUndefined()
    } finally {
      await db.lesson.update({ where: { slug: 'a11-accents' }, data: { status: 'PUBLISHED' } })
    }
  })
})
