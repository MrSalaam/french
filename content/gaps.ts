import { mcq, order, typed, type LessonContentSeed } from './types'

export const qTags: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A tag question is a short question added to a statement to ask for agreement: “It’s nice today, isn’t it?” English changes the tag every time (isn’t it, don’t you, can’t he). French is much easier: the tag never changes. The standard tag is n’est-ce pas ?, and in speech there are several casual ones.' },
    {
      type: 'table',
      head: ['Tag', 'Register', 'Example'],
      rows: [
        ['n’est-ce pas ?', 'neutral / formal, also written', 'Vous venez demain, n’est-ce pas ?'],
        ['non ?', 'informal', 'Il fait beau, non ?'],
        ['hein ?', 'very informal, spoken', 'Tu viens, hein ?'],
        ['pas vrai ?', 'informal', 'C’est délicieux, pas vrai ?'],
        ['d’accord ? / ok ?', 'asking for agreement to a plan', 'On se retrouve à midi, d’accord ?'],
        ['tu vois ? / tu sais ?', 'informal, checking understanding', 'C’est compliqué, tu vois ?'],
      ],
    },
    { type: 'text', title: 'Rules', body: '1) The tag does not depend on the verb or the subject: Elle parle français, n’est-ce pas ? Ils sont partis, n’est-ce pas ? 2) It follows a full statement, with a comma before it. 3) After a negative statement, the answer that contradicts it is si, not oui: Il n’est pas là, n’est-ce pas ? — Si, il est là. And to agree: Non, il n’est pas là.' },
    { type: 'mistake', wrong: 'Tu aimes le café, n’aimes-tu pas ?', right: 'Tu aimes le café, n’est-ce pas ?', why: 'Never rebuild the tag from the verb. Use n’est-ce pas (or non, hein…).' },
    { type: 'tip', body: 'On the TCF speaking task you can use n’est-ce pas to sound natural and to check that the examiner follows you. Do not overuse it.' },
  ],
  questions: [
    mcq('Il fait beau aujourd’hui, ___ ?', 'n’est-ce pas', ['est-ce pas', 'n’est-ce que', 'ne pas'], 'The standard tag.'),
    mcq('Which tag is the most informal?', 'hein ?', ['n’est-ce pas ?', 'pas vrai ?', 'd’accord ?'], 'hein is casual speech.'),
    mcq('Which sentence is correct?', 'Vous parlez français, n’est-ce pas ?', ['Vous parlez français, ne parlez-vous pas ?', 'Vous parlez français, n’est-ce que ?', 'Vous parlez français, est-ce ne pas ?'], 'The tag never changes.'),
    mcq('Which tag fits: “On se retrouve à midi, ___ ?” (confirming a plan)', 'd’accord', ['n’est-ce pas vrai', 'hein vrai', 'si'], 'd’accord asks for agreement to a plan.'),
    mcq('— Il n’est pas là, n’est-ce pas ? — He IS there. You answer:', 'Si, il est là.', ['Oui, il est là.', 'Non, il est là.', 'Si, il n’est pas là.'], 'Contradict a negative with si.'),
    mcq('— Elle ne travaille pas ici, non ? — Correct, she doesn’t. You answer:', 'Non, elle ne travaille pas ici.', ['Si, elle ne travaille pas ici.', 'Oui, elle ne travaille pas ici.', 'Non, elle travaille ici.'], 'Agree with a negative using non.'),
    mcq('Where does the tag go?', 'At the end, after a comma', ['At the start', 'Between subject and verb', 'Before the comma'], 'Statement, tag ?'),
    mcq('Which tag asks “Do you understand?” informally?', 'tu vois ?', ['n’est-ce pas ?', 'pas vrai ?', 'd’accord ?'], 'tu vois / tu sais check understanding.'),
    mcq('How many forms does n’est-ce pas have?', 'One, it never changes', ['One for each person', 'Two: singular and plural', 'One per tense'], 'It never agrees with anything.'),
    mcq('Listen. What does the speaker want?', 'Agreement with a statement', ['Directions', 'A price', 'A name'], 'The tag n’est-ce pas asks for agreement.', { audio: 'C’est une belle ville, n’est-ce pas ?' }),
    mcq('Listen. Which tag do you hear?', 'hein', ['non', 'd’accord', 'pas vrai'], 'Informal tag.', { audio: 'Tu vas venir demain, hein ?' }),
    typed('Complete the tag: Il pleut, ___ ? (informal, one word)', 'non', 'non ? is a common informal tag.'),
    typed('Complete the tag: Vous êtes canadien, ___ ?', 'n’est-ce pas', 'The neutral tag.'),
    order('Put the words in order: “You are coming tomorrow, aren’t you?”', 'Vous venez demain, n’est-ce pas ?', ['Vous', 'venez', 'demain,', 'n’est-ce', 'pas', '?'], 'Statement + comma + tag.'),
  ],
}

