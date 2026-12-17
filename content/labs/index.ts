import type { QuestionSeed } from '../types'
import { LISTENING_LAB } from './listening'
import { LISTENING_MORE } from './listening-more'
import { READING_LAB } from './reading'
import { READING_MORE } from './reading-more'

/** TCF-style lab item banks, by skill. New items are appended so existing question keys stay stable. */
export const LABS: Record<'listening' | 'reading', QuestionSeed[]> = {
  listening: [...LISTENING_LAB, ...LISTENING_MORE],
  reading: [...READING_LAB, ...READING_MORE],
}
