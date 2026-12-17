import { describe, expect, it } from 'vitest'
import { PERSONS, TENSES, TENSE_PERSONS, acceptedForms, conjugate, cue, cueFor, hasTense, type TenseId } from '@/domain/conjugation'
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

describe('impératif', () => {
  it('has tu, nous and vous only; -er verbs drop the s of tu', () => {
    expect(form('parler', 'imperatif')).toEqual(['', 'parle', '', 'parlons', 'parlez', ''])
    expect(form('aller', 'imperatif')).toEqual(['', 'va', '', 'allons', 'allez', ''])
    expect(form('ouvrir', 'imperatif')[1]).toBe('ouvre')
    expect(form('finir', 'imperatif')).toEqual(['', 'finis', '', 'finissons', 'finissez', ''])
    expect(form('prendre', 'imperatif')).toEqual(['', 'prends', '', 'prenons', 'prenez', ''])
    expect(form('faire', 'imperatif')[4]).toBe('faites')
    expect(form('dire', 'imperatif')[4]).toBe('dites')
  })

  it('être, avoir, savoir and vouloir have their own forms; pouvoir has none', () => {
    expect(form('être', 'imperatif')).toEqual(['', 'sois', '', 'soyons', 'soyez', ''])
    expect(form('avoir', 'imperatif')).toEqual(['', 'aie', '', 'ayons', 'ayez', ''])
    expect(form('savoir', 'imperatif')).toEqual(['', 'sache', '', 'sachons', 'sachez', ''])
    expect(form('vouloir', 'imperatif')[4]).toBe('veuillez')
    expect(hasTense(verb('pouvoir'), 'imperatif')).toBe(false)
    expect(hasTense(verb('parler'), 'imperatif')).toBe(true)
  })

  it('shows the person in brackets and only offers tu, nous and vous', () => {
    expect(TENSE_PERSONS.imperatif).toEqual([1, 3, 4])
    expect(cueFor('imperatif', 'parle', 1)).toBe('(tu)')
  })
})

describe('verbs with spelling changes', () => {
  it('acheter, appeler, jeter: the change follows the stressed stem', () => {
    expect(form('acheter', 'imparfait')).toEqual(six('achetais achetais achetait achetions achetiez achetaient'))
    expect(form('acheter', 'futur')[0]).toBe('achèterai')
    expect(form('acheter', 'subjonctif')).toEqual(six('achète achètes achète achetions achetiez achètent'))
    expect(form('appeler', 'futur')).toEqual(six('appellerai appelleras appellera appellerons appellerez appelleront'))
    expect(form('appeler', 'subjonctif')[3]).toBe('appelions')
    expect(form('jeter', 'futur')[2]).toBe('jettera')
    expect(form('jeter', 'conditionnel')[0]).toBe('jetterais')
  })

  it('préférer and répéter keep é in the infinitive-based forms; envoyer, employer and nettoyer change y to i', () => {
    expect(form('préférer', 'futur')[0]).toBe('préférerai')
    expect(form('préférer', 'subjonctif')).toEqual(six('préfère préfères préfère préférions préfériez préfèrent'))
    expect(form('répéter', 'imparfait')[3]).toBe('répétions')
    expect(form('envoyer', 'futur')).toEqual(six('enverrai enverras enverra enverrons enverrez enverront'))
    expect(form('envoyer', 'conditionnel')[0]).toBe('enverrais')
    expect(form('envoyer', 'subjonctif')).toEqual(six('envoie envoies envoie envoyions envoyiez envoient'))
    expect(form('employer', 'futur')[0]).toBe('emploierai')
    expect(form('nettoyer', 'subjonctif')[3]).toBe('nettoyions')
  })
})

