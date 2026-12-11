import { mcq, order, typed, type LessonContentSeed } from '../types'

export const pcAvoir: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The passé composé (“compound past”) tells what happened: a finished action or a series of events. It has two parts: the present tense of an auxiliary verb (avoir for most verbs) + the past participle. J’ai mangé = I ate / I have eaten.' },
    {
      type: 'table',
      title: 'Forming the past participle',
      head: ['Infinitive ends in', 'Participle', 'Example'],
      rows: [['-er', '-é', 'parler → parlé'], ['-ir (regular)', '-i', 'finir → fini, choisir → choisi'], ['-re', '-u', 'vendre → vendu, attendre → attendu, répondre → répondu']],
    },
    {
      type: 'table',
      title: 'Irregular participles to learn by heart',
      head: ['Verb', 'Participle', 'Verb', 'Participle'],
      rows: [
        ['avoir', 'eu', 'prendre', 'pris'], ['être', 'été', 'comprendre', 'compris'], ['faire', 'fait', 'mettre', 'mis'],
        ['voir', 'vu', 'lire', 'lu'], ['pouvoir', 'pu', 'écrire', 'écrit'], ['vouloir', 'voulu', 'dire', 'dit'],
        ['devoir', 'dû', 'boire', 'bu'], ['savoir', 'su', 'ouvrir', 'ouvert'], ['connaître', 'connu', 'recevoir', 'reçu'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Hier, j’ai regardé un film.', en: 'Yesterday I watched a film.' }, { fr: 'Nous avons fini à six heures.', en: 'We finished at six.' },
        { fr: 'Tu as pris le bus ?', en: 'Did you take the bus?' }, { fr: 'Elle a eu un accident.', en: 'She had an accident.' },
        { fr: 'Ils ont fait les courses.', en: 'They did the shopping.' },
      ],
    },
    { type: 'tip', body: 'With avoir, the participle does not agree with the subject: elle a mangé, elles ont mangé. (An agreement rule with a preceding direct object comes at B1.)' },
    { type: 'mistake', wrong: 'J’ai prendu le bus.', right: 'J’ai pris le bus.', why: 'prendre has an irregular participle: pris.' },
  ],
  questions: [
    mcq('Hier, j’___ un film. (regarder)', 'ai regardé', ['ai regarde', 'suis regardé', 'regardé'], 'avoir + participle in -é.'),
    mcq('Nous ___ à six heures. (finir)', 'avons fini', ['avons finit', 'sommes fini', 'avons finé'], '-ir → -i.'),
    mcq('Elle ___ sa voiture. (vendre)', 'a vendu', ['a vendé', 'a vend', 'est vendu'], '-re → -u.'),
    mcq('Tu ___ le bus ? (prendre)', 'as pris', ['as prendu', 'as prené', 'as prend'], 'prendre → pris.'),
    mcq('Ils ___ les courses. (faire)', 'ont fait', ['ont fais', 'ont faite', 'ont faisé'], 'faire → fait.'),
    mcq('Vous ___ ce livre ? (lire)', 'avez lu', ['avez lisé', 'avez lit', 'avez lue (about a book, m.)'], 'lire → lu.'),
    mcq('J’___ un accident hier. (avoir)', 'ai eu', ['ai avu', 'ai été', 'ai avé'], 'avoir → eu.'),
    mcq('Il ___ très content. (être)', 'a été', ['a étu', 'est été', 'a esté'], 'être → été; it takes avoir.'),
    mcq('Nous ___ la porte. (ouvrir)', 'avons ouvert', ['avons ouvri', 'avons ouvru', 'sommes ouvert'], 'ouvrir → ouvert.'),
    mcq('Elles ___ un courriel. (écrire)', 'ont écrit', ['ont écrite (agreement with elles)', 'ont écrivé', 'ont écrivu'], 'écrire → écrit; no agreement with avoir.'),
    mcq('Which is the participle of “voir”?', 'vu', ['voi', 'voyé', 'voyu'], 'voir → vu.'),
    typed('Complete: J’___ mangé. (avoir, present)', 'ai', 'j’ai mangé.'),
    typed('Write the participle of “comprendre”.', 'compris', 'comprendre → compris.'),
    order('Put the words in order: “She had an accident.”', 'Elle a eu un accident.', ['Elle', 'a', 'eu', 'un', 'accident.'], 'avoir + eu.'),
  ],
}

