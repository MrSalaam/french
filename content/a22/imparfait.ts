import { mcq, order, typed, type LessonContentSeed } from '../types'

export const imparfaitForm: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The imparfait is the past tense of description, habit and background: how things WERE, what you USED TO do, what was going on. It is formed from the NOUS form of the present: remove -ons and add -ais, -ais, -ait, -ions, -iez, -aient.' },
    {
      type: 'table',
      title: 'Formation',
      head: ['Infinitive', 'nous (present)', 'Stem', 'Imparfait (je / nous)'],
      rows: [
        ['parler', 'parlons', 'parl-', 'je parlais / nous parlions'], ['finir', 'finissons', 'finiss-', 'je finissais / nous finissions'],
        ['prendre', 'prenons', 'pren-', 'je prenais / nous prenions'], ['faire', 'faisons', 'fais-', 'je faisais / nous faisions'],
        ['avoir', 'avons', 'av-', 'j’avais / nous avions'], ['aller', 'allons', 'all-', 'j’allais / nous allions'],
      ],
    },
    {
      type: 'table',
      title: 'Endings (all verbs)',
      head: ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'],
      rows: [['-ais', '-ais', '-ait', '-ions', '-iez', '-aient']],
    },
    { type: 'text', title: 'The one exception and spelling changes', body: 'ÊTRE: stem ét- → j’étais, tu étais, il était, nous étions, vous étiez, ils étaient. Spelling: manger → je mangeais (keep the e before a, o), nous mangions; commencer → je commençais (ç before a), nous commencions; étudier → nous étudiions (two i’s).' },
    {
      type: 'phrases',
      title: 'Four uses',
      items: [
        { fr: 'Il faisait beau et il y avait du vent.', en: 'The weather was nice and it was windy. (description)' },
        { fr: 'Quand j’étais petit, je jouais au football tous les jours.', en: 'When I was little I played football every day. (habit)' },
        { fr: 'Je lisais quand tu as téléphoné.', en: 'I was reading when you phoned. (action in progress)' },
        { fr: 'Elle avait peur et elle était fatiguée.', en: 'She was afraid and tired. (state, feeling)' },
      ],
    },
    { type: 'tip', body: 'The ils/elles ending -aient sounds exactly like -ais / -ait: only the subject tells you it is plural. Listen for “était” vs “étaient” through the context.' },
  ],
  questions: [
    mcq('Quand j’___ petit, je jouais dehors. (être)', 'étais', ['étaient', 'été', 'suis'], 'être: stem ét-.'),
    mcq('Nous ___ à Lagos à cette époque. (habiter)', 'habitions', ['habitons', 'habitaient', 'habitez'], 'nous → -ions.'),
    mcq('Il ___ beau hier matin. (faire)', 'faisait', ['faisais', 'fait', 'faisaient'], 'il → -ait; stem fais-.'),
    mcq('Ils ___ toujours en retard. (arriver)', 'arrivaient', ['arrivait', 'arrivons', 'arriveraient'], 'ils → -aient.'),
    mcq('Vous ___ tous les étés chez vos grands-parents. (aller)', 'alliez', ['allez', 'allions', 'allaient'], 'vous → -iez.'),
    mcq('Je ___ très fatigué. (être)', 'étais', ['était', 'ai été', 'serai'], 'je → étais.'),
    mcq('Nous ___ à midi. (manger)', 'mangions', ['mangeions', 'mangons', 'mangeaient'], 'nous: no extra e before -i.'),
    mcq('Je ___ à neuf heures. (commencer)', 'commençais', ['commencais', 'commençeais', 'commencait'], 'ç before a.'),
    mcq('Which stem is used for the imparfait of “finir”?', 'finiss-', ['fin-', 'finir-', 'fini-'], 'from nous finissons.'),
    mcq('“Il y avait du vent” is…', 'a description in the past', ['an event that happened once', 'a future plan', 'an order'], 'imparfait = background.'),
    typed('Write the imparfait: J’___ peur. (avoir)', 'avais', 'avoir → av- + ais.'),
    typed('Write the imparfait: Nous ___ en France. (être)', 'étions', 'être → étions.'),
    order('Put the words in order: “When I was little I played every day.”', 'Quand j’étais petit, je jouais tous les jours.', ['Quand', 'j’étais', 'petit,', 'je', 'jouais', 'tous', 'les', 'jours.'], 'imparfait for habits.'),
  ],
}

