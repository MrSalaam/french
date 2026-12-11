import { mcq, order, typed, type LessonContentSeed } from '../types'

export const relativesDont: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'You know qui (subject), que (direct object) and où (place/time). B1 adds DONT (replaces “de + noun”), prepositions + LEQUEL, and the nominal relatives CE QUI / CE QUE / CE DONT.' },
    {
      type: 'table',
      head: ['Pronoun', 'Replaces', 'Example'],
      rows: [
        ['dont', 'de + noun (verbs and adjectives that take de)', 'Le livre dont je parle est excellent. (parler de)'],
        ['dont', 'possession: whose', 'L’homme dont la fille est médecin habite ici.'], ['dont', 'a part of a group', 'Il y a dix étudiants, dont trois viennent d’Afrique.'],
        ['preposition + lequel / laquelle / lesquels / lesquelles', 'a thing after a preposition', 'La raison pour laquelle il part. Le crayon avec lequel j’écris.'],
        ['preposition + qui', 'a person after a preposition', 'La personne avec qui je travaille.'],
        ['à + lequel → auquel, à laquelle, auxquels, auxquelles', 'à + thing', 'Le projet auquel je participe.'],
      ],
    },
    {
      type: 'table',
      title: 'Ce qui, ce que, ce dont, ce à quoi (the thing that…)',
      head: ['Form', 'Function', 'Example'],
      rows: [
        ['ce qui', 'subject', 'Je ne comprends pas ce qui se passe.'], ['ce que / ce qu’', 'direct object', 'Dis-moi ce que tu veux.'],
        ['ce dont', 'de + …', 'Voilà ce dont j’ai besoin.'], ['ce à quoi', 'à + …', 'C’est ce à quoi je pense.'],
      ],
    },
    { type: 'text', title: 'Choosing dont', body: 'Ask: does the verb or adjective in the relative clause take DE? Parler de, avoir besoin de, avoir envie de, se souvenir de, s’occuper de, être content de → dont. If it takes another preposition → preposition + lequel/qui.' },
    { type: 'mistake', wrong: 'Le livre que je parle est excellent.', right: 'Le livre dont je parle est excellent.', why: 'parler de → dont, not que.' },
  ],
  questions: [
    mcq('Le livre ___ je parle est excellent.', 'dont', ['que', 'qui', 'où'], 'parler de.'),
    mcq('L’outil ___ j’ai besoin est dans le garage.', 'dont', ['que', 'lequel', 'qui'], 'avoir besoin de.'),
    mcq('L’homme ___ la fille est médecin habite ici.', 'dont', ['que', 'qui', 'où'], 'dont = whose.'),
    mcq('Il y a dix étudiants, ___ trois viennent d’Afrique.', 'dont', ['que', 'qui', 'où'], 'part of a group.'),
    mcq('La raison pour ___ il part est simple.', 'laquelle', ['lequel', 'dont', 'laquelles'], 'raison is feminine.'),
    mcq('Le crayon avec ___ j’écris est cassé.', 'lequel', ['laquelle', 'dont', 'lesquels'], 'crayon is masculine.'),
    mcq('Le projet ___ je participe est important.', 'auquel', ['dont', 'que', 'lequel'], 'participer à → auquel.'),
    mcq('La personne avec ___ je travaille est gentille.', 'qui', ['dont', 'que', 'où'], 'person after a preposition → qui.'),
    mcq('Je ne comprends pas ___ se passe.', 'ce qui', ['ce que', 'ce dont', 'dont'], 'subject → ce qui.'),
    mcq('Dis-moi ___ tu veux.', 'ce que', ['ce qui', 'ce dont', 'qui'], 'direct object → ce que.'),
    mcq('Voilà ___ j’ai besoin.', 'ce dont', ['ce que', 'ce qui', 'ce à quoi'], 'avoir besoin de → ce dont.'),
    typed('Complete: Le film ___ tout le monde parle est canadien.', 'dont', 'parler de → dont.'),
    typed('Complete: Je me souviens de la ville ___ j’ai grandi. (où / dont)', 'où', 'place → où.'),
    order('Put the words in order: “The book I am talking about is excellent.”', 'Le livre dont je parle est excellent.', ['Le', 'livre', 'dont', 'je', 'parle', 'est', 'excellent.'], 'dont + subject + verb.'),
  ],
}

