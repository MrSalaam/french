import { mcq, order, typed, type LessonContentSeed } from '../types'

export const jobs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Saying what you do is one of the first things you are asked, in immigration interviews and in the TCF speaking test. Remember: after je suis / il est, a profession takes NO article (Je suis infirmière). Most professions have a feminine form; in Canadian French the feminine is used widely (une ingénieure, une professeure).' },
    {
      type: 'table',
      head: ['Masculine', 'Feminine', 'Meaning'],
      rows: [
        ['un infirmier', 'une infirmière', 'nurse'], ['un enseignant', 'une enseignante', 'teacher'], ['un ingénieur', 'une ingénieure', 'engineer'],
        ['un comptable', 'une comptable', 'accountant'], ['un avocat', 'une avocate', 'lawyer'], ['un cuisinier', 'une cuisinière', 'cook, chef'],
        ['un vendeur', 'une vendeuse', 'sales assistant'], ['un électricien', 'une électricienne', 'electrician'],
        ['un programmeur', 'une programmeuse', 'programmer'], ['un médecin', 'un médecin / une médecin', 'doctor'],
      ],
    },
    {
      type: 'phrases',
      title: 'Work phrases',
      items: [
        { fr: 'Quel est votre métier ? / Qu’est-ce que vous faites dans la vie ?', en: 'What is your job? / What do you do for a living?' },
        { fr: 'Je suis comptable.', en: 'I am an accountant.' },
        { fr: 'Je travaille comme infirmier dans un hôpital.', en: 'I work as a nurse in a hospital.' },
        { fr: 'Je travaille chez Bell.', en: 'I work at Bell. (chez + company)' },
        { fr: 'Je cherche un emploi.', en: 'I am looking for a job.' },
        { fr: 'Je suis au chômage.', en: 'I am unemployed.' },
        { fr: 'Je suis étudiant à l’université.', en: 'I am a university student.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Workplaces',
      items: [
        { fr: 'le bureau', en: 'office' }, { fr: 'l’usine', en: 'factory' }, { fr: 'le chantier', en: 'construction site' },
        { fr: 'l’hôpital', en: 'hospital' }, { fr: 'l’école', en: 'school' }, { fr: 'le magasin', en: 'shop' },
      ],
    },
  ],
  questions: [
    mcq('“Une infirmière” is…', 'a nurse', ['a teacher', 'a lawyer', 'a cook'], 'infirmière = nurse.'),
    mcq('“Un enseignant” is…', 'a teacher', ['a student', 'a doctor', 'an engineer'], 'enseigner = to teach.'),
    mcq('“Un avocat” is…', 'a lawyer', ['an avocado only', 'an accountant', 'a salesperson'], 'avocat = lawyer (also avocado).'),
    mcq('“Un comptable” is…', 'an accountant', ['a counter', 'a cook', 'a driver'], 'comptable = accountant.'),
    mcq('The feminine of “un vendeur” is…', 'une vendeuse', ['une vendeure', 'une vendrice', 'un vendeuse'], '-eur → -euse.'),
    mcq('The feminine of “un électricien” is…', 'une électricienne', ['une électricienne-e', 'une électricien', 'une électricière'], '-ien → -ienne.'),
    mcq('How do you say “I work as a nurse”?', 'Je travaille comme infirmier.', ['Je travaille un infirmier.', 'Je travaille à infirmier.', 'Je travaille en infirmier.'], 'comme = as.'),
    mcq('“Je suis au chômage” means…', 'I am unemployed.', ['I am on holiday.', 'I am a student.', 'I am retired.'], 'chômage = unemployment.'),
    mcq('“Je travaille chez Bell” means…', 'I work at Bell.', ['I live next to Bell.', 'I sell Bell.', 'I call Bell.'], 'chez + company.'),
    mcq('Which sentence is correct?', 'Elle est ingénieure.', ['Elle est une ingénieure.', 'Elle est l’ingénieure.', 'Elle ingénieure.'], 'no article for a profession.'),
    mcq('Listen. What is the job?', 'A teacher', ['A cook', 'A lawyer', 'A nurse'], 'enseignante.', { audio: 'Elle est enseignante dans une école.' }),
    typed('Type the French for “I am a student.” (masculine)', ['je suis étudiant'], 'No article.'),
    typed('Type the French for “What do you do for a living?” (formal; Qu’est-ce que…)', ['qu’est-ce que vous faites dans la vie'], 'Qu’est-ce que vous faites dans la vie ?'),
    order('Put the words in order: “I work in an office.”', 'Je travaille dans un bureau.', ['Je', 'travaille', 'dans', 'un', 'bureau.'], 'travailler dans + place.'),
  ],
}

