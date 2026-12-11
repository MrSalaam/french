import { mcq, order, typed, type LessonContentSeed } from '../types'

const LIB =
  'Bibliothèque municipale\nHoraires : du lundi au vendredi, de 9 h à 18 h. Le samedi, de 10 h à 16 h. Fermé le dimanche et les jours fériés.\nInscription : gratuite pour les enfants. Adultes : 10 $ par an.'
const AD = 'À louer : appartement, deux pièces, près du métro. Cuisine équipée. 650 $ par mois, chauffage compris. Libre le 1er septembre. Téléphone : 514 555 0198.'

export const signsNotices: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'At A1 you are expected to understand short, practical written texts: signs, notices, opening hours and small ads. The key skill is scanning for the information you need — not translating every word. Read the text, then answer.' },
    {
      type: 'phrases',
      title: 'Common signs',
      items: [
        { fr: 'Entrée / Sortie', en: 'Entrance / Exit' }, { fr: 'Poussez / Tirez', en: 'Push / Pull' }, { fr: 'Défense de fumer / Interdit', en: 'No smoking / Forbidden' },
        { fr: 'Ouvert / Fermé', en: 'Open / Closed' }, { fr: 'Sortie de secours', en: 'Emergency exit' }, { fr: 'Attention', en: 'Caution' },
        { fr: 'Complet', en: 'Full / no vacancies' }, { fr: 'À louer / À vendre', en: 'For rent / For sale' }, { fr: 'Soldes', en: 'Sale' },
      ],
    },
    {
      type: 'text',
      title: 'Reading task 1 — Opening hours',
      body: 'Bibliothèque municipale\nHoraires : du lundi au vendredi, de 9 h à 18 h. Le samedi, de 10 h à 16 h. Fermé le dimanche et les jours fériés.\nInscription : gratuite pour les enfants. Adultes : 10 $ par an.',
    },
    {
      type: 'text',
      title: 'Reading task 2 — A small ad',
      body: 'À louer : appartement, deux pièces, près du métro. Cuisine équipée. 650 $ par mois, chauffage compris. Libre le 1er septembre. Téléphone : 514 555 0198.',
    },
    { type: 'tip', body: '“Les jours fériés” are public holidays; “chauffage compris” means heating is included; “une pièce” is a room (not a bedroom).' },
  ],
  questions: [
    mcq('Sign: “Sortie de secours”. What is it?', 'An emergency exit', ['A main entrance', 'A shop', 'A toilet'], 'secours = emergency.'),
    mcq('Sign: “Défense de fumer”. What does it mean?', 'No smoking', ['No parking', 'No entry', 'No photos'], 'défense de = forbidden to.'),
    mcq('Sign on a door: “Poussez”. What do you do?', 'Push', ['Pull', 'Knock', 'Wait'], 'pousser = to push.'),
    mcq('Sign: “Complet”. What does it mean?', 'There are no places left', ['The meal is complete', 'The shop is open', 'It is free'], 'complet = full.'),
    mcq('Sign: “Soldes”. What does it mean?', 'A sale', ['Sold out', 'Soldiers', 'Closed'], 'soldes = sales.'),
    mcq('When is the library open on Saturday?', '10 a.m. to 4 p.m.', ['9 a.m. to 6 p.m.', '10 a.m. to 6 p.m.', 'It is closed'], 'le samedi, de 10 h à 16 h.', { context: LIB }),
    mcq('When is it closed?', 'Sunday and public holidays', ['Monday', 'Saturday', 'Only in summer'], 'fermé le dimanche et les jours fériés.', { context: LIB }),
    mcq('How much is it for an adult each year?', '$10', ['It is free', '$16', '$18'], '10 $ par an.', { context: LIB }),
    mcq('How much is the rent?', '$650 per month', ['$650 per week', '$560 per month', '$6 500'], '650 $ par mois.', { context: AD }),
    mcq('Is heating included?', 'Yes', ['No', 'Only in winter', 'It does not say'], 'chauffage compris.', { context: AD }),
    mcq('When is it available?', 'September 1st', ['June 1st', 'September 10th', 'Immediately'], 'libre le 1er septembre.', { context: AD }),
    mcq('How many rooms?', 'Two', ['One', 'Three', 'Four'], 'deux pièces.', { context: AD }),
    typed('Type the French for “Closed” (on a shop door).', ['fermé'], 'fermé.'),
  ],
}

