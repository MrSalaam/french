/**
 * Writes extra practice questions for lessons, with the AI, from the lesson's own text, then checks each one with a
 * second, independent pass that answers the questions without seeing the key. Only questions the second pass agrees with
 * are kept. The result goes to content/questions/generated.json and is merged into each lesson's practice pool.
 *
 *   npx tsx scripts/questions-generate.ts            # every lesson that has extended content and is not done yet
 *   npx tsx scripts/questions-generate.ts a11-greet  # one lesson
 *
 * Safe to stop and re-run: finished lessons are skipped. These questions are machine-written and machine-checked, not
 * reviewed by a teacher; docs/QUESTIONS.md says so.
 */
import 'dotenv/config'
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { normaliseAnswer } from '../src/domain/grading'
import { extractJson } from '../src/domain/feedback'
import { generateText } from '../src/lib/ai/gemini'
import { DEEP } from '../content/deep'
import { LESSON_CONTENT } from '../content'

const OUT = 'content/questions/generated.json'
const PER_LESSON = 12
const CONCURRENCY = 3

type Gen =
  | { type: 'MCQ'; prompt: string; correct: string; wrong: string[]; why: string }
  | { type: 'TYPED'; prompt: string; accept: string[]; why: string }
  | { type: 'ORDER'; prompt: string; sentence: string; tokens: string[]; why: string }

const SYSTEM = `You write practice questions for an adult learner of French (levels A1 to B1) who is preparing for the TCF Canada.
Use ONLY what the lesson text teaches. The French must be correct and natural. Every question must have exactly one clearly correct answer.
Distractors must be plausible mistakes a learner would make, and definitely wrong. Explanations are one or two short English sentences.`

function lessonText(slug: string): string {
  const blocks = LESSON_CONTENT[slug]?.blocks ?? []
  const out: string[] = []
  for (const b of blocks) {
    if (b.type === 'text') out.push(`${b.title ?? ''} ${b.body}`)
    else if (b.type === 'phrases') out.push(b.items.map((i) => `${i.fr} = ${i.en}`).join('; '))
    else if (b.type === 'table') out.push(`${b.title ?? ''}: ${b.rows.map((r) => r.join(' | ')).join('; ')}`)
    else if (b.type === 'dialogue') out.push(b.lines.map((l) => `${l.fr} (${l.en})`).join(' '))
    else if (b.type === 'mistake') out.push(`Mistake: ${b.wrong} -> ${b.right}. ${b.why}`)
    else if (b.type === 'tip') out.push(`Tip: ${b.body}`)
  }
  return out.join('\n').slice(0, 9000)
}

const shuffled = <T>(a: T[]): T[] => [...a].sort(() => Math.random() - 0.5)
const ok = (s: unknown): s is string => typeof s === 'string' && s.trim().length > 0 && s.length < 220

function valid(q: unknown): q is Gen {
  const g = q as Partial<Gen> & { [k: string]: unknown }
  if (!g || !ok(g.prompt) || !ok(g.why)) return false
  if (g.type === 'MCQ') return ok(g.correct) && Array.isArray(g.wrong) && g.wrong.length >= 2 && g.wrong.length <= 4 && g.wrong.every(ok) && !g.wrong.includes(g.correct as string) && new Set([g.correct, ...(g.wrong as string[])].map((x) => normaliseAnswer(x as string))).size === g.wrong.length + 1
  if (g.type === 'TYPED') return Array.isArray(g.accept) && g.accept.length > 0 && g.accept.every(ok)
  if (g.type === 'ORDER') return ok(g.sentence) && Array.isArray(g.tokens) && g.tokens.length >= 3 && g.tokens.length <= 12 && g.tokens.every(ok) && normaliseAnswer((g.tokens as string[]).join(' ')) === normaliseAnswer(g.sentence as string)
  return false
}