export const pronounsAdvanced: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'When two object pronouns appear together, there is a fixed order. And a family of indefinite words (chaque, chacun, plusieurs, certains, tout…) helps you generalise. Both are common in B1 reading and writing.' },
    {
      type: 'table',
      title: 'Order of two object pronouns',
      head: ['1st', '2nd', '3rd', 'Example'],
      rows: [
        ['me, te, nous, vous', 'le, la, les', '', 'Il me le donne. Je te les ai envoyés.'], ['le, la, les', 'lui, leur', '', 'Je le lui donne. Il la leur a montrée.'],
        ['me, te, nous, vous / lui, leur', 'y', 'en', 'Il m’en a parlé. Je t’y emmène. Il y en a trois.'],
      ],
    },
    { type: 'text', title: 'Imperative', body: 'Affirmative: verb-pronoun-pronoun with hyphens: Donne-le-moi ! Donnez-m’en ! (moi → m’ before en). Negative: pronouns before the verb: Ne me le donne pas ! Ne m’en parle pas !' },
    {
      type: 'table',
      title: 'Indefinites',
      head: ['Word', 'Meaning', 'Example'],
      rows: [
        ['chaque', 'each (before a noun)', 'Chaque élève a un livre.'], ['chacun / chacune', 'each one', 'Chacun a son avis.'],
        ['plusieurs', 'several', 'Plusieurs personnes sont venues.'], ['quelques / quelques-uns', 'a few / a few of them', 'J’ai quelques amis. Quelques-uns sont venus.'],
        ['certains / certaines', 'some people / certain', 'Certains pensent que…'], ['tout / toute / tous / toutes', 'all, every', 'Tous les étudiants sont là. Elle a tout compris.'],
        ['aucun(e) … ne', 'no, none', 'Aucun élève n’est absent.'], ['n’importe quel(le) / quoi / qui', 'any, whatever, anyone', 'Tu peux venir n’importe quand.'],
      ],
    },
    { type: 'mistake', wrong: 'Il le me donne.', right: 'Il me le donne.', why: 'me/te/nous/vous come BEFORE le/la/les.' },
  ],
  questions: [
    mcq('Il ___ donne. (it to me)', 'me le', ['le me', 'moi le', 'me lui'], 'me before le.'),
    mcq('Je ___ donne. (it to him)', 'le lui', ['lui le', 'le leur', 'lui l’'], 'le before lui.'),
    mcq('Il ___ a parlé. (to me about it)', 'm’en', ['en m’', 'me en', 'moi en'], 'me/m’ before en.'),
    mcq('Il ___ a trois livres. (there are)', 'y en', ['en y', 'y le', 'l’y'], 'y before en.'),
    mcq('Il la ___ a montrée. (to them)', 'leur', ['lui', 'les', 'leurs'], 'la before leur.'),
    mcq('Imperative: “Give it to me!” →', 'Donne-le-moi !', ['Donne-moi-le !', 'Le donne-moi !', 'Donne-me-le !'], 'verb-le-moi.'),
    mcq('Imperative: “Don’t give it to me!” →', 'Ne me le donne pas !', ['Ne donne-le-moi pas !', 'Ne le me donne pas !', 'Ne donne pas me le !'], 'negative: pronouns before.'),
    mcq('___ élève a un livre. (each)', 'Chaque', ['Chacun', 'Plusieurs', 'Tous'], 'chaque + noun.'),
    mcq('___ a son avis. (each person)', 'Chacun', ['Chaque', 'Plusieurs', 'Aucun'], 'chacun = each one.'),
    mcq('___ élève n’est absent. (no)', 'Aucun', ['Aucune', 'Chaque', 'Certains'], 'aucun + ne.'),
    mcq('“Certains pensent que…” means…', 'Some people think that…', ['Certain people are sure that…', 'Nobody thinks that…', 'Everyone thinks that…'], 'certains = some.'),
    typed('Complete: Elle a tout ___. (comprendre, participle)', 'compris', 'tout + participle: elle a tout compris.'),
    order('Put the words in order: “He gave it to me.”', 'Il me l’a donné.', ['Il', 'me', 'l’a', 'donné.'], 'me before l’.'),
  ],
}