export const animals: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Animal names follow two patterns. For many familiar animals French has a separate word or a feminine ending for the female. For many others the noun keeps one fixed gender, whatever the sex of the animal.' },
    {
      type: 'table',
      title: 'Male and female forms',
      head: ['Masculine', 'Feminine', 'Pattern'],
      rows: [
        ['le chien', 'la chienne', '-ien → -ienne'],
        ['le chat', 'la chatte', '+ -te'],
        ['le lion', 'la lionne', '-on → -onne'],
        ['le lapin', 'la lapine', '+ -e'],
        ['le loup', 'la louve', '-p → -ve'],
        ['le tigre', 'la tigresse', '+ -esse'],
        ['l’âne', 'l’ânesse', '+ -esse'],
        ['le canard', 'la cane', 'different word'],
        ['le coq', 'la poule', 'different word'],
        ['le taureau', 'la vache', 'different word'],
        ['le cheval', 'la jument', 'different word'],
        ['le mouton', 'la brebis', 'different word'],
        ['le cochon', 'la truie', 'different word'],
      ],
    },
    {
      type: 'table',
      title: 'One fixed gender for both sexes',
      head: ['Always masculine', 'Always feminine'],
      rows: [
        ['un éléphant, un serpent, un crocodile', 'une souris, une girafe, une grenouille'],
        ['un papillon, un requin, un moustique', 'une tortue, une baleine, une araignée'],
        ['un escargot, un hibou, un singe', 'une abeille, une fourmi, une mouche'],
      ],
    },
    { type: 'text', title: 'Saying which sex', body: 'With a fixed-gender noun, add mâle or femelle: une girafe mâle, un crocodile femelle. The article does not change: it is still une girafe even when the giraffe is male.' },
    { type: 'tip', body: 'General statements about a species use the fixed or masculine form: Le chien est le meilleur ami de l’homme. La girafe est un animal africain.' },
    { type: 'mistake', wrong: 'un souris', right: 'une souris', why: 'souris is always feminine, even for a male mouse.' },
  ],
  questions: [
    mcq('Feminine of “le chien”:', 'la chienne', ['la chiene', 'la chienn', 'la chienne-e'], '-ien → -ienne.'),
    mcq('Feminine of “le lion”:', 'la lionne', ['la lione', 'la lionn', 'la lionese'], '-on → -onne.'),
    mcq('Feminine of “le tigre”:', 'la tigresse', ['la tigre', 'la tigrée', 'la tigrine'], '+ -esse.'),
    mcq('Feminine of “le loup”:', 'la louve', ['la loupe', 'la loupine', 'la loupée'], 'p → ve.'),
    mcq('Female of “le coq” (rooster):', 'la poule', ['la coque', 'la coquine', 'la coqette'], 'A different word.'),
    mcq('Female of “le taureau” (bull):', 'la vache', ['la taurelle', 'la taureau', 'la bœuf'], 'A different word.'),
    mcq('Female of “le cheval”:', 'la jument', ['la chevale', 'la chevelle', 'la chevaux'], 'A different word.'),
    mcq('Female of “le mouton”:', 'la brebis', ['la moutonne', 'la mouton', 'la brèche'], 'A different word.'),
    mcq('Female of “le canard”:', 'la cane', ['la canarde', 'la cannette', 'la canne'], 'cane = female duck.'),
    mcq('Which is correct for a male mouse?', 'une souris mâle', ['un souris', 'un souris mâle', 'une souri'], 'souris is always feminine; add mâle.'),
    mcq('Which article goes with “girafe”?', 'une girafe', ['un girafe', 'le girafe', 'un girafes'], 'girafe is feminine.'),
    mcq('Which article goes with “éléphant”?', 'un éléphant', ['une éléphant', 'la éléphant', 'une éléphants'], 'éléphant is masculine as a general noun.'),
    mcq('Which animal is always feminine?', 'la tortue', ['le serpent', 'le crocodile', 'le requin'], 'tortue is feminine.'),
    mcq('Listen. Which animal is it?', 'A lioness', ['A tiger', 'A cow', 'A mare'], 'lionne = lioness.', { audio: 'La lionne protège ses petits.' }),
    typed('Write the female of “le lapin”.', ['la lapine', 'une lapine'], 'lapin → lapine.'),
    typed('Write the article: ___ grenouille (frog)', ['la', 'une'], 'grenouille is feminine.'),
    order('Put the words in order: “The dog is man’s best friend.”', 'Le chien est le meilleur ami de l’homme.', ['Le', 'chien', 'est', 'le', 'meilleur', 'ami', 'de', 'l’homme.'], 'General statement with the masculine form.'),
  ],
}

