import { mcq, order, typed, type LessonContentSeed } from '../types'

export const plusQueParfait: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The plus-que-parfait (“pluperfect”) describes an action that was ALREADY COMPLETED before another past action or moment. It is formed with the IMPARFAIT of avoir or être + the past participle: j’avais fini, elle était partie, nous nous étions levés. The choice of avoir/être and the agreement follow the passé composé rules.' },
    {
      type: 'table',
      head: ['Subject', 'avoir verbs (manger)', 'être verbs (partir)', 'pronominal (se lever)'],
      rows: [
        ['je', 'j’avais mangé', 'j’étais parti(e)', 'je m’étais levé(e)'], ['tu', 'tu avais mangé', 'tu étais parti(e)', 'tu t’étais levé(e)'],
        ['il / elle', 'il avait mangé', 'elle était partie', 'elle s’était levée'], ['nous', 'nous avions mangé', 'nous étions partis', 'nous nous étions levés'],
        ['vous', 'vous aviez mangé', 'vous étiez parti(e)(s)', 'vous vous étiez levé(e)(s)'], ['ils / elles', 'ils avaient mangé', 'ils étaient partis', 'elles s’étaient levées'],
      ],
    },
    {
      type: 'phrases',
      title: 'The time relationship',
      items: [
        { fr: 'Quand je suis arrivé, le film avait déjà commencé.', en: 'When I arrived, the film had already started.' },
        { fr: 'Il n’avait pas encore mangé quand nous l’avons appelé.', en: 'He had not eaten yet when we called him.' },
        { fr: 'Elle m’a dit qu’elle avait perdu ses clés.', en: 'She told me she had lost her keys.' },
        { fr: 'Nous avons visité la ville que nous avions vue en photo.', en: 'We visited the city we had seen in pictures.' },
      ],
    },
    { type: 'text', title: 'How to decide', body: 'Draw a mini timeline: Event A (earlier) → Event B (later, in the passé composé or imparfait). Event A takes the plus-que-parfait. Typical signals: déjà, ne… pas encore, jamais, auparavant, la veille, après que, quand.' },
    { type: 'mistake', wrong: 'Quand je suis arrivé, le film a déjà commencé.', right: 'Quand je suis arrivé, le film avait déjà commencé.', why: 'The film started BEFORE my arrival, so it needs the plus-que-parfait.' },
  ],
  questions: [
    mcq('Quand je suis arrivé, le film ___ déjà commencé.', 'avait', ['a', 'avais', 'aura'], 'imparfait of avoir + participle.'),
    mcq('Elle ___ partie avant mon arrivée. (être)', 'était', ['est', 'avait', 'sera'], 'être uses être as auxiliary.'),
    mcq('Nous ___ déjà mangé. (avoir, plus-que-parfait)', 'avions', ['avons', 'avaient', 'aurons'], 'nous avions.'),
    mcq('Ils ___ arrivés trop tard. (être)', 'étaient', ['sont', 'avaient', 'étions'], 'ils étaient arrivés.'),
    mcq('Je ne ___ jamais vu ce film avant. (avoir)', 'avais', ['ai', 'avait', 'aurai'], 'jamais + plus-que-parfait.'),
    mcq('Elle s’___ levée très tôt. (plus-que-parfait of se lever)', 'était', ['est', 'avait', 'a'], 'pronominal → être.'),
    mcq('Which sentence has the earlier action first in time?', 'J’avais fini quand il est arrivé.', ['J’ai fini quand il avait arrivé.', 'Il avait arrivé quand j’ai fini.', 'Je finissais quand il avait arrivé.'], 'I finished first → plus-que-parfait.'),
    mcq('Which tense is “elle avait perdu ses clés”?', 'plus-que-parfait', ['passé composé', 'imparfait', 'conditional'], 'avait + participle.'),
    mcq('“Il n’avait pas encore mangé” means…', 'He had not eaten yet.', ['He did not eat.', 'He will not eat.', 'He does not eat yet.'], 'ne… pas encore.'),
    mcq('Listen. Which happened first?', 'The film started', ['He arrived', 'They met', 'He phoned'], 'avait déjà commencé.', { audio: 'Quand il est arrivé au cinéma, le film avait déjà commencé.' }),
    typed('Write the plus-que-parfait: Nous ___ (avoir) fini. (auxiliary only)', 'avions', 'nous avions fini.'),
    typed('Write the plus-que-parfait: Elle ___ (être) arrivée. (auxiliary only)', 'était', 'elle était arrivée.'),
    order('Put the words in order: “When I arrived, he had already left.”', 'Quand je suis arrivé, il était déjà parti.', ['Quand', 'je', 'suis', 'arrivé,', 'il', 'était', 'déjà', 'parti.'], 'plus-que-parfait of partir.'),
  ],
}

