import { mcq, order, typed, type LessonContentSeed } from '../types'

export const repeatHelp: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'You will not understand everything — nobody does at first. What matters is knowing how to ASK for help in French. These phrases keep a conversation going, and they also earn credit in the TCF speaking interview because they show you can manage communication.' },
    {
      type: 'phrases',
      title: 'When you do not understand',
      items: [
        { fr: 'Pardon ?', en: 'Sorry? / Pardon?' },
        { fr: 'Pouvez-vous répéter, s’il vous plaît ?', en: 'Can you repeat, please?' },
        { fr: 'Pouvez-vous parler plus lentement ?', en: 'Can you speak more slowly?' },
        { fr: 'Je ne comprends pas.', en: 'I do not understand.' },
        { fr: 'Je n’ai pas compris.', en: 'I did not understand.' },
        { fr: 'Qu’est-ce que ça veut dire ?', en: 'What does that mean?' },
      ],
    },
    {
      type: 'phrases',
      title: 'When you need a word',
      items: [
        { fr: 'Comment dit-on “bill” en français ?', en: 'How do you say “bill” in French?' },
        { fr: 'Comment ça s’écrit ?', en: 'How is that spelled?' },
        { fr: 'Comment ça se prononce ?', en: 'How is that pronounced?' },
        { fr: 'Je ne sais pas.', en: 'I do not know.' },
        { fr: 'Je cherche le mot…', en: 'I am looking for the word…' },
      ],
    },
    {
      type: 'phrases',
      title: 'Classroom instructions (you will hear these in vous form)',
      items: [
        { fr: 'Ouvrez votre livre.', en: 'Open your book.' }, { fr: 'Écoutez.', en: 'Listen.' }, { fr: 'Répétez.', en: 'Repeat.' },
        { fr: 'Écrivez votre nom.', en: 'Write your name.' }, { fr: 'Lisez le texte.', en: 'Read the text.' }, { fr: 'Regardez le tableau.', en: 'Look at the board.' },
      ],
    },
    { type: 'tip', body: 'Never stay silent in the exam. If you lose the thread, say “Pardon, pouvez-vous répéter ?” — it is better than silence, and it is real French.' },
  ],
  questions: [
    mcq('How do you ask someone to repeat?', 'Pouvez-vous répéter, s’il vous plaît ?', ['Pouvez-vous écrire, s’il vous plaît ?', 'Pouvez-vous partir, s’il vous plaît ?', 'Pouvez-vous payer, s’il vous plaît ?'], 'répéter = to repeat.'),
    mcq('How do you ask someone to speak more slowly?', 'Pouvez-vous parler plus lentement ?', ['Pouvez-vous parler plus fort ?', 'Pouvez-vous parler plus vite ?', 'Pouvez-vous parler moins ?'], 'lentement = slowly.'),
    mcq('“Je n’ai pas compris” means…', 'I did not understand.', ['I do not know.', 'I did not hear anything.', 'I am not coming.'], 'comprendre = to understand.'),
    mcq('“Qu’est-ce que ça veut dire ?” means…', 'What does that mean?', ['What is that?', 'Who said that?', 'Where is that?'], 'vouloir dire = to mean.'),
    mcq('“Comment dit-on ‘bill’ en français ?” asks…', 'how to say a word in French', ['where the bill is', 'how much the bill is', 'who pays the bill'], 'dire = to say.'),
    mcq('“Ouvrez votre livre” means…', 'Open your book.', ['Close your book.', 'Read your book.', 'Buy your book.'], 'ouvrir = to open.'),
    mcq('“Écoutez” means…', 'Listen.', ['Write.', 'Repeat.', 'Read.'], 'écouter = to listen.'),
    mcq('“Répétez, s’il vous plaît” means…', 'Repeat, please.', ['Respond, please.', 'Wait, please.', 'Read, please.'], 'répéter.'),
    mcq('Listen. What does the teacher say?', 'Write your name.', ['Open your book.', 'Repeat the word.', 'Listen carefully.'], 'Écrivez votre nom.', { audio: 'Écrivez votre nom, s’il vous plaît.' }),
    mcq('Listen. What does the teacher say?', 'Look at the board.', ['Close the door.', 'Read the text.', 'Listen to the song.'], 'Regardez le tableau.', { audio: 'Regardez le tableau.' }),
    typed('Type the French for “I do not understand.”', 'je ne comprends pas', 'comprendre: je comprends.'),
    typed('Type the French for “How is that spelled?” (Comment ça…)', 'comment ça s’écrit', 'Comment ça s’écrit ?'),
    order('Put the words in order: “Can you speak more slowly?”', 'Pouvez-vous parler plus lentement ?', ['Pouvez-vous', 'parler', 'plus', 'lentement', '?'], 'Inversion question.'),
  ],
}

