import { mcq, order, typed, type LessonContentSeed } from '../types'

export const bodySymptoms: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To get help in French you need to name where it hurts and say how you feel. The key structure is AVOIR MAL À + part of the body, and the preposition contracts: au (à + le), à la, à l’, aux (à + les).' },
    {
      type: 'table',
      title: 'Body parts',
      head: ['French', 'English', 'French', 'English'],
      rows: [
        ['la tête', 'head', 'le dos', 'back'], ['les yeux (m.)', 'eyes', 'le ventre', 'stomach / belly'], ['les oreilles (f.)', 'ears', 'la gorge', 'throat'],
        ['les dents (f.)', 'teeth', 'le bras', 'arm'], ['la bouche', 'mouth', 'la main', 'hand'], ['le nez', 'nose', 'la jambe', 'leg'],
        ['le cou', 'neck', 'le genou', 'knee'], ['l’épaule (f.)', 'shoulder', 'le pied', 'foot'],
      ],
    },
    {
      type: 'phrases',
      title: 'Saying where it hurts',
      items: [
        { fr: 'J’ai mal à la tête.', en: 'I have a headache.' }, { fr: 'J’ai mal au ventre.', en: 'I have a stomach ache.' },
        { fr: 'J’ai mal à l’épaule.', en: 'My shoulder hurts.' }, { fr: 'Il a mal aux dents.', en: 'He has toothache.' },
        { fr: 'Elle a mal à la gorge.', en: 'She has a sore throat.' },
      ],
    },
    {
      type: 'phrases',
      title: 'How you feel',
      items: [
        { fr: 'Je suis malade / fatigué(e) / enrhumé(e).', en: 'I am ill / tired / have a cold.' }, { fr: 'J’ai de la fièvre.', en: 'I have a fever.' },
        { fr: 'Je tousse.', en: 'I am coughing.' }, { fr: 'J’ai la grippe.', en: 'I have the flu.' },
        { fr: 'J’ai mal au cœur.', en: 'I feel sick (nauseous).' }, { fr: 'Je me sens mieux / mal.', en: 'I feel better / bad.' },
      ],
    },
    { type: 'mistake', wrong: 'J’ai mal à mes dents.', right: 'J’ai mal aux dents.', why: 'With avoir mal à, use the article, not the possessive: au / à la / à l’ / aux.' },
  ],
  questions: [
    mcq('J’ai mal ___ tête.', 'à la', ['au', 'aux', 'à l’'], 'tête is feminine.'),
    mcq('Il a mal ___ ventre.', 'au', ['à la', 'aux', 'à l’'], 'ventre is masculine: à + le = au.'),
    mcq('Elle a mal ___ dents.', 'aux', ['au', 'à la', 'à l’'], 'plural: à + les = aux.'),
    mcq('J’ai mal ___ épaule.', 'à l’', ['au', 'à la', 'aux'], 'épaule starts with a vowel.'),
    mcq('Nous avons mal ___ jambes.', 'aux', ['au', 'à la', 'à l’'], 'plural.'),
    mcq('“La gorge” is…', 'the throat', ['the back', 'the stomach', 'the neck'], 'gorge = throat.'),
    mcq('“Le dos” is…', 'the back', ['the leg', 'the arm', 'the stomach'], 'dos = back.'),
    mcq('“J’ai de la fièvre” means…', 'I have a fever.', ['I have a cold.', 'I am hungry.', 'I am cold.'], 'fièvre = fever.'),
    mcq('“Je tousse” means…', 'I am coughing.', ['I am sneezing.', 'I am tired.', 'I am sleeping.'], 'tousser = to cough.'),
    mcq('“J’ai mal au cœur” means…', 'I feel nauseous.', ['I have heartache (love).', 'I have a bad heart.', 'I am sad.'], 'idiom: nausea.'),
    mcq('Listen. Where does it hurt?', 'The throat', ['The head', 'The back', 'The teeth'], 'mal à la gorge.', { audio: 'Docteur, j’ai très mal à la gorge depuis hier.' }),
    typed('Complete: J’ai mal ___ pieds. (au / aux)', 'aux', 'pieds is plural.'),
    typed('Type the French for “I have a headache.”', ['j’ai mal à la tête'], 'avoir mal à + la tête.'),
    order('Put the words in order: “He has a stomach ache.”', 'Il a mal au ventre.', ['Il', 'a', 'mal', 'au', 'ventre.'], 'avoir mal à + le = au.'),
  ],
}