export const pcEtre: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A small group of verbs form the passé composé with ÊTRE instead of avoir — mostly verbs of movement or change of state. With être, the past participle AGREES with the subject like an adjective: add -e for feminine, -s for plural.' },
    {
      type: 'table',
      title: 'The verbs conjugated with être (learn as pairs)',
      head: ['Verb', 'Participle', 'Verb', 'Participle'],
      rows: [
        ['aller', 'allé', 'venir', 'venu'], ['arriver', 'arrivé', 'partir', 'parti'], ['entrer', 'entré', 'sortir', 'sorti'],
        ['monter', 'monté', 'descendre', 'descendu'], ['naître', 'né', 'mourir', 'mort'], ['rester', 'resté', 'tomber', 'tombé'],
        ['rentrer', 'rentré', 'retourner', 'retourné'], ['devenir', 'devenu', 'revenir', 'revenu'],
      ],
    },
    {
      type: 'table',
      title: 'Agreement: aller',
      head: ['Subject', 'Form'],
      rows: [['je (m.) / (f.)', 'je suis allé / je suis allée'], ['tu', 'tu es allé(e)'], ['il / elle', 'il est allé / elle est allée'], ['nous', 'nous sommes allés / allées'], ['vous', 'vous êtes allé(e)(s)'], ['ils / elles', 'ils sont allés / elles sont allées']],
    },
    { type: 'text', title: 'Two auxiliaries', body: 'Some of these verbs take AVOIR when they have a direct object: J’ai sorti la voiture. Il a monté les valises. Elle a descendu l’escalier. Compare: Je suis sorti (I went out) / J’ai sorti le chien (I took the dog out). Passer, rentrer and retourner work the same way.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Hier, je suis allé au marché.', en: 'Yesterday I went to the market.' }, { fr: 'Elle est arrivée à huit heures.', en: 'She arrived at eight.' },
        { fr: 'Nous sommes partis tôt.', en: 'We left early.' }, { fr: 'Ils sont restés à la maison.', en: 'They stayed at home.' },
        { fr: 'Marie est née en 1995.', en: 'Marie was born in 1995.' },
      ],
    },
    { type: 'tip', body: 'Memory aid: DR & MRS VAN DER TRAMP — Devenir, Revenir, Monter, Rester, Sortir, Venir, Aller, Naître, Descendre, Entrer, Rentrer, Tomber, Retourner, Arriver, Mourir, Partir.' },
  ],
  questions: [
    mcq('Hier, je ___ au marché. (aller; I am a man)', 'suis allé', ['ai allé', 'suis allée', 'ai allés'], 'aller → être; masculine singular.'),
    mcq('Marie ___ à huit heures. (arriver)', 'est arrivée', ['est arrivé', 'a arrivé', 'est arrivées'], 'être + feminine agreement.'),
    mcq('Nous ___ tôt. (partir; men)', 'sommes partis', ['avons parti', 'sommes parti', 'sommes parties'], 'plural masculine agreement.'),
    mcq('Elles ___ à Paris. (aller)', 'sont allées', ['sont allés', 'ont allé', 'sont allée'], 'feminine plural.'),
    mcq('Ils ___ à la maison. (rester)', 'sont restés', ['ont resté', 'sont resté', 'sont restées'], 'masculine plural.'),
    mcq('Tu ___ à quelle heure ? (rentrer; to a woman)', 'es rentrée', ['as rentré', 'est rentrée', 'es rentré'], 'tu → es; agreement with a woman.'),
    mcq('Elle ___ en 1995. (naître)', 'est née', ['a né', 'est né', 'est nées'], 'naître → né(e).'),
    mcq('J’___ les valises. (monter, direct object)', 'ai monté', ['suis monté', 'suis montée', 'ai monte'], 'with a direct object: avoir.'),
    mcq('Je ___ à huit heures. (sortir; no object)', 'suis sorti', ['ai sorti', 'suis sortis', 'ai sortie'], 'no object: être.'),
    mcq('Which verb uses être in the passé composé?', 'venir', ['regarder', 'prendre', 'manger'], 'venir is on the être list.'),
    typed('Complete: Nous ___ arrivés. (être, present)', 'sommes', 'nous sommes arrivés.'),
    typed('Complete: Elle est ___. (venir; feminine)', 'venue', 'venir → venu(e).'),
    order('Put the words in order: “She arrived at eight.”', 'Elle est arrivée à huit heures.', ['Elle', 'est', 'arrivée', 'à', 'huit', 'heures.'], 'être + agreement.'),
  ],
}

