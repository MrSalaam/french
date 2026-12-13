import { mcq, order, typed, type LessonContentSeed } from '../types'

export const prepPlace: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Prepositions are small words, but they are where learners lose the most points. The first big choice is “in / to” a place: it depends on whether the place is a city, a country (masculine, feminine or plural) or a province. À + le becomes au, à + les becomes aux.' },
    {
      type: 'table',
      title: 'To / in, and from',
      head: ['Type of place', 'To / in', 'From', 'Example'],
      rows: [
        ['City', 'à', 'de / d’', 'à Montréal · de Montréal · d’Ottawa'],
        ['Feminine country, or any country starting with a vowel', 'en', 'de / d’', 'en France · de France · en Italie · d’Italie · en Iran'],
        ['Masculine country (consonant)', 'au', 'du', 'au Canada · du Canada · au Japon · du Japon'],
        ['Plural country', 'aux', 'des', 'aux États-Unis · des États-Unis · aux Philippines'],
        ['Canadian provinces', 'au / en', 'du / de', 'au Québec · du Québec · en Ontario · en Alberta · au Manitoba · en Colombie-Britannique'],
      ],
    },
    { type: 'tip', body: 'Québec the city is à Québec; Québec the province is au Québec. Likewise à Montréal (city) but au Québec (province).' },
    {
      type: 'table',
      title: 'Prepositions of position',
      head: ['Preposition', 'Meaning', 'Example'],
      rows: [
        ['dans', 'inside', 'Les clés sont dans mon sac.'],
        ['sur / sous', 'on / under', 'Le chat est sous la table.'],
        ['devant / derrière', 'in front of / behind', 'Elle attend devant la porte.'],
        ['entre', 'between', 'La banque est entre la poste et la pharmacie.'],
        ['à côté de / près de / loin de', 'next to / near / far from', 'J’habite près de la gare.'],
        ['en face de', 'opposite', 'Le café est en face de l’hôtel.'],
        ['chez', 'at someone’s place or business', 'Je vais chez le médecin. Il est chez Paul.'],
      ],
    },
    { type: 'text', title: 'How you travel', body: 'Closed vehicles you sit inside use en: en voiture, en train, en avion, en bus. Things you ride or do with your body use à: à vélo, à moto, à pied, à cheval.' },
    { type: 'mistake', wrong: 'Je vais à le médecin.', right: 'Je vais chez le médecin.', why: 'For a person’s office or home, use chez. (And à + le always contracts to au.)' },
  ],
  questions: [
    mcq('Je vis ___ Canada.', 'au', ['en', 'à', 'aux'], 'Canada is masculine and starts with a consonant.'),
    mcq('Elle habite ___ France.', 'en', ['au', 'à', 'aux'], 'France is feminine.'),
    mcq('Ils voyagent ___ États-Unis.', 'aux', ['en', 'au', 'à'], 'États-Unis is plural.'),
    mcq('Nous allons ___ Montréal.', 'à', ['en', 'au', 'dans'], 'Cities take à.'),
    mcq('Elle travaille ___ Ontario.', 'en', ['au', 'à', 'aux'], 'Ontario starts with a vowel, so en.'),
    mcq('Which sentence means she lives in the CITY of Québec?', 'Elle habite à Québec.', ['Elle habite au Québec.', 'Elle habite en Québec.', 'Elle habite dans Québec.'], 'City → à.'),
    mcq('Which sentence means she lives in the PROVINCE of Québec?', 'Elle habite au Québec.', ['Elle habite à Québec.', 'Elle habite en Québec.', 'Elle habite aux Québec.'], 'The province is masculine: au Québec.'),
    mcq('Je viens ___ Canada.', 'du', ['de', 'des', 'au'], 'de + le = du.'),
    mcq('Elle vient ___ Italie.', 'd’', ['de la', 'du', 'des'], 'de becomes d’ before a vowel.'),
    mcq('Ils viennent ___ États-Unis.', 'des', ['du', 'de', 'd’'], 'Plural: des.'),
    mcq('Il vient ___ Montréal.', 'de', ['du', 'à', 'des'], 'City of origin: de.'),
    mcq('Je vais ___ médecin.', 'chez le', ['au', 'à le', 'dans le'], 'A person’s place of work: chez.'),
    mcq('Le chat est ___ la table. (under)', 'sous', ['sur', 'devant', 'entre'], 'sous = under.'),
    mcq('La pharmacie est ___ la banque et le café. (between)', 'entre', ['dans', 'chez', 'près'], 'entre = between.'),
    mcq('Elle voyage ___ avion.', 'en', ['à', 'au', 'dans'], 'Vehicles you sit in: en.'),
    mcq('Il va au travail ___ vélo.', 'à', ['en', 'dans', 'sur'], 'à vélo (things you ride).'),
    mcq('Listen. Where does she live?', 'In Canada', ['In France', 'In the United States', 'In Mexico'], 'au Canada.', { audio: 'Elle habite au Canada depuis deux ans.' }),
    typed('Complete: Nous allons ___ Maroc.', 'au', 'Maroc is masculine.'),
    typed('Write: “I live in Mexico.” (le Mexique)', ['J’habite au Mexique.', 'Je vis au Mexique.'], 'au Mexique.'),
    order('Put the words in order: “She comes from the United States.”', 'Elle vient des États-Unis.', ['Elle', 'vient', 'des', 'États-Unis.'], 'Plural country: des.'),
  ],
}