export const pastAgreement: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The past participle agrees in gender and number in three cases. You have seen the first (être verbs). This lesson adds the other two: a direct object placed BEFORE the verb (avoir), and pronominal verbs.' },
    {
      type: 'table',
      head: ['Case', 'Rule', 'Example'],
      rows: [
        ['être (and pronominal verbs as below)', 'agrees with the SUBJECT', 'Elles sont parties. Nous sommes arrivés(es).'],
        ['avoir + COD BEFORE the verb', 'agrees with that object', 'La lettre que j’ai écrite. Je les ai vus.'],
        ['avoir + COD AFTER the verb', 'NO agreement', 'J’ai écrit une lettre.'],
        ['pronominal verb', 'agrees with the reflexive pronoun when it is the DIRECT object', 'Elle s’est lavée. Ils se sont vus.'],
      ],
    },
    { type: 'text', title: 'Where the COD can come before', body: 'The direct object comes before the verb when it is (1) a pronoun: Je l’ai vue / Je les ai pris(es); (2) the relative pronoun que: La robe que j’ai achetée; (3) in a question with combien de / quel: Quelle robe as-tu achetée ? Test: find the direct object, ask “is it before the participle?”' },
    {
      type: 'phrases',
      title: 'Pronominal exceptions',
      items: [
        { fr: 'Elle s’est lavée.', en: 'She washed (herself). (se = direct object → agrees)' },
        { fr: 'Elle s’est lavé les mains.', en: 'She washed her hands. (les mains = direct object, after → no agreement)' },
        { fr: 'Elles se sont téléphoné.', en: 'They phoned each other. (se = indirect object: téléphoner à → no agreement)' },
        { fr: 'Elles se sont parlé.', en: 'They spoke to each other. (parler à → no agreement)' },
      ],
    },
    { type: 'tip', body: 'With EN the participle never agrees: J’en ai acheté trois. In speech you usually cannot hear the agreement of -é verbs (vue/vu sound different, but acheté/achetée sound the same), but it matters in writing and in exams.' },
  ],
  questions: [
    mcq('La lettre que j’ai ___ est partie. (écrire)', 'écrite', ['écrit', 'écrites', 'écris'], 'COD la lettre before → feminine agreement.'),
    mcq('Les photos qu’elle a ___ sont belles. (prendre)', 'prises', ['pris', 'prise', 'prisées'], 'COD les photos (f. pl.).'),
    mcq('Je l’ai ___ hier. (voir, her)', 'vue', ['vu', 'vues', 'voit'], 'l’ = elle → feminine.'),
    mcq('J’ai ___ une lettre. (écrire)', 'écrit', ['écrite', 'écrits', 'écrites'], 'COD after → no agreement.'),
    mcq('Quelle robe as-tu ___ ? (acheter)', 'achetée', ['acheté', 'achetées', 'achetés'], 'COD quelle robe before → agree.'),
    mcq('Elle s’est ___. (laver, herself)', 'lavée', ['lavé', 'lavés', 'lavées'], 'se = direct object.'),
    mcq('Elle s’est ___ les mains. (laver)', 'lavé', ['lavée', 'lavés', 'lavées'], 'les mains = COD after.'),
    mcq('Elles se sont ___. (téléphoner)', 'téléphoné', ['téléphonées', 'téléphonés', 'téléphonée'], 'téléphoner à → indirect.'),
    mcq('J’en ai ___ trois. (acheter)', 'acheté', ['achetés', 'achetée', 'achetées'], 'en → no agreement.'),
    mcq('Les clés que tu as ___ sont ici. (perdre)', 'perdues', ['perdu', 'perdue', 'perdus'], 'les clés (f. pl.).'),
    typed('Write the participle with agreement: La robe qu’elle a ___ est rouge. (acheter)', 'achetée', 'la robe before.'),
    typed('Write the participle with agreement: Ils se sont ___ hier. (voir)', 'vus', 'se = direct object, masculine plural.'),
    order('Put the words in order: “The letter that I wrote is here.”', 'La lettre que j’ai écrite est ici.', ['La', 'lettre', 'que', 'j’ai', 'écrite', 'est', 'ici.'], 'agreement with the preceding COD.'),
  ],
}

