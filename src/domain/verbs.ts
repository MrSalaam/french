// Verb data for the conjugation trainer. Each verb stores its six present forms (without the subject or any reflexive
// pronoun), its past participle and only the facts the rules cannot derive: an irregular future stem, subjunctive stems,
// être as auxiliary, passé simple type, imperative exceptions. The other tenses are built by src/domain/conjugation.ts
// and checked against known forms in tests/conjugation.test.ts.

export type Six = [string, string, string, string, string, string]
/** Passé simple families: parlai (a), finis (i), fus (u), vins (in). The second item is the stem before the endings. */
export type PasseSimple = ['a' | 'i' | 'u' | 'in', string]

export interface Verb {
  /** The infinitive, with its reflexive pronoun for pronominal verbs: "se lever", "s’appeler". */
  inf: string
  en: string
  level: 'A1' | 'A2' | 'B1'
  /** Regular verbs follow the -er / -ir (finissons) / -re patterns with no stem changes. */
  regular: boolean
  present: Six
  participle: string
  aux: 'avoir' | 'être'
  /** Imparfait stem when it is not "nous form minus -ons" (only être). */
  impStem?: string
  /** Future and conditional stem when it is not the infinitive (minus final e for -re verbs). */
  futStem?: string
  /** Subjunctive stems: [je/tu/il/ils, nous/vous], when not "ils form minus -ent" for all persons. */
  subjStems?: [string, string]
  /** Full subjunctive forms for the two verbs that have their own endings (être, avoir). */
  subjForms?: Six
  /** Passé simple, when it cannot be derived from the infinitive (-er, -ir and -re verbs are derived). */
  ps?: PasseSimple
  /** Imperative [tu, nous, vous] when it is not the present form (être, avoir, savoir, vouloir). */
  imperative?: [string, string, string]
  /** Verbs with no usable imperative. */
  noImperative?: boolean
}

type Opts = Partial<Pick<Verb, 'impStem' | 'futStem' | 'subjStems' | 'subjForms' | 'ps' | 'imperative' | 'noImperative'>> & { aux?: Verb['aux']; regular?: boolean }

const v = (inf: string, en: string, level: Verb['level'], present: Six, participle: string, o: Opts = {}): Verb => ({
  inf, en, level, present, participle,
  aux: o.aux ?? (/^(se |s’)/.test(inf) ? 'être' : 'avoir'),
  regular: o.regular ?? false,
  impStem: o.impStem, futStem: o.futStem, subjStems: o.subjStems, subjForms: o.subjForms,
  ps: o.ps, imperative: o.imperative, noImperative: o.noImperative,
})

