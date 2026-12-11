import { mcq, order, typed, type LessonContentSeed } from '../types'

export const gender: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Every French noun is masculine or feminine — even objects. There is no way to be certain from meaning alone (a table is feminine, a book is masculine), so the best habit is to learn every noun WITH its article: le livre, la table, l’école (f).' },
    {
      type: 'table',
      title: 'Endings that help you guess',
      head: ['Usually feminine', 'Example', 'Usually masculine', 'Example'],
      rows: [
        ['-tion', 'la nation', '-age', 'le voyage'], ['-té', 'la liberté', '-ment', 'le moment'],
        ['-ure', 'la voiture', '-eau', 'le bureau'], ['-ette', 'la fourchette', '-isme', 'le tourisme'],
      ],
    },
    { type: 'text', title: 'Exceptions to remember', body: 'la plage (beach), la page, la cage, l’eau (f), la peau (skin) are feminine; le silence, le musée, le lycée are masculine. Treat exceptions as vocabulary to memorise.' },
    {
      type: 'table',
      title: 'Making people feminine',
      head: ['Masculine', 'Feminine', 'Rule'],
      rows: [
        ['un ami', 'une amie', 'add -e'], ['un étudiant', 'une étudiante', 'add -e'], ['un vendeur', 'une vendeuse', '-eur → -euse'],
        ['un acteur', 'une actrice', '-teur → -trice'], ['un Canadien', 'une Canadienne', '-ien → -ienne'],
        ['un élève', 'une élève', 'some words do not change'],
      ],
    },
    {
      type: 'table',
      title: 'Plurals',
      head: ['Singular', 'Plural', 'Rule'],
      rows: [
        ['un livre', 'des livres', 'add -s (usually silent)'], ['un bureau', 'des bureaux', '-eau → -eaux'],
        ['un journal', 'des journaux', '-al → -aux'], ['un fils', 'des fils', 'already ends in -s: no change'],
      ],
    },
    { type: 'tip', body: 'The plural -s is usually not pronounced, so you hear plurals through the article: le livre / les livres sound different at the start of the phrase, not the end.' },
  ],
  questions: [
    mcq('“Voiture” is…', 'feminine (la voiture)', ['masculine (le voiture)', 'both', 'neither'], '-ure nouns are usually feminine.'),
    mcq('“Voyage” is…', 'masculine (le voyage)', ['feminine (la voyage)', 'both', 'neither'], '-age nouns are usually masculine.'),
    mcq('“Nation” is…', 'feminine (la nation)', ['masculine (le nation)', 'both', 'neither'], '-tion nouns are feminine.'),
    mcq('“Bureau” is…', 'masculine (le bureau)', ['feminine (la bureau)', 'both', 'neither'], '-eau nouns are usually masculine.'),
    mcq('“L’eau” (water) is…', 'feminine', ['masculine', 'both', 'neither'], 'eau is an exception: l’eau, feminine.'),
    mcq('The feminine of “un étudiant” is…', 'une étudiante', ['une étudiant', 'un étudiante', 'une étudiante-e'], 'Add -e.'),
    mcq('The feminine of “un vendeur” is…', 'une vendeuse', ['une vendeure', 'une vendrice', 'un vendeuse'], '-eur → -euse.'),
    mcq('The plural of “un livre” is…', 'des livres', ['des livre', 'les livre', 'un livres'], 'Add -s.'),
    mcq('The plural of “un bureau” is…', 'des bureaux', ['des bureaus', 'des bureau', 'les bureau'], '-eau → -eaux.'),
    mcq('The plural of “un journal” is…', 'des journaux', ['des journals', 'des journales', 'des journeaux'], '-al → -aux.'),
    typed('Write the feminine of “un ami”.', 'une amie', 'Add -e.'),
    typed('Write the plural of “un cadeau” (gift).', 'des cadeaux', '-eau → -eaux.'),
  ],
}