export const pcVsImparfait: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In a story, the IMPARFAIT paints the scene (background, descriptions, habits, what was in progress) and the PASSÉ COMPOSÉ moves the plot forward (single, completed events). Many narratives combine both: Il pleuvait (scene) quand le téléphone a sonné (event).' },
    {
      type: 'table',
      head: ['', 'Imparfait', 'Passé composé'],
      rows: [
        ['Role', 'background, description, state', 'event, action that moves the story'], ['Duration', 'ongoing, no clear start or end', 'completed, with a limit'],
        ['Habit', 'repeated in the past: je jouais souvent', 'one occasion: j’ai joué hier'],
        ['Signal words', 'toujours, souvent, d’habitude, autrefois, chaque jour, pendant que', 'soudain, tout à coup, un jour, ce jour-là, hier, à huit heures'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Je dormais quand le téléphone a sonné.', en: 'I was sleeping when the phone rang.' },
        { fr: 'Il faisait froid, alors j’ai mis mon manteau.', en: 'It was cold, so I put on my coat.' },
        { fr: 'Pendant que nous mangions, il a commencé à pleuvoir.', en: 'While we were eating, it started to rain.' },
        { fr: 'Autrefois, nous habitions à Lagos. En 2020, nous avons déménagé.', en: 'We used to live in Lagos. In 2020 we moved.' },
        { fr: 'Hier, j’ai vu Paul. Il avait l’air fatigué.', en: 'Yesterday I saw Paul. He looked tired.' },
      ],
    },
    { type: 'mistake', wrong: 'Soudain, il pleuvait.', right: 'Soudain, il a commencé à pleuvoir.', why: 'Soudain marks a sudden event that happens at one moment, so it needs the passé composé, not the imparfait.' },
    { type: 'tip', body: 'Ask yourself: “Is this the scene or the action?” Scene → imparfait. Action that happened → passé composé. A state that changes at one moment can be PC: Soudain, j’ai eu peur.' },
  ],
  questions: [
    mcq('Je ___ quand le téléphone a sonné. (dormir)', 'dormais', ['ai dormi', 'dors', 'dormirai'], 'action in progress, interrupted.'),
    mcq('Il faisait froid, alors j’___ mon manteau. (mettre)', 'ai mis', ['mettais', 'mets', 'mis'], 'event → PC.'),
    mcq('Pendant que nous ___, il a commencé à pleuvoir. (manger)', 'mangions', ['avons mangé', 'mangeons', 'mangerons'], 'pendant que + imparfait.'),
    mcq('Autrefois, nous ___ à Lagos. (habiter)', 'habitions', ['avons habité', 'habitons', 'habiterons'], 'autrefois → habit/state.'),
    mcq('Soudain, la lumière ___. (s’éteindre)', 's’est éteinte', ['s’éteignait', 's’éteindra', 'éteignait'], 'soudain → event → PC.'),
    mcq('Ce jour-là, il ___ très chaud. (faire)', 'faisait', ['a fait', 'fait', 'fera'], 'weather as background → imparfait.'),
    mcq('Hier, j’___ Paul. Il avait l’air fatigué. (voir)', 'ai vu', ['voyais', 'vois', 'verrai'], 'single event → PC.'),
    mcq('Which sentence describes a habit?', 'Chaque été, nous allions à la mer.', ['Un été, nous sommes allés à la mer.', 'Cet été, nous allons à la mer.', 'Nous irons à la mer.'], 'chaque été → imparfait.'),
    mcq('Which sentence tells an event?', 'Un jour, nous sommes allés à la mer.', ['Chaque été, nous allions à la mer.', 'Nous allions à la mer.', 'Nous allons à la mer.'], 'un jour → PC.'),
    mcq('Complete: J’étais à la maison quand tu ___. (arriver)', 'es arrivé', ['arrivais', 'arrives', 'arriveras'], 'the interrupting event → PC.'),
    typed('Write the correct tense: Il ___ (pleuvoir, imparfait) quand je suis sorti.', 'pleuvait', 'background → imparfait.'),
    typed('Write the correct tense: Hier, nous ___ (visiter, PC) le musée.', 'avons visité', 'single event → PC.'),
    order('Put the words in order: “I was sleeping when you phoned.”', 'Je dormais quand tu as téléphoné.', ['Je', 'dormais', 'quand', 'tu', 'as', 'téléphoné.'], 'imparfait + quand + PC.'),
  ],
}

