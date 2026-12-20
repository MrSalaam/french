import type { Block } from '../../src/domain/content-blocks'
import { DEEP_A11A } from './a11a'
import { DEEP_A11B } from './a11b'
import { DEEP_A11S } from './a11s'
import { DEEP_A12FOOD } from './a12food'
import { DEEP_A12SHOP } from './a12shop'
import { DEEP_A12DIR } from './a12dir'
import { DEEP_A12ROUT } from './a12rout'
import { DEEP_A12DESC } from './a12desc'
import { DEEP_A12FUNC } from './a12func'
import { DEEP_A12VERBS } from './a12verbs'
import { DEEP_A12LEX } from './a12lex'
import { DEEP_A12NOUNS } from './a12nouns'
import { DEEP_A12RW } from './a12rw'

/** Lesson slug → extended explanation blocks, shown after the short core lesson. */
export const DEEP: Record<string, Block[]> = { ...DEEP_A11A, ...DEEP_A11B, ...DEEP_A11S, ...DEEP_A12FOOD, ...DEEP_A12SHOP, ...DEEP_A12DIR, ...DEEP_A12ROUT, ...DEEP_A12DESC, ...DEEP_A12FUNC, ...DEEP_A12VERBS, ...DEEP_A12LEX, ...DEEP_A12NOUNS, ...DEEP_A12RW }