export const pcNegAdv: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In the passé composé the negation surrounds the AUXILIARY (the first verb), not the participle: Je n’ai pas mangé. Je ne suis jamais allé au Canada. Adverbs of manner and frequency often slip between the auxiliary and the participle.' },
    {
      type: 'table',
      title: 'Negation',
      head: ['Pattern', 'Example'],
      rows: [
        ['ne + aux + pas + participle', 'Je n’ai pas compris.'], ['ne + aux + jamais + participle', 'Il n’est jamais venu.'],
        ['ne + aux + rien + participle', 'Elle n’a rien dit.'], ['ne + aux + plus + participle', 'Nous n’avons plus travaillé là-bas.'],
        ['ne + aux + pas encore + participle', 'Je n’ai pas encore décidé.'], ['ne + aux + participle + personne', 'Je n’ai vu personne.'],
      ],
    },
    { type: 'tip', body: 'Personne goes AFTER the participle (Je n’ai vu personne) while rien goes before it (Je n’ai rien vu).' },
    {
      type: 'table',
      title: 'Adverbs',
      head: ['Usually between aux and participle', 'Usually after the participle'],
      rows: [['déjà (already), bien, mal, beaucoup, trop, souvent, toujours', 'hier, aujourd’hui, ici, là-bas, vite, tôt, tard (time/place)']],
    },
    {
      type: 'phrases',
      title: 'Questions in the passé composé',
      items: [
        { fr: 'Tu as mangé ?', en: 'Did you eat? (intonation)' }, { fr: 'Est-ce que tu as mangé ?', en: 'Did you eat? (est-ce que)' },
        { fr: 'As-tu mangé ?', en: 'Did you eat? (inversion with the auxiliary)' }, { fr: 'Est-elle arrivée ?', en: 'Has she arrived?' },
        { fr: 'A-t-il fini ?', en: 'Has he finished?' }, { fr: 'Je n’ai pas encore mangé.', en: 'I have not eaten yet.' },
      ],
    },
    { type: 'mistake', wrong: 'Je ne mange pas hier.', right: 'Je n’ai pas mangé hier.', why: 'Use the passé composé for a finished past event and put ne… pas around the auxiliary.' },
  ],
  questions: [
    mcq('How do you say “I did not understand”?', 'Je n’ai pas compris.', ['Je ne pas ai compris.', 'Je n’ai compris pas.', 'Je ne compris pas.'], 'ne + aux + pas + participle.'),
    mcq('How do you say “She never came”?', 'Elle n’est jamais venue.', ['Elle jamais n’est venue.', 'Elle n’est venue jamais.', 'Elle ne jamais est venue.'], 'ne + aux + jamais + participle.'),
    mcq('How do you say “He said nothing”?', 'Il n’a rien dit.', ['Il n’a dit rien.', 'Il ne rien a dit.', 'Il rien n’a dit.'], 'rien goes before the participle.'),
    mcq('How do you say “I saw nobody”?', 'Je n’ai vu personne.', ['Je n’ai personne vu.', 'Je ne personne ai vu.', 'Je n’ai pas personne vu.'], 'personne goes after the participle.'),
    mcq('How do you say “I have not decided yet”?', 'Je n’ai pas encore décidé.', ['Je n’ai décidé pas encore.', 'Je ne pas encore ai décidé.', 'Je n’ai encore pas décidé.'], 'pas encore before the participle.'),
    mcq('“Il a déjà mangé” — where is “déjà”?', 'between the auxiliary and the participle', ['at the end', 'at the start', 'after the subject only'], 'déjà goes after the auxiliary.'),
    mcq('Which is the inverted question?', 'As-tu mangé ?', ['Tu as mangé ?', 'Est-ce que tu as mangé ?', 'Tu manges ?'], 'inversion with the auxiliary.'),
    mcq('Complete: ___-il fini ?', 'A-t', ['A', 'At-', 'A-'], 'a-t-il: the -t- links two vowels.'),
    mcq('Which sentence correctly says “We did not travel”?', 'Nous n’avons pas voyagé.', ['Nous ne voyagé pas avons.', 'Nous n’avons voyagé pas.', 'Nous ne pas avons voyagé.'], 'ne + aux + pas + participle.'),
    mcq('Which sentence correctly says “She slept well”?', 'Elle a bien dormi.', ['Elle a dormi bien.', 'Elle bien a dormi.', 'Elle dormi a bien.'], 'bien goes between aux and participle.'),
    typed('Make negative: J’ai mangé. (ne… pas)', ['je n’ai pas mangé'], 'ne + ai + pas + mangé.'),
    typed('Make negative: Il est parti. (ne… jamais)', ['il n’est jamais parti'], 'ne + est + jamais + parti.'),
    order('Put the words in order: “I have not eaten yet.”', 'Je n’ai pas encore mangé.', ['Je', 'n’ai', 'pas', 'encore', 'mangé.'], 'ne… pas encore.'),
  ],
}