export const memoriesBiography: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF speaking and writing often ask you to talk about your past: childhood, studies, work history, a memorable event. Use the imparfait for the context of your childhood and the passé composé for key moments, joined by time markers.' },
    {
      type: 'text',
      title: 'Model: a short life story (read aloud)',
      body: 'Je suis né à Lagos en 1992. Quand j’étais enfant, nous habitions dans un petit appartement et j’allais à l’école à pied. J’aimais beaucoup les mathématiques. À l’âge de dix-huit ans, j’ai commencé mes études d’informatique. Après mon diplôme, j’ai travaillé pendant quatre ans dans une banque. En 2024, j’ai décidé de venir au Canada pour continuer ma carrière.',
    },
    {
      type: 'phrases',
      title: 'Childhood and memories',
      items: [
        { fr: 'Quand j’étais enfant / petit(e)…', en: 'When I was a child / little…' }, { fr: 'À cette époque, …', en: 'At that time, …' },
        { fr: 'J’habitais à… / J’allais à l’école à pied.', en: 'I lived in… / I walked to school.' }, { fr: 'Mon meilleur souvenir, c’est…', en: 'My best memory is…' },
        { fr: 'Je me souviens de…', en: 'I remember…' },
      ],
    },
    {
      type: 'phrases',
      title: 'Life events',
      items: [
        { fr: 'Je suis né(e) en… à…', en: 'I was born in… in…' }, { fr: 'J’ai grandi à…', en: 'I grew up in…' }, { fr: 'À l’âge de dix-huit ans, j’ai…', en: 'At eighteen, I…' },
        { fr: 'J’ai obtenu mon diplôme en…', en: 'I got my degree in…' }, { fr: 'Ensuite, j’ai travaillé pendant… ans.', en: 'Then I worked for… years.' },
        { fr: 'En 2024, j’ai décidé de…', en: 'In 2024 I decided to…' },
      ],
    },
    { type: 'tip', body: 'Dates: “en 1992” (year), “à l’âge de dix-huit ans” (at age 18), “pendant quatre ans” (for four years, finished). Say the story in order: birth → childhood → studies → work → now.' },
  ],
  questions: [
    mcq('Where was the speaker born?', 'In Lagos', ['In Montréal', 'In Paris', 'In Ottawa'], 'né à Lagos.', { context: 'Je suis né à Lagos en 1992. Quand j’étais enfant, nous habitions dans un petit appartement et j’allais à l’école à pied.' }),
    mcq('How did the speaker go to school?', 'On foot', ['By bus', 'By car', 'By bike'], 'à pied.', { context: 'Quand j’étais enfant, nous habitions dans un petit appartement et j’allais à l’école à pied.' }),
    mcq('What did the speaker like at school?', 'Mathematics', ['History', 'Sports', 'Music'], 'les mathématiques.', { context: 'J’aimais beaucoup les mathématiques.' }),
    mcq('At what age did the speaker start university?', '18', ['8', '28', '80'], 'dix-huit ans.', { context: 'À l’âge de dix-huit ans, j’ai commencé mes études d’informatique.' }),
    mcq('How long did the speaker work in a bank?', 'Four years', ['Two years', 'Ten years', 'Four months'], 'pendant quatre ans.', { context: 'Après mon diplôme, j’ai travaillé pendant quatre ans dans une banque.' }),
    mcq('Why does the speaker come to Canada?', 'To continue a career', ['To study French only', 'To visit family', 'To retire'], 'continuer ma carrière.', { context: 'En 2024, j’ai décidé de venir au Canada pour continuer ma carrière.' }),
    mcq('Why is “habitions” in the imparfait in the text?', 'It describes the childhood situation', ['It is a one-time event', 'It is the future', 'It is a command'], 'background/habit.'),
    mcq('Why is “j’ai commencé” in the passé composé?', 'It is a completed event', ['It is a habit', 'It is a description', 'It is a wish'], 'event → PC.'),
    mcq('“À l’âge de dix-huit ans” means…', 'at the age of eighteen', ['for eighteen years', 'eighteen years ago', 'in eighteen days'], 'à l’âge de.'),
    mcq('“Je me souviens de…” means…', 'I remember…', ['I forget…', 'I wonder…', 'I wish…'], 'se souvenir de.'),
    typed('Type the French for “When I was a child”.', ['quand j’étais enfant', 'quand j’étais petit', 'quand j’étais petite'], 'imparfait of être.'),
    typed('Type the French for “I was born in 1992.” (Je suis né…)', ['je suis né en 1992', 'je suis née en 1992'], 'naître uses être.'),
    order('Put the words in order: “I got my degree in 2015.”', 'J’ai obtenu mon diplôme en 2015.', ['J’ai', 'obtenu', 'mon', 'diplôme', 'en', '2015.'], 'passé composé.'),
  ],
}

