import { mcq, order, typed, type LessonContentSeed } from '../types'

export const comparatives: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To compare, French uses PLUS (more), MOINS (less) and AUSSI (as) with an adjective or adverb, followed by QUE. With nouns use plus de / moins de / autant de; with verbs use plus que / moins que / autant que.' },
    {
      type: 'table',
      head: ['Type', 'Pattern', 'Example'],
      rows: [
        ['Adjective / adverb', 'plus / moins / aussi + adj + que', 'Montréal est plus grand que Québec. Il court aussi vite que moi.'],
        ['Noun', 'plus de / moins de / autant de + noun + que', 'J’ai plus de livres que toi. Elle a autant d’amis que lui.'],
        ['Verb', 'verb + plus / moins / autant que', 'Il travaille plus que moi.'],
      ],
    },
    {
      type: 'table',
      title: 'Irregular comparatives',
      head: ['Basic', 'Comparative', 'Example'],
      rows: [['bon(ne)(s)', 'meilleur(e)(s)', 'Ce café est meilleur que l’autre.'], ['bien (adverb)', 'mieux', 'Elle chante mieux que moi.'], ['mauvais', 'plus mauvais / pire (abstract)', 'Ce film est pire que le premier.']],
    },
    {
      type: 'table',
      title: 'Superlatives (the most / the best)',
      head: ['Pattern', 'Example'],
      rows: [
        ['le / la / les + plus / moins + adj', 'C’est la plus grande ville du Canada.'], ['le / la / les + meilleur(e)(s)', 'C’est le meilleur restaurant de la ville.'],
        ['le + plus / moins + adverb; le mieux', 'C’est lui qui parle le mieux.'],
      ],
    },
    { type: 'mistake', wrong: 'Ce café est plus bon que l’autre.', right: 'Ce café est meilleur que l’autre.', why: 'bon has an irregular comparative: meilleur (never plus bon).' },
    { type: 'tip', body: 'Que becomes qu’ before a vowel (plus grand qu’elle). In the superlative, “de” translates “in/of”: le plus grand du monde, la plus belle de la classe.' },
  ],
  questions: [
    mcq('Montréal est ___ grand ___ Québec.', 'plus … que', ['plus … de', 'aussi … de', 'plus … comme'], 'plus + adj + que.'),
    mcq('Il court ___ vite ___ moi. (as fast as)', 'aussi … que', ['plus … que', 'autant … que', 'aussi … de'], 'aussi + adv + que.'),
    mcq('J’ai ___ livres que toi. (more books)', 'plus de', ['plus des', 'plus', 'plus que'], 'plus de + noun.'),
    mcq('Elle a ___ amis que lui. (as many)', 'autant d’', ['aussi d’', 'autant', 'tant de'], 'autant de.'),
    mcq('Il travaille ___ que moi. (more)', 'plus', ['plus de', 'meilleur', 'aussi'], 'verb + plus que.'),
    mcq('Ce café est ___ que l’autre. (better)', 'meilleur', ['plus bon', 'mieux', 'plus meilleur'], 'bon → meilleur.'),
    mcq('Elle chante ___ que moi. (better)', 'mieux', ['meilleur', 'plus bien', 'plus bon'], 'bien → mieux.'),
    mcq('C’est ___ ville du Canada. (the biggest)', 'la plus grande', ['le plus grand', 'plus grande', 'la grande plus'], 'feminine superlative.'),
    mcq('C’est ___ restaurant de la ville. (the best)', 'le meilleur', ['la meilleure', 'le plus bon', 'le mieux'], 'masculine noun.'),
    mcq('Which is correct?', 'Il est plus grand qu’elle.', ['Il est plus grand que elle.', 'Il est plus grand de elle.', 'Il est plus grand elle.'], 'que → qu’ before a vowel.'),
    typed('Complete: Marie est ___ grande que Paul. (taller)', 'plus', 'plus + adj + que.'),
    typed('Complete: C’est le ___ film de l’année. (best)', 'meilleur', 'meilleur.'),
    order('Put the words in order: “She sings better than me.”', 'Elle chante mieux que moi.', ['Elle', 'chante', 'mieux', 'que', 'moi.'], 'bien → mieux.'),
  ],
}