export const doctorPharmacy: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A medical appointment follows a predictable script: the doctor asks what is wrong, where, how long, and gives advice or a prescription. Learn the questions you will hear and the answers you will give.' },
    {
      type: 'dialogue',
      title: 'Chez le médecin',
      lines: [
        { who: 'Médecin', fr: 'Bonjour. Qu’est-ce qui ne va pas ?', en: 'Hello. What is wrong?' },
        { who: 'Patient', fr: 'J’ai mal à la gorge et je tousse depuis trois jours.', en: 'I have a sore throat and I have been coughing for three days.' },
        { who: 'Médecin', fr: 'Avez-vous de la fièvre ? Prenez-vous des médicaments ?', en: 'Do you have a fever? Are you taking any medicine?' },
        { who: 'Patient', fr: 'Oui, un peu de fièvre. Non, je ne prends rien.', en: 'Yes, a little fever. No, I am not taking anything.' },
        { who: 'Médecin', fr: 'Reposez-vous, buvez beaucoup d’eau et prenez ces comprimés deux fois par jour, après les repas.', en: 'Rest, drink plenty of water and take these tablets twice a day after meals.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Advice and instructions (imperative and modal verbs)',
      items: [
        { fr: 'Reposez-vous.', en: 'Rest.' }, { fr: 'Buvez beaucoup d’eau.', en: 'Drink plenty of water.' },
        { fr: 'Vous devriez rester à la maison.', en: 'You should stay at home.' }, { fr: 'Il faut dormir.', en: 'You need to sleep.' },
        { fr: 'Prenez-en un matin et soir.', en: 'Take one morning and evening.' }, { fr: 'Revenez dans une semaine.', en: 'Come back in a week.' },
      ],
    },
    {
      type: 'phrases',
      title: 'At the pharmacy',
      items: [
        { fr: 'une ordonnance', en: 'a prescription' }, { fr: 'un médicament / un comprimé / un sirop', en: 'medicine / tablet / syrup' },
        { fr: 'deux fois par jour', en: 'twice a day' }, { fr: 'avant / après les repas', en: 'before / after meals' },
        { fr: 'un pharmacien / une pharmacienne', en: 'a pharmacist' }, { fr: 'Je voudrais quelque chose contre la toux.', en: 'I would like something for a cough.' },
      ],
    },
    { type: 'tip', body: 'In Québec the free health advice line is Info-Santé 811, and walk-in clinics are “cliniques sans rendez-vous”. In an emergency, call 911.' },
  ],
  questions: [
    mcq('Listen. How long has the patient been coughing?', 'Three days', ['One day', 'Three weeks', 'Two days'], 'depuis trois jours.', { audio: 'Je tousse depuis trois jours, docteur.' }),
    mcq('Listen. What does the doctor advise?', 'Rest and drink water', ['Go to work', 'Eat more', 'Do sport'], 'Reposez-vous, buvez de l’eau.', { audio: 'Reposez-vous et buvez beaucoup d’eau.' }),
    mcq('Listen. How often should he take the tablets?', 'Twice a day', ['Once a day', 'Three times a day', 'Every hour'], 'deux fois par jour.', { audio: 'Prenez ces comprimés deux fois par jour, après les repas.' }),
    mcq('Listen. When should he come back?', 'In a week', ['Tomorrow', 'In a month', 'Never'], 'dans une semaine.', { audio: 'Revenez me voir dans une semaine.' }),
    mcq('“Qu’est-ce qui ne va pas ?” means…', 'What is wrong?', ['Where is it?', 'Who is it?', 'What time is it?'], 'aller mal.'),
    mcq('“Une ordonnance” is…', 'a prescription', ['an order', 'an ordinance only', 'a receipt'], 'ordonnance = prescription.'),
    mcq('“Après les repas” means…', 'after meals', ['before meals', 'during meals', 'instead of meals'], 'après = after.'),
    mcq('“Vous devriez rester à la maison” is…', 'advice', ['an order', 'a question', 'a complaint'], 'devriez = should.'),
    mcq('“Reposez-vous” is the imperative of…', 'se reposer', ['reposer', 'poser', 'repasser'], 'reflexive imperative.'),
    mcq('“Deux fois par jour” means…', 'twice a day', ['two days a week', 'for two days', 'two times a year'], 'fois = times.'),
    typed('Type the French for “a prescription”.', ['une ordonnance'], 'ordonnance is feminine.'),
    typed('Type the French for “twice a day”.', ['deux fois par jour'], 'deux fois par jour.'),
    order('Put the words in order: “Drink plenty of water.”', 'Buvez beaucoup d’eau.', ['Buvez', 'beaucoup', 'd’eau.'], 'imperative + beaucoup de.'),
  ],
}

