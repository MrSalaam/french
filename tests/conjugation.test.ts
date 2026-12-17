import { describe, expect, it } from 'vitest'
import { PERSONS, TENSES, acceptedForms, conjugate, cue, cueFor, type TenseId } from '@/domain/conjugation'
import { VERBS } from '@/domain/verbs'

const verb = (inf: string) => VERBS.find((v) => v.inf === inf)!
const six = (s: string) => s.split(' ')
const form = (inf: string, tense: TenseId) => conjugate(verb(inf), tense)

describe('conjugation engine: known forms', () => {
  it('imparfait: être has its own stem; -ger and -cer verbs keep their sound; regular stems come from "nous"', () => {
    expect(form('être', 'imparfait')).toEqual(six('étais étais était étions étiez étaient'))
    expect(form('avoir', 'imparfait')).toEqual(six('avais avais avait avions aviez avaient'))
    expect(form('manger', 'imparfait')).toEqual(six('mangeais mangeais mangeait mangions mangiez mangeaient'))
    expect(form('commencer', 'imparfait')).toEqual(six('commençais commençais commençait commencions commenciez commençaient'))
    expect(form('faire', 'imparfait')).toEqual(six('faisais faisais faisait faisions faisiez faisaient'))
    expect(form('finir', 'imparfait')).toEqual(six('finissais finissais finissait finissions finissiez finissaient'))
    expect(form('étudier', 'imparfait')).toEqual(six('étudiais étudiais étudiait étudiions étudiiez étudiaient'))
  })

  it('futur simple: irregular stems and the -re rule', () => {
    expect(form('aller', 'futur')).toEqual(six('irai iras ira irons irez iront'))
    expect(form('être', 'futur')).toEqual(six('serai seras sera serons serez seront'))
    expect(form('avoir', 'futur')).toEqual(six('aurai auras aura aurons aurez auront'))
    expect(form('voir', 'futur')[0]).toBe('verrai')
    expect(form('pouvoir', 'futur')[0]).toBe('pourrai')
    expect(form('vouloir', 'futur')[0]).toBe('voudrai')
    expect(form('savoir', 'futur')[0]).toBe('saurai')
    expect(form('venir', 'futur')[0]).toBe('viendrai')
    expect(form('connaître', 'futur')[0]).toBe('connaîtrai')
    expect(form('attendre', 'futur')[0]).toBe('attendrai') // -re loses its e
    expect(form('parler', 'futur')[0]).toBe('parlerai')
    expect(form('partir', 'futur')[0]).toBe('partirai')
    expect(form('recevoir', 'futur')[0]).toBe('recevrai')
  })

  it('conditionnel présent: the future stem with imparfait endings', () => {
    expect(form('vouloir', 'conditionnel')).toEqual(six('voudrais voudrais voudrait voudrions voudriez voudraient'))
    expect(form('aller', 'conditionnel')[3]).toBe('irions')
    expect(form('faire', 'conditionnel')[5]).toBe('feraient')
    expect(form('parler', 'conditionnel')[2]).toBe('parlerait')
  })

  it('subjonctif présent: own stems, split stems, and the regular pattern', () => {
    expect(form('être', 'subjonctif')).toEqual(six('sois sois soit soyons soyez soient'))
    expect(form('avoir', 'subjonctif')).toEqual(six('aie aies ait ayons ayez aient'))
    expect(form('aller', 'subjonctif')).toEqual(six('aille ailles aille allions alliez aillent'))
    expect(form('faire', 'subjonctif')).toEqual(six('fasse fasses fasse fassions fassiez fassent'))
    expect(form('pouvoir', 'subjonctif')).toEqual(six('puisse puisses puisse puissions puissiez puissent'))
    expect(form('vouloir', 'subjonctif')).toEqual(six('veuille veuilles veuille voulions vouliez veuillent'))
    expect(form('savoir', 'subjonctif')).toEqual(six('sache saches sache sachions sachiez sachent'))
    expect(form('prendre', 'subjonctif')).toEqual(six('prenne prennes prenne prenions preniez prennent'))
    expect(form('boire', 'subjonctif')).toEqual(six('boive boives boive buvions buviez boivent'))
    expect(form('venir', 'subjonctif')).toEqual(six('vienne viennes vienne venions veniez viennent'))
    expect(form('voir', 'subjonctif')).toEqual(six('voie voies voie voyions voyiez voient'))
    expect(form('croire', 'subjonctif')).toEqual(six('croie croies croie croyions croyiez croient'))
    expect(form('devoir', 'subjonctif')).toEqual(six('doive doives doive devions deviez doivent'))
    expect(form('recevoir', 'subjonctif')).toEqual(six('reçoive reçoives reçoive recevions receviez reçoivent'))
    expect(form('parler', 'subjonctif')).toEqual(six('parle parles parle parlions parliez parlent'))
    expect(form('finir', 'subjonctif')).toEqual(six('finisse finisses finisse finissions finissiez finissent'))
    expect(form('attendre', 'subjonctif')).toEqual(six('attende attendes attende attendions attendiez attendent'))
    expect(form('manger', 'subjonctif')).toEqual(six('mange manges mange mangions mangiez mangent'))
    expect(form('commencer', 'subjonctif')[3]).toBe('commencions')
  })

  it('passé composé: the right auxiliary and participle', () => {
    expect(form('avoir', 'passeCompose')).toEqual(['ai eu', 'as eu', 'a eu', 'avons eu', 'avez eu', 'ont eu'])
    expect(form('aller', 'passeCompose')).toEqual(['suis allé', 'es allé', 'est allé', 'sommes allé', 'êtes allé', 'sont allé'])
    expect(form('manger', 'passeCompose')[4]).toBe('avez mangé')
    expect(form('venir', 'passeCompose')[0]).toBe('suis venu')
    expect(form('faire', 'passeCompose')[2]).toBe('a fait')
  })

  it('accepts agreement for être verbs in the passé composé, and nothing extra for avoir verbs', () => {
    expect(acceptedForms(verb('aller'), 'passeCompose', 0)).toEqual(['suis allé', 'suis allée'])
    expect(acceptedForms(verb('aller'), 'passeCompose', 3)).toEqual(['sommes allés', 'sommes allées'])
    expect(acceptedForms(verb('aller'), 'passeCompose', 4)).toEqual(['êtes allé', 'êtes allée', 'êtes allés', 'êtes allées'])
    expect(acceptedForms(verb('partir'), 'passeCompose', 5)).toEqual(['sont partis', 'sont parties'])
    expect(acceptedForms(verb('parler'), 'passeCompose', 0)).toEqual(['ai parlé'])
    expect(acceptedForms(verb('aller'), 'futur', 0)).toEqual(['irai'])
  })

  it('shows j’ before a vowel sound, and que / qu’ for the subjunctive', () => {
    expect(cue('ai', 0)).toBe('j’')
    expect(cue('habite', 0)).toBe('j’')
    expect(cue('parle', 0)).toBe('je')
    expect(cue('parlons', 3)).toBe('nous')
    expect(cueFor('subjonctif', 'aille', 0)).toBe('que j’')
    expect(cueFor('subjonctif', 'sois', 1)).toBe('que tu')
    expect(cueFor('subjonctif', 'soit', 2)).toBe('qu’il / elle / on')
    expect(cueFor('present', 'suis', 0)).toBe('je')
  })
})

