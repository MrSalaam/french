import { mcq, order, typed, type LessonContentSeed } from '../types'

export const passive: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In the ACTIVE voice the subject does the action (Le Parlement a voté la loi). In the PASSIVE voice the subject RECEIVES the action (La loi a été votée par le Parlement). Use the passive when the doer is unknown, unimportant or obvious, or to put the focus on the result — typical of news and official texts.' },
    {
      type: 'table',
      head: ['Tense', 'Passive form', 'Example'],
      rows: [
        ['présent', 'est / sont + participle', 'Le pont est construit par une entreprise locale.'], ['passé composé', 'a / ont été + participle', 'La loi a été votée hier.'],
        ['imparfait', 'était / étaient + participle', 'La rue était fermée.'], ['futur', 'sera / seront + participle', 'Les résultats seront publiés demain.'],
        ['conditionnel', 'serait + participle', 'Le projet serait annulé.'], ['infinitive', 'être + participle', 'Il faut être informé.'],
      ],
    },
    { type: 'text', title: 'Agreement and the agent', body: 'The participle AGREES with the subject: Les lettres ont été envoyées. The agent is introduced by PAR (action: envoyé par la poste) or DE (feeling or state: aimé de tous, entouré d’amis). The agent can be dropped: La porte a été fermée.' },
    {
      type: 'phrases',
      title: 'Alternatives to the passive',
      items: [
        { fr: 'On a fermé la rue.', en: 'The street was closed. (on + active)' }, { fr: 'Le français se parle au Canada.', en: 'French is spoken in Canada. (pronominal)' },
        { fr: 'Ça ne se fait pas.', en: 'That is not done.' },
      ],
    },
    { type: 'mistake', wrong: 'Les lettres ont été envoyé.', right: 'Les lettres ont été envoyées.', why: 'The participle agrees with the passive subject (les lettres: feminine plural).' },
    { type: 'tip', body: 'Only verbs that take a direct object can become passive. You cannot say “Il est parlé à Marie” — use the active (On parle à Marie) or another construction.' },
  ],
  questions: [
    mcq('La loi ___ votée hier. (passive, passé composé)', 'a été', ['est', 'avait', 'a'], 'a été + participle.'),
    mcq('Les résultats ___ publiés demain. (passive, futur)', 'seront', ['sont', 'étaient', 'seraient'], 'futur: seront.'),
    mcq('La rue ___ fermée quand nous sommes passés. (passive, imparfait)', 'était', ['est', 'a été', 'sera'], 'imparfait.'),
    mcq('Les lettres ont été ___. (envoyer)', 'envoyées', ['envoyé', 'envoyés', 'envoyer'], 'agree with les lettres.'),
    mcq('Le pont est construit ___ une entreprise. (agent)', 'par', ['de', 'à', 'pour'], 'par introduces an action agent.'),
    mcq('Il est aimé ___ tous. (feeling)', 'de', ['par', 'à', 'pour'], 'de for feeling.'),
    mcq('Which sentence is passive?', 'La porte a été fermée.', ['Elle a fermé la porte.', 'La porte ferme.', 'Elle ferme la porte.'], 'a été fermée.'),
    mcq('Which is the active equivalent of “La loi a été votée par le Parlement”?', 'Le Parlement a voté la loi.', ['La loi vote le Parlement.', 'Le Parlement votera la loi.', 'On vote le Parlement.'], 'active voice.'),
    mcq('“Le français se parle au Canada” is…', 'a pronominal alternative to the passive', ['a passé composé', 'a reflexive meaning “speaks itself”', 'incorrect'], 'se + verb = passive sense.'),
    mcq('Listen. What will be published tomorrow?', 'The results', ['The law', 'The report', 'The newspaper'], 'les résultats.', { audio: 'Les résultats de l’enquête seront publiés demain matin.' }),
    typed('Write the passive participle with agreement: Les photos ont été ___. (prendre)', 'prises', 'agreement with les photos.'),
    typed('Write the passive auxiliary: La lettre ___ envoyée hier. (passé composé, 2 words: a …)', 'a été', 'a été + participle.'),
    order('Put the words in order: “The results will be published tomorrow.”', 'Les résultats seront publiés demain.', ['Les', 'résultats', 'seront', 'publiés', 'demain.'], 'futur passive.'),
  ],
}