export const reflexive: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Reflexive (pronominal) verbs describe an action you do to yourself or each other: se lever, se laver, s’habiller, se promener, se coucher, se dépêcher. The reflexive pronoun agrees with the subject: me, te, se, nous, vous, se.' },
    {
      type: 'table',
      title: 'Present: se laver',
      head: ['Subject', 'Form'],
      rows: [['je', 'me lave'], ['tu', 'te laves'], ['il / elle / on', 'se lave'], ['nous', 'nous lavons'], ['vous', 'vous lavez'], ['ils / elles', 'se lavent']],
    },
    {
      type: 'table',
      title: 'Passé composé: ALWAYS with être — the participle agrees with the subject',
      head: ['Subject', 'Form'],
      rows: [
        ['je (m. / f.)', 'je me suis levé / levée'], ['tu', 'tu t’es levé(e)'], ['il / elle', 'il s’est levé / elle s’est levée'],
        ['nous', 'nous nous sommes levés / levées'], ['vous', 'vous vous êtes levé(e)(s)'], ['ils / elles', 'ils se sont levés / elles se sont levées'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Je ne me suis pas dépêché.', en: 'I did not hurry. (negation around me + être)' },
        { fr: 'À quelle heure t’es-tu réveillé ?', en: 'What time did you wake up?' },
        { fr: 'Nous nous sommes bien amusés.', en: 'We had a good time.' },
        { fr: 'Ne te lève pas trop vite.', en: 'Do not get up too fast.' },
      ],
    },
    { type: 'tip', body: 'There is an exception with a direct object (Elle s’est lavé les mains — no agreement). It is a B1 point; for now, use the agreement rule above with simple verbs.' },
  ],
  questions: [
    mcq('Je ___ à sept heures. (se lever)', 'me lève', ['te lève', 'se lève', 'lève'], 'je → me.'),
    mcq('Tu ___ vite. (se dépêcher)', 'te dépêches', ['me dépêche', 'se dépêche', 'dépêches'], 'tu → te.'),
    mcq('Elles ___ à midi. (se coucher, present)', 'se couchent', ['se couche', 'nous couchons', 'vous couchez'], 'ils/elles → se + -ent.'),
    mcq('Hier, je ___ à six heures. (se lever; I am a man)', 'me suis levé', ['ai levé', 'me suis levée', 'm’ai levé'], 'reflexive verbs use être.'),
    mcq('Elle ___ à huit heures. (se réveiller, PC)', 's’est réveillée', ['s’est réveillé', 'a réveillé', 'se est réveillée'], 'être + feminine agreement.'),
    mcq('Nous ___ bien amusés. (s’amuser, PC; men)', 'nous sommes', ['nous avons', 'nous sont', 'on est'], 'nous nous sommes amusés.'),
    mcq('Ils ___ promenés dans le parc. (se promener, PC)', 'se sont', ['ont', 'se ont', 'sont'], 'ils se sont promenés.'),
    mcq('How do you say “I did not hurry”?', 'Je ne me suis pas dépêché.', ['Je ne suis me pas dépêché.', 'Je me ne suis pas dépêché.', 'Je ne me pas suis dépêché.'], 'ne + me + être + pas + participle.'),
    mcq('Imperative (tu), negative, of “se lever”:', 'Ne te lève pas !', ['Ne lève-toi pas !', 'Ne lève te pas !', 'Pas te lève !'], 'negative: pronoun before the verb.'),
    mcq('Which is correct?', 'À quelle heure t’es-tu réveillé ?', ['À quelle heure as-tu réveillé ?', 'À quelle heure te as réveillé ?', 'À quelle heure te réveillé ?'], 'inversion with the pronoun.'),
    typed('Complete: Elles se ___ levées. (être, present)', 'sont', 'elles se sont levées.'),
    typed('Complete: Nous ___ promenons. (se promener, present)', 'nous', 'nous nous promenons.'),
    order('Put the words in order: “We had a good time.”', 'Nous nous sommes bien amusés.', ['Nous', 'nous', 'sommes', 'bien', 'amusés.'], 'nous nous sommes + adverb + participle.'),
  ],
}