describe('verb data', () => {
  it('has unique infinitives and a complete record for every verb', () => {
    expect(new Set(VERBS.map((v) => v.inf)).size).toBe(VERBS.length)
    for (const v of VERBS) {
      expect(v.present).toHaveLength(6)
      expect(v.present.every((f) => f.length > 0), v.inf).toBe(true)
      expect(v.participle.length, v.inf).toBeGreaterThan(1)
      for (const t of TENSES) {
        const forms = conjugate(v, t.id)
        expect(forms, `${v.inf} ${t.id}`).toHaveLength(6)
        expect(forms.every((f) => f && !f.includes('undefined')), `${v.inf} ${t.id}`).toBe(true)
      }
    }
  })

  it('regular verbs follow their pattern in the present (so a typo in the table is caught)', () => {
    for (const v of VERBS.filter((x) => x.regular)) {
      const p = v.present
      if (v.inf.endsWith('er')) expect([p[0].slice(-1), p[1].slice(-2), p[2].slice(-1), p[3].slice(-3), p[4].slice(-2), p[5].slice(-3)], v.inf).toEqual(['e', 'es', 'e', 'ons', 'ez', 'ent'])
      else if (v.inf.endsWith('ir')) expect([p[0].slice(-2), p[2].slice(-2), p[3].slice(-5), p[5].slice(-6)], v.inf).toEqual(['is', 'it', 'ssons', 'issent'])
      else expect([p[0].slice(-1), p[3].slice(-3), p[4].slice(-2), p[5].slice(-3)], v.inf).toEqual(['s', 'ons', 'ez', 'ent'])
    }
  })

  it('has enough verbs, at each level, and the six persons are labelled', () => {
    expect(VERBS.length).toBeGreaterThanOrEqual(40)
    expect(new Set(VERBS.map((v) => v.level))).toEqual(new Set(['A1', 'A2', 'B1']))
    expect(PERSONS).toHaveLength(6)
  })
})
