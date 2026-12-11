import { mcq, order, typed, type LessonContentSeed } from '../types'

export const booking: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Booking a trip means understanding precise details — dates, prices, what is included, conditions — and being able to ask questions. Learn the vocabulary and the polite formulas for requests.' },
    {
      type: 'phrases',
      title: 'Hotel',
      items: [
        { fr: 'Je voudrais réserver une chambre pour deux nuits.', en: 'I would like to book a room for two nights.' },
        { fr: 'une chambre simple / double', en: 'a single / double room' }, { fr: 'avec salle de bain / avec vue', en: 'with bathroom / with a view' },
        { fr: 'Le petit-déjeuner est-il inclus ?', en: 'Is breakfast included?' }, { fr: 'À quelle heure est l’arrivée / le départ ?', en: 'What time is check-in / check-out?' },
        { fr: 'Quel est le tarif par nuit ?', en: 'What is the rate per night?' }, { fr: 'Je voudrais annuler ma réservation.', en: 'I would like to cancel my booking.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Transport',
      items: [
        { fr: 'un billet électronique', en: 'an e-ticket' }, { fr: 'un vol direct / avec escale', en: 'a direct flight / with a stopover' },
        { fr: 'un aller simple / un aller-retour', en: 'one-way / return' }, { fr: 'les bagages (m. pl.)', en: 'luggage' },
        { fr: 'la correspondance', en: 'the connection' }, { fr: 'la porte d’embarquement', en: 'the boarding gate' },
        { fr: 'l’enregistrement (m)', en: 'check-in (airport)' }, { fr: 'un siège côté couloir / côté hublot', en: 'an aisle / window seat' },
      ],
    },
    {
      type: 'dialogue',
      title: 'À la réception',
      lines: [
        { who: 'Client', fr: 'Bonjour, j’ai réservé une chambre double au nom de Diallo.', en: 'Hello, I booked a double room in the name of Diallo.' },
        { who: 'Réceptionniste', fr: 'Oui, pour trois nuits, du douze au quinze. Votre passeport, s’il vous plaît.', en: 'Yes, for three nights, from the 12th to the 15th. Your passport, please.' },
        { who: 'Client', fr: 'Le petit-déjeuner est-il inclus ?', en: 'Is breakfast included?' },
        { who: 'Réceptionniste', fr: 'Oui, de sept heures à dix heures, au rez-de-chaussée.', en: 'Yes, from 7 to 10, on the ground floor.' },
      ],
    },
    { type: 'tip', body: 'Dates in bookings: “du douze au quinze” = from the 12th to the 15th; “pour deux nuits” = for two nights (nights, not days).' },
  ],
  questions: [
    mcq('“Une chambre double” is…', 'a double room', ['a room for two nights', 'two rooms', 'a room with two doors'], 'double = double.'),
    mcq('“Pour deux nuits” means…', 'for two nights', ['for two days only', 'in two nights', 'two times a night'], 'nuit = night.'),
    mcq('“Le petit-déjeuner est inclus” means…', 'Breakfast is included.', ['Breakfast is extra.', 'Breakfast is cancelled.', 'There is no breakfast.'], 'inclus = included.'),
    mcq('“Un aller-retour” is…', 'a return ticket', ['a one-way ticket', 'a delayed ticket', 'a first-class ticket'], 'aller-retour.'),
    mcq('“Un vol avec escale” is…', 'a flight with a stopover', ['a direct flight', 'a cancelled flight', 'a cheap flight'], 'escale = stopover.'),
    mcq('“La correspondance” is…', 'the connection', ['the correspondence only', 'the luggage', 'the delay'], 'correspondance = connection.'),
    mcq('“La porte d’embarquement” is…', 'the boarding gate', ['the front door', 'the exit', 'the check-in desk'], 'embarquement = boarding.'),
    mcq('“Je voudrais annuler ma réservation” means…', 'I would like to cancel my booking.', ['I would like to confirm my booking.', 'I would like to change my room.', 'I have no booking.'], 'annuler = to cancel.'),
    mcq('Listen. How many nights?', 'Three', ['Two', 'Four', 'Five'], 'trois nuits.', { audio: 'Votre chambre est réservée pour trois nuits, du douze au quinze.' }),
    mcq('Listen. What does the guest ask?', 'If breakfast is included', ['The price', 'The check-out time', 'Where the lift is'], 'petit-déjeuner.', { audio: 'Le petit-déjeuner est-il inclus dans le prix ?' }),
    typed('Type the French for “a single room”.', ['une chambre simple'], 'chambre is feminine.'),
    typed('Type the French for “luggage”.', ['les bagages', 'bagages'], 'bagages (m. pl.).'),
    order('Put the words in order: “I would like to book a room for two nights.”', 'Je voudrais réserver une chambre pour deux nuits.', ['Je', 'voudrais', 'réserver', 'une', 'chambre', 'pour', 'deux', 'nuits.'], 'Je voudrais + infinitive.'),
  ],
}

