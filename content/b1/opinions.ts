import { mcq, order, typed, type LessonContentSeed } from '../types'

export const subjunctiveForm: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The subjunctive is a MOOD (not a tense): it presents an action as wished, necessary, felt or doubtful rather than as a plain fact. It almost always appears after QUE. For most verbs, take the ILS/ELLES form of the present, remove -ent, and add -e, -es, -e, -ions, -iez, -ent.' },
    {
      type: 'table',
      title: 'Regular formation',
      head: ['Subject', 'parler (ils parlent)', 'finir (ils finissent)', 'vendre (ils vendent)'],
      rows: [
        ['que je', 'parle', 'finisse', 'vende'], ['que tu', 'parles', 'finisses', 'vendes'], ['qu’il / elle', 'parle', 'finisse', 'vende'],
        ['que nous', 'parlions', 'finissions', 'vendions'], ['que vous', 'parliez', 'finissiez', 'vendiez'], ['qu’ils / elles', 'parlent', 'finissent', 'vendent'],
      ],
    },
    {
      type: 'table',
      title: 'Irregular verbs to memorise',
      head: ['Verb', 'je / tu / il', 'nous / vous', 'ils'],
      rows: [
        ['être', 'sois, sois, soit', 'soyons, soyez', 'soient'], ['avoir', 'aie, aies, ait', 'ayons, ayez', 'aient'],
        ['aller', 'aille, ailles, aille', 'allions, alliez', 'aillent'], ['faire', 'fasse, fasses, fasse', 'fassions, fassiez', 'fassent'],
        ['pouvoir', 'puisse, puisses, puisse', 'puissions, puissiez', 'puissent'], ['savoir', 'sache, saches, sache', 'sachions, sachiez', 'sachent'],
        ['vouloir', 'veuille, veuilles, veuille', 'voulions, vouliez', 'veuillent'],
      ],
    },
    { type: 'text', title: 'Verbs with two stems', body: 'Some verbs use the ILS stem for je/tu/il/ils and the NOUS stem for nous/vous: prendre → que je prenne, que nous prenions; venir → que je vienne, que nous venions; boire → que je boive, que nous buvions; voir → que je voie, que nous voyions; devoir → que je doive, que nous devions.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Il faut que tu fasses tes devoirs.', en: 'You must do your homework.' }, { fr: 'Il faut que nous partions tôt.', en: 'We must leave early.' },
        { fr: 'Je veux qu’il soit à l’heure.', en: 'I want him to be on time.' }, { fr: 'Il faut que j’aille à la banque.', en: 'I have to go to the bank.' },
      ],
    },
    { type: 'tip', body: 'For -er verbs, the subjunctive je/tu/il/ils sounds like the present: que tu parles = tu parles. You hear a difference only with -ir/-re/irregular verbs and with nous/vous (que nous finissions).' },
  ],
  questions: [
    mcq('Il faut que je ___ à la banque. (aller)', 'aille', ['vais', 'aller', 'allais'], 'aller: que j’aille.'),
    mcq('Il faut que tu ___ tes devoirs. (faire)', 'fasses', ['fais', 'fait', 'fassent'], 'faire: que tu fasses.'),
    mcq('Je veux qu’il ___ à l’heure. (être)', 'soit', ['est', 'soient', 'sera'], 'être: qu’il soit.'),
    mcq('Il faut que nous ___ tôt. (partir)', 'partions', ['partons', 'partiez', 'partent'], 'nous partions.'),
    mcq('Il faut que vous ___ ce formulaire. (remplir)', 'remplissiez', ['remplissez', 'remplissions', 'remplisse'], 'vous: -iez with the finiss- stem.'),
    mcq('Il faut qu’elle ___ patiente. (être)', 'soit', ['est', 'sois', 'soyons'], 'qu’elle soit.'),
    mcq('Il faut que tu ___ de l’argent. (avoir)', 'aies', ['as', 'ait', 'aient'], 'avoir: que tu aies.'),
    mcq('Il faut que je ___ plus tôt. (se lever)', 'me lève', ['me levais', 'me lever', 'me lèverai'], 'subjunctive of se lever.'),
    mcq('Il faut qu’ils ___ le bus. (prendre)', 'prennent', ['prenent', 'prend', 'prenions'], 'ils → prennent.'),
    mcq('Il faut que nous ___ le train. (prendre)', 'prenions', ['prenons', 'prennent', 'prenne'], 'nous stem: pren-.'),
    typed('Write the subjunctive: Il faut que tu ___ (finir) ton travail.', 'finisses', 'finir → finiss- + es.'),
    typed('Write the subjunctive: Il faut que je ___ (pouvoir) venir. (puisse)', 'puisse', 'pouvoir → puisse.'),
    order('Put the words in order: “We must leave early.”', 'Il faut que nous partions tôt.', ['Il', 'faut', 'que', 'nous', 'partions', 'tôt.'], 'il faut que + subjunctive.'),
  ],
}

