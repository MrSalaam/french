import { mcq, order, typed, type LessonContentSeed } from '../types'

export const erVerbs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'About 90% of French verbs end in -ER and follow one regular pattern. Remove -er from the infinitive and add the endings. Learn this once and you can conjugate thousands of verbs: parler, habiter, travailler, aimer, regarder, manger, étudier…' },
    {
      type: 'table',
      title: 'parler (to speak)',
      head: ['Pronoun', 'Ending', 'Form'],
      rows: [
        ['je', '-e', 'parle'], ['tu', '-es', 'parles'], ['il / elle / on', '-e', 'parle'],
        ['nous', '-ons', 'parlons'], ['vous', '-ez', 'parlez'], ['ils / elles', '-ent', 'parlent'],
      ],
    },
    { type: 'tip', body: 'Pronunciation: parle, parles, parle and parlent all sound the same. Only nous parlons and vous parlez sound different. The final -ent of ils/elles is silent.' },
    {
      type: 'table',
      title: 'Spelling changes',
      head: ['Verb', 'Rule', 'Example'],
      rows: [
        ['manger', 'keep the e before -ons', 'nous mangeons'], ['commencer', 'ç before -ons', 'nous commençons'],
        ['aimer, habiter…', 'je → j’ before a vowel', 'j’aime, j’habite'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Je travaille dans un bureau.', en: 'I work in an office.' },
        { fr: 'Nous habitons à Ottawa.', en: 'We live in Ottawa.' },
        { fr: 'Ils étudient le français.', en: 'They study French.' },
        { fr: 'Elle mange à midi.', en: 'She eats at noon.' },
      ],
    },
  ],
  questions: [
    mcq('Je ___ français. (parler)', 'parle', ['parles', 'parlons', 'parlent'], 'je → -e.'),
    mcq('Tu ___ à Toronto. (habiter)', 'habites', ['habite', 'habitez', 'habitent'], 'tu → -es.'),
    mcq('Elle ___ dans une banque. (travailler)', 'travaille', ['travailles', 'travaillons', 'travaillent'], 'elle → -e.'),
    mcq('Nous ___ la télévision. (regarder)', 'regardons', ['regardez', 'regardent', 'regarde'], 'nous → -ons.'),
    mcq('Vous ___ beaucoup. (travailler)', 'travaillez', ['travaillons', 'travaillent', 'travaille'], 'vous → -ez.'),
    mcq('Ils ___ le français. (étudier)', 'étudient', ['étudie', 'étudiez', 'étudions'], 'ils → -ent.'),
    mcq('Nous ___ à midi. (manger)', 'mangeons', ['mangons', 'mangeont', 'mangent'], 'keep the e before -ons.'),
    mcq('Nous ___ à neuf heures. (commencer)', 'commençons', ['commencons', 'commençeons', 'commençont'], 'ç before -ons.'),
    mcq('Which pronoun fits? “___ aime la musique.”', 'J’', ['Je', 'Nous', 'Ils'], 'je → j’ before a vowel; aime is the je form.'),
    typed('Complete: Tu ___ trop vite. (parler)', 'parles', 'tu → parles.'),
    typed('Complete: Elles ___ à Paris. (habiter)', 'habitent', 'elles → habitent.'),
    typed('Complete: Nous ___ la leçon. (écouter)', 'écoutons', 'nous → écoutons.'),
    order('Put the words in order: “They live in Paris.”', 'Ils habitent à Paris.', ['Ils', 'habitent', 'à', 'Paris.'], 'Subject + verb + place.'),
  ],
}