export const opinions: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF speaking task 3 asks you to give your point of view and defend it. At this level, a clear opinion + one or two reasons + an example is already a strong answer. Practise simple, correct structures.' },
    {
      type: 'phrases',
      title: 'Giving an opinion',
      items: [
        { fr: 'Je pense que… / Je crois que…', en: 'I think that… / I believe that…' }, { fr: 'À mon avis, … / Selon moi, …', en: 'In my opinion, … / According to me, …' },
        { fr: 'Je trouve que… (c’est important)', en: 'I find that… (it is important)' }, { fr: 'Pour moi, …', en: 'For me, …' },
      ],
    },
    {
      type: 'phrases',
      title: 'Agreeing and disagreeing',
      items: [
        { fr: 'Je suis d’accord. / Tu as raison.', en: 'I agree. / You are right.' }, { fr: 'Je ne suis pas d’accord. / Tu as tort.', en: 'I disagree. / You are wrong.' },
        { fr: 'Je suis pour / contre.', en: 'I am for / against.' }, { fr: 'Ce n’est pas faux, mais…', en: 'That is not wrong, but…' },
      ],
    },
    {
      type: 'phrases',
      title: 'Giving reasons and examples',
      items: [
        { fr: 'parce que / car', en: 'because' }, { fr: 'Par exemple, …', en: 'For example, …' }, { fr: 'D’abord… ensuite… enfin…', en: 'First… then… finally…' },
        { fr: 'C’est pour cette raison que…', en: 'That is why…' }, { fr: 'Je préfère A à B / J’aime mieux A que B.', en: 'I prefer A to B.' },
      ],
    },
    { type: 'text', title: 'A model answer', body: 'À mon avis, les transports en commun sont meilleurs que la voiture en ville. D’abord, ils coûtent moins cher. Ensuite, ils polluent moins. Par exemple, avec ma carte de métro, je me déplace partout sans payer le stationnement. C’est pour cette raison que je préfère le métro.' },
    { type: 'tip', body: 'After “je pense que” use the indicative: Je pense que c’est une bonne idée. (After “je ne pense pas que” the verb changes mood — a B1 point.) Speaking practice with recording and feedback comes in the speaking lab; for now, say your answer aloud.' },
  ],
  questions: [
    mcq('Which phrase gives an opinion?', 'À mon avis, c’est une bonne idée.', ['Il y a une bonne idée.', 'J’ai une bonne idée hier.', 'C’est idée bonne.'], 'à mon avis.'),
    mcq('“Je ne suis pas d’accord” means…', 'I disagree.', ['I agree.', 'I am not ready.', 'I am not here.'], 'être d’accord.'),
    mcq('“Tu as raison” means…', 'You are right.', ['You are reasonable only.', 'You have a reason.', 'You are late.'], 'avoir raison.'),
    mcq('“Tu as tort” means…', 'You are wrong.', ['You are right.', 'You are sorry.', 'You are tired.'], 'avoir tort.'),
    mcq('“Je suis contre” means…', 'I am against it.', ['I am for it.', 'I am next to it.', 'I am with it.'], 'contre = against.'),
    mcq('“Par exemple” introduces…', 'an example', ['a conclusion', 'a question', 'a refusal'], 'par exemple.'),
    mcq('“Je préfère le thé au café” means…', 'I prefer tea to coffee.', ['I prefer coffee to tea.', 'I like tea and coffee equally.', 'I never drink tea.'], 'préférer A à B.'),
    mcq('Which structure follows “je pense que” at this level?', 'the indicative', ['the infinitive', 'the imperative', 'the passive'], 'je pense que + indicatif.'),
    mcq('According to the model, why does the speaker prefer the metro?', 'It costs less and pollutes less', ['It is faster only', 'It is warmer', 'It is quieter only'], 'moins cher, moins polluant.', { context: 'À mon avis, les transports en commun sont meilleurs que la voiture en ville. D’abord, ils coûtent moins cher. Ensuite, ils polluent moins.' }),
    mcq('Listen. What does the speaker think?', 'The city needs more bike paths', ['The city has too many cars', 'The bus is expensive', 'Nobody uses bikes'], 'plus de pistes cyclables.', { audio: 'Je pense que la ville a besoin de plus de pistes cyclables, parce que beaucoup de gens veulent faire du vélo.' }),
    typed('Type the French for “In my opinion”.', ['à mon avis'], 'à mon avis.'),
    typed('Type the French for “I agree.” (Je suis …)', ['je suis d’accord'], 'être d’accord.'),
    order('Put the words in order: “I think that it is a good idea.”', 'Je pense que c’est une bonne idée.', ['Je', 'pense', 'que', 'c’est', 'une', 'bonne', 'idée.'], 'je pense que + indicative.'),
    order('Put the words in order: “First, it costs less.”', 'D’abord, ça coûte moins cher.', ['D’abord,', 'ça', 'coûte', 'moins', 'cher.'], 'moins cher.'),
  ],
}