export const forms: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Filling in a form is a core A1 writing task: hotel registration, school or clinic registration, immigration paperwork. You must know each field name and write the information in the French way (day / month / year, family name first or last depending on the form).' },
    {
      type: 'table',
      title: 'Typical fields',
      head: ['Field', 'What to write', 'Example'],
      rows: [
        ['Nom', 'family name (often in capitals)', 'DIALLO'], ['Prénom', 'first name', 'Amina'], ['Sexe', 'F / M', 'F'],
        ['Date de naissance', 'jj/mm/aaaa (day/month/year)', '12/03/1990'], ['Lieu de naissance', 'town, country', 'Lagos, Nigeria'],
        ['Nationalité', 'adjective, lowercase', 'nigériane'], ['Adresse', 'number, street', '12, rue Sainte-Catherine'],
        ['Code postal / Ville', 'postal code and city', 'H3B 1A1 Montréal'], ['Téléphone', 'digits', '514 555 0123'],
        ['Courriel', 'email', 'amina@exemple.ca'], ['Profession', 'job', 'infirmière'], ['Situation familiale', 'single, married…', 'célibataire'],
      ],
    },
    { type: 'mistake', wrong: '03/12/1990 (for 12 March)', right: '12/03/1990', why: 'French dates are day / month / year. 03/12 means 3 December.' },
    {
      type: 'text',
      title: 'Model: hotel form',
      body: 'Nom : DIALLO\nPrénom : Amina\nNationalité : nigériane\nDate de naissance : 12/03/1990\nAdresse : 12, rue Sainte-Catherine, Montréal\nDate d’arrivée : 05/07/2027   Date de départ : 08/07/2027',
    },
    { type: 'tip', body: 'Write names with the correct accents. A missing accent can make a name invalid on official documents.' },
  ],
  questions: [
    mcq('In which field do you write “Diallo”?', 'Nom', ['Prénom', 'Nationalité', 'Profession'], 'Nom = family name.'),
    mcq('In which field do you write “Amina”?', 'Prénom', ['Nom', 'Adresse', 'Ville'], 'Prénom = first name.'),
    mcq('In which field do you write “nigériane”?', 'Nationalité', ['Nom', 'Profession', 'Courriel'], 'Nationalité.'),
    mcq('In which field do you write “H3B 1A1”?', 'Code postal', ['Téléphone', 'Date de naissance', 'Profession'], 'Canadian postal code format.'),
    mcq('How do you write 5 July 2027 as a date?', '05/07/2027', ['07/05/2027', '2027/07/05 (French style)', '5-7-27 (French style)'], 'jj/mm/aaaa.'),
    mcq('“Situation familiale : célibataire” means…', 'Marital status: single', ['Family size: single room', 'Job: single', 'Town: unknown'], 'situation familiale = marital status.'),
    mcq('“Lieu de naissance” asks for…', 'your place of birth', ['your date of birth', 'your address', 'your nationality'], 'lieu = place.'),
    mcq('“Date d’arrivée / Date de départ” are…', 'arrival and departure dates', ['birth and death dates', 'start and end of school', 'order dates'], 'arrivée / départ.'),
    mcq('Which is the correct way to write a nationality?', 'canadienne', ['canadiene', 'CANADA', 'canadien (for a woman)'], 'lowercase adjective; feminine for a woman.'),
    typed('Write the date 12 March 1990 in the form jj/mm/aaaa.', ['12/03/1990'], 'day / month / year.'),
    typed('Write “first name” in French (field name).', ['prénom'], 'Prénom.'),
    typed('Write “postal code” in French (field name).', ['code postal'], 'Code postal.'),
    order('Put the words in order: “My phone number is 514 555 0123.”', 'Mon numéro de téléphone est le 514 555 0123.', ['Mon', 'numéro', 'de', 'téléphone', 'est', 'le', '514', '555', '0123.'], 'Mon numéro est le…'),
  ],
}

