import type { Six, Verb } from './verbs'

export const PERSONS = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'] as const

export const TENSES = [
  { id: 'present', label: 'Présent', level: 'A1' },
  { id: 'passeCompose', label: 'Passé composé', level: 'A2' },
  { id: 'imparfait', label: 'Imparfait', level: 'A2' },
  { id: 'futur', label: 'Futur simple', level: 'A2' },
  { id: 'conditionnel', label: 'Conditionnel présent', level: 'B1' },
  { id: 'subjonctif', label: 'Subjonctif présent', level: 'B1' },
] as const
export type TenseId = (typeof TENSES)[number]['id']

const IMPARFAIT = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const FUTUR = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
const SUBJ = ['e', 'es', 'e', 'ions', 'iez', 'ent']

const nous = (v: Verb) => v.present[3]

/** The stem the imparfait is built on: the nous form without -ons (être is the one exception). */
function impStem(v: Verb) {
  return v.impStem ?? nous(v).replace(/ons$/, '')
}

/** Future and conditional stem: the infinitive (without its final e for -re verbs) unless the verb has its own. */
function futStem(v: Verb) {
  return v.futStem ?? (v.inf.endsWith('re') ? v.inf.slice(0, -1) : v.inf)
}

/** The stem(s) the subjunctive is built on: the ils form without -ent unless the verb has its own pair. */
function subjStems(v: Verb): [string, string] {
  if (v.subjStems) return v.subjStems
  const s = v.present[5].replace(/ent$/, '')
  return [s, s]
}

/** The six forms of one tense, without the subject pronoun (and without "que" for the subjunctive). */
export function conjugate(v: Verb, tense: TenseId): Six {
  switch (tense) {
    case 'present':
      return v.present
    case 'passeCompose': {
      const aux = v.aux === 'avoir' ? ['ai', 'as', 'a', 'avons', 'avez', 'ont'] : ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']
      return aux.map((a) => `${a} ${v.participle}`) as Six
    }
    case 'imparfait': {
      const stem = impStem(v)
      // nous / vous keep the sound of the stem: mangeons → mangions, commençons → commencions.
      const plural = stem.endsWith('ge') ? stem.slice(0, -1) : stem.endsWith('ç') ? `${stem.slice(0, -1)}c` : stem
      return IMPARFAIT.map((e, i) => `${i === 3 || i === 4 ? plural : stem}${e}`) as Six
    }
    case 'futur': {
      const stem = futStem(v)
      return FUTUR.map((e) => `${stem}${e}`) as Six
    }
    case 'conditionnel': {
      const stem = futStem(v)
      return IMPARFAIT.map((e) => `${stem}${e}`) as Six
    }
    case 'subjonctif': {
      if (v.subjForms) return v.subjForms
      const [sing, plur] = subjStems(v)
      return SUBJ.map((e, i) => `${i === 3 || i === 4 ? plur : sing}${e}`) as Six
    }
  }
}

/**
 * Every spelling a student may type for one person. Verbs conjugated with être agree with the subject in the
 * passé composé, so the feminine and plural spellings are accepted too (suis allé, suis allée…).
 */
export function acceptedForms(v: Verb, tense: TenseId, person: number): string[] {
  const base = conjugate(v, tense)[person]
  if (tense !== 'passeCompose' || v.aux !== 'être') return [base]
  const aux = base.split(' ')[0]
  const pp = v.participle
  const singular = [pp, `${pp}e`]
  const plural = [`${pp}s`, `${pp}es`]
  const endings = person === 3 || person === 5 ? plural : person === 4 ? [...singular, ...plural] : singular
  return endings.map((e) => `${aux} ${e}`)
}

const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœh]/i

/** The subject shown beside the blank: "j’" when the form starts with a vowel sound, otherwise "je". */
export function cue(form: string, person: number): string {
  if (person === 0) return VOWEL.test(form) ? 'j’' : 'je'
  return PERSONS[person]
}

/** The subjunctive is always introduced by "que" (qu’ before il / elle / on / ils / elles when the form starts with a vowel). */
export function cueFor(tense: TenseId, form: string, person: number): string {
  const base = cue(form, person)
  if (tense !== 'subjonctif') return base
  if (person === 0) return `que ${base}`
  if (person === 2 || person === 5) return `qu’${PERSONS[person]}`
  return `que ${base}`
}