export const leisure: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Talking about free time is a staple of the TCF interview. Watch the prepositions: sports use JOUER À (+ le = au), musical instruments use JOUER DE (+ le = du), and activities use FAIRE DE (+ le = du).' },
    {
      type: 'table',
      head: ['Pattern', 'Examples'],
      rows: [
        ['jouer à + sport / game', 'Je joue au football. Elle joue aux cartes. Il joue au hockey.'],
        ['jouer de + instrument', 'Il joue de la guitare. Je joue du piano.'],
        ['faire de + activity', 'Nous faisons du sport. Elle fait de la natation. Je fais du vélo.'],
        ['aller + au / à la', 'Je vais au cinéma. Elle va à la piscine.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Free time',
      items: [
        { fr: 'écouter de la musique', en: 'to listen to music' }, { fr: 'regarder la télévision / un film', en: 'to watch TV / a film' },
        { fr: 'lire un roman', en: 'to read a novel' }, { fr: 'sortir avec des amis', en: 'to go out with friends' },
        { fr: 'faire de la randonnée', en: 'to go hiking' }, { fr: 'faire du ski / du patin', en: 'to ski / to skate' },
        { fr: 'voyager', en: 'to travel' }, { fr: 'cuisiner', en: 'to cook' },
      ],
    },
    {
      type: 'phrases',
      title: 'Asking about hobbies',
      items: [
        { fr: 'Qu’est-ce que vous faites pendant votre temps libre ?', en: 'What do you do in your free time?' },
        { fr: 'Quel sport pratiquez-vous ?', en: 'Which sport do you play?' },
        { fr: 'J’adore le hockey ; je joue chaque semaine.', en: 'I love hockey; I play every week.' },
      ],
    },
    { type: 'mistake', wrong: 'Je joue de la football.', right: 'Je joue au football.', why: 'Sports take jouer à (au, à la, aux); instruments take jouer de.' },
  ],
  questions: [
    mcq('Il joue ___ football.', 'au', ['du', 'de la', 'aux'], 'sport → jouer à + le = au.'),
    mcq('Elle joue ___ guitare.', 'de la', ['à la', 'au', 'du'], 'instrument → jouer de.'),
    mcq('Nous jouons ___ piano.', 'du', ['au', 'à la', 'de la'], 'jouer de + le = du.'),
    mcq('Je fais ___ natation.', 'de la', ['du', 'à la', 'au'], 'faire de + la.'),
    mcq('Elle fait ___ vélo.', 'du', ['au', 'de la', 'à la'], 'faire du vélo.'),
    mcq('Ils jouent ___ cartes.', 'aux', ['au', 'du', 'de la'], 'jouer aux cartes (plural).'),
    mcq('“Faire de la randonnée” means…', 'to go hiking', ['to go swimming', 'to do homework', 'to run a race'], 'randonnée = hike.'),
    mcq('“Lire un roman” means…', 'to read a novel', ['to write a novel', 'to buy a novel', 'to sell a novel'], 'roman = novel.'),
    mcq('“Qu’est-ce que vous faites pendant votre temps libre ?” asks…', 'what you do in your free time', ['where you work', 'what you eat', 'when you sleep'], 'temps libre = free time.'),
    mcq('Listen. What does he do?', 'He plays the guitar.', ['He plays football.', 'He plays hockey.', 'He plays cards.'], 'jouer de la guitare.', { audio: 'Le soir, il joue de la guitare.' }),
    mcq('Listen. What does she do?', 'She goes skiing.', ['She goes swimming.', 'She goes shopping.', 'She goes walking.'], 'faire du ski.', { audio: 'En hiver, elle fait du ski.' }),
    typed('Complete: Je joue ___ tennis. (au / du)', 'au', 'jouer à + le = au.'),
    typed('Complete: Il joue ___ violon. (au / du)', 'du', 'jouer de + le = du.'),
    order('Put the words in order: “She plays the piano.”', 'Elle joue du piano.', ['Elle', 'joue', 'du', 'piano.'], 'jouer de + instrument.'),
  ],
}