export const prepTime: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Time prepositions are the second big trap, because English “in”, “for” and “since” each split into several French words. The key is to decide what kind of time you are talking about: a clock time, a date, a duration, or a point in the future or past.' },
    {
      type: 'table',
      title: 'Points in time',
      head: ['Use', 'Preposition', 'Example'],
      rows: [
        ['clock time', 'à', 'Le cours commence à neuf heures.'],
        ['month, year, most seasons', 'en', 'en mars · en 2024 · en été · en hiver · en automne'],
        ['spring', 'au', 'au printemps'],
        ['habit on a weekday', 'le + day', 'Le lundi, je vais à la salle de sport.'],
        ['a single weekday', 'day alone', 'Lundi, je vais chez le dentiste.'],
        ['approximately', 'vers', 'Je serai là vers midi.'],
      ],
    },
    {
      type: 'table',
      title: 'Durations and the past / future',
      head: ['Word', 'Meaning', 'Example'],
      rows: [
        ['dans', 'in (from now)', 'Le film commence dans dix minutes.'],
        ['en', 'in (how long it takes)', 'J’ai fini le rapport en deux heures.'],
        ['pendant', 'for (a finished span)', 'J’ai habité à Lyon pendant trois ans.'],
        ['depuis + present', 'for / since (still true)', 'J’habite à Calgary depuis 2019.'],
        ['il y a', 'ago', 'Elle est partie il y a trois jours.'],
        ['pour', 'for (a planned stay)', 'Je pars pour deux semaines.'],
        ['jusqu’à', 'until', 'Attends-moi jusqu’à midi.'],
        ['de… à…', 'from… to…', 'Je travaille de neuf heures à dix-sept heures.'],
        ['à partir de', 'starting from', 'À partir de lundi, j’ai un nouvel horaire.'],
      ],
    },
    { type: 'mistake', wrong: 'J’habite ici pendant cinq ans.', right: 'J’habite ici depuis cinq ans.', why: 'The situation is still true now, so use depuis with the present tense.' },
    { type: 'tip', body: 'Dans vs en: dans deux heures = it will happen two hours from now; en deux heures = it takes two hours to do it.' },
  ],
  questions: [
    mcq('Le cours commence ___ neuf heures.', 'à', ['en', 'dans', 'vers'], 'Clock time: à.'),
    mcq('Je suis né ___ 1995.', 'en', ['à', 'dans', 'au'], 'Years take en.'),
    mcq('Ils vont en vacances ___ été.', 'en', ['au', 'à', 'dans'], 'Summer: en été.'),
    mcq('Mon anniversaire est ___ printemps.', 'au', ['en', 'à', 'dans le'], 'au printemps is the exception.'),
    mcq('Le film commence ___ dix minutes.', 'dans', ['en', 'pendant', 'depuis'], 'It starts ten minutes from now.'),
    mcq('J’ai terminé mon rapport ___ deux heures.', 'en', ['dans', 'pendant', 'depuis'], 'How long it took.'),
    mcq('J’habite à Calgary ___ 2019.', 'depuis', ['pendant', 'il y a', 'en'], 'Still true now: depuis + present.'),
    mcq('Nous avons habité à Lyon ___ deux ans.', 'pendant', ['depuis', 'il y a', 'dans'], 'A finished period: pendant.'),
    mcq('Elle est arrivée ___ trois jours.', 'il y a', ['depuis', 'pendant', 'dans'], 'il y a = ago.'),
    mcq('Je travaille ___ neuf heures ___ dix-sept heures.', 'de … à', ['dans … à', 'en … à', 'pendant … à'], 'from… to…'),
    mcq('Attends-moi ___ midi, d’accord ? (until)', 'jusqu’à', ['depuis', 'pendant', 'vers'], 'jusqu’à = until.'),
    mcq('Je pars ___ deux semaines. (a planned stay)', 'pour', ['depuis', 'il y a', 'en'], 'pour = for a planned length of time.'),
    mcq('Which sentence means “Every Monday I go to the gym”?', 'Le lundi, je vais à la salle de sport.', ['Lundi, je vais à la salle de sport.', 'En lundi, je vais à la salle de sport.', 'Au lundi, je vais à la salle de sport.'], 'le + weekday = a habit.'),
    mcq('“Dans deux heures” means…', 'two hours from now', ['it takes two hours', 'two hours ago', 'for two hours'], 'dans + duration = in the future.'),
    mcq('Listen. When does the train leave?', 'In twenty minutes', ['At twenty past', 'Twenty minutes ago', 'For twenty minutes'], 'dans vingt minutes.', { audio: 'Le train part dans vingt minutes.' }),
    mcq('Listen. How long has she lived there?', 'For three years', ['Three years ago', 'In three years', 'Until three years'], 'depuis trois ans = for three years (and still).', { audio: 'Elle vit à Ottawa depuis trois ans.' }),
    typed('Translate: “I have lived here for five years.”', ['J’habite ici depuis cinq ans.', 'Je vis ici depuis cinq ans.'], 'Present + depuis.'),
    typed('Complete: Il est parti ___ deux jours. (ago)', ['il y a', 'Il y a'], 'il y a + duration = ago.'),
    order('Put the words in order: “I am leaving in two weeks.”', 'Je pars dans deux semaines.', ['Je', 'pars', 'dans', 'deux', 'semaines.'], 'dans + duration.'),
  ],
}