const ANECDOTE =
  'Il y a deux ans, j’étais en vacances à Gaspé avec mes parents. Il faisait très beau et nous nous promenions sur la plage quand j’ai trouvé un vieux portefeuille dans le sable. Il y avait de l’argent et une carte avec un nom et une adresse. Nous avons marché jusqu’à la police et nous avons donné le portefeuille à un agent. Le lendemain, le propriétaire nous a téléphoné pour nous remercier. C’était un monsieur très gentil, et nous sommes devenus amis.'

export const anecdoteReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Narrative texts mix scene-setting (imparfait) and events (passé composé). Reading well means separating the two: what was the situation, and what happened? Read once for the story, then answer.' },
    { type: 'text', title: 'Text', body: ANECDOTE },
    {
      type: 'phrases',
      title: 'Words that move the story',
      items: [
        { fr: 'Il y a deux ans…', en: 'Two years ago…' }, { fr: 'quand', en: 'when' }, { fr: 'puis / ensuite', en: 'then / next' },
        { fr: 'le lendemain', en: 'the next day' }, { fr: 'jusqu’à', en: 'as far as / until' }, { fr: 'nous sommes devenus amis', en: 'we became friends' },
      ],
    },
    { type: 'tip', body: 'In exam questions, the answer is usually a EVENT (passé composé) or a SITUATION (imparfait). Underline the verbs mentally as you read.' },
  ],
  questions: [
    mcq('Where were they on holiday?', 'In Gaspé', ['In Québec City', 'In Toronto', 'In Paris'], 'à Gaspé.', { context: ANECDOTE }),
    mcq('What was the weather like?', 'Very nice', ['Rainy', 'Cold and snowy', 'Foggy'], 'très beau.', { context: ANECDOTE }),
    mcq('What were they doing when the writer found something?', 'Walking on the beach', ['Swimming', 'Eating', 'Sleeping'], 'se promenaient sur la plage.', { context: ANECDOTE }),
    mcq('What did the writer find?', 'An old wallet', ['A phone', 'A bag', 'A watch'], 'un vieux portefeuille.', { context: ANECDOTE }),
    mcq('What was inside?', 'Money and a card with a name and address', ['Only keys', 'A photograph', 'Nothing'], 'de l’argent et une carte.', { context: ANECDOTE }),
    mcq('What did they do with it?', 'They gave it to a police officer', ['They kept it', 'They threw it away', 'They posted it'], 'donné à un agent.', { context: ANECDOTE }),
    mcq('Who phoned the next day?', 'The owner', ['The police', 'A friend', 'A journalist'], 'le propriétaire.', { context: ANECDOTE }),
    mcq('Why did he phone?', 'To thank them', ['To complain', 'To ask for money', 'To invite them'], 'pour nous remercier.', { context: ANECDOTE }),
    mcq('How did the story end?', 'They became friends', ['They moved', 'They argued', 'They went to court'], 'devenus amis.', { context: ANECDOTE }),
    mcq('“Le lendemain” means…', 'the next day', ['the day before', 'every day', 'the same day'], 'lendemain = next day.'),
    typed('Type the French for “the next day”.', ['le lendemain'], 'le lendemain.'),
    order('Put the words in order: “They gave the wallet to a police officer.”', 'Nous avons donné le portefeuille à un agent.', ['Nous', 'avons', 'donné', 'le', 'portefeuille', 'à', 'un', 'agent.'], 'passé composé.'),
  ],
}