export const postcardMessage: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The TCF Canada writing paper starts with a short message (task 1). A postcard or short message is the A1 version of that skill: a greeting, two or three simple sentences, a closing and your name. Writing in correct, simple sentences beats writing long, wrong ones.' },
    {
      type: 'text',
      title: 'Model postcard',
      body: 'Québec, le 5 juillet\n\nChère Marie,\nBonjour de Québec ! Je suis en vacances avec ma famille. Il fait très beau et nous visitons la vieille ville. La nourriture est délicieuse ! Demain, nous allons à Montréal en train.\nÀ bientôt,\nAmina',
    },
    {
      type: 'phrases',
      title: 'Openings and closings',
      items: [
        { fr: 'Cher Paul, / Chère Marie,', en: 'Dear Paul, / Dear Marie (friend)' },
        { fr: 'Bonjour de Québec !', en: 'Hello from Québec!' },
        { fr: 'À bientôt, / Bises / Amitiés', en: 'See you soon / Love (informal) / Best wishes' },
        { fr: 'Je t’embrasse.', en: 'Love (lit. I kiss you; very informal)' },
        { fr: 'Cordialement, / Bien cordialement,', en: 'Kind regards (formal/neutral)' },
      ],
    },
    {
      type: 'phrases',
      title: 'Useful sentences',
      items: [
        { fr: 'Je suis en vacances à…', en: 'I am on holiday in…' }, { fr: 'Il fait beau / Il pleut.', en: 'The weather is nice / it is raining.' },
        { fr: 'Nous visitons…', en: 'We are visiting…' }, { fr: 'Demain, nous allons…', en: 'Tomorrow we are going…' },
        { fr: 'Je pense à toi.', en: 'I am thinking of you.' },
      ],
    },
    { type: 'tip', body: 'Writing checklist: greeting ✔ date/place ✔ 3–5 correct sentences ✔ a question or plan ✔ closing ✔ name ✔. Full marked writing practice arrives with the writing lab; for now, build correct sentences in the exercises below.' },
  ],
  questions: [
    mcq('Which opening suits a postcard to a female friend?', 'Chère Marie,', ['Cher Marie,', 'Monsieur Marie,', 'Madame,'], 'chère for a woman.'),
    mcq('Which closing is informal?', 'Bises', ['Cordialement', 'Veuillez agréer…', 'Respectueusement'], 'bises = hugs/kisses.'),
    mcq('Which closing is neutral/formal?', 'Cordialement', ['Bises', 'Je t’embrasse', 'Salut'], 'cordialement = kind regards.'),
    mcq('“Bonjour de Québec !” means…', 'Hello from Québec!', ['Hello to Québec!', 'Goodbye, Québec!', 'Where is Québec?'], 'de = from.'),
    mcq('“Nous visitons la vieille ville” means…', 'We are visiting the old town.', ['We lived in the old town.', 'We will visit the old town.', 'We sold the old town.'], 'visiter.'),
    mcq('“Demain, nous allons à Montréal” talks about…', 'a plan', ['a habit', 'the past', 'a wish'], 'futur proche.'),
    mcq('Which sentence is correct?', 'Il fait très beau.', ['Il est très beau.', 'Il a très beau.', 'Il fait très belle.'], 'weather uses faire.'),
    mcq('“Je pense à toi” means…', 'I am thinking of you.', ['I think you are right.', 'I am looking for you.', 'I know you.'], 'penser à.'),
    typed('Type the French for “Dear Paul,”', ['cher paul'], 'cher for a man.'),
    typed('Type the French for “See you soon,” (closing)', ['à bientôt'], 'À bientôt.'),
    typed('Type the French for “I am on holiday.”', ['je suis en vacances'], 'en vacances.'),
    order('Put the words in order: “Tomorrow we are going to Montreal by train.”', 'Demain, nous allons à Montréal en train.', ['Demain,', 'nous', 'allons', 'à', 'Montréal', 'en', 'train.'], 'time + subject + aller + place + transport.'),
    order('Put the words in order: “The food is delicious!”', 'La nourriture est délicieuse !', ['La', 'nourriture', 'est', 'délicieuse', '!'], 'Adjective agrees with nourriture (f).'),
  ],
}

