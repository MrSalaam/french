import { db } from '@/lib/db'

const withOptions = { options: { orderBy: { order: 'asc' as const } } }

export const questionRepo = {
  byIds(ids: string[]) {
    return db.question.findMany({ where: { id: { in: ids } }, include: withOptions })
  },

  practiceForLesson(lessonId: string) {
    return db.question.findMany({
      where: { lessonId, purpose: 'PRACTICE', status: 'PUBLISHED' },
      include: withOptions,
    })
  },

  /** Cumulative review: practice questions from every lesson in a stage. */
  practiceForStage(stageId: string) {
    return db.question.findMany({
      where: { purpose: 'PRACTICE', status: 'PUBLISHED', lesson: { module: { stageId } } },
      include: withOptions,
    })
  },

  forModuleAssessment(moduleId: string) {
    return db.question.findMany({
      where: { moduleId, purpose: 'ASSESSMENT', status: 'PUBLISHED' },
      include: withOptions,
    })
  },

  /** Everything a stage exam may draw from: module-assessment questions and practice questions of non-review lessons. */
  forStageExam(stageId: string) {
    return db.question.findMany({
      where: {
        status: 'PUBLISHED',
        OR: [
          { purpose: 'ASSESSMENT', module: { stageId } },
          { purpose: 'PRACTICE', lesson: { module: { stageId }, kind: { not: 'REVIEW' } } },
        ],
      },
      include: { ...withOptions, lesson: { select: { moduleId: true } } },
    })
  },

  async moduleKeys(ids: string[]): Promise<Map<string, string | null>> {
    const rows = await db.question.findMany({ where: { id: { in: ids } }, select: { id: true, moduleId: true, lesson: { select: { moduleId: true } } } })
    return new Map(rows.map((r) => [r.id, r.moduleId ?? r.lesson?.moduleId ?? null]))
  },

  /** The TCF-style question bank for one skill (listening | reading). */
  labPool(skill: string) {
    return db.question.findMany({ where: { purpose: 'LAB', skill, status: 'PUBLISHED' }, include: withOptions })
  },

  placement() {
    return db.question.findMany({
      where: { purpose: 'PLACEMENT', status: 'PUBLISHED' },
      include: withOptions,
      orderBy: [{ level: 'asc' }, { key: 'asc' }],
    })
  },
}
