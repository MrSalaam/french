import { HttpError } from '@/lib/http'
import { blocksSchema, type Block } from '@/domain/content-blocks'
import { lessonRepo } from '@/repositories/lesson.repo'
import { getCurriculumForUser } from './curriculum.service'

export async function getLessonForUser(userId: string, slug: string) {
  const lesson = await lessonRepo.bySlug(slug)
  if (!lesson) throw new HttpError(404, 'Lesson not found')

  const curriculum = await getCurriculumForUser(userId)
  const view = curriculum.stages.flatMap((s) => s.modules.flatMap((m) => m.lessons)).find((l) => l.id === lesson.id)
  if (!view || view.state === 'LOCKED') throw new HttpError(403, 'Locked')

  // Content is validated on the way out as well as on the way in, so a bad edit cannot crash the player.
  const parsed = lesson.content ? blocksSchema.safeParse(lesson.content.blocks) : null
  const blocks: Block[] = parsed?.success ? parsed.data : []

  return {
    title: lesson.title,
    kind: lesson.kind,
    objective: lesson.objective,
    minutes: lesson.minutes,
    stageCode: lesson.module.stage.code,
    moduleTitle: lesson.module.title,
    state: view.state,
    bestScore: view.bestScore,
    passPercent: curriculum.masteryThreshold,
    blocks,
  }
}