export const subjunctiveUses: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The subjunctive is required after certain expressions, not after certain meanings only. At B1, learn the main triggers by group and one test: if the subject of the two verbs is the SAME, use an infinitive instead; if it is DIFFERENT, use que + subjunctive.' },
    {
      type: 'table',
      head: ['Trigger group', 'Examples'],
      rows: [
        ['Necessity / obligation', 'il faut que, il est nécessaire / important / essentiel que'], ['Will / wish / preference', 'vouloir que, souhaiter que, préférer que, désirer que'],
        ['Emotion / opinion', 'être content / triste / surpris / désolé que, regretter que, avoir peur que, c’est dommage que'], ['Doubt / possibility', 'douter que, il est possible / peu probable que'],
        ['Conjunctions', 'pour que, afin que, avant que, jusqu’à ce que, bien que, quoique, à condition que, à moins que'],
      ],
    },
    {
      type: 'table',
      title: 'Same subject → infinitive / different subject → subjunctive',
      head: ['Same subject', 'Different subject'],
      rows: [
        ['Je veux partir.', 'Je veux que tu partes.'], ['Je suis content de venir.', 'Je suis content que tu viennes.'],
        ['Je travaille pour gagner de l’argent.', 'Je travaille pour que mes enfants étudient.'], ['Je pars avant de manger.', 'Je pars avant qu’il mange.'],
      ],
    },
    { type: 'mistake', wrong: 'Je veux que je parte.', right: 'Je veux partir.', why: 'Same subject: use the infinitive, not the subjunctive.' },
    { type: 'tip', body: 'Bien que + subjunctive (although): Bien qu’il pleuve, nous sortons. Do NOT use the subjunctive after parce que, puisque, pendant que, après que, dès que: these take the indicative.' },
  ],
  questions: [
    mcq('Je veux que tu ___. (partir)', 'partes', ['pars', 'partiras', 'partais'], 'vouloir que + subjunctive.'),
    mcq('Je suis content que vous ___ là. (être)', 'soyez', ['êtes', 'serez', 'étiez'], 'emotion → subjunctive.'),
    mcq('Il est important que tu ___ à l’heure. (être)', 'sois', ['es', 'seras', 'étais'], 'il est important que + subjunctive.'),
    mcq('Je travaille pour que mes enfants ___. (étudier)', 'étudient', ['étudieront', 'étudiaient', 'ont étudié'], 'pour que + subjunctive.'),
    mcq('Bien qu’il ___, nous sortons. (pleuvoir)', 'pleuve', ['pleut', 'pleuvra', 'pleuvait'], 'bien que + subjunctive.'),
    mcq('Je veux ___ chez moi. (rester, same subject)', 'rester', ['que je reste', 'que je restais', 'restant'], 'same subject → infinitive.'),
    mcq('Il part avant qu’elle ___. (venir)', 'vienne', ['vient', 'viendra', 'est venue'], 'avant que + subjunctive.'),
    mcq('Which sentence is correct?', 'Je suis content de venir.', ['Je suis content que je vienne.', 'Je suis content que je viens.', 'Je suis contente que venir.'], 'same subject.'),
    mcq('Which trigger takes the INDICATIVE?', 'parce que', ['bien que', 'pour que', 'avant que'], 'parce que + indicative.'),
    mcq('Which means “although”?', 'bien que', ['parce que', 'pendant que', 'dès que'], 'bien que = although.'),
    typed('Complete: Il faut que tu ___ prudent. (être)', 'sois', 'être: que tu sois.'),
    typed('Complete: Je ne veux pas que vous ___ en retard. (être)', 'soyez', 'être: que vous soyez.'),
    order('Put the words in order: “I want you to be on time.”', 'Je veux que tu sois à l’heure.', ['Je', 'veux', 'que', 'tu', 'sois', 'à', 'l’heure.'], 'vouloir que + subjunctive.'),
  ],
}