export const articles: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Articles come before the noun and show gender and number. French nearly always needs an article where English does not (J’aime la musique = I like music).' },
    {
      type: 'table',
      head: ['', 'Masculine', 'Feminine', 'Plural', 'Before vowel / silent h'],
      rows: [
        ['Definite (the)', 'le', 'la', 'les', 'l’'],
        ['Indefinite (a, an, some)', 'un', 'une', 'des', '—'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Le livre est sur la table.', en: 'The book is on the table.' },
        { fr: 'J’ai un frère et une sœur.', en: 'I have a brother and a sister.' },
        { fr: 'Ce sont des étudiants.', en: 'They are students. (des — plural of un/une)' },
        { fr: 'L’école est fermée.', en: 'The school is closed. (l’ before a vowel)' },
      ],
    },
    { type: 'text', title: 'Definite or indefinite?', body: 'Use the indefinite (un/une/des) to introduce something new or unspecific: J’ai une voiture. Use the definite (le/la/l’/les) for something specific or already known, and for general ideas: La voiture est rouge. J’aime les chats.' },
    { type: 'mistake', wrong: 'J’aime musique.', right: 'J’aime la musique.', why: 'French needs the definite article for general statements; English drops it.' },
  ],
  questions: [
    mcq('J’ai ___ frère.', 'un', ['une', 'le', 'des'], 'frère is masculine singular → un.'),
    mcq('Elle a ___ sœur.', 'une', ['un', 'la', 'des'], 'sœur is feminine singular → une.'),
    mcq('Ce sont ___ enfants.', 'des', ['un', 'les', 'une'], 'Plural indefinite → des.'),
    mcq('Où est ___ gare ?', 'la', ['le', 'les', 'l’'], 'gare is feminine, so la.'),
    mcq('Je cherche ___ hôtel.', 'l’', ['le', 'la', 'les'], 'hôtel starts with a silent h, so l’.'),
    mcq('Je regarde ___ livres sur la table.', 'les', ['le', 'la', 'des (specific)'], 'Specific plural books → les.'),
    mcq('Which sentence correctly says “I like coffee” (in general)?', 'J’aime le café.', ['J’aime café.', 'J’aime un café (in general).', 'J’aime du le café.'], 'Use the definite article for general likes.'),
    mcq('Which sentence correctly says “She is a doctor”?', 'Elle est médecin.', ['Elle est un médecin.', 'Elle est le médecin.', 'Elle est des médecin.'], 'No article for professions after elle est (see être).'),
    typed('Add the article: ___ école (the school).', ['l’', 'l’école'], 'école starts with a vowel → l’.'),
    typed('Add the article: ___ voiture (a car).', ['une', 'une voiture'], 'voiture is feminine → une.'),
    typed('Add the article: ___ amis (some friends).', ['des', 'des amis'], 'Plural indefinite → des.'),
    mcq('The plural of “le livre” is…', 'les livres', ['le livres', 'des livres (definite)', 'les livre'], 'le → les.'),
  ],
}

export const avoir: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'AVOIR (to have) is the second essential irregular verb. It also builds the passé composé later, and appears in many fixed expressions where English uses “to be”.' },
    {
      type: 'table',
      title: 'avoir — présent',
      head: ['Pronoun', 'Form', 'Example'],
      rows: [
        ['je', 'ai', 'J’ai deux frères.'], ['tu', 'as', 'Tu as faim ?'], ['il / elle / on', 'a', 'Elle a vingt-cinq ans.'],
        ['nous', 'avons', 'Nous avons une voiture.'], ['vous', 'avez', 'Vous avez des enfants ?'], ['ils / elles', 'ont', 'Ils ont un chien.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Where French uses avoir and English uses “to be”',
      items: [
        { fr: 'J’ai trente ans.', en: 'I am thirty years old.' },
        { fr: 'J’ai faim / soif.', en: 'I am hungry / thirsty.' },
        { fr: 'J’ai chaud / froid.', en: 'I am hot / cold.' },
        { fr: 'Tu as raison.', en: 'You are right.' },
        { fr: 'Il y a un problème.', en: 'There is a problem.' },
      ],
    },
    { type: 'mistake', wrong: 'Je suis 25 ans.', right: 'J’ai 25 ans.', why: 'Age uses avoir, not être.' },
    { type: 'tip', body: 'Don’t confuse a (he has — avoir) with à (to, in, at — preposition). In writing they differ only by an accent.' },
  ],
  questions: [
    mcq('J’___ deux frères.', 'ai', ['as', 'a', 'ont'], 'je → ai (j’ai).'),
    mcq('Tu ___ faim ?', 'as', ['ai', 'a', 'avez'], 'tu → as.'),
    mcq('Elle ___ vingt ans.', 'a', ['as', 'ai', 'ont'], 'elle → a.'),
    mcq('Nous ___ une voiture.', 'avons', ['avez', 'ont', 'a'], 'nous → avons.'),
    mcq('Vous ___ des enfants ?', 'avez', ['avons', 'ont', 'as'], 'vous → avez.'),
    mcq('Ils ___ un chien.', 'ont', ['a', 'avons', 'est'], 'ils → ont.'),
    mcq('How do you say “I am hungry”?', 'J’ai faim.', ['Je suis faim.', 'J’ai de faim.', 'Je faim.'], 'faim uses avoir.'),
    mcq('How do you say “She is 30 years old”?', 'Elle a trente ans.', ['Elle est trente ans.', 'Elle a trente.', 'Elle a ans trente.'], 'Age uses avoir.'),
    typed('Complete: Nous ___ une sœur.', 'avons', 'nous → avons.'),
    typed('Complete: Ils ___ deux enfants.', 'ont', 'ils → ont.'),
    order('Put the words in order: “I have two brothers.”', 'J’ai deux frères.', ['J’ai', 'deux', 'frères.'], 'Subject + avoir + number + noun.'),
    order('Put the words in order: “They have a car.”', 'Ils ont une voiture.', ['Ils', 'ont', 'une', 'voiture.'], 'ils + ont.'),
  ],
}