export const routineVocab: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To describe your day you need verbs for routines, times of day and frequency. Several routine verbs are pronominal (se lever, se coucher): they use a reflexive pronoun me/te/se/nous/vous/se. You will study them in detail at A2; for now, learn them as phrases.' },
    {
      type: 'phrases',
      title: 'A typical day',
      items: [
        { fr: 'Je me réveille à six heures.', en: 'I wake up at six.' },
        { fr: 'Je me lève et je prends une douche.', en: 'I get up and take a shower.' },
        { fr: 'Je prends le petit-déjeuner.', en: 'I have breakfast.' },
        { fr: 'Je pars au travail à huit heures.', en: 'I leave for work at eight.' },
        { fr: 'Je déjeune à midi.', en: 'I have lunch at noon.' },
        { fr: 'Je rentre à la maison à dix-huit heures.', en: 'I come home at six pm.' },
        { fr: 'Je me couche vers vingt-trois heures.', en: 'I go to bed around eleven pm.' },
      ],
    },
    {
      type: 'table',
      title: 'Frequency',
      head: ['French', 'English'],
      rows: [['toujours', 'always'], ['souvent', 'often'], ['parfois / quelquefois', 'sometimes'], ['rarement', 'rarely'], ['ne… jamais', 'never']],
    },
    {
      type: 'table',
      title: 'Parts of the day',
      head: ['French', 'English'],
      rows: [['le matin', 'in the morning'], ['l’après-midi', 'in the afternoon'], ['le soir', 'in the evening'], ['la nuit', 'at night'], ['tous les jours', 'every day']],
    },
    { type: 'tip', body: 'vers + time = around (vers midi); à + time = exactly (à midi).' },
  ],
  questions: [
    mcq('“Je me lève à sept heures” means…', 'I get up at seven.', ['I go to bed at seven.', 'I eat at seven.', 'I leave at seven.'], 'se lever = to get up.'),
    mcq('“Je me couche tard” means…', 'I go to bed late.', ['I get up late.', 'I work late.', 'I eat late.'], 'se coucher = to go to bed.'),
    mcq('“Je rentre à la maison” means…', 'I come home.', ['I leave home.', 'I build a house.', 'I clean the house.'], 'rentrer = to return home.'),
    mcq('“Toujours” means…', 'always', ['never', 'sometimes', 'rarely'], 'toujours = always.'),
    mcq('“Parfois” means…', 'sometimes', ['always', 'often', 'never'], 'parfois = sometimes.'),
    mcq('“Rarement” means…', 'rarely', ['often', 'always', 'sometimes'], 'rarement = rarely.'),
    mcq('“Tous les jours” means…', 'every day', ['all day', 'some days', 'two days'], 'tous les jours = every day.'),
    mcq('“Vers huit heures” means…', 'around eight o’clock', ['exactly at eight', 'before eight', 'after eight'], 'vers = around.'),
    mcq('Listen. When does the person leave for work?', '8:00', ['7:00', '8:30', '9:00'], 'à huit heures.', { audio: 'Je pars au travail à huit heures.' }),
    mcq('Listen. What does the person do at noon?', 'Has lunch', ['Goes to bed', 'Wakes up', 'Comes home'], 'je déjeune.', { audio: 'À midi, je déjeune avec mes collègues.' }),
    typed('Type the French for “every day”.', 'tous les jours', 'tous les jours.'),
    typed('Type the French for “in the evening”.', 'le soir', 'le soir.'),
    order('Put the words in order: “I wake up at six o’clock.”', 'Je me réveille à six heures.', ['Je', 'me', 'réveille', 'à', 'six', 'heures.'], 'Je me réveille + time.'),
  ],
}