export const adverbsMent: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Adverbs modify verbs, adjectives and other adverbs. Many are formed from an adjective by adding -MENT to the FEMININE form: lent → lente → lentement. Learn the exceptions and where to put them.' },
    {
      type: 'table',
      title: 'Formation',
      head: ['Adjective', 'Adverb', 'Rule'],
      rows: [
        ['lent / lente', 'lentement', 'feminine + -ment'], ['heureux / heureuse', 'heureusement', 'feminine + -ment'], ['poli(e)', 'poliment', 'ends in a vowel → masculine + -ment'],
        ['vrai(e)', 'vraiment', 'ends in a vowel → masculine + -ment'], ['évident', 'évidemment', '-ent → -emment'], ['constant', 'constamment', '-ant → -amment'],
        ['bon', 'bien', 'irregular'], ['mauvais', 'mal', 'irregular'], ['rapide', 'rapidement', 'feminine = masculine + -ment'],
      ],
    },
    {
      type: 'table',
      title: 'Position',
      head: ['Case', 'Rule', 'Example'],
      rows: [
        ['Simple tense', 'right after the verb', 'Il parle lentement.'], ['Passé composé, short common adverbs', 'between auxiliary and participle', 'Elle a bien dormi. J’ai beaucoup mangé.'],
        ['Passé composé, longer adverbs / time / place', 'after the participle', 'Il a parlé lentement. Il est arrivé hier.'], ['Modifying an adjective', 'before the adjective', 'Elle est très contente. C’est assez difficile.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Quantity and frequency',
      items: [
        { fr: 'très / assez / trop / peu / beaucoup', en: 'very / quite or enough / too / little / a lot' }, { fr: 'toujours / souvent / parfois / rarement / jamais', en: 'always / often / sometimes / rarely / never' },
        { fr: 'tout de suite / bientôt / déjà / encore', en: 'immediately / soon / already / still, again' },
      ],
    },
    { type: 'mistake', wrong: 'Il parle bonnement français.', right: 'Il parle bien français.', why: 'The adverb of bon is bien (irregular), not “bonnement”.' },
  ],
  questions: [
    mcq('The adverb of “lent” is…', 'lentement', ['lentment', 'lentemment', 'lentement-e'], 'lente + ment.'),
    mcq('The adverb of “heureux” is…', 'heureusement', ['heureuxment', 'heureusment', 'heureux'], 'heureuse + ment.'),
    mcq('The adverb of “vrai” is…', 'vraiment', ['vraiement', 'vraie-ment', 'vraiment-e'], 'vrai + ment.'),
    mcq('The adverb of “évident” is…', 'évidemment', ['évidentement', 'évidement', 'évidant'], '-ent → -emment.'),
    mcq('The adverb of “constant” is…', 'constamment', ['constantement', 'constament', 'constammant'], '-ant → -amment.'),
    mcq('The adverb of “bon” is…', 'bien', ['bonnement', 'bonment', 'beau'], 'irregular.'),
    mcq('The adverb of “mauvais” is…', 'mal', ['mauvaisement', 'mauvement', 'mauval'], 'irregular.'),
    mcq('Which sentence places the adverb correctly in “She slept well”?', 'Elle a bien dormi.', ['Elle a dormi bien.', 'Elle bien a dormi.', 'Bien elle a dormi.'], 'short adverb between aux and participle.'),
    mcq('Which sentence places the time adverb correctly in “He arrived yesterday”?', 'Il est arrivé hier.', ['Il est hier arrivé.', 'Il hier est arrivé.', 'Hier il arrivé est.'], 'time adverbs after the participle.'),
    mcq('“Elle est très contente” — where is “très”?', 'before the adjective', ['after the adjective', 'before the verb', 'at the end'], 'très + adjective.'),
    typed('Write the adverb of “poli”.', 'poliment', 'ends in a vowel → masculine + ment.'),
    typed('Write the adverb of “rapide”.', 'rapidement', 'rapide + ment.'),
    order('Put the words in order: “He speaks slowly.”', 'Il parle lentement.', ['Il', 'parle', 'lentement.'], 'verb + adverb.'),
  ],
}