export const opinionNuance: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Whether you use the indicative or the subjunctive after an opinion verb shows HOW SURE you are. Affirmative expressions of certainty take the indicative; negative or doubtful ones take the subjunctive.' },
    {
      type: 'table',
      head: ['Degree', 'Expression', 'Mood'],
      rows: [
        ['Certainty', 'je pense que, je crois que, je suis sûr que, il est certain que, il est évident que', 'indicative'],
        ['Probability', 'il est probable que, il me semble que', 'indicative'],
        ['Doubt', 'je ne pense pas que, je doute que, il est douteux que', 'subjunctive'],
        ['Possibility', 'il est possible que, il se peut que, il est peu probable que', 'subjunctive'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Je pense que c’est une bonne idée.', en: 'I think it is a good idea.' }, { fr: 'Je ne pense pas que ce soit une bonne idée.', en: 'I do not think it is a good idea.' },
        { fr: 'Il est évident que la situation s’améliore.', en: 'It is obvious that the situation is improving.' }, { fr: 'Il est possible qu’il vienne demain.', en: 'It is possible that he will come tomorrow.' },
        { fr: 'Je doute qu’elle puisse venir.', en: 'I doubt that she can come.' },
      ],
    },
    { type: 'text', title: 'Softening your opinion', body: 'Il me semble que… (it seems to me that…) / J’ai l’impression que… (I get the impression that…) / À mon avis, … / Sans doute, … These let you give a view without sounding absolute — a mark of B1–B2 nuance in the TCF.' },
    { type: 'tip', body: 'Questions with “penser que” often take the indicative in everyday speech (Tu penses qu’il viendra ?), while the subjunctive is used in careful French (Penses-tu qu’il vienne ?). In the exam, both are accepted when used consistently.' },
  ],
  questions: [
    mcq('Je pense que c’___ une bonne idée.', 'est', ['soit', 'sera (always)', 'fût'], 'je pense que (affirmative) + indicative.'),
    mcq('Je ne pense pas que ce ___ une bonne idée.', 'soit', ['est', 'sera', 'était'], 'ne pas penser que + subjunctive.'),
    mcq('Il est évident que tu ___ raison. (avoir)', 'as', ['aies', 'ait', 'avoir'], 'certainty → indicative: tu as.'),
    mcq('Il est possible qu’il ___ demain. (venir)', 'vienne', ['vient', 'viendra', 'venait'], 'possibility → subjunctive.'),
    mcq('Je doute qu’elle ___ venir. (pouvoir)', 'puisse', ['peut', 'pourra', 'pouvait'], 'doubt → subjunctive.'),
    mcq('Which expresses doubt?', 'Je doute que ce soit vrai.', ['Je sais que c’est vrai.', 'Il est certain que c’est vrai.', 'Je pense que c’est vrai.'], 'douter.'),
    mcq('Which expresses certainty?', 'Il est certain que c’est vrai.', ['Il est possible que ce soit vrai.', 'Je doute que ce soit vrai.', 'Il se peut que ce soit vrai.'], 'certain → indicative.'),
    mcq('“J’ai l’impression que…” is used to…', 'soften an opinion', ['give an order', 'ask a question', 'refuse'], 'impression.'),
    mcq('Which is correct?', 'Il me semble que tu as raison.', ['Il me semble que tu aies raison.', 'Il me semble que tu avoir raison.', 'Il me semble que tu ayes raison.'], 'il me semble que + indicative.'),
    mcq('Listen. How sure is the speaker?', 'Not very sure', ['Completely sure', 'Absolutely sure', 'Indifferent'], 'je doute / peu probable.', { audio: 'Je doute que le projet soit terminé avant l’été.' }),
    typed('Complete: Je ne crois pas qu’il ___ venir. (pouvoir)', 'puisse', 'ne pas croire que + subjunctive.'),
    typed('Complete: Il est sûr qu’elle ___ venir. (pouvoir)', 'peut', 'il est sûr que + indicative.'),
    order('Put the words in order: “I do not think it is possible.”', 'Je ne pense pas que ce soit possible.', ['Je', 'ne', 'pense', 'pas', 'que', 'ce', 'soit', 'possible.'], 'ne pas penser que + subjunctive.'),
  ],
}