export const airportStation: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Public announcements are fast and often slightly distorted, but they follow fixed formulas. Learn the formulas and you will catch the key information: destination, time, platform or gate, and the problem. In the TCF listening you hear each recording only once, so listen for numbers and times.' },
    {
      type: 'phrases',
      title: 'Announcements (heard in stations and airports)',
      items: [
        { fr: 'Le train à destination de Toronto partira à quatorze heures dix, voie trois.', en: 'The train to Toronto will leave at 14:10 from platform 3.' },
        { fr: 'Le vol Air Canada cent vingt-deux est retardé de quarante minutes.', en: 'Air Canada flight 122 is delayed by forty minutes.' },
        { fr: 'Les passagers sont priés de se présenter à la porte douze.', en: 'Passengers are requested to go to gate 12.' },
        { fr: 'Ce train est annulé en raison d’un incident technique.', en: 'This train is cancelled because of a technical problem.' },
        { fr: 'Dernier appel pour les passagers du vol pour Montréal.', en: 'Last call for passengers on the Montréal flight.' },
        { fr: 'Veuillez ne pas laisser vos bagages sans surveillance.', en: 'Please do not leave your luggage unattended.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Talking to staff',
      items: [
        { fr: 'Excusez-moi, de quelle voie part le train pour Ottawa ?', en: 'Excuse me, which platform does the Ottawa train leave from?' },
        { fr: 'J’ai raté ma correspondance.', en: 'I missed my connection.' },
        { fr: 'Ma valise n’est pas arrivée.', en: 'My suitcase has not arrived.' },
        { fr: 'Où est le service des objets perdus ?', en: 'Where is the lost property office?' },
        { fr: 'Pouvez-vous me rembourser le billet ?', en: 'Can you refund my ticket?' },
      ],
    },
    { type: 'tip', body: '“Voie” (platform, in a station) and “quai” (platform edge) are both used; at airports it is “porte” (gate).' },
  ],
  questions: [
    mcq('Listen. What time does the train leave?', '14:10', ['14:50', '12:10', '4:10 pm only'], 'quatorze heures dix.', { audio: 'Le train à destination de Toronto partira à quatorze heures dix, voie trois.' }),
    mcq('Listen. Which platform?', '3', ['2', '13', '30'], 'voie trois.', { audio: 'Le train à destination de Toronto partira à quatorze heures dix, voie trois.' }),
    mcq('Listen. How long is the delay?', '40 minutes', ['14 minutes', '4 minutes', '60 minutes'], 'quarante minutes.', { audio: 'Le vol Air Canada cent vingt-deux est retardé de quarante minutes.' }),
    mcq('Listen. What is the problem?', 'The train is cancelled', ['The train is full', 'The train is late', 'The station is closed'], 'annulé.', { audio: 'Ce train est annulé en raison d’un incident technique.' }),
    mcq('Listen. Where should passengers go?', 'Gate 12', ['Gate 2', 'Platform 12', 'The exit'], 'porte douze.', { audio: 'Les passagers du vol pour Montréal sont priés de se présenter à la porte douze.' }),
    mcq('“Dernier appel” means…', 'last call', ['last stop', 'last row', 'last flight'], 'appel = call.'),
    mcq('“Retardé” means…', 'delayed', ['cancelled', 'confirmed', 'early'], 'retard = delay.'),
    mcq('“J’ai raté ma correspondance” means…', 'I missed my connection.', ['I lost my luggage.', 'I booked a connection.', 'I changed my ticket.'], 'rater = to miss.'),
    mcq('“Le service des objets perdus” is…', 'lost property', ['customer service', 'security', 'the ticket office'], 'objets perdus = lost items.'),
    mcq('“Veuillez ne pas laisser vos bagages sans surveillance” means…', 'Do not leave your luggage unattended.', ['Please carry your luggage.', 'Your luggage is lost.', 'Check your luggage here.'], 'sans surveillance = unattended.'),
    typed('Type the French for “platform” (in a station, f.).', ['voie', 'la voie'], 'voie.'),
    typed('Type the French for “gate” (at the airport, f.).', ['porte', 'la porte'], 'porte.'),
    order('Put the words in order: “I missed my connection.”', 'J’ai raté ma correspondance.', ['J’ai', 'raté', 'ma', 'correspondance.'], 'passé composé.'),
  ],
}