export const narrativeSequence: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A good narrative is clearly sequenced: the reader always knows what came first, next, and last. At B1 you add precise time tools: the day before/after, “after having…”, “before…ing”, “as soon as”.' },
    {
      type: 'table',
      head: ['Expression', 'Meaning', 'Example'],
      rows: [
        ['la veille / le lendemain', 'the day before / the day after', 'La veille, il avait plu. Le lendemain, nous sommes partis.'], ['quelques jours plus tard', 'a few days later', 'Quelques jours plus tard, elle a écrit.'],
        ['après avoir / après être + participle', 'after having…', 'Après avoir mangé, nous sommes sortis. Après être arrivée, elle a téléphoné.'], ['avant de + infinitive', 'before (doing)', 'Avant de partir, il a fermé la porte.'],
        ['dès que + PC / futur', 'as soon as', 'Dès qu’il est arrivé, il a téléphoné.'], ['pendant que / tandis que', 'while', 'Pendant que je cuisinais, il lisait.'],
        ['au bout de + duration', 'after (a period)', 'Au bout de deux heures, ils sont rentrés.'], ['lorsque / quand', 'when', 'Lorsque je suis rentré, il dormait.'],
      ],
    },
    { type: 'text', title: 'Après avoir / après être', body: 'Both actions must have the SAME subject. Après avoir fini son travail, elle est rentrée. The participle after être agrees with the subject: Après être arrivés, ils ont mangé. Compare with two different subjects: Quand il a fini, elle est rentrée.' },
    { type: 'mistake', wrong: 'Avant de partir, le train est arrivé.', right: 'Avant que le train parte… / Le train est arrivé avant notre départ.', why: 'Avant de + infinitive needs the SAME subject for both verbs (you will study avant que + subjunctive in the next module).' },
    { type: 'tip', body: 'In indirect narration, la veille and le lendemain replace hier and demain: Il m’a dit qu’il avait vu Marie la veille.' },
  ],
  questions: [
    mcq('“Le lendemain” means…', 'the next day', ['the day before', 'the same day', 'tomorrow, always'], 'in a past story.'),
    mcq('“La veille” means…', 'the day before', ['the next day', 'the evening', 'the same day'], 'veille = eve.'),
    mcq('___ avoir fini son travail, elle est rentrée.', 'Après', ['Avant', 'Pendant', 'Depuis'], 'après avoir + participle.'),
    mcq('Après être ___, ils ont mangé. (arriver)', 'arrivés', ['arrivé', 'arrivées', 'arriver'], 'agreement with ils.'),
    mcq('___ partir, il a fermé la porte.', 'Avant de', ['Avant que', 'Après de', 'Avant avoir'], 'avant de + infinitive, same subject.'),
    mcq('___ qu’il est arrivé, il a téléphoné.', 'Dès', ['Après', 'Pendant', 'Avant'], 'dès que = as soon as.'),
    mcq('___ que je cuisinais, il lisait.', 'Pendant', ['Depuis', 'Dès', 'Après'], 'pendant que.'),
    mcq('“Au bout de deux heures” means…', 'after two hours', ['for two hours', 'two hours ago', 'in two hours’ time'], 'au bout de.'),
    mcq('Which sentence has two different subjects, so it can NOT use “après avoir”?', 'Quand il a fini, elle est rentrée.', ['Après avoir fini, il est rentré.', 'Après avoir mangé, nous sommes sortis.', 'Après avoir lu, elle a dormi.'], 'different subjects.'),
    mcq('Listen. What did she do after eating?', 'She went out', ['She slept', 'She worked', 'She cooked'], 'sortie.', { audio: 'Après avoir mangé, elle est sortie se promener.' }),
    typed('Type the French for “the day after”.', ['le lendemain'], 'le lendemain.'),
    typed('Type the French for “a few days later”.', ['quelques jours plus tard'], 'quelques jours plus tard.'),
    order('Put the words in order: “After having eaten, we went out.”', 'Après avoir mangé, nous sommes sortis.', ['Après', 'avoir', 'mangé,', 'nous', 'sommes', 'sortis.'], 'après avoir + participle.'),
  ],
}