export const prosCons: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF speaking task 3 and writing task 3 reward balanced arguments: you present both sides, then take a position. Learn a fixed frame and fill it with ideas.' },
    {
      type: 'text',
      title: 'Frame',
      body: 'Introduction : « La question est de savoir si… » / « On entend souvent dire que… »\nPour : « D’une part, … Par exemple, … »\nContre : « D’autre part, … Cependant, … »\nPosition : « À mon avis, … parce que… »\nConclusion : « En conclusion, … »',
    },
    {
      type: 'phrases',
      title: 'Advantages and disadvantages',
      items: [
        { fr: 'Un avantage / un inconvénient', en: 'An advantage / a disadvantage' }, { fr: 'Le principal avantage, c’est que…', en: 'The main advantage is that…' },
        { fr: 'En revanche, … / Par contre, …', en: 'On the other hand, …' }, { fr: 'Cela dit, … / Toutefois, …', en: 'That said, … / However, …' },
        { fr: 'Tout compte fait, … / Au final, …', en: 'All things considered, … / In the end, …' },
      ],
    },
    {
      type: 'text',
      title: 'Model: “Le télétravail”',
      body: 'On entend souvent dire que le télétravail est l’avenir du travail. D’une part, il permet d’économiser du temps de transport et de mieux organiser sa journée. D’autre part, il peut provoquer de l’isolement et rendre la communication plus difficile. À mon avis, la meilleure solution est un système mixte, parce qu’il combine la flexibilité et le contact avec les collègues. En conclusion, il faut que les entreprises restent flexibles.',
    },
    { type: 'tip', body: 'Practise saying your argument aloud in 2 minutes. Spoken practice with recording and feedback arrives in the speaking lab; for now, rehearse and build the sentences below.' },
  ],
  questions: [
    mcq('According to the model, what is ONE advantage of remote work?', 'Saving commuting time', ['More colleagues', 'A higher salary', 'Less work'], 'économiser du temps de transport.', { context: 'D’une part, il permet d’économiser du temps de transport et de mieux organiser sa journée.' }),
    mcq('What is ONE disadvantage?', 'Isolation', ['Higher costs', 'More meetings', 'Less freedom'], 'isolement.', { context: 'D’autre part, il peut provoquer de l’isolement et rendre la communication plus difficile.' }),
    mcq('What does the speaker propose?', 'A mixed system', ['Only remote work', 'Only office work', 'No change'], 'système mixte.', { context: 'À mon avis, la meilleure solution est un système mixte.' }),
    mcq('“En revanche” introduces…', 'a contrast', ['an example', 'a conclusion', 'a cause'], 'on the other hand.'),
    mcq('“D’une part… d’autre part…” structures…', 'two sides of a question', ['two questions', 'two examples only', 'two places'], 'on the one hand… on the other hand.'),
    mcq('Which phrase introduces the CONCLUSION?', 'En conclusion,', ['D’une part,', 'Par exemple,', 'Cependant,'], 'conclusion.'),
    mcq('Which phrase introduces an EXAMPLE?', 'Par exemple,', ['En conclusion,', 'Cependant,', 'D’autre part,'], 'for example.'),
    mcq('“Un inconvénient” is…', 'a disadvantage', ['an inconvenience only', 'an advantage', 'an incident'], 'inconvénient.'),
    mcq('“Tout compte fait” means…', 'all things considered', ['all accounts are closed', 'in total cost', 'everything is counted'], 'idiom.'),
    mcq('Listen. What is the speaker’s position?', 'For remote work, with limits', ['Against remote work', 'Indifferent', 'Only for managers'], 'plutôt pour.', { audio: 'Je suis plutôt pour le télétravail, mais à condition de garder un jour par semaine au bureau.' }),
    typed('Type the French for “an advantage”.', ['un avantage'], 'avantage.'),
    typed('Type the French for “on the other hand” (two words).', ['en revanche', 'par contre'], 'en revanche.'),
    order('Put the words in order: “On the one hand, it saves time.”', 'D’une part, ça permet de gagner du temps.', ['D’une', 'part,', 'ça', 'permet', 'de', 'gagner', 'du', 'temps.'], 'd’une part…'),
  ],
}