export const appointments: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Phone conversations are hard because you cannot see the speaker. Learn the fixed phrases — they are very predictable. Appointments (rendez-vous) and calls appear in daily life and in TCF listening.' },
    {
      type: 'phrases',
      title: 'On the phone',
      items: [
        { fr: 'Allô ? / Bonjour, ici Amina Diallo.', en: 'Hello? / Hello, this is Amina Diallo.' },
        { fr: 'Je voudrais parler à Monsieur Roy, s’il vous plaît.', en: 'I would like to speak to Mr. Roy, please.' },
        { fr: 'C’est de la part de qui ?', en: 'Who is calling?' },
        { fr: 'Ne quittez pas. / Un instant, je vous le passe.', en: 'Please hold. / One moment, I will put you through.' },
        { fr: 'Il n’est pas là. Voulez-vous laisser un message ?', en: 'He is not here. Would you like to leave a message?' },
        { fr: 'Je vais rappeler plus tard.', en: 'I will call back later.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Making an appointment',
      items: [
        { fr: 'Je voudrais prendre rendez-vous.', en: 'I would like to make an appointment.' },
        { fr: 'Quel jour vous convient ?', en: 'Which day suits you?' },
        { fr: 'Je suis disponible mardi à dix heures.', en: 'I am available on Tuesday at ten.' },
        { fr: 'Ça vous convient ? — Oui, c’est parfait.', en: 'Does that suit you? — Yes, that is perfect.' },
        { fr: 'Je dois annuler mon rendez-vous.', en: 'I have to cancel my appointment.' },
        { fr: 'Pouvons-nous déplacer le rendez-vous à jeudi ?', en: 'Can we move the appointment to Thursday?' },
      ],
    },
    {
      type: 'dialogue',
      title: 'Chez le médecin',
      lines: [
        { who: 'Secrétaire', fr: 'Clinique du Parc, bonjour.', en: 'Park Clinic, hello.' },
        { who: 'Patient', fr: 'Bonjour, je voudrais prendre rendez-vous avec le docteur Martin.', en: 'Hello, I would like an appointment with Dr Martin.' },
        { who: 'Secrétaire', fr: 'Mardi à quinze heures trente, ça vous convient ?', en: 'Tuesday at 3:30 pm, does that suit you?' },
        { who: 'Patient', fr: 'Oui, c’est parfait. Merci, au revoir.', en: 'Yes, perfect. Thank you, goodbye.' },
      ],
    },
    { type: 'tip', body: 'In French you say “prendre rendez-vous” (take an appointment), not “faire”. The phone-number pairs you learned (zéro six, douze…) are used to give contact numbers.' },
  ],
  questions: [
    mcq('“Je voudrais prendre rendez-vous” means…', 'I would like to make an appointment.', ['I would like to cancel a meeting.', 'I would like to eat.', 'I would like to call.'], 'prendre rendez-vous.'),
    mcq('“C’est de la part de qui ?” is asked to find out…', 'who is calling', ['who is invited', 'who pays', 'who is absent'], 'de la part de = on behalf of.'),
    mcq('“Ne quittez pas” means…', 'Please hold.', ['Do not leave the country.', 'Call again.', 'Hurry up.'], 'quitter = to leave; on the phone, hold.'),
    mcq('“Je dois annuler mon rendez-vous” means…', 'I have to cancel my appointment.', ['I have to confirm my appointment.', 'I want to move my appointment.', 'I have a new appointment.'], 'annuler = to cancel.'),
    mcq('“Quel jour vous convient ?” asks…', 'which day suits you', ['which day it is', 'which day you were absent', 'which day you prefer to eat'], 'convenir = to suit.'),
    mcq('“Pouvons-nous déplacer le rendez-vous ?” asks to…', 'move the appointment', ['cancel the appointment', 'confirm the appointment', 'forget the appointment'], 'déplacer = to move.'),
    mcq('Listen. When is the appointment?', 'Tuesday at 3:30', ['Thursday at 3:30', 'Tuesday at 1:30', 'Friday at 3:00'], 'mardi à quinze heures trente.', { audio: 'Votre rendez-vous est mardi à quinze heures trente.' }),
    mcq('Listen. Why does the person call?', 'To cancel an appointment', ['To make an appointment', 'To ask for directions', 'To order food'], 'annuler.', { audio: 'Bonjour, je dois annuler mon rendez-vous de jeudi, s’il vous plaît.' }),
    mcq('Listen. What does the secretary say?', 'He is not here.', ['He is on the phone.', 'He is coming.', 'He is busy tomorrow.'], 'Il n’est pas là.', { audio: 'Monsieur Roy n’est pas là. Voulez-vous laisser un message ?' }),
    typed('Type the French for “I would like to make an appointment.”', 'je voudrais prendre rendez-vous', 'prendre rendez-vous.'),
    typed('Type the French for “Please hold.” (2 words)', 'ne quittez pas', 'Ne quittez pas.'),
    order('Put the words in order: “Does that suit you?”', 'Ça vous convient ?', ['Ça', 'vous', 'convient', '?'], 'Ça vous convient ?'),
  ],
}