const BROCHURE =
  'Parc de la Gatineau — visite guidée\nLa visite dure trois heures. Départ à 10 h devant le centre d’accueil. Prix : 15 $ par adulte, 8 $ pour les enfants de moins de 12 ans. Apportez des chaussures de marche et de l’eau. En cas de pluie, la visite est annulée et le billet est remboursé. Réservation obligatoire au 819 555 0147.'

const TIMETABLE =
  'Train Montréal – Québec\nDépart de Montréal : 8 h 15, 12 h 30, 17 h 45.\nArrivée à Québec : 11 h 20, 15 h 35, 20 h 50.\nLe samedi, il n’y a pas de train à 12 h 30. Les billets s’achètent en ligne ou à la gare.'

export const touristInfo: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Tourist texts are short and packed with practical details: times, prices, conditions, advice. Read with a purpose: before you read, decide what you need to find (when? how much? what to bring?), then scan for it. You do not need every word.' },
    { type: 'text', title: 'Text 1 — Brochure', body: BROCHURE },
    { type: 'text', title: 'Text 2 — Timetable', body: TIMETABLE },
    {
      type: 'phrases',
      title: 'Words you will meet',
      items: [
        { fr: 'une visite guidée', en: 'a guided tour' }, { fr: 'obligatoire', en: 'compulsory' }, { fr: 'remboursé', en: 'refunded' },
        { fr: 'en cas de pluie', en: 'in case of rain' }, { fr: 'de moins de douze ans', en: 'under 12' }, { fr: 'à la gare', en: 'at the station' },
      ],
    },
    { type: 'tip', body: 'Check the small print: conditions often come at the end (“en cas de…”, “sauf…”, “obligatoire”). Exam questions love them.' },
  ],
  questions: [
    mcq('How long does the tour last?', 'Three hours', ['Two hours', 'Ten hours', 'One day'], 'dure trois heures.', { context: BROCHURE }),
    mcq('What time does the tour start?', '10:00', ['3:00', '12:00', '8:00'], 'Départ à 10 h.', { context: BROCHURE }),
    mcq('How much is a ticket for an adult?', '$15', ['$8', '$12', '$50'], '15 $ par adulte.', { context: BROCHURE }),
    mcq('How much for a child of 8?', '$8', ['$15', 'Free', '$12'], 'moins de 12 ans: 8 $.', { context: BROCHURE }),
    mcq('What should visitors bring?', 'Walking shoes and water', ['Swimsuits', 'Food only', 'A map only'], 'chaussures de marche et eau.', { context: BROCHURE }),
    mcq('What happens if it rains?', 'The tour is cancelled and refunded', ['The tour continues', 'The tour moves indoors', 'The price doubles'], 'annulée et remboursé.', { context: BROCHURE }),
    mcq('Is booking necessary?', 'Yes', ['No', 'Only on weekends', 'Only for groups'], 'obligatoire.', { context: BROCHURE }),
    mcq('Which is NOT a train from Montréal?', '10:00', ['8:15', '12:30', '5:45 pm'], '8 h 15, 12 h 30, 17 h 45.', { context: TIMETABLE }),
    mcq('When does the first train reach Québec?', '11:20', ['8:15', '12:30', '15:35'], 'arrivée 11 h 20.', { context: TIMETABLE }),
    mcq('What is different on Saturdays?', 'There is no 12:30 train', ['There is no train at all', 'The trains are free', 'Only one train'], 'pas de train à 12 h 30.', { context: TIMETABLE }),
    mcq('Where can you buy tickets?', 'Online or at the station', ['Only online', 'Only on the train', 'Only by phone'], 'en ligne ou à la gare.', { context: TIMETABLE }),
    typed('Type the French for “guided tour”.', ['visite guidée', 'une visite guidée'], 'visite guidée.'),
    order('Put the words in order: “Booking is compulsory.”', 'La réservation est obligatoire.', ['La', 'réservation', 'est', 'obligatoire.'], 'être + adjective.'),
  ],
}

