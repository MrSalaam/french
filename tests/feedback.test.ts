import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { db } from '@/lib/db'
import { extractJson, writingFeedbackSchema } from '@/domain/feedback'
import { authService } from '@/services/auth.service'
import { DAILY_FEEDBACK_LIMIT, feedbackService } from '@/services/feedback.service'

const generate = vi.hoisted(() => ({ text: vi.fn(), audio: vi.fn() }))
vi.mock('@/lib/ai/gemini', async () => {
  class AiUnavailableError extends Error {}
  return { AiUnavailableError, generateText: generate.text, generateFromAudio: generate.audio }
})

const good = {
  summary: 'Clear message. Watch the verb endings.',
  level: 'A2',
  scores: { task: 4, vocabulary: 3, grammar: 3, coherence: 4 },
  corrections: [{ original: 'je suis allé', corrected: 'je suis allée', why: 'Agree with a feminine subject.' }],
  improved: 'Je suis allée au marché hier.',
  tips: ['Review être verbs', 'Use more connectors', 'Read it aloud'],
}
const speaking = { ...good, transcript: 'Bonjour, je m’appelle Ada.', pronunciation: [], scores: { task: 4, vocabulary: 3, grammar: 3, fluency: 3 }, improved: undefined }

const text = 'Salut Marie, merci beaucoup pour ton invitation. Malheureusement je ne peux pas venir samedi car je travaille toute la journée. Peut-être dimanche ?'
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-fb-' } } })
let a = ''

beforeAll(async () => {
  await clean()
  a = (await authService.register({ email: 'it-fb-a@example.com', password: 'correct-horse-1', displayName: 'Fb A' })).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})
beforeEach(() => {
  generate.text.mockReset()
  generate.audio.mockReset()
})

describe('reading the AI reply', () => {
  it('finds JSON inside a code fence and rejects replies that break the rules', () => {
    expect(extractJson('Here you go:\n```json\n{"a":1}\n```')).toEqual({ a: 1 })
    expect(() => extractJson('no json here')).toThrow()
    expect(writingFeedbackSchema.safeParse(good).success).toBe(true)
    expect(writingFeedbackSchema.safeParse({ ...good, scores: { ...good.scores, task: 9 } }).success).toBe(false)
    expect(writingFeedbackSchema.safeParse({ ...good, level: 'Z9' }).success).toBe(false)
    expect(writingFeedbackSchema.safeParse({ ...good, tips: [] }).success).toBe(false)
  })
})

describe('writing feedback', () => {
  it('saves a valid reply, shows it back and awards XP', async () => {
    generate.text.mockResolvedValue(JSON.stringify(good))
    const r = await feedbackService.submitWriting(a, 'w-a2-message', text)
    expect(r.feedback.level).toBe('A2')
    expect(generate.text.mock.calls[0][0]).toContain('STUDENT TEXT')
    const row = await feedbackService.findWriting(a, r.id)
    expect(row.text).toBe(text)
    expect((await feedbackService.history(a)).writing).toHaveLength(1)
    expect(await db.xpEvent.count({ where: { userId: a, source: 'writing' } })).toBe(1)
  })

  it('tries again once when the reply is malformed, then reports the AI as unavailable', async () => {
    generate.text.mockResolvedValue('this is not json')
    await expect(feedbackService.submitWriting(a, 'w-a2-message', text)).rejects.toMatchObject({ status: 503 })
    expect(generate.text).toHaveBeenCalledTimes(2)
    generate.text.mockReset()
    generate.text.mockResolvedValueOnce('oops').mockResolvedValueOnce(JSON.stringify(good))
    await expect(feedbackService.submitWriting(a, 'w-a2-message', text)).resolves.toBeTruthy()
  })

  it('rejects text that is too short, unknown tasks and too many requests in a day', async () => {
    await expect(feedbackService.submitWriting(a, 'w-a2-message', 'Salut.')).rejects.toMatchObject({ status: 400 })
    await expect(feedbackService.submitWriting(a, 'nope', text)).rejects.toMatchObject({ status: 404 })
    expect(generate.text).not.toHaveBeenCalled()
    const have = await db.writingSubmission.count({ where: { userId: a } })
    await db.writingSubmission.createMany({ data: Array.from({ length: DAILY_FEEDBACK_LIMIT - have }, () => ({ userId: a, promptId: 'w-a2-message', text, feedback: good })) })
    generate.text.mockResolvedValue(JSON.stringify(good))
    await expect(feedbackService.submitWriting(a, 'w-a2-message', text)).rejects.toMatchObject({ status: 429 })
  })
})

describe('speaking feedback', () => {
  it('rejects empty or over-long recordings without calling the AI', async () => {
    await expect(feedbackService.submitSpeaking(a, 's-a2-intro', Buffer.alloc(2000), 2)).rejects.toMatchObject({ status: 400 })
    await expect(feedbackService.submitSpeaking(a, 's-a2-intro', Buffer.alloc(2000), 200)).rejects.toMatchObject({ status: 400 })
    expect(generate.audio).not.toHaveBeenCalled()
  })

  it('passes the audio to the AI as a WAV and keeps the transcript, not the recording', async () => {
    await db.writingSubmission.deleteMany({ where: { userId: a } })
    generate.audio.mockResolvedValue(JSON.stringify(speaking))
    const r = await feedbackService.submitSpeaking(a, 's-a2-intro', Buffer.alloc(4000, 1), 30)
    expect(r.feedback.transcript).toContain('Ada')
    expect(generate.audio.mock.calls[0][1].mime).toBe('audio/wav')
    const row = await feedbackService.findSpeaking(a, r.id)
    expect(row.transcript).toContain('Ada')
  })
})