export const friendlyEmail: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'An informal email to a friend follows the same logic as a postcard but is a little longer. It is also good practice for TCF writing task 1, where you often answer or write an informal message (invite, thank, ask, tell).' },
    {
      type: 'text',
      title: 'Model email',
      body: 'Objet : Invitation samedi\n\nSalut Paul,\nMerci pour ton message ! Samedi, c’est mon anniversaire. Je voudrais t’inviter à dîner chez moi à dix-neuf heures. Il y aura aussi Marie et Karim. Est-ce que tu peux venir ? Réponds-moi vite, s’il te plaît.\nÀ samedi !\nAmina',
    },
    {
      type: 'phrases',
      title: 'Useful phrases',
      items: [
        { fr: 'Objet : …', en: 'Subject: …' }, { fr: 'Salut Paul, / Bonjour Marie,', en: 'Hi Paul, / Hello Marie,' },
        { fr: 'Merci pour ton message.', en: 'Thanks for your message.' }, { fr: 'Je voudrais t’inviter à…', en: 'I would like to invite you to…' },
        { fr: 'Est-ce que tu peux venir ?', en: 'Can you come?' }, { fr: 'Réponds-moi vite.', en: 'Reply to me quickly.' },
        { fr: 'Je te remercie. / Merci beaucoup.', en: 'Thank you.' }, { fr: 'À bientôt ! / À samedi !', en: 'See you soon! / See you Saturday!' },
      ],
    },
    { type: 'text', title: 'Tu or vous in an email?', body: 'To friends and family: tu, “Salut”, “Bises”. To a colleague you do not know, a landlord, a teacher or an administration: vous, “Bonjour Madame / Monsieur”, “Cordialement”. Never mix tu and vous in the same message.' },
    { type: 'mistake', wrong: 'Bonjour Monsieur, merci pour ton message.', right: 'Bonjour Monsieur, merci pour votre message.', why: 'Do not mix registers: vous goes with votre.' },
  ],
  questions: [
    mcq('“Objet” in an email is…', 'the subject line', ['the object', 'the attachment', 'the signature'], 'objet = subject.'),
    mcq('Which opening suits an email to a close friend?', 'Salut Paul,', ['Madame, Monsieur,', 'Veuillez agréer…', 'Cher Monsieur,'], 'informal.'),
    mcq('Which opening suits an email to a landlord you do not know?', 'Bonjour Madame,', ['Salut,', 'Coucou,', 'Hé,'], 'formal.'),
    mcq('“Merci pour ton message” is…', 'informal (tu)', ['formal (vous)', 'plural', 'a question'], 'ton = tu.'),
    mcq('“Merci pour votre message” is…', 'formal (vous)', ['informal (tu)', 'a refusal', 'a request'], 'votre = vous.'),
    mcq('“Je voudrais t’inviter à dîner” means…', 'I would like to invite you to dinner.', ['I invited you to dinner.', 'I am cooking dinner.', 'You invited me to dinner.'], 'inviter = to invite.'),
    mcq('“Réponds-moi vite” means…', 'Reply to me quickly.', ['Call me later.', 'Wait for me.', 'Forget about it.'], 'répondre (imperative).'),
    mcq('Which closing suits a message to a friend?', 'À samedi !', ['Cordialement,', 'Veuillez agréer…', 'Respectueusement,'], 'friendly.'),
    mcq('Which pair is consistent (same register)?', 'Merci pour votre message. Cordialement.', ['Merci pour votre message. Bises.', 'Merci pour ton message. Cordialement.', 'Merci pour ton message. Veuillez agréer…'], 'keep one register.'),
    typed('Type the French for “Thanks for your message.” (informal)', ['merci pour ton message'], 'ton message.'),
    typed('Type the French for “Can you come?” (informal, est-ce que)', ['est-ce que tu peux venir', 'est-ce que tu peux venir ?'], 'Est-ce que tu peux venir ?'),
    order('Put the words in order: “I would like to invite you to dinner.”', 'Je voudrais t’inviter à dîner.', ['Je', 'voudrais', 't’inviter', 'à', 'dîner.'], 'Je voudrais + infinitive.'),
    order('Put the words in order: “Reply to me quickly, please.”', 'Réponds-moi vite, s’il te plaît.', ['Réponds-moi', 'vite,', 's’il', 'te', 'plaît.'], 'imperative + moi.'),
  ],
}