const NEWS =
  'Un incendie a détruit hier soir un immeuble du centre-ville de Gatineau. Le feu avait commencé vers vingt heures au deuxième étage, mais les locataires avaient déjà quitté l’immeuble quand les pompiers sont arrivés. Personne n’a été blessé. Selon la police, l’incendie a probablement été causé par un appareil électrique. Une trentaine de personnes ont été relogées dans un gymnase. La mairie a annoncé que les locataires pourraient revenir dans leurs logements dans deux semaines, après des travaux.'

export const newsStoryReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'News reports answer the same questions: What happened? Where? When? Who? Why? What next? They mix the passé composé (events), the plus-que-parfait (what had happened before) and the passive (agent unknown or unimportant). Find the answers rather than translating every word.' },
    { type: 'text', title: 'News report', body: NEWS },
    {
      type: 'phrases',
      title: 'Vocabulary',
      items: [
        { fr: 'un incendie / un feu', en: 'a fire' }, { fr: 'les pompiers', en: 'firefighters' }, { fr: 'être blessé', en: 'to be injured' },
        { fr: 'relogé(e)', en: 'rehoused' }, { fr: 'une trentaine de', en: 'about thirty' }, { fr: 'selon la police', en: 'according to the police' },
      ],
    },
    { type: 'tip', body: '“Une trentaine, une dizaine, une vingtaine, une centaine” = about 30, 10, 20, 100. In exam questions, check whether the text states a fact (“a annoncé que…”) or a possibility (“probablement”).' },
  ],
  questions: [
    mcq('What happened?', 'A fire destroyed a building', ['A flood damaged a school', 'A car accident', 'A storm'], 'un incendie a détruit un immeuble.', { context: NEWS }),
    mcq('Where did it happen?', 'In downtown Gatineau', ['In Montréal', 'In Québec City', 'In Ottawa'], 'centre-ville de Gatineau.', { context: NEWS }),
    mcq('When did the fire start?', 'Around 8 pm', ['At noon', 'At midnight', 'In the morning'], 'vers vingt heures.', { context: NEWS }),
    mcq('Where did the fire start?', 'On the second floor', ['In the basement', 'On the roof', 'In the garage'], 'au deuxième étage.', { context: NEWS }),
    mcq('Were the residents inside when the firefighters arrived?', 'No, they had already left', ['Yes, all of them', 'Some were trapped', 'It does not say'], 'avaient déjà quitté.', { context: NEWS }),
    mcq('Was anyone injured?', 'No', ['Yes, ten people', 'One person', 'It does not say'], 'personne n’a été blessé.', { context: NEWS }),
    mcq('What is the probable cause?', 'An electrical appliance', ['A cigarette', 'A kitchen accident', 'Arson'], 'appareil électrique.', { context: NEWS }),
    mcq('Where were people rehoused?', 'In a gymnasium', ['In hotels', 'In a school', 'With family'], 'dans un gymnase.', { context: NEWS }),
    mcq('When can residents return?', 'In two weeks, after repairs', ['Tomorrow', 'In one year', 'Never'], 'dans deux semaines, après des travaux.', { context: NEWS }),
    mcq('“Avait déjà quitté” is in the…', 'plus-que-parfait', ['passé composé', 'imparfait', 'futur'], 'avaient + participle.', { context: NEWS }),
    typed('Type the French for “firefighters”.', ['les pompiers', 'pompiers'], 'pompiers.'),
    order('Put the words in order: “Nobody was injured.”', 'Personne n’a été blessé.', ['Personne', 'n’a', 'été', 'blessé.'], 'passive in the passé composé.'),
  ],
}