export const irVerbs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The second regular group ends in -IR and adds -iss- in the plural forms. Common verbs: finir (to finish), choisir (to choose), réussir (to succeed / pass), grandir (to grow), remplir (to fill in).' },
    {
      type: 'table',
      title: 'finir',
      head: ['Pronoun', 'Form'],
      rows: [['je', 'finis'], ['tu', 'finis'], ['il / elle / on', 'finit'], ['nous', 'finissons'], ['vous', 'finissez'], ['ils / elles', 'finissent']],
    },
    { type: 'mistake', wrong: 'Nous finons à six heures.', right: 'Nous finissons à six heures.', why: 'The -iss- appears in nous / vous / ils-elles forms.' },
    { type: 'tip', body: 'Not every verb in -ir follows this pattern. Dormir, partir, sortir, venir, ouvrir… are irregular (you will meet them later). Learn each one.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je finis le travail à cinq heures.', en: 'I finish work at five.' },
        { fr: 'Elle réussit son examen.', en: 'She passes her exam.' },
        { fr: 'Nous choisissons un restaurant.', en: 'We are choosing a restaurant.' },
      ],
    },
  ],
  questions: [
    mcq('Je ___ à cinq heures. (finir)', 'finis', ['finit', 'finissons', 'fini'], 'je → -is.'),
    mcq('Tu ___ un livre. (choisir)', 'choisis', ['choisit', 'choisissez', 'choisi'], 'tu → -is.'),
    mcq('Elle ___ son examen. (réussir)', 'réussit', ['réussis', 'réussissent', 'réussie'], 'elle → -it.'),
    mcq('Nous ___ à midi. (finir)', 'finissons', ['finons', 'finirons', 'finit'], 'nous → -issons.'),
    mcq('Vous ___ le formulaire. (remplir)', 'remplissez', ['remplisez', 'remplit', 'remplissent'], 'vous → -issez.'),
    mcq('Ils ___ en juin. (finir)', 'finissent', ['finient', 'finissez', 'finit'], 'ils → -issent.'),
    mcq('Which is correct?', 'Les enfants grandissent vite.', ['Les enfants grandent vite.', 'Les enfants grandissons vite.', 'Les enfants grandit vite.'], 'ils/elles → -issent.'),
    mcq('Which verb is NOT regular like finir?', 'partir', ['choisir', 'réussir', 'remplir'], 'partir is irregular (je pars).'),
    typed('Complete: Nous ___ le projet. (finir)', 'finissons', 'nous → -issons.'),
    typed('Complete: Elle ___ ses études. (finir)', 'finit', 'elle → -it.'),
    typed('Complete: Vous ___ un cadeau. (choisir)', 'choisissez', 'vous → -issez.'),
    order('Put the words in order: “I finish work at five o’clock.”', 'Je finis le travail à cinq heures.', ['Je', 'finis', 'le', 'travail', 'à', 'cinq', 'heures.'], 'Subject + finir + object + time.'),
  ],
}

export const irregular: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Three more irregular verbs you will meet constantly: FAIRE (to do, to make), VENIR (to come), POUVOIR (to be able to, can).' },
    {
      type: 'table',
      head: ['', 'faire', 'venir', 'pouvoir'],
      rows: [
        ['je', 'fais', 'viens', 'peux'], ['tu', 'fais', 'viens', 'peux'], ['il / elle / on', 'fait', 'vient', 'peut'],
        ['nous', 'faisons', 'venons', 'pouvons'], ['vous', 'faites', 'venez', 'pouvez'], ['ils / elles', 'font', 'viennent', 'peuvent'],
      ],
    },
    {
      type: 'phrases',
      title: 'Faire in expressions',
      items: [
        { fr: 'Il fait beau / froid / chaud.', en: 'The weather is nice / cold / hot.' },
        { fr: 'Je fais du sport.', en: 'I play sport / exercise.' },
        { fr: 'Elle fait la cuisine.', en: 'She cooks.' },
        { fr: 'Nous faisons les courses.', en: 'We do the shopping.' },
      ],
    },
    { type: 'text', title: 'Venir de + place', body: 'Je viens de Lagos = I come from Lagos. Venir de + infinitive also means “to have just”: Je viens de finir = I have just finished. Pouvoir + infinitive asks permission or states ability: Je peux entrer ? / Vous pouvez répéter ?' },
  ],
  questions: [
    mcq('Je ___ du sport. (faire)', 'fais', ['fait', 'faisons', 'font'], 'je → fais.'),
    mcq('Il ___ froid aujourd’hui. (faire)', 'fait', ['fais', 'font', 'faites'], 'il → fait.'),
    mcq('Vous ___ la cuisine ? (faire)', 'faites', ['faisons', 'font', 'fait'], 'vous → faites (irregular).'),
    mcq('Ils ___ les courses. (faire)', 'font', ['fait', 'faisons', 'faites'], 'ils → font.'),
    mcq('Tu ___ à la fête ? (venir)', 'viens', ['vient', 'venez', 'venons'], 'tu → viens.'),
    mcq('Elles ___ du Cameroun. (venir)', 'viennent', ['vient', 'venons', 'venez'], 'elles → viennent.'),
    mcq('Je ne ___ pas venir. (pouvoir)', 'peux', ['peut', 'pouvons', 'peuvent'], 'je → peux.'),
    mcq('Nous ___ partir. (pouvoir)', 'pouvons', ['peuvent', 'pouvez', 'peut'], 'nous → pouvons.'),
    mcq('“Je viens de finir” means…', 'I have just finished.', ['I come to finish.', 'I am going to finish.', 'I will never finish.'], 'venir de + infinitive = to have just.'),
    mcq('“Il fait beau” means…', 'The weather is nice.', ['He is handsome.', 'He does well.', 'It is late.'], 'faire is used for weather.'),
    typed('Complete: Elle ___ à Paris. (venir)', 'vient', 'elle → vient.'),
    typed('Complete: Vous ___ m’aider ? (pouvoir)', 'pouvez', 'vous → pouvez.'),
    order('Put the words in order: “The weather is cold.”', 'Il fait froid.', ['Il', 'fait', 'froid.'], 'Il fait + adjective.'),
  ],
}