export const eindreVerbs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Verbs ending in -eindre, -aindre and -oindre share one pattern. In the singular, the -dre drops and you add -s, -s, -t. In the plural, the stem becomes -gn-: nous peignons, vous peignez, ils peignent. The past participle ends in -t (peint, craint, joint).' },
    {
      type: 'table',
      head: ['', 'peindre (to paint)', 'craindre (to fear)', 'joindre (to join, to contact)'],
      rows: [
        ['je', 'peins', 'crains', 'joins'],
        ['tu', 'peins', 'crains', 'joins'],
        ['il / elle', 'peint', 'craint', 'joint'],
        ['nous', 'peignons', 'craignons', 'joignons'],
        ['vous', 'peignez', 'craignez', 'joignez'],
        ['ils / elles', 'peignent', 'craignent', 'joignent'],
        ['participle', 'peint', 'craint', 'joint'],
      ],
    },
    {
      type: 'phrases',
      title: 'The most useful verbs of the family',
      items: [
        { fr: 'J’éteins la lumière.', en: 'I turn off the light.', note: 'éteindre' },
        { fr: 'Nous atteignons le sommet.', en: 'We reach the summit.', note: 'atteindre' },
        { fr: 'Je te rejoins au café.', en: 'I’ll meet you at the café.', note: 'rejoindre' },
        { fr: 'Elle se plaint du bruit.', en: 'She complains about the noise.', note: 'se plaindre de' },
        { fr: 'Il craint le froid.', en: 'He is afraid of the cold.', note: 'craindre' },
        { fr: 'Elle a peint sa chambre en bleu.', en: 'She painted her room blue.', note: 'peindre' },
      ],
    },
    { type: 'text', title: 'Other tenses', body: 'Imparfait: je peignais, nous peignions. Futur: je peindrai. Passé composé: j’ai peint, il s’est plaint. Imperative: Éteins la télé ! Éteignez les lumières !' },
    { type: 'mistake', wrong: 'Il peindt le mur.', right: 'Il peint le mur.', why: 'The third person ends in -t only, not -ndt.' },
    { type: 'tip', body: 'Joindre is used for contacting someone: Je n’arrive pas à le joindre par téléphone. Rejoindre is to meet someone or to join a place or group.' },
  ],
  questions: [
    mcq('Je ___ la lumière. (éteindre)', 'éteins', ['éteinds', 'éteigne', 'éteint'], 'je → -s.'),
    mcq('Elle ___ sa chambre en bleu. (peindre)', 'peint', ['peindt', 'peinde', 'peins'], 'il / elle → -t.'),
    mcq('Nous ___ le sommet. (atteindre)', 'atteignons', ['atteindons', 'atteinons', 'atteignent'], 'nous → -gn-ons.'),
    mcq('Vous ___ le froid ? (craindre)', 'craignez', ['craindez', 'craigniez', 'craignes'], 'vous → -gn-ez.'),
    mcq('Ils se ___ du bruit. (se plaindre)', 'plaignent', ['plaindent', 'plaint', 'plaignons'], 'ils → -gn-ent.'),
    mcq('Je te ___ au café. (rejoindre)', 'rejoins', ['rejoinds', 'rejoigne', 'rejoint'], 'je → -s.'),
    mcq('Past participle of “peindre”:', 'peint', ['peindu', 'peigné', 'peindé'], 'ends in -t.'),
    mcq('Past participle of “craindre”:', 'craint', ['craindu', 'craigné', 'crains'], 'ends in -t.'),
    mcq('Past participle of “éteindre”:', 'éteint', ['éteindu', 'éteigné', 'éteins'], 'ends in -t.'),
    mcq('Which sentence means “I can’t reach him by phone”?', 'Je n’arrive pas à le joindre.', ['Je n’arrive pas à le rejoindre par téléphone.', 'Je ne le peins pas.', 'Je ne l’éteins pas.'], 'joindre = to contact.'),
    mcq('Imperative (tu) of “éteindre”:', 'Éteins !', ['Éteinds !', 'Éteigne !', 'Éteignes !'], 'tu-imperative: je form, same ending.'),
    mcq('Listen. What does she do?', 'She complains', ['She paints', 'She joins a group', 'She is afraid'], 'se plaint.', { audio: 'Elle se plaint toujours du bruit des voisins.' }),
    mcq('Listen. What does he fear?', 'The cold', ['The dark', 'Dogs', 'Exams'], 'craint le froid.', { audio: 'Mon grand-père craint beaucoup le froid.' }),
    typed('Write the “nous” form of “peindre”.', 'peignons', 'nous → -gn-ons.'),
    typed('Write the “ils” form of “craindre”.', 'craignent', 'ils → -gn-ent.'),
    typed('Write the past participle of “atteindre”.', 'atteint', 'ends in -t.'),
    order('Put the words in order: “I’ll meet you at the station.”', 'Je te rejoins à la gare.', ['Je', 'te', 'rejoins', 'à', 'la', 'gare.'], 'rejoindre: je rejoins.'),
  ],
}

/** Extra assessment questions for the modules these lessons were added to. */
export const EXTRA_ASSESSMENT = {
  'a21-questions': [
    mcq('Which tag asks for agreement in a neutral register?', 'n’est-ce pas ?', ['hein ?', 'pas vrai ?', 'tu vois ?'], 'n’est-ce pas is the standard tag.'),
    mcq('— Il n’est pas là, n’est-ce pas ? — He IS there. You answer:', 'Si, il est là.', ['Oui, il est là.', 'Non, il est là.', 'Si, il n’est pas là.'], 'si contradicts a negative.'),
  ],
  'a12-nouns-numbers': [
    mcq('Feminine of “le lion”:', 'la lionne', ['la lione', 'la lionn', 'la lionese'], '-on → -onne.'),
    mcq('Which is correct?', 'une souris', ['un souris', 'le souris', 'un souri'], 'souris is always feminine.'),
  ],
  'a21-verb-structures': [
    mcq('Elle ___ sa chambre en vert. (peindre)', 'peint', ['peindt', 'peinde', 'peins'], 'elle → peint.'),
    mcq('Nous ___ le froid. (craindre)', 'craignons', ['craindons', 'craignent', 'craigniez'], 'nous → -gn-ons.'),
  ],
}