export const reportedSpeech: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Reported (indirect) speech tells what someone said without quoting exactly. After a reporting verb in the PRESENT, tenses do not change. After a reporting verb in the PAST (a dit que…), tenses shift one step back.' },
    {
      type: 'table',
      title: 'Tense shifts after a past reporting verb',
      head: ['Direct speech', 'Reported speech'],
      rows: [
        ['« Je suis fatigué. » (présent)', 'Il a dit qu’il était fatigué. (imparfait)'], ['« J’ai fini. » (passé composé)', 'Il a dit qu’il avait fini. (plus-que-parfait)'],
        ['« Je viendrai. » (futur)', 'Il a dit qu’il viendrait. (conditionnel)'], ['« Je venais souvent. » (imparfait)', 'Il a dit qu’il venait souvent. (imparfait, no change)'],
      ],
    },
    {
      type: 'table',
      title: 'Time and place words',
      head: ['Direct', 'Reported (past)'],
      rows: [['aujourd’hui', 'ce jour-là'], ['hier', 'la veille'], ['demain', 'le lendemain'], ['maintenant', 'alors'], ['ici', 'là'], ['la semaine prochaine', 'la semaine suivante'], ['dans deux jours', 'deux jours plus tard']],
    },
    {
      type: 'table',
      title: 'Questions and orders',
      head: ['Direct', 'Reported'],
      rows: [
        ['« Tu viens ? »', 'Il demande si tu viens.'], ['« Qu’est-ce que tu fais ? »', 'Il demande ce que tu fais.'], ['« Où habites-tu ? »', 'Il demande où tu habites.'],
        ['« Parle plus fort ! »', 'Elle m’a dit de parler plus fort.'], ['« Ne partez pas ! »', 'Il nous a dit de ne pas partir.'],
      ],
    },
    { type: 'mistake', wrong: 'Il m’a demandé où est-ce que j’habite.', right: 'Il m’a demandé où j’habitais.', why: 'In reported questions the word order is subject + verb (no inversion, no est-ce que), and the tense shifts after a past verb.' },
  ],
  questions: [
    mcq('« Je suis fatigué. » → Il a dit qu’il ___ fatigué.', 'était', ['est', 'sera', 'a été'], 'présent → imparfait.'),
    mcq('« J’ai fini. » → Il a dit qu’il ___ fini.', 'avait', ['a', 'aura', 'avait eu'], 'passé composé → plus-que-parfait.'),
    mcq('« Je viendrai. » → Il a dit qu’il ___.', 'viendrait', ['viendra', 'viendrai', 'venait'], 'futur → conditionnel.'),
    mcq('« Demain, je pars. » → Elle a dit qu’elle partait ___.', 'le lendemain', ['demain', 'hier', 'la veille'], 'demain → le lendemain.'),
    mcq('« Hier, il pleuvait. » → Il a dit qu’il pleuvait ___.', 'la veille', ['hier', 'le lendemain', 'demain'], 'hier → la veille.'),
    mcq('« Tu viens ? » → Il demande ___ tu viens.', 'si', ['que', 'qui', 'ce que'], 'yes/no question → si.'),
    mcq('« Qu’est-ce que tu fais ? » → Il demande ___ tu fais.', 'ce que', ['qu’est-ce que', 'que', 'quoi'], 'qu’est-ce que → ce que.'),
    mcq('« Parle plus fort ! » → Elle m’a dit ___ parler plus fort.', 'de', ['que', 'à', 'si'], 'order → de + infinitive.'),
    mcq('« Ne partez pas ! » → Il nous a dit ___ partir.', 'de ne pas', ['ne pas de', 'de pas', 'que ne pas'], 'de ne pas + infinitive.'),
    mcq('Listen. What did she say?', 'She was tired', ['She is tired', 'She will be tired', 'She was not tired'], 'imparfait.', { audio: 'Elle m’a dit qu’elle était très fatiguée.' }),
    typed('Complete: Il a dit qu’il ___ (avoir, imparfait) faim.', 'avait', 'présent → imparfait.'),
    typed('Complete: Elle a demandé si je ___ (venir, imparfait) le lendemain.', 'venais', 'present → imparfait.'),
    order('Put the words in order: “He told me he was tired.”', 'Il m’a dit qu’il était fatigué.', ['Il', 'm’a', 'dit', 'qu’il', 'était', 'fatigué.'], 'reported speech.'),
  ],
}