export const transportTravel: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Travel is practical vocabulary for real life and for the TCF. Learn transport words, the language of buying a ticket, and how to talk about a trip.' },
    {
      type: 'phrases',
      title: 'Transport',
      items: [
        { fr: 'la voiture', en: 'car' }, { fr: 'l’autobus (le bus)', en: 'bus' }, { fr: 'le métro', en: 'subway' }, { fr: 'le train', en: 'train' },
        { fr: 'l’avion (m)', en: 'plane' }, { fr: 'le vélo', en: 'bicycle' }, { fr: 'le taxi', en: 'taxi' }, { fr: 'le bateau', en: 'boat' },
      ],
    },
    {
      type: 'phrases',
      title: 'At the station or airport',
      items: [
        { fr: 'Un billet pour Montréal, s’il vous plaît.', en: 'A ticket to Montreal, please.' },
        { fr: 'Un aller simple / un aller-retour.', en: 'A one-way / a return ticket.' },
        { fr: 'À quelle heure part le train ?', en: 'What time does the train leave?' },
        { fr: 'De quel quai ?', en: 'From which platform?' },
        { fr: 'Le vol a une heure de retard.', en: 'The flight is an hour late.' },
        { fr: 'Votre passeport, s’il vous plaît.', en: 'Your passport, please.' },
        { fr: 'J’ai réservé une chambre d’hôtel.', en: 'I booked a hotel room.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Holidays',
      items: [
        { fr: 'partir en vacances', en: 'to go on holiday' }, { fr: 'la mer / la plage', en: 'the sea / the beach' },
        { fr: 'la montagne', en: 'the mountains' }, { fr: 'la valise', en: 'the suitcase' }, { fr: 'visiter un musée', en: 'to visit a museum' },
      ],
    },
    { type: 'tip', body: 'In Canada you will also hear “le transport en commun” (public transport), “le train de banlieue” (commuter train) and “le billet d’autobus”.' },
  ],
  questions: [
    mcq('“Un aller-retour” is…', 'a return ticket', ['a one-way ticket', 'a timetable', 'a platform'], 'aller-retour = return.'),
    mcq('“Un aller simple” is…', 'a one-way ticket', ['a return ticket', 'a free ticket', 'a first-class ticket'], 'aller simple = one way.'),
    mcq('“Le quai” is…', 'the platform', ['the ticket', 'the train', 'the delay'], 'quai = platform.'),
    mcq('“Le vol a une heure de retard” means…', 'The flight is an hour late.', ['The flight leaves in an hour.', 'The flight is cancelled.', 'The flight is an hour early.'], 'retard = delay.'),
    mcq('“Une valise” is…', 'a suitcase', ['a travel agent', 'a passport', 'a hotel room'], 'valise = suitcase.'),
    mcq('“J’ai réservé une chambre” means…', 'I booked a room.', ['I cleaned a room.', 'I left a room.', 'I want a room.'], 'réserver = to book.'),
    mcq('How do you ask the departure time of a train?', 'À quelle heure part le train ?', ['Où est le train ?', 'Combien coûte le train ?', 'Quel train est le plus rapide ?'], 'partir = to leave.'),
    mcq('“Visiter un musée” means…', 'to visit a museum', ['to build a museum', 'to sell a museum', 'to close a museum'], 'visiter = to visit a place.'),
    mcq('Listen. Where does the traveller go?', 'Montreal', ['Toronto', 'Ottawa', 'Québec'], 'Un billet pour Montréal.', { audio: 'Un aller-retour pour Montréal, s’il vous plaît.' }),
    mcq('Listen. What is the problem?', 'The train is late.', ['The train is full.', 'The ticket is expensive.', 'The station is closed.'], 'retard.', { audio: 'Attention, le train de Toronto a vingt minutes de retard.' }),
    typed('Type the French for “a ticket”.', ['un billet'], 'billet is masculine.'),
    typed('Type the French for “by plane”.', ['en avion'], 'en avion / en train / en bus.'),
    order('Put the words in order: “A ticket to Ottawa, please.”', 'Un billet pour Ottawa, s’il vous plaît.', ['Un', 'billet', 'pour', 'Ottawa,', 's’il', 'vous', 'plaît.'], 'billet pour + city.'),
  ],
}