export const prepVerbs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Many French verbs are linked to their complement by a fixed preposition, and it often differs from English. There is no logic to learn them by: group them in lists and learn each verb with its preposition. Start with verbs followed by an infinitive, which fall into three groups.' },
    {
      type: 'table',
      title: 'Verb + infinitive',
      head: ['Pattern', 'Common verbs', 'Example'],
      rows: [
        ['verb + infinitive (no word)', 'vouloir, pouvoir, devoir, savoir, aimer, préférer, aller, espérer, détester, falloir', 'Je veux partir.'],
        ['verb + à + infinitive', 'apprendre à, commencer à, réussir à, hésiter à, arriver à, aider qqn à, se mettre à', 'Elle apprend à conduire.'],
        ['verb + de + infinitive', 'décider de, essayer de, finir de, oublier de, refuser de, arrêter de, promettre de, proposer de, avoir besoin de, avoir envie de, venir de', 'Il a décidé de partir.'],
      ],
    },
    {
      type: 'table',
      title: 'Verb + preposition + noun',
      head: ['Verb', 'Example'],
      rows: [
        ['penser à', 'Je pense à mes vacances.'],
        ['répondre / téléphoner à', 'Elle téléphone à sa mère.'],
        ['s’intéresser à', 'Je m’intéresse à l’histoire.'],
        ['parler de', 'Nous parlons de notre projet.'],
        ['avoir besoin de', 'Il a besoin d’aide.'],
        ['se souvenir de', 'Je me souviens de ce jour.'],
        ['jouer à + game or sport', 'Il joue au football.'],
        ['jouer de + instrument', 'Elle joue du piano.'],
      ],
    },
    { type: 'tip', body: 'Learn the preposition together with the verb, as one unit: “penser à”, “décider de”. When you meet a new verb, check its pattern in a dictionary the same day.' },
    { type: 'mistake', wrong: 'Elle a refusé à répondre.', right: 'Elle a refusé de répondre.', why: 'refuser is followed by de + infinitive.' },
  ],
  questions: [
    mcq('Je commence ___ apprendre le français.', 'à', ['de', 'pour', 'en'], 'commencer à + infinitive.'),
    mcq('Il a décidé ___ partir.', 'de', ['à', 'pour', 'en'], 'décider de + infinitive.'),
    mcq('Which sentence is correct?', 'Je veux partir.', ['Je veux de partir.', 'Je veux à partir.', 'Je veux pour partir.'], 'vouloir takes the infinitive directly.'),
    mcq('Elle apprend ___ conduire.', 'à', ['de', 'pour', 'en'], 'apprendre à + infinitive.'),
    mcq('J’ai oublié ___ fermer la porte.', 'de', ['à', 'pour', 'sur'], 'oublier de + infinitive.'),
    mcq('Il joue ___ football.', 'au', ['du', 'en', 'sur'], 'jouer à + a game or sport.'),
    mcq('Elle joue ___ piano.', 'du', ['au', 'en', 'sur'], 'jouer de + an instrument.'),
    mcq('Je pense ___ mes vacances.', 'à', ['de', 'sur', 'pour'], 'penser à + noun.'),
    mcq('Nous parlons ___ notre projet.', 'de', ['à', 'sur', 'pour'], 'parler de + noun.'),
    mcq('Il a besoin ___ aide.', 'd’', ['de l’', 'à l’', 'en'], 'avoir besoin de → d’ before a vowel.'),
    mcq('J’ai envie ___ manger une pizza.', 'de', ['à', 'pour', 'en'], 'avoir envie de + infinitive.'),
    mcq('Elle réussit ___ comprendre le texte.', 'à', ['de', 'pour', 'en'], 'réussir à + infinitive.'),
    mcq('J’aide mon frère ___ faire ses devoirs.', 'à', ['de', 'pour', 'sur'], 'aider qqn à + infinitive.'),
    mcq('Which sentence correctly says she refused to answer?', 'Elle a refusé de répondre.', ['Elle a refusé à répondre.', 'Elle a refusé répondre.', 'Elle a refusé pour répondre.'], 'refuser de + infinitive.'),
    mcq('Elle téléphone ___ sa mère.', 'à', ['de', 'pour', 'avec à'], 'téléphoner à quelqu’un.'),
    mcq('Je m’intéresse ___ l’histoire.', 'à', ['de', 'en', 'pour'], 's’intéresser à.'),
    typed('Complete: Nous avons fini ___ manger.', 'de', 'finir de + infinitive.'),
    typed('Complete: Il apprend ___ nager.', 'à', 'apprendre à + infinitive.'),
    order('Put the words in order: “She decided to change jobs.”', 'Elle a décidé de changer de travail.', ['Elle', 'a', 'décidé', 'de', 'changer', 'de', 'travail.'], 'décider de + infinitive; changer de + noun.'),
  ],
}