export const writeAnecdote: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF writing task 2 and 3 reward a clear sequence of events with correct tenses. A good anecdote has: a setting (imparfait), a turning point (passé composé), a development (passé composé), an ending and, if you like, a comment. Write simple, correct sentences — length matters less than accuracy.' },
    {
      type: 'text',
      title: 'Plan',
      body: '1) Quand / où ? (il y a deux ans, en vacances…)\n2) La situation (imparfait) : il faisait beau, j’étais avec…\n3) L’événement (passé composé) : soudain, j’ai trouvé… \n4) La suite : nous avons… / le lendemain…\n5) La fin : j’ai été très content(e).',
    },
    {
      type: 'phrases',
      title: 'Connectors for a story',
      items: [
        { fr: 'D’abord / puis / ensuite / après / enfin', en: 'First / then / next / after / finally' }, { fr: 'Soudain / tout à coup', en: 'Suddenly' },
        { fr: 'Pendant que…', en: 'While…' }, { fr: 'Alors / donc', en: 'So' }, { fr: 'Heureusement / malheureusement', en: 'Fortunately / unfortunately' },
        { fr: 'Finalement, …', en: 'In the end, …' },
      ],
    },
    { type: 'tip', body: 'Checklist: both tenses used correctly ✔ agreement with être and with feminine/plural subjects ✔ time markers ✔ at least three connectors ✔ 120–150 words for a task-2 style text (check the official instructions) ✔. Marked free writing arrives in the writing lab; for now, a teacher should check your texts.' },
  ],
  questions: [
    mcq('Which sentence sets the scene?', 'Il faisait très beau.', ['J’ai trouvé un portefeuille.', 'Nous avons téléphoné.', 'Soudain, il a plu.'], 'imparfait = scene.'),
    mcq('Which sentence is the turning point?', 'Soudain, j’ai entendu un bruit.', ['J’étais à la maison.', 'Il faisait nuit.', 'Je regardais la télé.'], 'soudain + PC.'),
    mcq('Which connector means “suddenly”?', 'Tout à coup', ['Pendant que', 'D’abord', 'Enfin'], 'tout à coup = suddenly.'),
    mcq('Which connector means “fortunately”?', 'Heureusement', ['Malheureusement', 'Pourtant', 'Souvent'], 'heureusement.'),
    mcq('Complete: Pendant que je ___, mon frère a téléphoné. (cuisiner)', 'cuisinais', ['ai cuisiné', 'cuisine', 'cuisinerai'], 'pendant que + imparfait.'),
    mcq('Complete: Nous ___ très contents à la fin. (être, PC)', 'avons été', ['étions', 'sommes été', 'serons'], 'être → avoir in PC.'),
    mcq('A story should mainly be written in…', 'imparfait and passé composé', ['present only', 'future only', 'imperative'], 'past tenses.'),
    mcq('Which is the best last sentence?', 'Finalement, nous sommes rentrés très contents.', ['Finalement, nous rentrons content.', 'Finalement, nous rentrer.', 'Finalement, nous avons rentré.'], 'rentrer + être + agreement.'),
    typed('Type the French for “suddenly”.', ['soudain', 'tout à coup'], 'soudain / tout à coup.'),
    typed('Type the French for “unfortunately”.', ['malheureusement'], 'malheureusement.'),
    order('Put the words in order: “Suddenly I heard a noise.”', 'Soudain, j’ai entendu un bruit.', ['Soudain,', 'j’ai', 'entendu', 'un', 'bruit.'], 'time marker + PC.'),
    order('Put the words in order: “It was nice and we were walking.”', 'Il faisait beau et nous nous promenions.', ['Il', 'faisait', 'beau', 'et', 'nous', 'nous', 'promenions.'], 'imparfait for the scene.'),
    order('Put the words in order: “In the end, we became friends.”', 'Finalement, nous sommes devenus amis.', ['Finalement,', 'nous', 'sommes', 'devenus', 'amis.'], 'devenir + être.'),
  ],
}