export const cultureLeisure: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Culture and leisure are favourite exam topics: talk about films you saw, music you like, events in your city. You need the names of cultural activities and the language of simple reviews.' },
    {
      type: 'phrases',
      title: 'Arts and entertainment',
      items: [
        { fr: 'un film (une comédie, un drame, un documentaire)', en: 'a film (comedy, drama, documentary)' }, { fr: 'un roman / un livre', en: 'a novel / a book' },
        { fr: 'une chanson / un concert', en: 'a song / a concert' }, { fr: 'une exposition', en: 'an exhibition' }, { fr: 'une pièce de théâtre', en: 'a play' },
        { fr: 'un spectacle / un festival', en: 'a show / a festival' }, { fr: 'une bibliothèque / un musée', en: 'a library / a museum' },
      ],
    },
    {
      type: 'phrases',
      title: 'Saying what you thought',
      items: [
        { fr: 'J’ai adoré ce film.', en: 'I loved this film.' }, { fr: 'C’était génial / passionnant / émouvant / drôle.', en: 'It was great / exciting / moving / funny.' },
        { fr: 'C’était ennuyeux / long / décevant.', en: 'It was boring / long / disappointing.' }, { fr: 'Je te le recommande.', en: 'I recommend it to you.' },
        { fr: 'Ça m’a beaucoup plu.', en: 'I really liked it.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Traditions in French-speaking Canada',
      items: [
        { fr: 'le Carnaval de Québec', en: 'Québec’s winter carnival' }, { fr: 'la cabane à sucre', en: 'the sugar shack (maple syrup season)' },
        { fr: 'la Saint-Jean-Baptiste (24 juin)', en: 'Québec’s national holiday' }, { fr: 'la poutine', en: 'poutine (fries, cheese curds and gravy)' },
      ],
    },
    { type: 'tip', body: 'Use the imparfait for opinions about a past experience (C’était génial) and the passé composé for what you did (J’ai vu un film hier).' },
  ],
  questions: [
    mcq('“Une exposition” is…', 'an exhibition', ['an explosion', 'an exposure only', 'an exam'], 'exposition = exhibition.'),
    mcq('“Une pièce de théâtre” is…', 'a play', ['a room in a theatre', 'a coin', 'a piece of cake'], 'pièce de théâtre.'),
    mcq('“Un documentaire” is…', 'a documentary', ['a document', 'a comedy', 'a drama'], 'documentaire.'),
    mcq('“C’était passionnant” means…', 'It was exciting.', ['It was boring.', 'It was long.', 'It was disappointing.'], 'passionnant.'),
    mcq('“C’était ennuyeux” means…', 'It was boring.', ['It was annoying only', 'It was great.', 'It was funny.'], 'ennuyeux = boring.'),
    mcq('“Je te le recommande” means…', 'I recommend it to you.', ['I remember it for you.', 'I record it for you.', 'I refuse it to you.'], 'recommander.'),
    mcq('“La cabane à sucre” is linked to…', 'maple syrup', ['fishing', 'skiing', 'beer'], 'cabane à sucre = sugar shack.'),
    mcq('“La Saint-Jean-Baptiste” is celebrated on…', '24 June', ['1 July', '25 December', '14 July'], 'Québec national holiday.'),
    mcq('Listen. What did she think of the film?', 'She loved it', ['She hated it', 'She was bored', 'She did not see it'], 'adoré.', { audio: 'J’ai vu ce film hier soir : j’ai adoré, c’était vraiment émouvant.' }),
    mcq('Listen. What does she recommend?', 'A concert', ['A film', 'A book', 'A play'], 'concert.', { audio: 'Si tu es libre samedi, je te recommande le concert au parc : c’est gratuit et c’est génial.' }),
    typed('Type the French for “a novel”.', ['un roman'], 'roman is masculine.'),
    typed('Type the French for “I loved it.” (J’ai …)', ['j’ai adoré'], 'adorer.'),
    order('Put the words in order: “It was very moving.”', 'C’était très émouvant.', ['C’était', 'très', 'émouvant.'], 'imparfait for an opinion.'),
  ],
}

