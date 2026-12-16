import type { QuestionSeed } from '../types'
import { LISTENING_LAB } from './listening'
import { READING_LAB } from './reading'

/** TCF-style lab item banks, by skill. */
export const LABS: Record<'listening' | 'reading', QuestionSeed[]> = { listening: LISTENING_LAB, reading: READING_LAB }