export const futurProche: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The NEAR FUTURE (futur proche) expresses plans and things that are about to happen. It is formed with the present of ALLER + an infinitive. It is the most common way to talk about the future in everyday French.' },
    {
      type: 'table',
      head: ['Pronoun', 'aller', 'Example'],
      rows: [
        ['je', 'vais', 'Je vais étudier ce soir.'], ['tu', 'vas', 'Tu vas partir demain ?'], ['il / elle / on', 'va', 'Elle va travailler.'],
        ['nous', 'allons', 'Nous allons manger.'], ['vous', 'allez', 'Vous allez voyager ?'], ['ils / elles', 'vont', 'Ils vont arriver.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Time expressions',
      items: [
        { fr: 'demain', en: 'tomorrow' }, { fr: 'ce soir', en: 'tonight' }, { fr: 'la semaine prochaine', en: 'next week' },
        { fr: 'le mois prochain', en: 'next month' }, { fr: 'bientôt', en: 'soon' }, { fr: 'dans deux jours', en: 'in two days' },
      ],
    },
    { type: 'text', title: 'Negative', body: 'Put ne… pas around ALLER, not the infinitive: Je ne vais pas partir. (I am not going to leave.)' },
    { type: 'mistake', wrong: 'Je vais pas partir. (in writing)', right: 'Je ne vais pas partir.', why: 'In spoken French “ne” is often dropped, but you must write and say it in exams and formal situations.' },
  ],
  questions: [
    mcq('Demain, je ___ étudier.', 'vais', ['va', 'vas', 'vont'], 'je → vais.'),
    mcq('Tu ___ partir bientôt ?', 'vas', ['vais', 'va', 'allez'], 'tu → vas.'),
    mcq('Nous ___ manger au restaurant.', 'allons', ['allez', 'vont', 'va'], 'nous → allons.'),
    mcq('Ils ___ arriver à huit heures.', 'vont', ['va', 'allons', 'vais'], 'ils → vont.'),
    mcq('How do you say “I am going to work tomorrow”?', 'Je vais travailler demain.', ['Je vais travaille demain.', 'Je vais travailles demain.', 'Je travailler demain.'], 'aller + infinitive.'),
    mcq('How do you say “She is not going to come”?', 'Elle ne va pas venir.', ['Elle va ne pas venir.', 'Elle ne vient pas va.', 'Elle ne pas va venir.'], 'ne… pas surrounds aller.'),
    mcq('“La semaine prochaine” means…', 'next week', ['last week', 'this week', 'every week'], 'prochain = next.'),
    mcq('“Dans deux jours” means…', 'in two days', ['two days ago', 'for two days', 'every two days'], 'dans + duration = in.'),
    mcq('Which sentence is about the near future?', 'Nous allons voyager en juin.', ['Nous voyagions en juin.', 'Nous avons voyagé en juin.', 'Nous voyageons toujours.'], 'aller + infinitive.'),
    typed('Complete: Elle ___ habiter à Ottawa. (aller)', 'va', 'elle → va.'),
    typed('Type the French for “tomorrow”.', 'demain', 'demain.'),
    order('Put the words in order: “We are going to eat soon.”', 'Nous allons manger bientôt.', ['Nous', 'allons', 'manger', 'bientôt.'], 'aller + infinitive + time.'),
    order('Put the words in order: “I am not going to leave.”', 'Je ne vais pas partir.', ['Je', 'ne', 'vais', 'pas', 'partir.'], 'ne… pas around aller.'),
  ],
}