const ITINERARY = `De : Camille Tremblay
Objet : Notre voyage en Europe

Salut Léa,

Nous partons dans deux semaines ! Nous arrivons à Paris le 12 juin, vers midi, et nous restons chez mon cousin Julien jusqu’au 15. Ensuite, nous prenons le train pour Lyon, où nous allons passer trois jours. Nous avons décidé de visiter la Suisse en voiture : nous serons à Genève le 20 juin, puis à Zurich pendant deux jours. Mon mari a besoin de se reposer, alors nous ne ferons rien de spécial la dernière semaine. Nous rentrerons au Québec le 30 juin.

J’ai commencé à préparer les valises hier, mais je n’ai pas encore fini ! Réponds-moi vite : tu as peut-être envie de nous retrouver à Lyon ?

Camille`

export const prepReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In this reading lesson you practise prepositions in a real message. Read the email below, then answer. You will see the same text next to each question, so you can look back at it.' },
    { type: 'text', title: 'The email', body: ITINERARY },
    { type: 'tip', body: 'Underline the prepositions as you read: dans, à, chez, jusqu’à, en, pour, pendant, au… Each one tells you where, when or how.' },
  ],
  questions: [
    mcq('When are they leaving?', 'In two weeks', ['In two days', 'Two weeks ago', 'For two weeks'], 'dans deux semaines.', { context: ITINERARY }),
    mcq('Where are they staying in Paris?', 'With Camille’s cousin', ['In a hotel', 'With Léa', 'In a rented apartment'], 'chez mon cousin Julien.', { context: ITINERARY }),
    mcq('How do they travel from Paris to Lyon?', 'By train', ['By car', 'By plane', 'By bus'], 'le train pour Lyon.', { context: ITINERARY }),
    mcq('How long will they stay in Lyon?', 'Three days', ['Two days', 'A week', 'Until June 20'], 'trois jours.', { context: ITINERARY }),
    mcq('How will they visit Switzerland?', 'By car', ['By train', 'On foot', 'By plane'], 'en voiture.', { context: ITINERARY }),
    mcq('Until when do they stay with the cousin?', 'The 15th of June', ['The 12th of June', 'The 20th of June', 'The 30th of June'], 'jusqu’au 15.', { context: ITINERARY }),
    mcq('How long will they be in Zurich?', 'Two days', ['Three days', 'A week', 'One night'], 'pendant deux jours.', { context: ITINERARY }),
    mcq('Why do they plan nothing special for the last week?', 'Her husband needs to rest', ['They have no money', 'They return early', 'She is sick'], 'Mon mari a besoin de se reposer.', { context: ITINERARY }),
    mcq('What has Camille started to do?', 'Pack the suitcases', ['Book the hotels', 'Buy the tickets', 'Call her cousin'], 'J’ai commencé à préparer les valises.', { context: ITINERARY }),
    mcq('What does Camille suggest to Léa?', 'To meet them in Lyon', ['To come to Paris', 'To visit Québec', 'To drive them to Zurich'], 'tu as peut-être envie de nous retrouver à Lyon.', { context: ITINERARY }),
    mcq('Which preposition completes: “Ils rentrent ___ Québec le 30 juin.”', 'au', ['en', 'à', 'aux'], 'Québec (province) → au.', { context: ITINERARY }),
    mcq('Which expression in the email means “starting to do something”?', 'commencer à', ['avoir besoin de', 'décider de', 'rester chez'], 'commencer à + infinitive.', { context: ITINERARY }),
    typed('From the email, complete: Nous arrivons ___ Paris le 12 juin.', 'à', 'Cities take à.'),
    typed('From the email, complete: Nous restons chez mon cousin ___ 15 juin. (until the)', 'jusqu’au', 'jusqu’à + le = jusqu’au.'),
  ],
}