export const connectors: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'B1 writing and speaking are judged heavily on how well ideas are linked. Learn connectors in families, and note which ones need the SUBJUNCTIVE (bien que, quoique, pour que, avant que) and which the INDICATIVE (même si, alors que, puisque, si bien que).' },
    {
      type: 'table',
      head: ['Function', 'Connectors', 'Example'],
      rows: [
        ['Opposition', 'mais, pourtant, cependant, toutefois, en revanche, par contre, au contraire, alors que, tandis que', 'Il est riche, pourtant il est malheureux. Elle aime la ville, alors que lui préfère la campagne.'],
        ['Concession', 'bien que / quoique + subjunctive; malgré + noun; même si + indicative; certes… mais', 'Bien qu’il pleuve, nous sortons. Malgré la pluie, nous sortons. Même s’il pleut, nous sortons.'],
        ['Cause', 'parce que, car, puisque, comme, en effet', 'Comme il pleuvait, nous sommes restés. Puisque tu es là, aide-moi.'],
        ['Consequence', 'donc, alors, c’est pourquoi, par conséquent, si bien que + indicative, tellement… que', 'Il pleuvait si bien que nous sommes restés. Il est tellement fatigué qu’il dort.'],
        ['Addition', 'de plus, en outre, par ailleurs, aussi', 'De plus, c’est gratuit.'], ['Conclusion', 'en conclusion, en résumé, finalement, au final', 'En conclusion, je suis pour.'],
      ],
    },
    { type: 'mistake', wrong: 'Même s’il pleuvra, nous sortirons.', right: 'Même s’il pleut, nous sortirons.', why: 'même si + present (like si), never the future or the conditional.' },
    { type: 'text', title: 'Malgré vs bien que', body: 'Malgré + NOUN (malgré la pluie). Bien que + CLAUSE with the subjunctive (bien qu’il pleuve). Both mean “despite / although”.' },
    { type: 'tip', body: 'Do not overuse “mais”. In a TCF text, show variety: certes… mais, cependant, pourtant, en revanche.' },
  ],
  questions: [
    mcq('Bien qu’il ___, nous sortons. (pleuvoir)', 'pleuve', ['pleut', 'pleuvra', 'pleuvait'], 'bien que + subjunctive.'),
    mcq('___ la pluie, nous sortons.', 'Malgré', ['Bien que', 'Même si', 'Parce que'], 'malgré + noun.'),
    mcq('Même s’il ___, nous sortirons. (pleuvoir)', 'pleut', ['pleuve', 'pleuvra', 'pleuvrait'], 'même si + present.'),
    mcq('Elle aime la ville, ___ lui préfère la campagne.', 'alors que', ['parce que', 'donc', 'pour que'], 'contrast.'),
    mcq('Il pleuvait, ___ nous sommes restés. (consequence)', 'si bien que', ['bien que', 'parce que', 'malgré'], 'si bien que + indicative.'),
    mcq('___ tu es là, aide-moi. (known cause)', 'Puisque', ['Bien que', 'Pour que', 'Même si'], 'puisque = since (known).'),
    mcq('Which connector expresses contrast?', 'en revanche', ['de plus', 'par conséquent', 'finalement'], 'on the other hand.'),
    mcq('Which connector expresses addition?', 'de plus', ['pourtant', 'cependant', 'alors que'], 'moreover.'),
    mcq('Which connector introduces a conclusion?', 'en conclusion', ['en effet', 'toutefois', 'tandis que'], 'conclusion.'),
    mcq('Which takes the SUBJUNCTIVE?', 'quoique', ['même si', 'puisque', 'alors que'], 'quoique + subjunctive.'),
    typed('Complete: ___ il soit fatigué, il travaille. (although)', ['bien qu’', 'bien que'], 'bien que + subjunctive: bien qu’il soit.'),
    typed('Type the French for “however / nevertheless” (one word)', ['cependant', 'toutefois', 'pourtant'], 'cependant / toutefois / pourtant.'),
    order('Put the words in order: “Despite the rain, we went out.”', 'Malgré la pluie, nous sommes sortis.', ['Malgré', 'la', 'pluie,', 'nous', 'sommes', 'sortis.'], 'malgré + noun.'),
  ],
}

