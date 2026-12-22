import { z } from 'zod'

const score = z.number().int().min(0).max(5)
const correction = z.object({ original: z.string().min(1).max(300), corrected: z.string().min(1).max(300), why: z.string().min(1).max(400) })

/** What the AI must return for a piece of writing. Anything else is rejected, so a bad reply never reaches the student. */
export const writingFeedbackSchema = z.object({
  summary: z.string().min(1).max(600),
  level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1']),
  scores: z.object({ task: score, vocabulary: score, grammar: score, coherence: score }),
  corrections: z.array(correction).max(10),
  improved: z.string().min(1).max(3500),
  tips: z.array(z.string().min(1).max(300)).min(1).max(5),
})
export type WritingFeedback = z.infer<typeof writingFeedbackSchema>

export const speakingFeedbackSchema = z.object({
  transcript: z.string().min(1).max(3500),
  summary: z.string().min(1).max(600),
  level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1']),
  scores: z.object({ task: score, vocabulary: score, grammar: score, fluency: score }),
  corrections: z.array(correction).max(10),
  pronunciation: z.array(z.string().min(1).max(300)).max(5),
  tips: z.array(z.string().min(1).max(300)).min(1).max(5),
})
export type SpeakingFeedback = z.infer<typeof speakingFeedbackSchema>

export const wordCount = (text: string) => (text.trim().match(/\S+/g) ?? []).length

/** Pulls the first JSON object out of a model reply, in case it wrapped the JSON in a code fence or added a sentence. */
export function extractJson(reply: string): unknown {
  const start = reply.indexOf('{')
  const end = reply.lastIndexOf('}')
  if (start < 0 || end <= start) throw new Error('No JSON in the reply')
  return JSON.parse(reply.slice(start, end + 1))
}