export const mediaNews: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Media vocabulary lets you talk about how you get information and what you think of it — a frequent theme. Learn the main sources and the verbs and adjectives to evaluate them.' },
    {
      type: 'phrases',
      title: 'Media',
      items: [
        { fr: 'un journal / la presse écrite', en: 'a newspaper / the print press' }, { fr: 'un article / un titre / une rubrique', en: 'an article / a headline / a section' },
        { fr: 'un journaliste / un reporter', en: 'a journalist / a reporter' }, { fr: 'un bulletin de nouvelles (Canada) / les informations', en: 'a news bulletin / the news' },
        { fr: 'une émission / une chaîne', en: 'a programme / a channel' }, { fr: 'un reportage / une entrevue (Canada) / une interview', en: 'a report / an interview' },
        { fr: 'un sondage', en: 'a poll' }, { fr: 'un fait divers', en: 'a minor news story' },
      ],
    },
    {
      type: 'phrases',
      title: 'Evaluating information',
      items: [
        { fr: 'une source fiable / peu fiable', en: 'a reliable / unreliable source' }, { fr: 'de fausses nouvelles', en: 'fake news (Canada)' },
        { fr: 'vérifier une information', en: 'to check a piece of information' }, { fr: 'les réseaux sociaux', en: 'social media' },
        { fr: 's’informer', en: 'to keep oneself informed' }, { fr: 'Selon…, …', en: 'According to…, …' },
      ],
    },
    {
      type: 'phrases',
      title: 'Headlines (style)',
      items: [
        { fr: 'Hausse des loyers : les locataires inquiets', en: 'Rents rising: tenants worried (noun style, no verb)' },
        { fr: 'Le gouvernement annonce de nouvelles mesures', en: 'Government announces new measures (present for past events)' },
      ],
    },
    { type: 'tip', body: 'Headlines use the present to report past events and often omit verbs and articles. In your own writing, use full sentences with proper past tenses.' },
  ],
  questions: [
    mcq('“Un titre” in a newspaper is…', 'a headline', ['a title of nobility', 'a ticket', 'a subtitle only'], 'titre = headline/title.'),
    mcq('“Une rubrique” is…', 'a section (of a newspaper)', ['a rubric cube', 'an error', 'an advertisement'], 'rubrique = section.'),
    mcq('“Un sondage” is…', 'a poll', ['a survey of a river', 'a sounding', 'a sound'], 'sondage = poll.'),
    mcq('“Un fait divers” is…', 'a minor news item', ['a different fact', 'a scientific fact', 'a fashion article'], 'fait divers.'),
    mcq('“Une source fiable” is…', 'a reliable source', ['a fiery source', 'a foreign source', 'a fast source'], 'fiable = reliable.'),
    mcq('“Vérifier une information” means…', 'to check a piece of information', ['to verify a bank', 'to invent news', 'to publish news'], 'vérifier.'),
    mcq('“S’informer” means…', 'to keep oneself informed', ['to inform someone', 'to form an opinion', 'to leave'], 'pronominal.'),
    mcq('“Hausse des loyers” means…', 'a rise in rents', ['a fall in rents', 'a lease', 'rent control'], 'hausse = rise.'),
    mcq('“Selon…” introduces…', 'a source of information', ['a conclusion', 'a joke', 'a question'], 'selon = according to.'),
    mcq('Listen. What does the speaker do to check news?', 'Reads several sources', ['Believes the first source', 'Asks nobody', 'Never reads news'], 'plusieurs sources.', { audio: 'Pour m’informer, je lis plusieurs sources avant de croire une nouvelle.' }),
    typed('Type the French for “a journalist”.', ['un journaliste', 'une journaliste'], 'journaliste.'),
    typed('Type the French for “fake news” (Canadian French).', ['de fausses nouvelles', 'fausses nouvelles'], 'fausses nouvelles.'),
    order('Put the words in order: “According to the police, nobody was injured.”', 'Selon la police, personne n’a été blessé.', ['Selon', 'la', 'police,', 'personne', 'n’a', 'été', 'blessé.'], 'selon + source.'),
  ],
}