const LEAFLET =
  'Paracétamol 500 mg — comprimés\nAdultes : 1 à 2 comprimés, jusqu’à 3 fois par jour. Attendre au moins 4 heures entre deux prises. Ne pas dépasser 6 comprimés par jour. Ne pas utiliser chez les enfants de moins de 12 ans sans avis médical. Consultez un médecin si la fièvre dure plus de 3 jours.'

const CLINIC =
  'Clinique du Parc — avis aux patients\nLa clinique est ouverte du lundi au vendredi, de 8 h à 17 h. Pour un rendez-vous, appelez le 514 555 0186 ou réservez en ligne. Les patients doivent apporter leur carte d’assurance maladie. Merci de prévenir 24 heures à l’avance en cas d’annulation.'

export const healthReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Health texts are precise: quantities, frequency, warnings. Read slowly and look for numbers and negative instructions (“ne pas…”). A misreading here has real consequences — which makes it a favourite real-life reading task.' },
    { type: 'text', title: 'Text 1 — Medicine leaflet', body: LEAFLET },
    { type: 'text', title: 'Text 2 — Clinic notice', body: CLINIC },
    {
      type: 'phrases',
      title: 'Words you will meet',
      items: [
        { fr: 'une prise', en: 'a dose (taking)' }, { fr: 'ne pas dépasser', en: 'do not exceed' }, { fr: 'sans avis médical', en: 'without medical advice' },
        { fr: 'prévenir', en: 'to warn / to let someone know' }, { fr: 'la carte d’assurance maladie', en: 'health insurance card' }, { fr: 'à l’avance', en: 'in advance' },
      ],
    },
    { type: 'tip', body: 'These texts are invented for language practice. Never use them as medical advice. Pay attention to negative infinitives in notices: “Ne pas utiliser…” means “Do not use…”.' },
  ],
  questions: [
    mcq('How many tablets can an adult take at once?', 'One or two', ['Three', 'Six', 'Four'], '1 à 2 comprimés.', { context: LEAFLET }),
    mcq('How many times a day at most?', 'Three', ['Six', 'Four', 'Two'], 'jusqu’à 3 fois par jour.', { context: LEAFLET }),
    mcq('How long should you wait between doses?', 'At least 4 hours', ['At least 1 hour', '12 hours', 'No need to wait'], 'au moins 4 heures.', { context: LEAFLET }),
    mcq('What is the maximum per day?', '6 tablets', ['3 tablets', '4 tablets', '12 tablets'], 'ne pas dépasser 6.', { context: LEAFLET }),
    mcq('Who should NOT use it without medical advice?', 'Children under 12', ['Adults', 'Pregnant men', 'Anyone over 12'], 'moins de 12 ans.', { context: LEAFLET }),
    mcq('When should you see a doctor?', 'If the fever lasts more than 3 days', ['If you feel hot', 'After one tablet', 'Never'], 'plus de 3 jours.', { context: LEAFLET }),
    mcq('When is the clinic open?', 'Monday to Friday, 8 to 5', ['Every day, 8 to 5', 'Monday to Saturday, 8 to 5', 'Monday to Friday, 9 to 6'], 'du lundi au vendredi, 8 h à 17 h.', { context: CLINIC }),
    mcq('How can you make an appointment?', 'By phone or online', ['Only in person', 'Only by email', 'Only on Fridays'], 'appelez ou réservez en ligne.', { context: CLINIC }),
    mcq('What must patients bring?', 'Their health insurance card', ['A prescription', 'A passport', 'Cash'], 'carte d’assurance maladie.', { context: CLINIC }),
    mcq('When must you cancel?', 'At least 24 hours before', ['After the appointment', '1 week before', 'It does not matter'], '24 heures à l’avance.', { context: CLINIC }),
    typed('Type the French for “health insurance card”.', ['carte d’assurance maladie', 'la carte d’assurance maladie'], 'carte d’assurance maladie.'),
    order('Put the words in order: “Do not exceed six tablets.”', 'Ne pas dépasser six comprimés.', ['Ne', 'pas', 'dépasser', 'six', 'comprimés.'], 'negative infinitive in instructions.'),
  ],
}