export const invitations: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Social French is made of small, predictable formulas. Knowing how to invite, accept, refuse politely and congratulate shows respect — important in French-speaking Canada, where politeness matters.' },
    {
      type: 'phrases',
      title: 'Inviting',
      items: [
        { fr: 'Tu es libre samedi soir ?', en: 'Are you free on Saturday evening?' },
        { fr: 'Je t’invite à dîner chez moi.', en: 'I am inviting you to dinner at my place.' },
        { fr: 'Est-ce que tu veux venir au cinéma ?', en: 'Do you want to come to the cinema?' },
        { fr: 'On pourrait aller au restaurant.', en: 'We could go to a restaurant.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Accepting and refusing',
      items: [
        { fr: 'Avec plaisir ! / Bonne idée !', en: 'With pleasure! / Good idea!' },
        { fr: 'Merci, c’est gentil.', en: 'Thank you, that is kind.' },
        { fr: 'Désolé(e), je ne peux pas.', en: 'Sorry, I cannot.' },
        { fr: 'Malheureusement, je suis occupé(e).', en: 'Unfortunately, I am busy.' },
        { fr: 'Une autre fois, peut-être ?', en: 'Another time, maybe?' },
      ],
    },
    {
      type: 'phrases',
      title: 'Wishes and congratulations',
      items: [
        { fr: 'Joyeux anniversaire !', en: 'Happy birthday!' }, { fr: 'Bonne année !', en: 'Happy New Year!' },
        { fr: 'Félicitations !', en: 'Congratulations!' }, { fr: 'Bon voyage !', en: 'Have a good trip!' },
        { fr: 'Bonne chance !', en: 'Good luck!' }, { fr: 'Bon appétit !', en: 'Enjoy your meal!' },
        { fr: 'Santé !', en: 'Cheers!' }, { fr: 'Bon courage !', en: 'Keep it up! / Good luck!' },
      ],
    },
    { type: 'tip', body: 'A polite refusal always has three parts: thanks, apology, reason. “Merci pour l’invitation, mais je ne peux pas : je travaille samedi.”' },
  ],
  questions: [
    mcq('“Tu es libre samedi ?” asks…', 'if you are free on Saturday', ['if you are free of charge', 'if you are tired', 'if you are late'], 'libre = free (available).'),
    mcq('Which phrase accepts an invitation?', 'Avec plaisir !', ['Malheureusement non.', 'Désolé, je suis occupé.', 'Une autre fois.'], 'Avec plaisir = with pleasure.'),
    mcq('Which phrase refuses politely?', 'Désolé, je ne peux pas.', ['Avec plaisir !', 'Bonne idée !', 'D’accord !'], 'Désolé + ne peux pas.'),
    mcq('“Joyeux anniversaire !” is said on…', 'a birthday', ['New Year’s Day', 'a wedding day', 'a graduation'], 'anniversaire = birthday.'),
    mcq('You pass your exam. Your friend says…', 'Félicitations !', ['Bon appétit !', 'Bon voyage !', 'Santé !'], 'Félicitations = congratulations.'),
    mcq('Before a meal you say…', 'Bon appétit !', ['Bonne chance !', 'Bon voyage !', 'Joyeux Noël !'], 'Bon appétit.'),
    mcq('Someone leaves on a trip. You say…', 'Bon voyage !', ['Bon appétit !', 'Félicitations !', 'Bonne année !'], 'Bon voyage.'),
    mcq('“On pourrait aller au restaurant” means…', 'We could go to a restaurant.', ['We went to a restaurant.', 'We must go to a restaurant.', 'We go to a restaurant every day.'], 'conditional = suggestion.'),
    mcq('Listen. What does the friend do?', 'He invites her to dinner', ['He cancels dinner', 'He orders food', 'He asks for directions'], 'Je t’invite à dîner.', { audio: 'Samedi soir, je t’invite à dîner chez moi. Tu es libre ?' }),
    mcq('Listen. How does she answer?', 'She accepts', ['She refuses', 'She is late', 'She does not know'], 'Avec plaisir.', { audio: 'Avec plaisir ! À quelle heure ?' }),
    typed('Type the French for “Happy birthday!” (two words)', 'joyeux anniversaire', 'Joyeux anniversaire !'),
    typed('Type the French for “Congratulations!” (one word, plural)', 'félicitations', 'Félicitations !'),
    order('Put the words in order: “Sorry, I cannot.”', 'Désolé, je ne peux pas.', ['Désolé,', 'je', 'ne', 'peux', 'pas.'], 'ne… pas around the verb.'),
  ],
}

