import { curriculumRepo } from '@/repositories/curriculum.repo'
import { progressRepo } from '@/repositories/progress.repo'
import { attemptRepo } from '@/repositories/attempt.repo'
import { questionsPerModule } from '@/domain/stage-exam'
import { userRepo } from '@/repositories/user.repo'
import {
  nextLessonId,
  percentComplete,
  resolveLessonStates,
  type FlatLesson,
  type LessonProgressLite,
  type LessonState,
} from '@/domain/curriculum'

export interface LessonView {
  id: string
  slug: string
  title: string
  kind: string
  objective: string
  minutes: number
  state: LessonState
  bestScore: number
}
export interface AssessmentView {
  moduleId: string
  state: LessonState
  bestScore: number
  questionCount: number
}
export interface ModuleView {
  id: string
  title: string
  objective: string
  lessons: LessonView[]
  assessment: AssessmentView | null
}
export interface ExamView {
  stageCode: string
  state: LessonState
  bestScore: number
  questionCount: number
}
export interface StageView {
  code: string
  title: string
  description: string
  modules: ModuleView[]
  percent: number
  exam: ExamView | null
}
export interface NextStep {
  kind: 'lesson' | 'assessment' | 'exam'
  title: string
  href: string
  stageCode: string
  moduleTitle: string
  minutes: number
}
export interface CurriculumView {
  stages: StageView[]
  next: NextStep | null
  overallPercent: number
  masteryThreshold: number
}

const ASSESSMENT_ORDER = 1000 // module assessments sit after every lesson in their module
const assessId = (moduleId: string) => `assess:${moduleId}`
const examId = (stageId: string) => `stage:${stageId}`
const EXAM_MODULE_ORDER = 9999 // the stage exam sits after every module of its stage

/**
 * The student's curriculum map: published content + stored progress + prerequisite rules.
 * Each module's assessment is a gate item: the next module stays locked until it is passed.
 */
export async function getCurriculumForUser(userId: string): Promise<CurriculumView> {
  const [tree, progressRows, assessmentBest, stageBest, prefs] = await Promise.all([
    curriculumRepo.listPublishedTree(),
    progressRepo.listLessonProgress(userId),
    attemptRepo.bestAssessmentScores(userId),
    attemptRepo.bestPassedStageScores(userId),
    userRepo.getSettings(userId),
  ])
  const threshold = prefs?.settings?.masteryThreshold ?? 80
  const placedStage = prefs?.profile?.currentStage ?? 1

  const flat: FlatLesson[] = []
  const progress = new Map<string, LessonProgressLite>(progressRows.map((p) => [p.lessonId, { status: p.status, bestScore: p.bestScore }]))
  for (const s of tree) {
    for (const m of s.modules) {
      for (const l of m.lessons) flat.push({ id: l.id, stageOrder: s.order, moduleOrder: m.order, order: l.order })
      if (m.assessment && m.lessons.length > 0) {
        flat.push({ id: assessId(m.id), stageOrder: s.order, moduleOrder: m.order, order: ASSESSMENT_ORDER })
        const best = assessmentBest.get(m.id)
        if (best !== undefined) progress.set(assessId(m.id), { status: 'COMPLETED', bestScore: best })
      }
    }
  }
  // A stage exam exists only when the whole stage is authored (every module has lessons and an assessment).
  const hasExam = (s: (typeof tree)[number]) => s.modules.length > 0 && s.modules.every((m) => m.lessons.length > 0 && !!m.assessment)
  for (const s of tree) {
    if (!hasExam(s)) continue
    flat.push({ id: examId(s.id), stageOrder: s.order, moduleOrder: EXAM_MODULE_ORDER, order: 1 })
    const best = stageBest.get(s.id)
    if (best !== undefined) progress.set(examId(s.id), { status: 'COMPLETED', bestScore: best })
  }
  const states = resolveLessonStates(flat, progress, threshold, placedStage)
  const nextId = nextLessonId(flat, states)

  let next: NextStep | null = null
  const stages = tree.map<StageView>((s) => {
    const stageStates = new Map<string, LessonState>()
    const modules = s.modules.map<ModuleView>((m) => {
      const lessons = m.lessons.map<LessonView>((l) => {
        const state = states.get(l.id) ?? 'LOCKED'
        stageStates.set(l.id, state)
        const view: LessonView = {
          id: l.id, slug: l.slug, title: l.title, kind: l.kind, objective: l.objective, minutes: l.minutes,
          state, bestScore: progress.get(l.id)?.bestScore ?? 0,
        }
        if (l.id === nextId) {
          next = { kind: 'lesson', title: l.title, href: `/learn/${l.slug}`, stageCode: s.code, moduleTitle: m.title, minutes: l.minutes }
        }
        return view
      })
      let assessment: AssessmentView | null = null
      if (m.assessment && m.lessons.length > 0) {
        const id = assessId(m.id)
        const state = states.get(id) ?? 'LOCKED'
        stageStates.set(id, state)
        assessment = { moduleId: m.id, state, bestScore: progress.get(id)?.bestScore ?? 0, questionCount: m.assessment.questionCount }
        if (id === nextId) {
          next = { kind: 'assessment', title: `${m.title}: module assessment`, href: `/assessment/${m.id}`, stageCode: s.code, moduleTitle: m.title, minutes: 15 }
        }
      }
      return { id: m.id, title: m.title, objective: m.objective, lessons, assessment }
    })
    let exam: ExamView | null = null
    if (hasExam(s)) {
      const id = examId(s.id)
      const state = states.get(id) ?? 'LOCKED'
      stageStates.set(id, state)
      exam = { stageCode: s.code, state, bestScore: progress.get(id)?.bestScore ?? 0, questionCount: questionsPerModule(s.modules.length) * s.modules.length }
      if (id === nextId) {
        next = { kind: 'exam', title: `${s.code} stage exam`, href: `/exam/${s.code}`, stageCode: s.code, moduleTitle: s.title, minutes: 30 }
      }
    }
    return { code: s.code, title: s.title, description: s.description, modules, percent: percentComplete(stageStates), exam }
  })

  return { stages, next, overallPercent: percentComplete(states), masteryThreshold: threshold }
}