async function generate(slug: string, title: string, existing: string[]): Promise<Gen[]> {
  const prompt = `Lesson: "${title}"\n\nLESSON TEXT:\n${lessonText(slug)}\n\nAlready used (do not repeat or paraphrase):\n${existing.slice(0, 20).map((p) => `- ${p}`).join('\n')}\n\nWrite ${PER_LESSON} new questions: 8 of type MCQ, 2 of type TYPED and 2 of type ORDER.
Make them varied: use sentences in realistic situations (at work, shopping, at the clinic, with a landlord), spot-the-error questions ("Which sentence is correct?"), English-to-French and French-to-English meaning questions, and fill-in-the-blank sentences. Do NOT repeat one pattern: at most two questions may share the same stem, and never write a series like "Choose the form for je / tu / il".
MCQ: a prompt (often a sentence with ___ to fill, or a short question), "correct", and 3 "wrong" options. TYPED: a prompt like "Complete: ___" or a short translation task whose answer is one word or short phrase, with all acceptable spellings in "accept" (with accents). ORDER: a prompt "Put the words in order: “<English meaning>”", the French "sentence", and its "tokens" (the sentence split into words, punctuation as its own token, in correct order).
Return ONLY JSON: {"questions": [{"type":"MCQ","prompt":"","correct":"","wrong":["","",""],"why":""}, {"type":"TYPED","prompt":"","accept":[""],"why":""}, {"type":"ORDER","prompt":"","sentence":"","tokens":[""],"why":""}]}`
  const raw = extractJson(await generateText(prompt, { system: SYSTEM, json: true })) as { questions?: unknown[] }
  return (raw.questions ?? []).filter(valid) as Gen[]
}

/** A second pass that answers each question as a student would, without the key. */
async function check(questions: Gen[]): Promise<Gen[]> {
  const shown = questions.map((q, i) => (q.type === 'MCQ' ? { i, type: 'MCQ', prompt: q.prompt, options: shuffled([q.correct, ...q.wrong]) } : q.type === 'TYPED' ? { i, type: 'TYPED', prompt: q.prompt } : null)).filter(Boolean)
  if (shown.length === 0) return questions
  const reply = extractJson(
    await generateText(`Answer each question about French as a careful expert would. For MCQ give the exact text of the one correct option; for TYPED give the short answer in French. Reply ONLY with JSON: {"answers": [{"i": number, "answer": string}]}\n\n${JSON.stringify(shown)}`, { system: 'You are a careful French teacher answering test questions.', json: true })
  ) as { answers?: { i: number; answer: string }[] }
  const answers = new Map((reply.answers ?? []).map((a) => [a.i, a.answer]))
  return questions.filter((q, i) => {
    if (q.type === 'ORDER') return true
    const a = answers.get(i)
    if (typeof a !== 'string') return false
    return q.type === 'MCQ' ? normaliseAnswer(a) === normaliseAnswer(q.correct) : q.accept.some((x) => normaliseAnswer(x) === normaliseAnswer(a))
  })
}

async function main() {
  mkdirSync('content/questions', { recursive: true })
  const done: Record<string, Gen[]> = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {}
  const only = process.argv[2]
  const slugs = Object.keys(DEEP).filter((s) => (only ? s === only : !done[s]))
  console.log(`${slugs.length} lessons to do`)
  let next = 0
  let kept = 0
  let drafted = 0
  const worker = async () => {
    while (next < slugs.length) {
      const slug = slugs[next++]
      const lesson = LESSON_CONTENT[slug]
      if (!lesson) continue
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const drafts = await generate(slug, slug.replace(/-/g, ' '), lesson.questions.map((q) => q.prompt))
          const good = await check(drafts)
          done[slug] = good
          kept += good.length
          drafted += drafts.length
          writeFileSync(OUT, JSON.stringify(done, null, 1))
          console.log(`${slug}: kept ${good.length} of ${drafts.length}  (${Object.keys(done).length} lessons done)`)
          break
        } catch (e) {
          if (attempt === 3) console.log(`${slug}: gave up (${String(e).slice(0, 80)})`)
          else await new Promise((r) => setTimeout(r, 4000 * attempt))
        }
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  console.log(`Done. Kept ${kept} of ${drafted} drafted questions.`)
}
main()