export const objectsMeasures: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Describing objects — what they are made of, how they look and how big or heavy they are — is key for shopping, lost property and descriptions. Canada uses the metric system: grams, kilos, litres, metres, centimetres, degrees Celsius.' },
    {
      type: 'phrases',
      title: 'Personal objects',
      items: [
        { fr: 'une clé', en: 'a key' }, { fr: 'un téléphone portable (cellulaire)', en: 'a mobile phone' }, { fr: 'un portefeuille', en: 'a wallet' },
        { fr: 'un sac à dos', en: 'a backpack' }, { fr: 'des lunettes', en: 'glasses' }, { fr: 'un ordinateur', en: 'a computer' },
        { fr: 'un stylo / un cahier', en: 'a pen / a notebook' }, { fr: 'une montre', en: 'a watch' },
      ],
    },
    {
      type: 'table',
      title: 'Materials and patterns',
      head: ['French', 'Meaning'],
      rows: [['en bois', 'made of wood'], ['en plastique', 'plastic'], ['en métal', 'metal'], ['en coton', 'cotton'], ['à rayures', 'striped'], ['à carreaux', 'checked'], ['à pois', 'spotted'], ['uni', 'plain']],
    },
    {
      type: 'phrases',
      title: 'Measures',
      items: [
        { fr: 'un gramme / un kilo', en: 'a gram / a kilo' }, { fr: 'un litre', en: 'a litre' }, { fr: 'un mètre / un centimètre', en: 'a metre / a centimetre' },
        { fr: 'Il mesure un mètre quatre-vingts.', en: 'He is 1.80 m tall.' }, { fr: 'Ça pèse deux kilos.', en: 'It weighs two kilos.' },
        { fr: 'Il fait vingt degrés.', en: 'It is twenty degrees.' },
      ],
    },
    { type: 'phrases', title: 'Lost property', items: [{ fr: 'J’ai perdu mon portefeuille.', en: 'I lost my wallet.' }, { fr: 'Il est noir, en cuir.', en: 'It is black, made of leather.' }, { fr: 'Je l’ai laissé dans le bus.', en: 'I left it on the bus.' }] },
  ],
  questions: [
    mcq('“Un portefeuille” is…', 'a wallet', ['a briefcase', 'a map', 'a key'], 'portefeuille = wallet.'),
    mcq('“Une clé” is…', 'a key', ['a lock', 'a door', 'a coin'], 'clé = key.'),
    mcq('“Des lunettes” are…', 'glasses', ['lenses', 'books', 'watches'], 'lunettes = glasses.'),
    mcq('“En bois” means…', 'made of wood', ['made of glass', 'made of paper', 'made of gold'], 'bois = wood.'),
    mcq('“À rayures” means…', 'striped', ['spotted', 'checked', 'plain'], 'rayures = stripes.'),
    mcq('“À carreaux” means…', 'checked', ['striped', 'spotted', 'plain'], 'carreaux = squares.'),
    mcq('“Il mesure un mètre quatre-vingts” means…', 'He is 1.80 m tall.', ['He weighs 180 kg.', 'He is 18 years old.', 'He lives 1.8 km away.'], 'mesurer = to measure / be tall.'),
    mcq('“Ça pèse deux kilos” means…', 'It weighs two kilos.', ['It costs two euros.', 'It is two metres long.', 'It lasts two hours.'], 'peser = to weigh.'),
    mcq('“J’ai perdu mon portefeuille” means…', 'I lost my wallet.', ['I found my wallet.', 'I bought a wallet.', 'I opened my wallet.'], 'perdre = to lose.'),
    mcq('Listen. What did the person lose?', 'A phone', ['A key', 'A wallet', 'Glasses'], 'téléphone.', { audio: 'J’ai perdu mon téléphone portable dans le métro.' }),
    typed('Type the French for “a kilo”.', ['un kilo'], 'kilo is masculine.'),
    typed('Type the French for “made of cotton”.', ['en coton'], 'en + material.'),
    order('Put the words in order: “I lost my keys.”', 'J’ai perdu mes clés.', ['J’ai', 'perdu', 'mes', 'clés.'], 'passé composé of perdre.'),
  ],
}