export const writeNarrative: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A B1 narrative has more structure than an A2 anecdote: context and characters (imparfait), a trigger (passé composé), earlier background (plus-que-parfait), development, resolution, and a closing comment. Aim for correct tenses and clear links rather than long sentences.' },
    {
      type: 'text',
      title: 'Model',
      body: 'L’année dernière, j’avais décidé de passer mes vacances dans les Laurentides. Il faisait beau quand nous sommes partis, mais, en arrivant, nous avons constaté que la réservation avait été annulée. Nous étions fatigués et nous ne savions pas où dormir. Heureusement, un habitant nous a proposé une chambre chez lui. Le lendemain, après avoir mangé, nous avons visité la région. Finalement, c’est devenu un de mes meilleurs souvenirs.',
    },
    {
      type: 'text',
      title: 'Plan',
      body: '1) Contexte (imparfait) : quand, où, avec qui, quel temps.\n2) Ce qui s’était passé avant (plus-que-parfait).\n3) L’événement déclencheur (passé composé).\n4) Les réactions et la suite (PC + imparfait).\n5) La conclusion (finalement, au final, je garde un bon souvenir).',
    },
    { type: 'tip', body: 'Checklist: three past tenses used correctly ✔ agreement with être and with preceding objects ✔ time markers (la veille, le lendemain, après avoir…) ✔ connectors (heureusement, pourtant) ✔ a conclusion ✔. Marked writing arrives in the writing lab; for now, have a teacher check your texts.' },
  ],
  questions: [
    mcq('Which sentence gives the CONTEXT?', 'Il faisait beau et nous étions heureux.', ['Soudain, la voiture est tombée en panne.', 'Nous avons appelé un taxi.', 'Le lendemain, nous sommes rentrés.'], 'imparfait = context.'),
    mcq('Which sentence gives earlier background?', 'La réservation avait été annulée.', ['La réservation est annulée.', 'La réservation sera annulée.', 'On annulait la réservation.'], 'plus-que-parfait.'),
    mcq('Which sentence is the trigger event?', 'Soudain, nous avons entendu un bruit.', ['Nous étions fatigués.', 'Il pleuvait.', 'Nous avions faim.'], 'soudain + PC.'),
    mcq('Complete: En arrivant, nous ___ que l’hôtel était fermé. (constater, PC)', 'avons constaté', ['constations', 'avions constaté', 'constaterons'], 'event → PC.'),
    mcq('Complete: Nous étions fatigués et nous ne ___ pas où dormir. (savoir, imparfait)', 'savions', ['avons su', 'saurons', 'savaient'], 'state → imparfait.'),
    mcq('“Heureusement” introduces…', 'a lucky turn of events', ['a sad ending', 'a question', 'a refusal'], 'fortunately.'),
    mcq('Which is the best last sentence?', 'Finalement, c’est devenu un de mes meilleurs souvenirs.', ['Finalement, ça devient un souvenir.', 'Finalement, c’était un souvenir.', 'Finalement, un souvenir.'], 'conclusion with a comment.'),
    mcq('“Le lendemain, après avoir mangé, nous avons visité la région.” Why is “avoir mangé” correct here?', 'Both verbs have the same subject (nous)', ['It is a mistake', 'Because of le lendemain', 'Because visiter takes être'], 'same subject.'),
    typed('Type the French for “Fortunately”.', ['heureusement'], 'heureusement.'),
    typed('Type the French for “In the end”.', ['finalement', 'au final'], 'finalement.'),
    order('Put the words in order: “The reservation had been cancelled.”', 'La réservation avait été annulée.', ['La', 'réservation', 'avait', 'été', 'annulée.'], 'plus-que-parfait passive.'),
    order('Put the words in order: “The next day, after eating, we visited the region.”', 'Le lendemain, après avoir mangé, nous avons visité la région.', ['Le', 'lendemain,', 'après', 'avoir', 'mangé,', 'nous', 'avons', 'visité', 'la', 'région.'], 'sequencing.'),
  ],
}