describe('pronominal verbs', () => {
  it('adds me / te / se / nous / vous / se, with elision before a vowel sound', () => {
    expect(form('se lever', 'present')).toEqual(['me lève', 'te lèves', 'se lève', 'nous levons', 'vous levez', 'se lèvent'])
    expect(form('s’habiller', 'present')).toEqual(['m’habille', 't’habilles', 's’habille', 'nous habillons', 'vous habillez', 's’habillent'])
    expect(form('s’appeler', 'present')[0]).toBe('m’appelle')
    expect(form('se lever', 'imparfait')[0]).toBe('me levais')
    expect(form('se lever', 'futur')[0]).toBe('me lèverai')
    expect(form('s’appeler', 'futur')[4]).toBe('vous appellerez')
    expect(form('se laver', 'subjonctif')[2]).toBe('se lave')
    expect(form('se souvenir', 'present')[0]).toBe('me souviens')
  })

  it('uses être in the passé composé, with elision of the pronoun and agreement', () => {
    expect(form('se lever', 'passeCompose')).toEqual(['me suis levé', 't’es levé', 's’est levé', 'nous sommes levé', 'vous êtes levé', 'se sont levé'])
    expect(acceptedForms(verb('se lever'), 'passeCompose', 0)).toEqual(['me suis levé', 'me suis levée'])
    expect(acceptedForms(verb('se lever'), 'passeCompose', 5)).toEqual(['se sont levés', 'se sont levées'])
    expect(acceptedForms(verb('s’habiller'), 'passeCompose', 2)).toEqual(['s’est habillé', 's’est habillée'])
  })

  it('puts the pronoun after the verb in the affirmative imperative', () => {
    expect(form('se lever', 'imperatif')).toEqual(['', 'lève-toi', '', 'levons-nous', 'levez-vous', ''])
    expect(form('se dépêcher', 'imperatif')[1]).toBe('dépêche-toi')
    expect(form('se souvenir', 'imperatif')[1]).toBe('souviens-toi')
  })

  it('shows plain "je" beside a form that starts with m’ and j’ only for a bare vowel', () => {
    expect(cue('m’appelle', 0)).toBe('je')
    expect(cue('ai', 0)).toBe('j’')
  })
})

describe('passé simple', () => {
  it('-er verbs, with the g and c adjustments', () => {
    expect(form('parler', 'passeSimple')).toEqual(six('parlai parlas parla parlâmes parlâtes parlèrent'))
    expect(form('aller', 'passeSimple')).toEqual(six('allai allas alla allâmes allâtes allèrent'))
    expect(form('manger', 'passeSimple')).toEqual(six('mangeai mangeas mangea mangeâmes mangeâtes mangèrent'))
    expect(form('commencer', 'passeSimple')).toEqual(six('commençai commenças commença commençâmes commençâtes commencèrent'))
  })

  it('-ir and -re verbs take -is, -it, -irent', () => {
    expect(form('finir', 'passeSimple')).toEqual(six('finis finis finit finîmes finîtes finirent'))
    expect(form('attendre', 'passeSimple')).toEqual(six('attendis attendis attendit attendîmes attendîtes attendirent'))
    expect(form('partir', 'passeSimple')[2]).toBe('partit')
  })

  it('the common irregular verbs', () => {
    expect(form('être', 'passeSimple')).toEqual(six('fus fus fut fûmes fûtes furent'))
    expect(form('avoir', 'passeSimple')).toEqual(six('eus eus eut eûmes eûtes eurent'))
    expect(form('faire', 'passeSimple')).toEqual(six('fis fis fit fîmes fîtes firent'))
    expect(form('venir', 'passeSimple')).toEqual(six('vins vins vint vînmes vîntes vinrent'))
    expect(form('voir', 'passeSimple')).toEqual(six('vis vis vit vîmes vîtes virent'))
    expect(form('prendre', 'passeSimple')).toEqual(six('pris pris prit prîmes prîtes prirent'))
    expect(form('dire', 'passeSimple')).toEqual(six('dis dis dit dîmes dîtes dirent'))
    expect(form('pouvoir', 'passeSimple')).toEqual(six('pus pus put pûmes pûtes purent'))
    expect(form('vouloir', 'passeSimple')[2]).toBe('voulut')
    expect(form('savoir', 'passeSimple')[5]).toBe('surent')
    expect(form('vivre', 'passeSimple')[2]).toBe('vécut')
    expect(form('recevoir', 'passeSimple')[2]).toBe('reçut')
    expect(form('connaître', 'passeSimple')[5]).toBe('connurent')
    expect(form('écrire', 'passeSimple')[2]).toBe('écrivit')
    expect(form('se lever', 'passeSimple')[2]).toBe('se leva')
    expect(form('se souvenir', 'passeSimple')[5]).toBe('se souvinrent')
  })

  it('is asked in the third person only', () => {
    expect(TENSE_PERSONS.passeSimple).toEqual([2, 5])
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
        if (!hasTense(v, t.id)) continue
        const forms = conjugate(v, t.id)
        expect(forms, `${v.inf} ${t.id}`).toHaveLength(6)
        for (const p of TENSE_PERSONS[t.id]) expect(forms[p] && !forms[p].includes('undefined'), `${v.inf} ${t.id} ${PERSONS[p]}`).toBeTruthy()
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
    expect(VERBS.length).toBeGreaterThanOrEqual(60)
    expect(new Set(VERBS.map((v) => v.level))).toEqual(new Set(['A1', 'A2', 'B1']))
    expect(PERSONS).toHaveLength(6)
  })
})
