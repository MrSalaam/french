import { CURRICULUM } from './curriculum'
import { LESSON_CONTENT } from './index'
import { audioKey, normaliseSpeakText } from '../src/lib/audio-key'

export interface VocabularySeed {
  key: string
  fr: string
  en: string
  note?: string
  lessonSlug: string
  /** Position in curriculum order: new cards are introduced in the order they are taught. */
  position: number
}

/**
 * The vocabulary bank: every French/English pair in a lesson's phrase tables, in curriculum order.
 * A phrase that appears in several lessons belongs to the first lesson that teaches it.
 * The key is the same hash as the audio key, so a card can always find its recording.
 */
export function collectVocabulary(): VocabularySeed[] {
  const seen = new Set<string>()
  const items: VocabularySeed[] = []
  for (const stage of CURRICULUM) {
    for (const mod of stage.modules) {
      for (const lesson of mod.lessons) {
        for (const block of LESSON_CONTENT[lesson.slug]?.blocks ?? []) {
          if (block.type !== 'phrases') continue
          for (const p of block.items) {
            const fr = normaliseSpeakText(p.fr)
            const key = audioKey(fr)
            if (!fr || !p.en.trim() || seen.has(key)) continue
            seen.add(key)
            items.push({ key, fr, en: p.en.trim(), note: p.note?.trim() || undefined, lessonSlug: lesson.slug, position: items.length })
          }
        }
      }
    }
  }
  return items
}
