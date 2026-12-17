import { LESSON_CONTENT, ASSESSMENTS, PLACEMENT } from './index'
import { LABS } from './labs'
import { SOUND_GROUPS } from './sounds'
import { CANADA_THEMES } from './canada'
import { normaliseSpeakText } from '../src/lib/audio-key'

/**
 * Every French text the app can speak: phrase tables, dialogue lines and listening questions.
 * The audio generator records exactly this set, and a test checks nothing the UI speaks is missing.
 */
export function collectSpeakTexts(): string[] {
  const texts = new Set<string>()
  const add = (t?: string | null) => {
    const n = t ? normaliseSpeakText(t) : ''
    if (n) texts.add(n)
  }
  for (const lesson of Object.values(LESSON_CONTENT)) {
    for (const block of lesson.blocks) {
      if (block.type === 'phrases') block.items.forEach((i) => add(i.fr))
      if (block.type === 'dialogue') block.lines.forEach((l) => add(l.fr))
    }
    for (const q of lesson.questions) if ('audio' in q) add(q.audio)
  }
  for (const a of Object.values(ASSESSMENTS)) for (const q of a.questions) if ('audio' in q) add(q.audio)
  for (const q of PLACEMENT) if ('audio' in q) add(q.audio)
  for (const items of Object.values(LABS)) for (const q of items) if ('audio' in q) add(q.audio)
  for (const g of SOUND_GROUPS) for (const set of g.sets) set.forEach(add)
  for (const t of CANADA_THEMES) t.words.forEach((w) => add(w.fr))
  return [...texts]
}