export const travelEmail: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A clear, polite email to book or enquire is a very typical TCF task 1. Use VOUS with a business, state who you are and what you want, give the essential details (dates, number of people), ask your questions, then close politely.' },
    {
      type: 'text',
      title: 'Model email',
      body: 'Objet : Réservation d’une chambre\n\nMadame, Monsieur,\nJe voudrais réserver une chambre double pour deux personnes, du 12 au 15 juillet. Pourriez-vous me confirmer le tarif et si le petit-déjeuner est inclus ? Nous arriverons vers dix-huit heures. Je vous remercie d’avance de votre réponse.\nCordialement,\nAmina Diallo',
    },
    {
      type: 'phrases',
      title: 'Useful formulas (formal)',
      items: [
        { fr: 'Madame, Monsieur,', en: 'Dear Sir or Madam,' }, { fr: 'Je voudrais réserver…', en: 'I would like to book…' },
        { fr: 'Pourriez-vous me confirmer… ?', en: 'Could you confirm to me…?' }, { fr: 'Pourriez-vous m’envoyer des informations sur… ?', en: 'Could you send me information about…?' },
        { fr: 'Je vous remercie d’avance.', en: 'Thank you in advance.' }, { fr: 'Dans l’attente de votre réponse,', en: 'Awaiting your reply,' },
        { fr: 'Cordialement, / Veuillez agréer mes salutations distinguées.', en: 'Kind regards. / Yours faithfully (formal).' },
      ],
    },
    { type: 'mistake', wrong: 'Salut, je veux une chambre. Merci. Bises.', right: 'Madame, Monsieur, je voudrais réserver une chambre. Cordialement.', why: 'Use the formal register (vous, je voudrais, cordialement) with a business.' },
    { type: 'tip', body: 'Pourriez-vous… ? (conditional) is more polite than Pouvez-vous… ? In an exam, always give dates, number of people and one clear question.' },
  ],
  questions: [
    mcq('Which opening suits an email to a hotel?', 'Madame, Monsieur,', ['Salut !', 'Coucou,', 'Cher ami,'], 'unknown recipient, formal.'),
    mcq('Which request is most polite?', 'Pourriez-vous me confirmer le tarif ?', ['Dis-moi le tarif.', 'Je veux le tarif.', 'Le tarif ?'], 'pourriez-vous.'),
    mcq('Which closing is appropriate?', 'Cordialement,', ['Bises,', 'À plus !', 'Gros bisous,'], 'formal/neutral.'),
    mcq('“Je vous remercie d’avance” means…', 'Thank you in advance.', ['Thank you for your advance.', 'I thanked you before.', 'Thank you in front.'], 'd’avance = in advance.'),
    mcq('“Objet : Réservation d’une chambre” is…', 'the subject line', ['the signature', 'the greeting', 'the address'], 'objet = subject.'),
    mcq('Which detail is essential in a booking email?', 'The dates and the number of people', ['Your favourite colour', 'Your job title only', 'The weather forecast'], 'practical details.'),
    mcq('“Du 12 au 15 juillet” means…', 'from 12 to 15 July', ['on 12 or 15 July', 'in 12 July', 'for 15 days in July'], 'du… au…'),
    mcq('Which pair is consistent (formal)?', 'Pourriez-vous… ? / Cordialement,', ['Pourriez-vous… ? / Bises,', 'Peux-tu… ? / Cordialement,', 'Peux-tu… ? / Veuillez agréer…'], 'keep one register.'),
    typed('Type the French for “Dear Sir or Madam,”', ['madame, monsieur,', 'madame, monsieur'], 'Madame, Monsieur,'),
    typed('Type the French for “Kind regards,”', ['cordialement', 'cordialement,'], 'Cordialement,'),
    order('Put the words in order: “Could you confirm the price?”', 'Pourriez-vous me confirmer le tarif ?', ['Pourriez-vous', 'me', 'confirmer', 'le', 'tarif', '?'], 'Pourriez-vous + infinitive.'),
    order('Put the words in order: “I would like to book a room.”', 'Je voudrais réserver une chambre.', ['Je', 'voudrais', 'réserver', 'une', 'chambre.'], 'Je voudrais + infinitive.'),
    order('Put the words in order: “Thank you in advance.”', 'Je vous remercie d’avance.', ['Je', 'vous', 'remercie', 'd’avance.'], 'remercier + vous.'),
  ],
}