export const adviceRelationships: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'B1 speaking goes beyond describing: you give advice, make reproaches, warn, reassure and promise. Each function has typical structures.' },
    {
      type: 'table',
      head: ['Function', 'Structures', 'Example'],
      rows: [
        ['Advice', 'tu devrais + inf., à ta place + conditional, il vaut mieux que + subj., je te conseille de + inf.', 'Tu devrais parler à ton patron. Il vaut mieux que tu partes.'],
        ['Reproach', 'tu aurais dû + inf., tu n’aurais pas dû, pourquoi n’as-tu pas… ?', 'Tu aurais dû m’appeler.'],
        ['Warning', 'attention à…, tu risques de + inf., fais attention', 'Tu risques de rater ton train.'],
        ['Promise', 'je te promets que + futur, je m’engage à + inf.', 'Je te promets que je serai à l’heure.'],
        ['Reassurance', 'ne t’inquiète pas, ça va aller, tout se passera bien', 'Ne t’inquiète pas, ça va aller.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Relationships',
      items: [
        { fr: 's’entendre bien / mal avec', en: 'to get along well / badly with' }, { fr: 'se disputer / se réconcilier', en: 'to argue / to make up' },
        { fr: 'faire confiance à / compter sur', en: 'to trust / to count on' }, { fr: 'un malentendu', en: 'a misunderstanding' },
        { fr: 'rendre service à', en: 'to do a favour for' }, { fr: 'avoir un bon / un mauvais caractère', en: 'to have a good / bad temperament' },
      ],
    },
    { type: 'tip', body: 'To give advice politely, use the conditional or “à ta place, je…”. To reproach without attacking, soften: “Tu aurais peut-être dû…”. Speaking practice with recording and feedback arrives in the speaking lab; for now, say each structure aloud.' },
  ],
  questions: [
    mcq('Which sentence gives ADVICE?', 'Tu devrais parler à ton patron.', ['Tu as parlé à ton patron.', 'Tu parlais à ton patron.', 'Tu parles à ton patron.'], 'devrais.'),
    mcq('Which sentence is a REPROACH?', 'Tu aurais dû m’appeler.', ['Tu peux m’appeler.', 'Tu m’appelleras.', 'Appelle-moi.'], 'aurais dû.'),
    mcq('Which sentence is a WARNING?', 'Tu risques de rater ton train.', ['Tu as raté ton train.', 'Tu rates ton train hier.', 'Ton train est parti.'], 'risquer de.'),
    mcq('Which sentence is a PROMISE?', 'Je te promets que je serai à l’heure.', ['Je serais à l’heure peut-être.', 'J’étais à l’heure.', 'Sois à l’heure.'], 'promettre que + futur.'),
    mcq('Il vaut mieux que tu ___. (partir)', 'partes', ['pars', 'partiras', 'partais'], 'il vaut mieux que + subjunctive.'),
    mcq('Je te conseille ___ patient. (être)', 'd’être', ['que je sois', 'à être', 'être de'], 'conseiller de + infinitive.'),
    mcq('“Se réconcilier” means…', 'to make up', ['to argue', 'to reconcile accounts', 'to meet'], 'réconcilier.'),
    mcq('“Un malentendu” is…', 'a misunderstanding', ['a bad hearing', 'an accident', 'a rumour'], 'malentendu.'),
    mcq('“Faire confiance à quelqu’un” means…', 'to trust someone', ['to make someone confident', 'to confide in a secret', 'to be proud of someone'], 'faire confiance à.'),
    mcq('Listen. What is the speaker doing?', 'Giving advice', ['Making a reproach', 'Making a promise', 'Complaining'], 'tu devrais.', { audio: 'À ta place, je lui parlerais directement : tu devrais lui expliquer ce qui s’est passé.' }),
    typed('Complete: Tu ___ dû m’appeler. (aurais / avais)', 'aurais', 'tu aurais dû.'),
    typed('Type the French for “Don’t worry.” (Ne t’…)', ['ne t’inquiète pas'], 's’inquiéter.'),
    order('Put the words in order: “I promise you I will be on time.”', 'Je te promets que je serai à l’heure.', ['Je', 'te', 'promets', 'que', 'je', 'serai', 'à', 'l’heure.'], 'promettre que + futur.'),
  ],
}

const ARGUMENT =
  'Faut-il augmenter le prix de l’essence pour protéger l’environnement ?\n\nL’augmentation du prix de l’essence est souvent présentée comme une solution écologique. Pourtant, cette mesure suscite un vif débat.\nD’une part, elle peut inciter les gens à prendre les transports en commun ou à choisir des voitures moins polluantes. Par exemple, dans plusieurs villes, la hausse des prix a été suivie d’une baisse de la circulation.\nD’autre part, elle pénalise surtout les ménages modestes, qui n’ont parfois pas d’autre moyen de se déplacer. Bien que les transports en commun se développent, ils restent insuffisants dans les zones rurales.\nÀ mon avis, il faudrait que cette mesure soit accompagnée d’aides pour les familles à faible revenu. En conclusion, augmenter l’essence n’est efficace que si des alternatives réelles existent.'