export const weather: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Weather is a daily topic in Canada — and a classic listening item. To ask about it say Quel temps fait-il ? To describe it use il fait + adjective, or a weather verb: il pleut, il neige.' },
    {
      type: 'phrases',
      title: 'Il fait…',
      items: [
        { fr: 'Il fait beau / mauvais.', en: 'The weather is nice / bad.' }, { fr: 'Il fait chaud / froid / frais / doux.', en: 'It is hot / cold / cool / mild.' },
        { fr: 'Il fait vingt degrés.', en: 'It is twenty degrees.' }, { fr: 'Il fait moins dix.', en: 'It is minus ten.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Verbs and other expressions',
      items: [
        { fr: 'Il pleut.', en: 'It is raining.' }, { fr: 'Il neige.', en: 'It is snowing.' }, { fr: 'Il y a du soleil.', en: 'It is sunny.' },
        { fr: 'Il y a du vent.', en: 'It is windy.' }, { fr: 'Il y a des nuages. / Le ciel est nuageux.', en: 'It is cloudy.' },
        { fr: 'Il y a une tempête de neige.', en: 'There is a snowstorm.' }, { fr: 'Il y a du verglas.', en: 'There is black ice.' },
      ],
    },
    {
      type: 'table',
      title: 'Seasons',
      head: ['Season', 'English', 'In…'],
      rows: [['le printemps', 'spring', 'au printemps'], ['l’été', 'summer', 'en été'], ['l’automne', 'autumn / fall', 'en automne'], ['l’hiver', 'winter', 'en hiver']],
    },
    {
      type: 'phrases',
      title: 'Holidays',
      items: [
        { fr: 'Noël (le 25 décembre)', en: 'Christmas' }, { fr: 'le jour de l’An (le 1er janvier)', en: 'New Year’s Day' },
        { fr: 'la fête du Canada (le 1er juillet)', en: 'Canada Day' }, { fr: 'la Saint-Jean-Baptiste (le 24 juin, Québec)', en: 'Québec’s national holiday' },
        { fr: 'l’Action de grâce', en: 'Thanksgiving (Canada)' }, { fr: 'Pâques', en: 'Easter' },
      ],
    },
  ],
  questions: [
    mcq('“Il pleut” means…', 'It is raining.', ['It is snowing.', 'It is windy.', 'It is hot.'], 'pleuvoir = to rain.'),
    mcq('“Il neige” means…', 'It is snowing.', ['It is raining.', 'It is cold only.', 'It is cloudy.'], 'neiger = to snow.'),
    mcq('“Il fait froid” means…', 'It is cold.', ['It is hot.', 'It is nice.', 'It is cloudy.'], 'faire + adjective.'),
    mcq('“Il y a du vent” means…', 'It is windy.', ['It is sunny.', 'It is raining.', 'It is foggy.'], 'vent = wind.'),
    mcq('How do you say “It is −10°”?', 'Il fait moins dix.', ['Il est moins dix.', 'Il a moins dix.', 'Il fait dix moins.'], 'faire + moins + number.'),
    mcq('Which means “summer”?', 'l’été', ['l’hiver', 'l’automne', 'le printemps'], 'été = summer.'),
    mcq('“En hiver” means…', 'in winter', ['in summer', 'in spring', 'in autumn'], 'hiver = winter.'),
    mcq('“Au printemps” means…', 'in spring', ['in autumn', 'in winter', 'in summer'], 'printemps = spring.'),
    mcq('“La fête du Canada” is on…', '1 July', ['24 June', '25 December', '14 July'], 'Canada Day is 1 July; 24 June is Québec’s Saint-Jean-Baptiste.'),
    mcq('Listen. What is the weather?', 'It is snowing.', ['It is raining.', 'It is sunny.', 'It is windy.'], 'Il neige.', { audio: 'Aujourd’hui, il neige et il fait moins cinq.' }),
    mcq('Listen. What is the temperature?', '25°', ['15°', '5°', '52°'], 'vingt-cinq degrés.', { audio: 'Demain, il fait beau, vingt-cinq degrés.' }),
    typed('Type the French for “It is raining.”', 'il pleut', 'Il pleut.'),
    typed('Type the French for “What is the weather like?” (Quel temps …)', 'quel temps fait-il', 'Quel temps fait-il ?'),
  ],
}