export const peopleRelations: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Official forms, immigration documents and the TCF all ask for personal details. Learn the words and how to say your contact information aloud.' },
    {
      type: 'table',
      title: 'État civil (personal details)',
      head: ['French', 'Meaning'],
      rows: [
        ['le nom de famille', 'family name'], ['le prénom', 'first name'], ['la date de naissance', 'date of birth'], ['le lieu de naissance', 'place of birth'],
        ['la nationalité', 'nationality'], ['l’adresse (f)', 'address'], ['le code postal', 'postal code'], ['le numéro de téléphone', 'phone number'],
        ['le courriel / l’adresse électronique', 'email'], ['la profession', 'occupation'],
        ['célibataire / marié(e) / divorcé(e) / veuf, veuve', 'single / married / divorced / widowed'],
      ],
    },
    {
      type: 'phrases',
      title: 'Giving your details aloud',
      items: [
        { fr: 'Mon nom est Diallo, D-I-A-L-L-O.', en: 'My surname is Diallo, D-I-A-L-L-O.' },
        { fr: 'Je suis né(e) le douze mars mille neuf cent quatre-vingt-dix.', en: 'I was born on 12 March 1990.' },
        { fr: 'J’habite au douze, rue Sainte-Catherine Ouest, à Montréal.', en: 'I live at 12 Sainte-Catherine Street West, in Montreal.' },
        { fr: 'Mon code postal est H3B 1A1.', en: 'My postal code is H3B 1A1.' },
        { fr: 'Mon courriel est ada point diallo arobase exemple point ca.', en: 'My email is ada.diallo@example.ca.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Relationships',
      items: [
        { fr: 'un ami / une amie', en: 'a friend' }, { fr: 'un copain / une copine', en: 'a friend / a boyfriend / girlfriend (informal)' },
        { fr: 'un collègue / une collègue', en: 'a colleague' }, { fr: 'un voisin / une voisine', en: 'a neighbour' },
        { fr: 'un camarade de classe', en: 'a classmate' }, { fr: 'le patron / la patronne', en: 'the boss' },
      ],
    },
    { type: 'tip', body: 'Years are said as “mille neuf cent quatre-vingt-dix” (1990) or, in the 2000s, “deux mille vingt-six” (2026). Canadian postal codes read letter-digit-letter, digit-letter-digit.' },
  ],
  questions: [
    mcq('“Le prénom” is…', 'the first name', ['the surname', 'the nickname', 'the title'], 'prénom = first name.'),
    mcq('“Le nom de famille” is…', 'the family name', ['the first name', 'the town', 'the signature'], 'nom de famille = surname.'),
    mcq('“Célibataire” means…', 'single', ['married', 'divorced', 'widowed'], 'célibataire = single.'),
    mcq('“Divorcé” means…', 'divorced', ['single', 'married', 'widowed'], 'divorcé = divorced.'),
    mcq('“La date de naissance” is…', 'the date of birth', ['the date of arrival', 'the date of marriage', 'the date of death'], 'naissance = birth.'),
    mcq('“Un voisin” is…', 'a neighbour', ['a visitor', 'a colleague', 'a classmate'], 'voisin = neighbour.'),
    mcq('“Un collègue” is…', 'a colleague', ['a college', 'a boss', 'a friend'], 'collègue = coworker.'),
    mcq('“Le courriel” is…', 'the email', ['the mail carrier', 'the courier', 'the courtyard'], 'courriel = email (Canadian French).'),
    mcq('How is 1990 said?', 'mille neuf cent quatre-vingt-dix', ['dix-neuf quatre-vingt-dix', 'mil neuf cents quatre-vingt-dix', 'mille neuf quatre-vingt-dix'], 'mille + neuf cent + quatre-vingt-dix.'),
    mcq('Listen. What is the phone number?', '514 555 0123', ['514 555 0132', '541 555 0123', '514 550 0123'], 'cinq-un-quatre… (digit pairs).', { audio: 'Mon numéro est le cinq un quatre, cinq cinq cinq, zéro un deux trois.' }),
    typed('Type the French for “date of birth”.', ['date de naissance', 'la date de naissance'], 'date de naissance.'),
    typed('Type the French for “my first name” (mon …).', ['mon prénom'], 'prénom is masculine.'),
    order('Put the words in order: “I live in Montreal.”', 'J’habite à Montréal.', ['J’habite', 'à', 'Montréal.'], 'à + city.'),
  ],
}
