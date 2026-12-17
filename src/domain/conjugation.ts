import type { PasseSimple, Six, Verb } from './verbs'

export const PERSONS = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'] as const

export const TENSES = [
  { id: 'present', label: 'Présent', level: 'A1' },
  { id: 'imperatif', label: 'Impératif', level: 'A2' },
  { id: 'passeCompose', label: 'Passé composé', level: 'A2' },
  { id: 'imparfait', label: 'Imparfait', level: 'A2' },
  { id: 'futur', label: 'Futur simple', level: 'A2' },
  { id: 'conditionnel', label: 'Conditionnel présent', level: 'B1' },
  { id: 'subjonctif', label: 'Subjonctif présent', level: 'B1' },
  { id: 'passeSimple', label: 'Passé simple', level: 'B2' },
] as const
export type TenseId = (typeof TENSES)[number]['id']

/**
 * Which persons make sense to ask for. The imperative exists for tu, nous and vous only. The passé simple is a
 * literary tense you need to recognise, and it is met almost only in the third person.
 */
export const TENSE_PERSONS: Record<TenseId, number[]> = {
  present: [0, 1, 2, 3, 4, 5],
  imperatif: [1, 3, 4],
  passeCompose: [0, 1, 2, 3, 4, 5],
  imparfait: [0, 1, 2, 3, 4, 5],
  futur: [0, 1, 2, 3, 4, 5],
  conditionnel: [0, 1, 2, 3, 4, 5],
  subjonctif: [0, 1, 2, 3, 4, 5],
  passeSimple: [2, 5],
}

const IMPARFAIT = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const FUTUR = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
const SUBJ = ['e', 'es', 'e', 'ions', 'iez', 'ent']
const PS_ENDINGS: Record<PasseSimple[0], string[]> = {
  a: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
  i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
  u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'],
  in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent'],
}
const REFLEXIVE_PRONOUNS = ['me', 'te', 'se', 'nous', 'vous', 'se']

const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœh]/i

export const isReflexive = (v: Verb) => /^(se |s’)/.test(v.inf)
/** The infinitive without its reflexive pronoun: "se lever" → "lever". */
const baseInf = (v: Verb) => v.inf.replace(/^(se |s’)/, '')
const nous = (v: Verb) => v.present[3]

/** Whether this verb has this tense at all (pouvoir has no imperative). */
export const hasTense = (v: Verb, tense: TenseId) => !(tense === 'imperatif' && v.noImperative)

/** The stem the imparfait is built on: the nous form without -ons (être is the one exception). */
const impStem = (v: Verb) => v.impStem ?? nous(v).replace(/ons$/, '')

/** Future and conditional stem: the infinitive (without its final e for -re verbs) unless the verb has its own. */
function futStem(v: Verb) {
  const inf = baseInf(v)
  return v.futStem ?? (inf.endsWith('re') ? inf.slice(0, -1) : inf)
}

/** The stem(s) the subjunctive is built on: the ils form without -ent unless the verb has its own pair. */
function subjStems(v: Verb): [string, string] {
  if (v.subjStems) return v.subjStems
  const s = v.present[5].replace(/ent$/, '')
  return [s, s]
}

/** Passé simple family and stem; -er, -ir and -re verbs are derived from the infinitive. */
function psSpec(v: Verb): PasseSimple {
  if (v.ps) return v.ps
  const inf = baseInf(v)
  return [inf.endsWith('er') ? 'a' : 'i', inf.slice(0, -2)]
}

/** A reflexive pronoun joined to a form, with elision: me + appelle → m’appelle, te + es → t’es. */
function reflexivise(forms: Six): Six {
  return forms.map((f, i) => {
    const pron = REFLEXIVE_PRONOUNS[i]
    return /^(me|te|se)$/.test(pron) && VOWEL.test(f) ? `${pron[0]}’${f}` : `${pron} ${f}`
  }) as Six
}

/** The six forms of the verb itself, before any reflexive pronoun is added. */
function plain(v: Verb, tense: TenseId): Six {
  switch (tense) {
    case 'present':
      return v.present
    case 'imperatif': {
      const tu = v.present[1]
      // -er verbs (and aller, ouvrir…) drop the s of the tu form: tu parles → parle, tu vas → va.
      const [t, n, vo] = v.imperative ?? [/es$/.test(tu) ? tu.slice(0, -1) : baseInf(v) === 'aller' ? 'va' : tu, v.present[3], v.present[4]]
      return ['', t, '', n, vo, ''] as Six
    }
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
    case 'futur':
      return FUTUR.map((e) => `${futStem(v)}${e}`) as Six
    case 'conditionnel':
      return IMPARFAIT.map((e) => `${futStem(v)}${e}`) as Six
    case 'subjonctif': {
      if (v.subjForms) return v.subjForms
      const [sing, plur] = subjStems(v)
      return SUBJ.map((e, i) => `${i === 3 || i === 4 ? plur : sing}${e}`) as Six
    }
    case 'passeSimple': {
      const [type, stem] = psSpec(v)
      const inf = baseInf(v)
      return PS_ENDINGS[type].map((e, i) => {
        // Before a / â the stem keeps its sound: mange → mangeai, commence → commençai (but mangèrent, commencèrent).
        const soft = type === 'a' && i < 5
        if (soft && inf.endsWith('ger')) return `${stem}e${e}`
        if (soft && inf.endsWith('cer')) return `${stem.slice(0, -1)}ç${e}`
        return `${stem}${e}`
      }) as Six
    }
  }
}

/** The six forms of one tense, without the subject pronoun (and without "que" for the subjunctive). */
export function conjugate(v: Verb, tense: TenseId): Six {
  const forms = plain(v, tense)
  if (!isReflexive(v)) return forms
  if (tense === 'imperatif') {
    // Affirmative imperative: the pronoun follows the verb: lève-toi, levons-nous, levez-vous.
    return forms.map((f, i) => (f ? `${f}-${i === 1 ? 'toi' : REFLEXIVE_PRONOUNS[i]}` : '')) as Six
  }
  return reflexivise(forms)
}

/**
 * Every spelling a student may type for one person. Verbs conjugated with être (and all pronominal verbs) agree with
 * the subject in the passé composé, so the feminine and plural spellings are accepted too (suis allé, suis allée…).
 */
export function acceptedForms(v: Verb, tense: TenseId, person: number): string[] {
  const base = conjugate(v, tense)[person]
  if (tense !== 'passeCompose' || v.aux !== 'être') return [base]
  const head = base.slice(0, base.length - v.participle.length)
  const pp = v.participle
  const singular = [pp, `${pp}e`]
  const plural = [`${pp}s`, `${pp}es`]
  const endings = person === 3 || person === 5 ? plural : person === 4 ? [...singular, ...plural] : singular
  return endings.map((e) => `${head}${e}`)
}

/** The subject shown beside the blank: "j’" when the form starts with a vowel sound, otherwise "je". */
export function cue(form: string, person: number): string {
  if (person === 0) return VOWEL.test(form) ? 'j’' : 'je'
  return PERSONS[person]
}

/** What goes before the blank: the subject, "que" for the subjunctive, or the person in brackets for the imperative. */
export function cueFor(tense: TenseId, form: string, person: number): string {
  if (tense === 'imperatif') return `(${PERSONS[person]})`
  const base = cue(form, person)
  if (tense !== 'subjonctif') return base
  if (person === 0) return `que ${base}`
  if (person === 2 || person === 5) return `qu’${PERSONS[person]}`
  return `que ${base}`
}