export const environmentTech: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Environment and technology are modern, everyday topics and TCF favourites. Learn practical vocabulary you can use in short opinions: what you do for the environment, how you use the internet.' },
    {
      type: 'phrases',
      title: 'Nature and environment',
      items: [
        { fr: 'la forêt / le lac / la rivière / la montagne', en: 'forest / lake / river / mountain' }, { fr: 'un arbre / une plante / un animal', en: 'tree / plant / animal' },
        { fr: 'l’environnement (m.) / la pollution', en: 'the environment / pollution' }, { fr: 'le recyclage / trier les déchets', en: 'recycling / to sort waste' },
        { fr: 'économiser l’énergie / l’eau', en: 'to save energy / water' }, { fr: 'les transports en commun', en: 'public transport' },
        { fr: 'le réchauffement climatique', en: 'global warming' },
      ],
    },
    {
      type: 'phrases',
      title: 'Internet and technology',
      items: [
        { fr: 'un ordinateur portable', en: 'a laptop' }, { fr: 'un téléphone intelligent / un cellulaire', en: 'a smartphone (Canada)' },
        { fr: 'un courriel / une pièce jointe', en: 'an email / an attachment' }, { fr: 'un mot de passe', en: 'a password' },
        { fr: 'se connecter / se déconnecter', en: 'to log in / log out' }, { fr: 'télécharger une application', en: 'to download an app' },
        { fr: 'un site web / un réseau social', en: 'a website / a social network' }, { fr: 'cliquer / envoyer / partager', en: 'to click / send / share' },
      ],
    },
    {
      type: 'phrases',
      title: 'Short opinions',
      items: [
        { fr: 'Je trie mes déchets et je prends le métro.', en: 'I sort my waste and take the metro.' },
        { fr: 'Les réseaux sociaux sont pratiques, mais ils prennent beaucoup de temps.', en: 'Social networks are practical, but they take a lot of time.' },
      ],
    },
    { type: 'tip', body: 'Anglicisms differ: Canadian French often says “courriel” (email) and “fin de semaine” (weekend), while France uses “mail” and “week-end”. Both are understood; prefer the standard form in the exam.' },
  ],
  questions: [
    mcq('“Le recyclage” is…', 'recycling', ['reconstruction', 'remaking a cycle', 'refrigeration'], 'recyclage.'),
    mcq('“Trier les déchets” means…', 'to sort waste', ['to throw waste', 'to produce waste', 'to burn waste'], 'trier = to sort.'),
    mcq('“Économiser l’énergie” means…', 'to save energy', ['to produce energy', 'to waste energy', 'to buy energy'], 'économiser = to save.'),
    mcq('“Les transports en commun” are…', 'public transport', ['private cars', 'common cars', 'transport companies'], 'en commun = shared.'),
    mcq('“Un mot de passe” is…', 'a password', ['a pass-word game', 'a pass', 'a past word'], 'mot de passe.'),
    mcq('“Télécharger” means…', 'to download', ['to upload', 'to delete', 'to print'], 'télécharger.'),
    mcq('“Se connecter” means…', 'to log in', ['to log out', 'to connect two things only', 'to share'], 'se connecter.'),
    mcq('“Une pièce jointe” is…', 'an attachment', ['a room', 'a coin', 'a join'], 'pièce jointe.'),
    mcq('“Un réseau social” is…', 'a social network', ['a social reception', 'a social worker', 'a network of roads'], 'réseau.'),
    mcq('Listen. What does the speaker do for the environment?', 'Sorts waste and takes public transport', ['Drives a big car', 'Does nothing', 'Plants a tree'], 'trie ses déchets.', { audio: 'Pour l’environnement, je trie mes déchets et je prends les transports en commun.' }),
    typed('Type the French for “forest”.', ['la forêt', 'forêt'], 'forêt has a circumflex.'),
    typed('Type the French for “an email” (Canadian French).', ['un courriel'], 'courriel.'),
    order('Put the words in order: “I sort my waste.”', 'Je trie mes déchets.', ['Je', 'trie', 'mes', 'déchets.'], 'trier.'),
  ],
}