export const listeningDebate: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In TCF listening, the harder items ask for the speaker’s INTENTION or OPINION, not just facts. Listen for opinion markers (à mon avis, je trouve que), contrast markers (mais, pourtant, en revanche), and tone (hesitation, certainty). Each recording plays once.' },
    {
      type: 'phrases',
      title: 'Markers to listen for',
      items: [
        { fr: 'Je suis tout à fait d’accord.', en: 'I completely agree.' }, { fr: 'Ce n’est pas faux, mais…', en: 'That is not wrong, but…' },
        { fr: 'Je ne suis pas convaincu(e).', en: 'I am not convinced.' }, { fr: 'Franchement, …', en: 'Frankly, …' },
        { fr: 'À vrai dire, …', en: 'To tell the truth, …' }, { fr: 'Bien sûr, mais…', en: 'Of course, but…' },
      ],
    },
    { type: 'tip', body: 'When two speakers disagree, identify who says what before reading the options. Wrong options often attribute an argument to the wrong person.' },
  ],
  questions: [
    mcq('Listen. What does the woman think?', 'The city should have more bike paths', ['The city has too many bikes', 'Cars should be free', 'Nothing should change'], 'plus de pistes cyclables.', { audio: 'Franchement, je pense que la ville devrait construire plus de pistes cyclables : ce serait plus sûr pour tout le monde.' }),
    mcq('Listen. Is she certain?', 'Yes, she gives a firm opinion', ['No, she doubts', 'She does not give an opinion', 'She refuses to answer'], 'franchement, je pense que.', { audio: 'Franchement, je pense que la ville devrait construire plus de pistes cyclables : ce serait plus sûr pour tout le monde.' }),
    mcq('Listen. What is the man’s reaction?', 'He partly agrees but fears the cost', ['He totally disagrees', 'He totally agrees', 'He changes topic'], 'ce n’est pas faux, mais ça coûte cher.', { audio: 'Ce n’est pas faux, mais ça coûte très cher, et les impôts vont augmenter.' }),
    mcq('Listen. What is the man worried about?', 'Taxes going up', ['Accidents', 'Pollution', 'Noise'], 'les impôts vont augmenter.', { audio: 'Ce n’est pas faux, mais ça coûte très cher, et les impôts vont augmenter.' }),
    mcq('Listen. What does the speaker say about the plan?', 'He is not convinced', ['He loves it', 'He built it', 'He does not know about it'], 'je ne suis pas convaincu.', { audio: 'Pour être honnête, je ne suis pas convaincu que ce projet soit vraiment utile.' }),
    mcq('Listen. Which word signals contrast?', 'mais', ['et', 'puis', 'donc'], 'mais = but.', { audio: 'C’est une bonne idée, mais le moment est mal choisi.' }),
    mcq('Listen. What does she think of the timing?', 'It is badly chosen', ['It is perfect', 'It is too early', 'It is unimportant'], 'mal choisi.', { audio: 'C’est une bonne idée, mais le moment est mal choisi.' }),
    mcq('“Je ne suis pas convaincu” means…', 'I am not convinced.', ['I am not sure of the date.', 'I am not guilty.', 'I am not available.'], 'convaincu = convinced.'),
    mcq('“À vrai dire” introduces…', 'a frank statement', ['a question', 'an order', 'a greeting'], 'to tell the truth.'),
    typed('Type the French for “I completely agree.”', ['je suis tout à fait d’accord'], 'tout à fait d’accord.'),
    typed('Type the French for “frankly” (one word).', ['franchement'], 'franchement.'),
    order('Put the words in order: “That is not wrong, but it is expensive.”', 'Ce n’est pas faux, mais c’est cher.', ['Ce', 'n’est', 'pas', 'faux,', 'mais', 'c’est', 'cher.'], 'concession then contrast.'),
  ],
}