const ARTICLE =
  'Faut-il interdire les téléphones à l’école ?\nDepuis la rentrée, plusieurs écoles secondaires ont interdit l’usage des téléphones portables en classe. Les partisans de cette mesure soutiennent que les élèves sont plus attentifs et qu’ils communiquent davantage entre eux. Ils citent une étude selon laquelle les résultats scolaires auraient progressé de 6 %. Les opposants, eux, estiment qu’il serait préférable d’apprendre aux jeunes à utiliser leur téléphone de manière responsable, plutôt que de le leur retirer. Pour ma part, je pense que le meilleur compromis est d’autoriser les téléphones uniquement pour des activités pédagogiques, bien que cette solution demande plus de surveillance.'

export const articleReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'An opinion article has a structure you can learn to see: a QUESTION or thesis, arguments FOR, arguments AGAINST (often with a study or an example), and the writer’s own POSITION. In TCF reading, questions often ask for the main idea, an argument, or the author’s opinion. Do not confuse the arguments of others with the author’s opinion.' },
    { type: 'text', title: 'Article', body: ARTICLE },
    {
      type: 'phrases',
      title: 'Words that reveal the structure',
      items: [
        { fr: 'les partisans de… / les opposants', en: 'supporters of… / opponents' }, { fr: 'soutenir que / estimer que', en: 'to maintain that / to consider that' },
        { fr: 'Ils citent une étude selon laquelle…', en: 'They cite a study according to which…' }, { fr: 'plutôt que de…', en: 'rather than…' },
        { fr: 'Pour ma part, …', en: 'For my part, …' }, { fr: 'un compromis', en: 'a compromise' },
      ],
    },
    { type: 'tip', body: 'Mark who says what: “les partisans” (for), “les opposants” (against), “pour ma part” (the author). The author’s opinion is usually in the last paragraph, introduced by pour ma part / à mon avis / je pense que.' },
  ],
  questions: [
    mcq('What is the article about?', 'Banning phones at school', ['Homework', 'School lunches', 'Sports'], 'interdire les téléphones à l’école.', { context: ARTICLE }),
    mcq('What do supporters say?', 'Students are more attentive', ['Students are happier', 'Phones are expensive', 'Teachers prefer phones'], 'plus attentifs.', { context: ARTICLE }),
    mcq('What study do they cite?', 'Results improved by 6%', ['Results fell by 6%', 'Attendance rose by 6%', 'Costs fell by 6%'], 'progressé de 6 %.', { context: ARTICLE }),
    mcq('What do opponents prefer?', 'Teach responsible use', ['Ban all screens', 'Give out phones', 'Close schools'], 'utiliser de manière responsable.', { context: ARTICLE }),
    mcq('What is the AUTHOR’s opinion?', 'Allow phones only for educational activities', ['Ban phones completely', 'Allow phones always', 'He has no opinion'], 'pour ma part.', { context: ARTICLE }),
    mcq('What drawback does the author mention?', 'It needs more supervision', ['It costs more', 'It is illegal', 'Students dislike it'], 'plus de surveillance.', { context: ARTICLE }),
    mcq('“Les partisans” are…', 'supporters', ['opponents', 'journalists', 'students'], 'partisan = supporter.', { context: ARTICLE }),
    mcq('“Pour ma part” introduces…', 'the author’s opinion', ['an argument of the opponents', 'a statistic', 'a question'], 'for my part.', { context: ARTICLE }),
    mcq('“Bien que cette solution demande plus de surveillance” expresses…', 'a concession', ['a cause', 'a purpose', 'a time'], 'bien que = although.', { context: ARTICLE }),
    typed('Type the French for “a compromise”.', ['un compromis'], 'compromis.'),
    order('Put the words in order: “For my part, I think it is a good compromise.”', 'Pour ma part, je pense que c’est un bon compromis.', ['Pour', 'ma', 'part,', 'je', 'pense', 'que', 'c’est', 'un', 'bon', 'compromis.'], 'pour ma part.'),
  ],
}