export const family: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To talk about your family you need the family words and possessive adjectives. Possessives agree with the NOUN POSSESSED (not with the owner): son frère can mean “his brother” or “her brother”.' },
    {
      type: 'phrases',
      title: 'Family',
      items: [
        { fr: 'le père / la mère', en: 'father / mother' },
        { fr: 'le frère / la sœur', en: 'brother / sister' },
        { fr: 'le fils / la fille', en: 'son / daughter' },
        { fr: 'le mari / la femme', en: 'husband / wife' },
        { fr: 'le grand-père / la grand-mère', en: 'grandfather / grandmother' },
        { fr: 'l’oncle / la tante', en: 'uncle / aunt' },
        { fr: 'le cousin / la cousine', en: 'cousin' },
        { fr: 'les parents / les enfants', en: 'parents (or relatives) / children' },
      ],
    },
    {
      type: 'table',
      title: 'Possessive adjectives',
      head: ['Owner', 'masculine', 'feminine', 'plural'],
      rows: [
        ['my', 'mon', 'ma', 'mes'], ['your (tu)', 'ton', 'ta', 'tes'], ['his / her', 'son', 'sa', 'ses'],
        ['our', 'notre', 'notre', 'nos'], ['your (vous)', 'votre', 'votre', 'vos'], ['their', 'leur', 'leur', 'leurs'],
      ],
    },
    { type: 'tip', body: 'Before a feminine noun that starts with a vowel sound, use mon / ton / son: mon amie (not ma amie), son école. It is about sound, not gender.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Ma mère s’appelle Claire.', en: 'My mother is called Claire.' },
        { fr: 'Son frère habite à Paris.', en: 'His / her brother lives in Paris.' },
        { fr: 'Leurs enfants sont grands.', en: 'Their children are tall/grown.' },
        { fr: 'Voici mes parents.', en: 'These are my parents.' },
      ],
    },
  ],
  questions: [
    mcq('___ mère s’appelle Claire. (my)', 'Ma', ['Mon', 'Mes', 'Sa'], 'mère is feminine → ma.'),
    mcq('___ père est médecin. (my)', 'Mon', ['Ma', 'Mes', 'Son'], 'père is masculine → mon.'),
    mcq('___ parents habitent à Lagos. (my)', 'Mes', ['Mon', 'Ma', 'Nos'], 'Plural → mes.'),
    mcq('___ amie est canadienne. (my — feminine noun starting with a vowel)', 'Mon', ['Ma', 'Mes', 'Sa'], 'mon before a vowel sound.'),
    mcq('Paul parle de ___ sœur. (his)', 'sa', ['son', 'ses', 'leur'], 'sœur is feminine → sa.'),
    mcq('Marie parle de ___ frère. (her)', 'son', ['sa', 'ses', 'leur'], 'frère is masculine → son, even though the owner is female.'),
    mcq('Nous aimons ___ maison. (our)', 'notre', ['nos', 'votre', 'leur'], 'One house → notre.'),
    mcq('Ils aiment ___ enfants. (their)', 'leurs', ['leur', 'ses', 'sa'], 'Plural noun → leurs.'),
    mcq('“La grand-mère” means…', 'the grandmother', ['the aunt', 'the mother-in-law', 'the cousin'], 'grand-mère = grandmother.'),
    typed('Type the French for “my sister”.', 'ma sœur', 'sœur is feminine → ma sœur.'),
    typed('Type the French for “my brother”.', 'mon frère', 'frère is masculine → mon frère.'),
    typed('Type the French for “their children”.', 'leurs enfants', 'Plural → leurs.'),
  ],
}

export const review: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Stage A1.1 review', body: 'This review mixes questions from every A1.1 lesson: sounds and spelling, greetings, pronouns, être, nationalities, numbers, dates, time, gender, articles, avoir and family. Take your time and read the explanation for every mistake. When you pass, your next step is the module assessment, then the A1.2 stage.' },
    { type: 'tip', body: 'If a topic keeps tripping you up, open its lesson from the curriculum map, re-read the notes, and then return to the review. Passed lessons always stay open.' },
  ],
  questions: [],
}