export const pastTime: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Time markers tell WHEN something happened and HOW LONG it lasted. They are the glue of any narration in the TCF. Learn them in groups and notice which preposition goes with which kind of time.' },
    {
      type: 'table',
      head: ['Marker', 'Use', 'Example'],
      rows: [
        ['hier / avant-hier', 'yesterday / the day before', 'Hier, j’ai travaillé.'], ['hier soir / ce matin', 'last night / this morning', 'Hier soir, nous sommes sortis.'],
        ['lundi dernier', 'last Monday', 'Lundi dernier, il est parti.'], ['la semaine / le mois / l’année dernier(e)', 'last week / month / year', 'L’année dernière, j’ai déménagé.'],
        ['il y a + duration', 'ago', 'Il y a trois jours, elle est arrivée.'], ['pendant + duration', 'for (how long it lasted)', 'J’ai travaillé pendant deux ans.'],
        ['en + month / year / season', 'in', 'En 2019, nous sommes venus. En juin, il a plu.'], ['de… à…', 'from … to …', 'J’ai étudié de 2015 à 2018.'],
      ],
    },
    { type: 'text', title: 'Il y a, pendant, depuis', body: 'IL Y A + duration = ago (a finished point in the past). PENDANT + duration = for (the length of a completed action, with the passé composé). DEPUIS + date/duration = since / for (an action that STARTED in the past and CONTINUES now, with the present): J’habite à Ottawa depuis 2020. Don’t translate “for” automatically: choose by whether the action is finished.' },
    { type: 'mistake', wrong: 'J’habite à Ottawa pendant deux ans.', right: 'J’habite à Ottawa depuis deux ans.', why: 'The action is still true now: depuis + present.' },
    { type: 'tip', body: 'Dernier before the noun in “la dernière fois” (the last time) but after the noun for time expressions: la semaine dernière, lundi dernier.' },
  ],
  questions: [
    mcq('“Il y a trois jours” means…', 'three days ago', ['in three days', 'for three days', 'every three days'], 'il y a = ago.'),
    mcq('“La semaine dernière” means…', 'last week', ['next week', 'this week', 'every week'], 'dernier = last.'),
    mcq('J’ai travaillé ___ deux ans. (finished: for two years)', 'pendant', ['depuis', 'il y a', 'dans'], 'finished duration → pendant.'),
    mcq('J’habite ici ___ 2020. (still true)', 'depuis', ['pendant', 'il y a', 'en'], 'continuing → depuis + present.'),
    mcq('Elle est arrivée ___ deux semaines. (ago)', 'il y a', ['depuis', 'pendant', 'dans'], 'il y a + duration = ago.'),
    mcq('Nous sommes venus ___ 2019.', 'en', ['à', 'dans', 'pendant'], 'en + year.'),
    mcq('“Hier soir” means…', 'last night', ['tomorrow night', 'this morning', 'tonight'], 'hier soir.'),
    mcq('“Avant-hier” means…', 'the day before yesterday', ['the day after tomorrow', 'last week', 'yesterday'], 'avant-hier.'),
    mcq('Which is correct?', 'Lundi dernier, il est parti.', ['Dernier lundi, il est parti.', 'Lundi derniers, il est parti.', 'Le dernier lundi il part.'], 'lundi dernier.'),
    mcq('Listen. When did it happen?', 'Three days ago', ['In three days', 'For three days', 'Three weeks ago'], 'il y a trois jours.', { audio: 'Elle est arrivée il y a trois jours.' }),
    mcq('Listen. How long did he work there?', 'For two years', ['Since two years', 'Two years ago', 'In two years'], 'pendant deux ans.', { audio: 'Il a travaillé dans cette banque pendant deux ans.' }),
    typed('Type the French for “last year” (l’année …).', ['l’année dernière'], 'année is feminine → dernière.'),
    typed('Type the French for “yesterday”.', ['hier'], 'hier.'),
    order('Put the words in order: “Three days ago, she arrived.”', 'Il y a trois jours, elle est arrivée.', ['Il', 'y', 'a', 'trois', 'jours,', 'elle', 'est', 'arrivée.'], 'time marker first.'),
  ],
}