export const socialIssues: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF speaking and writing tasks regularly ask for an opinion on a social topic. Build a small bank of vocabulary and one or two ideas for each of the major themes, so you never run out of things to say.' },
    {
      type: 'table',
      head: ['Theme', 'Useful vocabulary'],
      rows: [
        ['Immigration and integration', 'l’immigration (f.), un immigrant / un nouvel arrivant, l’intégration, la diversité, un permis de travail, la résidence permanente'],
        ['Work', 'le chômage, la pénurie de main-d’œuvre, le télétravail, la conciliation travail-famille, le salaire minimum'],
        ['Housing', 'la crise du logement, le coût de la vie, le loyer, un propriétaire, un locataire'],
        ['Health', 'le système de santé, une salle d’attente, un médecin de famille, l’assurance maladie'],
        ['Education', 'les frais de scolarité, l’éducation, l’apprentissage, la formation continue, l’école publique / privée'],
        ['Inequalities', 'la pauvreté, l’inégalité (f.), la discrimination, l’égalité des chances, l’accès à…'],
      ],
    },
    {
      type: 'phrases',
      title: 'Sentences you can reuse',
      items: [
        { fr: 'L’intégration passe par la langue et par le travail.', en: 'Integration comes through language and work.' },
        { fr: 'Le coût du logement est devenu un problème majeur.', en: 'The cost of housing has become a major problem.' },
        { fr: 'Il faudrait que le gouvernement investisse davantage dans la santé.', en: 'The government should invest more in health.' },
        { fr: 'Beaucoup de gens estiment que l’éducation devrait être plus accessible.', en: 'Many people think education should be more accessible.' },
      ],
    },
    { type: 'tip', body: 'Each theme needs: one fact, one consequence, one solution. Example (housing): les loyers augmentent → les familles ont du mal à se loger → il faut construire plus de logements abordables.' },
  ],
  questions: [
    mcq('“Un nouvel arrivant” is…', 'a newcomer', ['a new arrival of goods', 'a new employee only', 'a visitor'], 'nouvel arrivant.'),
    mcq('“La pénurie de main-d’œuvre” is…', 'a labour shortage', ['a labour union', 'a work holiday', 'a salary cut'], 'pénurie = shortage.'),
    mcq('“Le coût de la vie” is…', 'the cost of living', ['the cost of life insurance', 'the life of a cost', 'the price of death'], 'coût de la vie.'),
    mcq('“Le chômage” is…', 'unemployment', ['holiday', 'wages', 'retirement'], 'chômage.'),
    mcq('“La formation continue” is…', 'continuing education', ['a continuous form', 'a long form', 'a school year'], 'formation continue.'),
    mcq('“L’égalité des chances” is…', 'equal opportunity', ['equal wages', 'equality of games', 'luck'], 'égalité des chances.'),
    mcq('“Un logement abordable” is…', 'affordable housing', ['approachable housing', 'a bordering house', 'a boarding house'], 'abordable = affordable.'),
    mcq('“Il faudrait que le gouvernement investisse” uses…', 'the subjunctive after “il faudrait que”', ['the indicative', 'the imperative', 'the infinitive'], 'il faut(drait) que + subjunctive.'),
    mcq('Listen. What does the speaker say about housing?', 'It has become too expensive', ['It has become cheaper', 'It is easy to find', 'It is free'], 'trop cher.', { audio: 'Le logement est devenu trop cher pour beaucoup de familles, surtout dans les grandes villes.' }),
    typed('Type the French for “unemployment”.', ['le chômage', 'chômage'], 'chômage.'),
    typed('Type the French for “integration”.', ['l’intégration', 'intégration'], 'intégration.'),
    order('Put the words in order: “Integration comes through language.”', 'L’intégration passe par la langue.', ['L’intégration', 'passe', 'par', 'la', 'langue.'], 'passer par.'),
  ],
}