export const connectorsAdverbs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Short connectors turn separate sentences into connected speech, and adverbs add detail. They are essential in the TCF speaking and writing tasks, where examiners look for linked ideas.' },
    {
      type: 'table',
      title: 'Connectors',
      head: ['Connector', 'Meaning', 'Example'],
      rows: [
        ['et', 'and', 'J’aime le thé et le café.'], ['ou', 'or', 'Tu veux du thé ou du café ?'], ['mais', 'but', 'Je veux venir, mais je suis occupé.'],
        ['donc', 'so, therefore', 'Il pleut, donc je prends un parapluie.'], ['parce que', 'because', 'Je reste à la maison parce que je suis malade.'],
        ['alors', 'so, then', 'Il fait froid, alors je mets un manteau.'], ['d’abord, puis, ensuite, enfin', 'first, then, next, finally', 'D’abord je mange, puis je travaille.'],
      ],
    },
    {
      type: 'table',
      title: 'Adverbs',
      head: ['Type', 'Examples'],
      rows: [
        ['Intensity', 'très (very), trop (too), assez (quite / enough), un peu (a little), beaucoup (a lot), pas du tout (not at all)'],
        ['Place', 'ici (here), là (there), là-bas (over there), partout (everywhere); chez + person (chez moi, chez le médecin)'],
        ['Time', 'maintenant (now), bientôt (soon), hier (yesterday), demain (tomorrow), ce matin / ce soir, tout à l’heure (in a moment / a moment ago), déjà (already), toujours (always)'],
      ],
    },
    { type: 'mistake', wrong: 'Je suis très beaucoup fatigué.', right: 'Je suis très fatigué.', why: 'très modifies adjectives and adverbs; beaucoup modifies verbs: J’aime beaucoup le thé.' },
    { type: 'tip', body: 'parce que answers “pourquoi ?”. Do not start a sentence with parce que alone: it must follow a main clause or answer a question.' },
  ],
  questions: [
    mcq('Je veux venir, ___ je suis occupé. (but)', 'mais', ['et', 'ou', 'donc'], 'mais = but.'),
    mcq('Il pleut, ___ je prends un parapluie. (so)', 'donc', ['mais', 'ou', 'parce que'], 'donc = so.'),
    mcq('Je reste à la maison ___ je suis malade. (because)', 'parce que', ['donc', 'mais', 'alors que'], 'parce que = because.'),
    mcq('Tu veux du thé ___ du café ? (or)', 'ou', ['et', 'mais', 'donc'], 'ou = or (no accent!).'),
    mcq('Je suis ___ fatigué. (very)', 'très', ['beaucoup', 'trop de', 'bien des'], 'très + adjective.'),
    mcq('J’aime ___ le chocolat. (a lot)', 'beaucoup', ['très', 'trop de', 'assez'], 'beaucoup modifies verbs.'),
    mcq('Il est ___ tôt pour partir. (too)', 'trop', ['très', 'beaucoup', 'assez'], 'trop = too.'),
    mcq('“Là-bas” means…', 'over there', ['here', 'nowhere', 'underneath'], 'là-bas = over there.'),
    mcq('“Tout à l’heure” means…', 'in a little while (or a little while ago)', ['all the time', 'at the same hour', 'every hour'], 'tout à l’heure.'),
    mcq('Which is the correct order of steps?', 'D’abord, puis, enfin', ['Enfin, puis, d’abord', 'Puis, enfin, d’abord', 'Enfin, d’abord, puis'], 'first, then, finally.'),
    typed('Complete: Je ne suis pas ___ fatigué. (not at all)', ['du tout'], 'ne… pas du tout.'),
    typed('Type the French for “because”.', ['parce que'], 'parce que.'),
    order('Put the words in order: “It is cold, so I put on a coat.”', 'Il fait froid, alors je mets un manteau.', ['Il', 'fait', 'froid,', 'alors', 'je', 'mets', 'un', 'manteau.'], 'alors links cause and result.'),
  ],
}