export const ASSESSMENT_A22_PREPOSITIONS = {
  count: 10,
  questions: [
    mcq('Elle habite ___ Japon.', 'au', ['en', 'à', 'aux'], 'Japon is masculine.'),
    mcq('Nous travaillons ___ France.', 'en', ['au', 'à', 'aux'], 'France is feminine.'),
    mcq('Ils étudient ___ États-Unis.', 'aux', ['en', 'au', 'à'], 'Plural country.'),
    mcq('Je viens ___ Québec. (the province)', 'du', ['de', 'des', 'à'], 'de + le = du.'),
    mcq('Il va ___ dentiste.', 'chez le', ['au', 'à le', 'dans le'], 'A person’s office: chez.'),
    mcq('Le café est ___ la pharmacie. (opposite)', 'en face de', ['entre', 'sous', 'chez'], 'en face de = opposite.'),
    mcq('Elle va au travail ___ pied.', 'à', ['en', 'sur', 'dans'], 'à pied.'),
    mcq('Je suis arrivé ___ 2020.', 'en', ['à', 'dans', 'depuis'], 'Years take en.'),
    mcq('Le film commence ___ cinq minutes.', 'dans', ['en', 'pendant', 'depuis'], 'Five minutes from now.'),
    mcq('J’étudie le français ___ deux ans. (and I still do)', 'depuis', ['pendant', 'il y a', 'dans'], 'depuis + present.'),
    mcq('Il est parti ___ une heure. (ago)', 'il y a', ['depuis', 'pendant', 'dans'], 'il y a = ago.'),
    mcq('J’ai fait ce travail ___ une heure. (it took one hour)', 'en', ['dans', 'pendant', 'depuis'], 'en = how long it takes.'),
    mcq('Elle a oublié ___ fermer la porte.', 'de', ['à', 'pour', 'en'], 'oublier de + infinitive.'),
    mcq('Nous apprenons ___ danser.', 'à', ['de', 'pour', 'en'], 'apprendre à + infinitive.'),
    mcq('Il joue ___ guitare.', 'de la', ['à la', 'au', 'en'], 'jouer de + instrument.'),
    mcq('Which sentence is correct?', 'Je veux partir demain.', ['Je veux de partir demain.', 'Je veux à partir demain.', 'Je veux pour partir demain.'], 'vouloir + infinitive directly.'),
    mcq('Listen. When is the meeting?', 'In an hour', ['An hour ago', 'For an hour', 'Until one o’clock'], 'dans une heure.', { audio: 'La réunion commence dans une heure.' }),
    typed('Complete: Elle a besoin ___ conseils.', 'de', 'avoir besoin de.'),
  ],
}