export const writeArgument: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF writing task 3 asks you to present and defend a point of view in a structured text. A reliable structure: introduction (topic + question + your plan) → development (two or three arguments, each with an example) → counter-argument (concession) → conclusion (your position). Check the exact word range in the official instructions before the exam.' },
    { type: 'text', title: 'Model argumentative text', body: ARGUMENT },
    {
      type: 'table',
      title: 'Structure and language',
      head: ['Part', 'Purpose', 'Language'],
      rows: [
        ['Introduction', 'topic, problem, position/plan', 'On entend souvent dire que… / La question est de savoir si…'],
        ['Argument 1', 'idea + example', 'D’une part, … Par exemple, …'], ['Argument 2 / counter-argument', 'other side or limit', 'D’autre part, … Bien que… / Cependant, …'],
        ['Conclusion', 'your position + recommendation', 'À mon avis, … En conclusion, …'],
      ],
    },
    { type: 'tip', body: 'Checklist: clear thesis ✔ two arguments with examples ✔ a concession ✔ varied connectors ✔ subjunctive after bien que / il faudrait que ✔ no repetition of the same connector ✔ conclusion ✔ word count in range ✔. Marked writing arrives in the writing lab; for now, have a teacher check your drafts.' },
  ],
  questions: [
    mcq('What is the question of the text?', 'Whether to raise the price of petrol', ['Whether to ban cars', 'Whether to build roads', 'Whether to lower taxes'], 'augmenter le prix de l’essence.', { context: ARGUMENT }),
    mcq('What is the first argument FOR?', 'It encourages public transport and cleaner cars', ['It raises money for schools', 'It is popular', 'It is easy to do'], 'inciter les gens.', { context: ARGUMENT }),
    mcq('What example is given?', 'Traffic fell after a price rise in several cities', ['Prices fell', 'Cars were banned', 'A new metro opened'], 'baisse de la circulation.', { context: ARGUMENT }),
    mcq('What is the main argument AGAINST?', 'It penalises low-income households', ['It pollutes more', 'It is too cheap', 'It is illegal'], 'ménages modestes.', { context: ARGUMENT }),
    mcq('What does the author recommend?', 'Pair the measure with aid for low-income families', ['Remove the measure', 'Triple the price', 'Do nothing'], 'aides pour les familles.', { context: ARGUMENT }),
    mcq('Which phrase introduces the concession?', 'Bien que les transports en commun se développent…', ['Par exemple…', 'En conclusion…', 'D’une part…'], 'bien que.', { context: ARGUMENT }),
    mcq('After “bien que” the verb must be subjunctive. Why does “se développent” look like the present?', 'Bien que requires the subjunctive (here the forms coincide)', ['It is an error', 'It is the imperative', 'It is the future'], 'bien que + subjunctive.', { context: 'Bien que les transports en commun se développent, ils restent insuffisants.' }),
    mcq('“Il faudrait que cette mesure soit accompagnée” uses…', 'the subjunctive (soit)', ['the indicative', 'the imperative', 'the conditional'], 'il faudrait que + subjunctive.', { context: ARGUMENT }),
    mcq('Which part of the text is the conclusion?', 'The last sentence', ['The first sentence', 'The example', 'The title'], 'En conclusion.', { context: ARGUMENT }),
    typed('Type the French for “in conclusion”.', ['en conclusion'], 'en conclusion.'),
    typed('Type the French for “for example”.', ['par exemple'], 'par exemple.'),
    order('Put the words in order: “On the other hand, it penalises low-income households.”', 'D’autre part, elle pénalise les ménages modestes.', ['D’autre', 'part,', 'elle', 'pénalise', 'les', 'ménages', 'modestes.'], 'd’autre part.'),
    order('Put the words in order: “In my opinion, we need alternatives.”', 'À mon avis, il faut des alternatives.', ['À', 'mon', 'avis,', 'il', 'faut', 'des', 'alternatives.'], 'à mon avis.'),
  ],
}

export const review1: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Stage B1 review', body: 'This review mixes questions from every B1 lesson: the plus-que-parfait, participle agreement, narrative sequencing, the subjunctive (forms, uses and nuance), pros and cons, registers and formal letters, hypotheses and regrets, the passive, reported speech, media and social issues, dont and lequel, double pronouns, connectors, advice, and argumentative writing. When you pass, take the module assessment and then the stage exam to open Stage B2 — the stage that targets NCLC 7.' },
    { type: 'tip', body: 'If a topic keeps tripping you up, re-open that lesson from the curriculum map. Passed lessons always stay open.' },
  ],
  questions: [],
}