export const VERBS: Verb[] = [
  // ── regular -er ──
  v('parler', 'to speak', 'A1', ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], 'parlé', { regular: true }),
  v('aimer', 'to like, to love', 'A1', ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], 'aimé', { regular: true }),
  v('habiter', 'to live (in a place)', 'A1', ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'], 'habité', { regular: true }),
  v('travailler', 'to work', 'A1', ['travaille', 'travailles', 'travaille', 'travaillons', 'travaillez', 'travaillent'], 'travaillé', { regular: true }),
  v('regarder', 'to watch, to look at', 'A1', ['regarde', 'regardes', 'regarde', 'regardons', 'regardez', 'regardent'], 'regardé', { regular: true }),
  v('jouer', 'to play', 'A1', ['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent'], 'joué', { regular: true }),
  v('étudier', 'to study', 'A2', ['étudie', 'étudies', 'étudie', 'étudions', 'étudiez', 'étudient'], 'étudié', { regular: true }),
  v('manger', 'to eat', 'A1', ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], 'mangé', { regular: true }),
  v('commencer', 'to begin', 'A2', ['commence', 'commences', 'commence', 'commençons', 'commencez', 'commencent'], 'commencé', { regular: true }),
  // ── regular -ir (finissons) ──
  v('finir', 'to finish', 'A1', ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'], 'fini', { regular: true }),
  v('choisir', 'to choose', 'A1', ['choisis', 'choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent'], 'choisi', { regular: true }),
  v('réussir', 'to succeed', 'A2', ['réussis', 'réussis', 'réussit', 'réussissons', 'réussissez', 'réussissent'], 'réussi', { regular: true }),
  // ── regular -re ──
  v('attendre', 'to wait for', 'A1', ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], 'attendu', { regular: true }),
  v('répondre', 'to answer', 'A1', ['réponds', 'réponds', 'répond', 'répondons', 'répondez', 'répondent'], 'répondu', { regular: true }),
  v('vendre', 'to sell', 'A1', ['vends', 'vends', 'vend', 'vendons', 'vendez', 'vendent'], 'vendu', { regular: true }),
  v('perdre', 'to lose', 'A1', ['perds', 'perds', 'perd', 'perdons', 'perdez', 'perdent'], 'perdu', { regular: true }),
  v('entendre', 'to hear', 'A1', ['entends', 'entends', 'entend', 'entendons', 'entendez', 'entendent'], 'entendu', { regular: true }),
  // ── the essentials ──
  v('être', 'to be', 'A1', ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], 'été', { impStem: 'ét', futStem: 'ser', subjForms: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], ps: ['u', 'f'], imperative: ['sois', 'soyons', 'soyez'] }),
  v('avoir', 'to have', 'A1', ['ai', 'as', 'a', 'avons', 'avez', 'ont'], 'eu', { futStem: 'aur', subjForms: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], ps: ['u', 'e'], imperative: ['aie', 'ayons', 'ayez'] }),
  v('aller', 'to go', 'A1', ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], 'allé', { aux: 'être', futStem: 'ir', subjStems: ['aill', 'all'] }),
  v('faire', 'to do, to make', 'A1', ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], 'fait', { futStem: 'fer', subjStems: ['fass', 'fass'], ps: ['i', 'f'] }),
  v('pouvoir', 'to be able to', 'A1', ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], 'pu', { futStem: 'pourr', subjStems: ['puiss', 'puiss'], ps: ['u', 'p'], noImperative: true }),
  v('vouloir', 'to want', 'A1', ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], 'voulu', { futStem: 'voudr', subjStems: ['veuill', 'voul'], ps: ['u', 'voul'], imperative: ['veuille', 'veuillons', 'veuillez'] }),
  v('devoir', 'to have to, must', 'A2', ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], 'dû', { futStem: 'devr', subjStems: ['doiv', 'dev'], ps: ['u', 'd'] }),
  v('savoir', 'to know (a fact, a skill)', 'A1', ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], 'su', { futStem: 'saur', subjStems: ['sach', 'sach'], ps: ['u', 's'], imperative: ['sache', 'sachons', 'sachez'] }),
  v('venir', 'to come', 'A1', ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], 'venu', { aux: 'être', futStem: 'viendr', subjStems: ['vienn', 'ven'], ps: ['in', 'v'] }),
  v('prendre', 'to take', 'A1', ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], 'pris', { futStem: 'prendr', subjStems: ['prenn', 'pren'], ps: ['i', 'pr'] }),
  v('comprendre', 'to understand', 'A1', ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], 'compris', { futStem: 'comprendr', subjStems: ['comprenn', 'compren'], ps: ['i', 'compr'] }),
  v('apprendre', 'to learn', 'A1', ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'], 'appris', { futStem: 'apprendr', subjStems: ['apprenn', 'appren'], ps: ['i', 'appr'] }),
  v('voir', 'to see', 'A2', ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], 'vu', { futStem: 'verr', subjStems: ['voi', 'voy'], ps: ['i', 'v'] }),
  v('dire', 'to say', 'A2', ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], 'dit', { futStem: 'dir', ps: ['i', 'd'] }),
  v('mettre', 'to put', 'A2', ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], 'mis', { futStem: 'mettr', ps: ['i', 'm'] }),
  v('partir', 'to leave', 'A1', ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], 'parti', { aux: 'être' }),
  v('sortir', 'to go out', 'A2', ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], 'sorti', { aux: 'être' }),
  v('dormir', 'to sleep', 'A2', ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], 'dormi'),
  v('ouvrir', 'to open', 'A2', ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], 'ouvert'),
  v('lire', 'to read', 'A2', ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], 'lu', { futStem: 'lir', ps: ['u', 'l'] }),
  v('écrire', 'to write', 'A2', ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], 'écrit', { futStem: 'écrir', ps: ['i', 'écriv'] }),
  v('boire', 'to drink', 'A2', ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], 'bu', { futStem: 'boir', subjStems: ['boiv', 'buv'], ps: ['u', 'b'] }),
  v('croire', 'to believe, to think', 'B1', ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], 'cru', { futStem: 'croir', subjStems: ['croi', 'croy'], ps: ['u', 'cr'] }),
  v('connaître', 'to know (a person, a place)', 'A2', ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], 'connu', { futStem: 'connaîtr', ps: ['u', 'conn'] }),
  v('vivre', 'to live', 'B1', ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], 'vécu', { futStem: 'vivr', ps: ['u', 'véc'] }),
  v('suivre', 'to follow', 'B1', ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'], 'suivi', { futStem: 'suivr', ps: ['i', 'suiv'] }),
  v('recevoir', 'to receive', 'B1', ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], 'reçu', { futStem: 'recevr', subjStems: ['reçoiv', 'recev'], ps: ['u', 'reç'] }),
  // ── -er verbs with spelling changes ──
  v('acheter', 'to buy', 'A2', ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], 'acheté', { futStem: 'achèter', subjStems: ['achèt', 'achet'] }),
  v('appeler', 'to call', 'A2', ['appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'], 'appelé', { futStem: 'appeller', subjStems: ['appell', 'appel'] }),
  v('jeter', 'to throw', 'B1', ['jette', 'jettes', 'jette', 'jetons', 'jetez', 'jettent'], 'jeté', { futStem: 'jetter', subjStems: ['jett', 'jet'] }),
  v('préférer', 'to prefer', 'A2', ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent'], 'préféré', { subjStems: ['préfèr', 'préfér'] }),
  v('répéter', 'to repeat', 'A2', ['répète', 'répètes', 'répète', 'répétons', 'répétez', 'répètent'], 'répété', { subjStems: ['répèt', 'répét'] }),
  v('envoyer', 'to send', 'A2', ['envoie', 'envoies', 'envoie', 'envoyons', 'envoyez', 'envoient'], 'envoyé', { futStem: 'enverr', subjStems: ['envoi', 'envoy'] }),
  v('employer', 'to use, to employ', 'B1', ['emploie', 'emploies', 'emploie', 'employons', 'employez', 'emploient'], 'employé', { futStem: 'emploier', subjStems: ['emploi', 'employ'] }),
  v('nettoyer', 'to clean', 'A2', ['nettoie', 'nettoies', 'nettoie', 'nettoyons', 'nettoyez', 'nettoient'], 'nettoyé', { futStem: 'nettoier', subjStems: ['nettoi', 'nettoy'] }),
  // ── pronominal (reflexive) verbs ──
  v('se lever', 'to get up', 'A1', ['lève', 'lèves', 'lève', 'levons', 'levez', 'lèvent'], 'levé', { futStem: 'lèver', subjStems: ['lèv', 'lev'] }),
  v('se laver', 'to wash (oneself)', 'A1', ['lave', 'laves', 'lave', 'lavons', 'lavez', 'lavent'], 'lavé', { regular: true }),
  v('se réveiller', 'to wake up', 'A1', ['réveille', 'réveilles', 'réveille', 'réveillons', 'réveillez', 'réveillent'], 'réveillé', { regular: true }),
  v('se coucher', 'to go to bed', 'A1', ['couche', 'couches', 'couche', 'couchons', 'couchez', 'couchent'], 'couché', { regular: true }),
  v('s’habiller', 'to get dressed', 'A1', ['habille', 'habilles', 'habille', 'habillons', 'habillez', 'habillent'], 'habillé', { regular: true }),
  v('se dépêcher', 'to hurry', 'A2', ['dépêche', 'dépêches', 'dépêche', 'dépêchons', 'dépêchez', 'dépêchent'], 'dépêché', { regular: true }),
  v('se promener', 'to go for a walk', 'A2', ['promène', 'promènes', 'promène', 'promenons', 'promenez', 'promènent'], 'promené', { futStem: 'promèner', subjStems: ['promèn', 'promen'] }),
  v('s’appeler', 'to be called', 'A1', ['appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'], 'appelé', { futStem: 'appeller', subjStems: ['appell', 'appel'] }),
  v('se souvenir', 'to remember', 'B1', ['souviens', 'souviens', 'souvient', 'souvenons', 'souvenez', 'souviennent'], 'souvenu', { futStem: 'souviendr', subjStems: ['souvienn', 'souven'], ps: ['in', 'souv'] }),
]