const WEEKEND =
  'Ce week-end, j’ai passé deux jours à Québec avec ma sœur. Samedi matin, nous avons visité le château Frontenac, puis nous avons mangé dans un petit restaurant. L’après-midi, nous nous sommes promenées dans la vieille ville. Il a plu un peu, alors nous sommes entrées dans un musée. Dimanche, je suis rentrée à Montréal en train. J’ai beaucoup aimé ce week-end !'

export const writeWeekend: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF Canada writing task 1 often asks you to tell someone about something that happened. This lesson combines reading and writing: first read a model account, notice how the passé composé and time markers carry the story, then practise building the sentences you will need.' },
    { type: 'text', title: 'Model account', body: WEEKEND },
    {
      type: 'phrases',
      title: 'Useful structures for telling a weekend',
      items: [
        { fr: 'Ce week-end, j’ai passé… à…', en: 'This weekend I spent… in…' }, { fr: 'Samedi matin, nous avons visité…', en: 'On Saturday morning we visited…' },
        { fr: 'Puis / ensuite / après', en: 'Then / next / afterwards' }, { fr: 'Alors / donc / mais', en: 'So / therefore / but' },
        { fr: 'J’ai beaucoup aimé…', en: 'I really liked…' }, { fr: 'Malheureusement, il a plu.', en: 'Unfortunately it rained.' },
      ],
    },
    { type: 'tip', body: 'Writing checklist: a time marker ✔ passé composé (avoir/être) ✔ agreement with être ✔ connectors (puis, alors, mais) ✔ an opinion at the end ✔. Marked free writing arrives with the writing lab; until then, ask a teacher to check your texts.' },
  ],
  questions: [
    mcq('Where did the writer spend the weekend?', 'In Québec', ['In Montréal', 'In Toronto', 'In Ottawa'], 'à Québec.', { context: WEEKEND }),
    mcq('Who went with the writer?', 'Her sister', ['Her mother', 'A friend', 'Nobody'], 'avec ma sœur.', { context: WEEKEND }),
    mcq('What did they do on Saturday morning?', 'They visited the château', ['They took the train', 'They went to a museum', 'They stayed in a hotel'], 'visité le château Frontenac.', { context: WEEKEND }),
    mcq('Why did they go into a museum?', 'It rained', ['They were tired', 'It was closed outside', 'They were cold'], 'Il a plu un peu, alors…', { context: WEEKEND }),
    mcq('How did the writer return on Sunday?', 'By train', ['By bus', 'By car', 'On foot'], 'en train.', { context: WEEKEND }),
    mcq('Is the writer a woman or a man? How can you tell?', 'A woman — “rentrée” has an -e', ['A man — “rentré” has no e', 'Cannot tell', 'A man — “promenées”'], 'je suis rentrée: feminine agreement.', { context: WEEKEND }),
    mcq('“Nous nous sommes promenées” — why “-es”?', 'Feminine plural subject with être', ['It is a mistake', 'Because of promenade', 'Because of Sunday'], 'agreement with nous (f. pl.).', { context: WEEKEND }),
    mcq('Complete: Samedi, nous ___ le musée. (visiter)', 'avons visité', ['sommes visité', 'avons visitons', 'visité'], 'visiter takes avoir.'),
    mcq('Complete: Dimanche, elle ___ à la maison. (rentrer)', 'est rentrée', ['a rentré', 'est rentré', 'rentrée'], 'rentrer + être, agreement.'),
    typed('Type the French for “This weekend”.', ['ce week-end', 'ce weekend'], 'Ce week-end.'),
    typed('Type the French for “I really liked it.” (J’ai …)', ['j’ai beaucoup aimé'], 'J’ai beaucoup aimé.'),
    order('Put the words in order: “On Saturday morning we visited the old town.”', 'Samedi matin, nous avons visité la vieille ville.', ['Samedi', 'matin,', 'nous', 'avons', 'visité', 'la', 'vieille', 'ville.'], 'time + subject + avoir + participle.'),
    order('Put the words in order: “Unfortunately it rained on Sunday.”', 'Malheureusement, il a plu dimanche.', ['Malheureusement,', 'il', 'a', 'plu', 'dimanche.'], 'pleuvoir → plu.'),
  ],
}
