import { mcq, order, typed, type LessonContentSeed } from '../types'

export const relatives: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Relative pronouns join two sentences into one and avoid repetition: J’ai un ami. Il habite à Ottawa. → J’ai un ami qui habite à Ottawa. Choose the pronoun by its FUNCTION in the second clause, not by gender.' },
    {
      type: 'table',
      head: ['Pronoun', 'Function', 'Example'],
      rows: [
        ['qui', 'subject of the clause', 'La femme qui parle est ma sœur.'], ['que / qu’', 'direct object', 'Le livre que je lis est intéressant.'],
        ['où', 'place or time', 'La ville où j’habite est calme. Le jour où il est arrivé, il pleuvait.'],
      ],
    },
    { type: 'text', title: 'How to choose', body: 'Is the missing word the SUBJECT (it does the verb)? → qui. Is it the DIRECT OBJECT (no preposition: je lis ... quoi ?)? → que. Is it a PLACE or a TIME? → où. Que becomes qu’ before a vowel; qui never changes.' },
    {
      type: 'phrases',
      items: [
        { fr: 'J’ai un voisin qui joue de la guitare.', en: 'I have a neighbour who plays the guitar.' }, { fr: 'C’est le film que nous avons vu hier.', en: 'It is the film that we saw yesterday.' },
        { fr: 'Voici l’école où j’ai étudié.', en: 'Here is the school where I studied.' }, { fr: 'Le café qu’elle aime est sur cette rue.', en: 'The café that she likes is on this street.' },
      ],
    },
    { type: 'mistake', wrong: 'Le film qui j’ai vu était long.', right: 'Le film que j’ai vu était long.', why: 'Film is the direct object of j’ai vu (not the subject), so que.' },
    { type: 'tip', body: 'Dont (of which / whose) comes at B1: le livre dont je parle. For now, if the verb needs “de”, rephrase with two short sentences.' },
  ],
  questions: [
    mcq('La femme ___ parle est ma sœur.', 'qui', ['que', 'où', 'dont'], 'subject → qui.'),
    mcq('Le livre ___ je lis est intéressant.', 'que', ['qui', 'où', 'lequel'], 'direct object → que.'),
    mcq('La ville ___ j’habite est calme.', 'où', ['que', 'qui', 'quoi'], 'place → où.'),
    mcq('Le jour ___ il est arrivé, il pleuvait.', 'où', ['que', 'qui', 'quand'], 'time → où.'),
    mcq('C’est le film ___ nous avons vu hier.', 'que', ['qui', 'où', 'quoi'], 'direct object.'),
    mcq('J’ai un voisin ___ joue de la guitare.', 'qui', ['que', 'où', 'qu’'], 'subject.'),
    mcq('Le café ___ elle aime est près d’ici.', 'qu’', ['qui', 'que il', 'où'], 'que + elle → qu’elle.'),
    mcq('Which sentence correctly says “Here is the apartment that I rented”?', 'Voici l’appartement que j’ai loué.', ['Voici l’appartement qui j’ai loué.', 'Voici l’appartement où j’ai loué.', 'Voici l’appartement dont j’ai loué.'], 'direct object → que.'),
    mcq('Which sentence correctly says “It is the restaurant where we ate”?', 'C’est le restaurant où nous avons mangé.', ['C’est le restaurant que nous avons mangé où.', 'C’est le restaurant qui nous avons mangé.', 'C’est le restaurant où nous avons mangé le.'], 'place → où.'),
    mcq('“Qui” changes before a vowel…', 'never', ['always', 'to qu’', 'to quoi'], 'qui never elides.'),
    typed('Complete: L’homme ___ travaille ici est gentil.', 'qui', 'subject.'),
    typed('Complete: Le film ___ j’ai aimé est canadien.', 'que', 'direct object.'),
    order('Put the words in order: “I have a friend who lives in Ottawa.”', 'J’ai un ami qui habite à Ottawa.', ['J’ai', 'un', 'ami', 'qui', 'habite', 'à', 'Ottawa.'], 'qui + verb.'),
  ],
}

export const causeConsequence: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Giving reasons and results is how you build a coherent answer. At A2 you need three families: cause (why), consequence (so), purpose (in order to).' },
    {
      type: 'table',
      head: ['Idea', 'Words', 'Example'],
      rows: [
        ['Cause + clause', 'parce que, car', 'Je reste à la maison parce que je suis malade.'], ['Cause + noun (negative)', 'à cause de', 'Le vol est annulé à cause de la neige.'],
        ['Cause + noun (positive)', 'grâce à', 'J’ai réussi grâce à mon professeur.'], ['Consequence', 'donc, alors, c’est pourquoi', 'Il pleut, donc je prends un parapluie.'],
        ['Purpose', 'pour + infinitive, afin de + infinitive', 'J’étudie le français pour immigrer au Canada.'],
      ],
    },
    { type: 'text', title: 'Parce que vs à cause de', body: 'parce que is followed by a clause (subject + verb): parce que je suis fatigué. À cause de / grâce à are followed by a NOUN: à cause du bruit, grâce à toi. Use grâce à when the cause is good, à cause de when it is bad. Parce que becomes parce qu’ before a vowel: parce qu’il pleut.' },
    { type: 'mistake', wrong: 'Je suis en retard à cause de je suis malade.', right: 'Je suis en retard parce que je suis malade. / à cause de ma maladie.', why: 'à cause de takes a noun; parce que takes a clause.' },
    { type: 'tip', body: 'Pourquoi ? → Parce que… Do not start a sentence with “parce que” alone in writing; join it to a main clause.' },
  ],
  questions: [
    mcq('Je reste à la maison ___ je suis malade.', 'parce que', ['à cause de', 'grâce à', 'pour'], 'clause → parce que.'),
    mcq('Le vol est annulé ___ la neige.', 'à cause de', ['parce que', 'grâce à', 'donc'], 'noun, negative.'),
    mcq('J’ai réussi ___ mon professeur.', 'grâce à', ['à cause de', 'parce que', 'donc'], 'noun, positive.'),
    mcq('Il pleut, ___ je prends un parapluie.', 'donc', ['parce que', 'car', 'pour'], 'consequence.'),
    mcq('J’étudie le français ___ immigrer au Canada.', 'pour', ['parce que', 'donc', 'car'], 'pour + infinitive = purpose.'),
    mcq('Elle est en retard ___ le trafic.', 'à cause du', ['parce que le', 'grâce du', 'donc le'], 'à cause de + le = du.'),
    mcq('Je suis content ___ il fait beau.', 'parce qu’', ['parce que', 'car qu’', 'à cause qu’'], 'parce qu’ before il.'),
    mcq('Which uses a NOUN after the cause word?', 'grâce à mon ami', ['parce que mon ami est là', 'car il est là', 'parce qu’il vient'], 'grâce à + noun.'),
    mcq('Which is best for a positive cause?', 'grâce à', ['à cause de', 'donc', 'pour'], 'grâce à = thanks to.'),
    mcq('Listen. Why is the train late?', 'Because of the snow', ['Because of a strike', 'Because of a technical problem', 'Because of an accident'], 'à cause de la neige.', { audio: 'Le train a du retard à cause de la neige.' }),
    typed('Complete: Je suis en retard ___ j’ai manqué le bus. (because)', 'parce que', 'parce que + clause.'),
    typed('Complete: Il a réussi ___ son travail. (thanks to)', 'grâce à', 'grâce à + noun.'),
    order('Put the words in order: “She studies to find a job.”', 'Elle étudie pour trouver un travail.', ['Elle', 'étudie', 'pour', 'trouver', 'un', 'travail.'], 'pour + infinitive.'),
  ],
}

export const servicesListening: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Banks, post offices and public offices follow set procedures with fixed phrases. Learn the vocabulary, then listen for the action requested and any documents or conditions. Each recording plays once in the exam: practise answering after a single listen.' },
    {
      type: 'phrases',
      title: 'Bank',
      items: [
        { fr: 'Je voudrais ouvrir un compte.', en: 'I would like to open an account.' }, { fr: 'un compte chèques / d’épargne', en: 'a chequing / savings account' },
        { fr: 'une carte de débit / de crédit', en: 'a debit / credit card' }, { fr: 'retirer / déposer de l’argent', en: 'to withdraw / deposit money' },
        { fr: 'un guichet automatique', en: 'an ATM' }, { fr: 'un virement', en: 'a transfer' },
      ],
    },
    {
      type: 'phrases',
      title: 'Post office and public offices',
      items: [
        { fr: 'Je voudrais envoyer un colis.', en: 'I would like to send a parcel.' }, { fr: 'un timbre / une enveloppe', en: 'a stamp / an envelope' },
        { fr: 'un envoi recommandé', en: 'registered mail' }, { fr: 'prendre un numéro / faire la file', en: 'to take a number / queue' },
        { fr: 'une pièce d’identité', en: 'an ID document' }, { fr: 'remplir un formulaire', en: 'to fill in a form' }, { fr: 'un justificatif de domicile', en: 'proof of address' },
      ],
    },
    {
      type: 'dialogue',
      title: 'À la banque',
      lines: [
        { who: 'Cliente', fr: 'Bonjour, je voudrais ouvrir un compte chèques.', en: 'Hello, I would like to open a chequing account.' },
        { who: 'Conseiller', fr: 'Très bien. Avez-vous une pièce d’identité et un justificatif de domicile ?', en: 'Very well. Do you have ID and proof of address?' },
        { who: 'Cliente', fr: 'Oui, voici mon passeport et mon bail.', en: 'Yes, here is my passport and my lease.' },
        { who: 'Conseiller', fr: 'Parfait. Remplissez ce formulaire, puis je vous donnerai votre carte de débit.', en: 'Perfect. Fill in this form, then I will give you your debit card.' },
      ],
    },
  ],
  questions: [
    mcq('Listen. What does the customer want?', 'To open an account', ['To close an account', 'To send a parcel', 'To pay a bill'], 'ouvrir un compte.', { audio: 'Bonjour, je voudrais ouvrir un compte chèques.' }),
    mcq('Listen. Which documents are requested?', 'ID and proof of address', ['Only a passport', 'A job letter', 'A medical card'], 'pièce d’identité et justificatif.', { audio: 'Avez-vous une pièce d’identité et un justificatif de domicile ?' }),
    mcq('Listen. What will the advisor give her?', 'A debit card', ['A credit card', 'A cheque book only', 'A loan'], 'carte de débit.', { audio: 'Remplissez ce formulaire, puis je vous donnerai votre carte de débit.' }),
    mcq('Listen. What does the customer want to send?', 'A parcel', ['A letter', 'Money', 'An email'], 'un colis.', { audio: 'Bonjour, je voudrais envoyer un colis au Nigeria.' }),
    mcq('Listen. Where is the parcel going?', 'Nigeria', ['Canada', 'France', 'Ghana'], 'au Nigeria.', { audio: 'Bonjour, je voudrais envoyer un colis au Nigeria.' }),
    mcq('Listen. What must the customer do first?', 'Take a number', ['Pay', 'Wait outside', 'Call a manager'], 'prendre un numéro.', { audio: 'Veuillez prendre un numéro et patienter, s’il vous plaît.' }),
    mcq('“Retirer de l’argent” means…', 'to withdraw money', ['to deposit money', 'to lend money', 'to count money'], 'retirer = withdraw.'),
    mcq('“Un justificatif de domicile” is…', 'proof of address', ['a house plan', 'a rental ad', 'a property title'], 'justificatif = proof.'),
    mcq('“Un envoi recommandé” is…', 'registered mail', ['fast mail', 'a recommended parcel', 'a gift'], 'recommandé = registered.'),
    mcq('“Faire la file” means…', 'to queue', ['to make a file', 'to be first', 'to leave'], 'file = line.'),
    typed('Type the French for “an ATM”.', ['un guichet automatique'], 'guichet automatique.'),
    typed('Type the French for “a form”.', ['un formulaire'], 'formulaire is masculine.'),
    order('Put the words in order: “I would like to send a parcel.”', 'Je voudrais envoyer un colis.', ['Je', 'voudrais', 'envoyer', 'un', 'colis.'], 'Je voudrais + infinitive.'),
  ],
}

const COMPLAINT_CONTEXT =
  'Objet : Commande n° 4587 — produit endommagé\n\nMadame, Monsieur,\nJ’ai commandé une bouilloire sur votre site le 3 mars. Je l’ai reçue hier, mais elle était cassée. Je vous ai déjà téléphoné lundi, mais personne n’a répondu. Je vous demande de me rembourser ou de m’envoyer un nouveau produit. Je joins deux photos.\nDans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.\nSara Mensah'

export const complaint: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A polite complaint or request is a typical TCF task 1. Keep it factual: what you ordered or expected, what happened, what you already did, what you ask for. Stay polite — the register earns points as much as the content.' },
    { type: 'text', title: 'Model complaint', body: COMPLAINT_CONTEXT },
    {
      type: 'phrases',
      title: 'Formulas',
      items: [
        { fr: 'J’ai commandé… le…', en: 'I ordered… on…' }, { fr: 'Je l’ai reçu(e) hier, mais il / elle était cassé(e).', en: 'I received it yesterday but it was broken.' },
        { fr: 'Je vous ai déjà téléphoné, mais…', en: 'I have already phoned you, but…' }, { fr: 'Je vous demande de me rembourser / de me remplacer…', en: 'I ask you to refund me / replace…' },
        { fr: 'Je joins une photo / une copie de la facture.', en: 'I attach a photo / a copy of the invoice.' }, { fr: 'Je vous remercie de votre compréhension.', en: 'Thank you for your understanding.' },
      ],
    },
    { type: 'mistake', wrong: 'Votre produit est nul. Remboursez-moi tout de suite !', right: 'Je vous demande de me rembourser.', why: 'Be firm but polite: use je vous demande de + infinitive.' },
    { type: 'tip', body: 'Use the passé composé for what happened, the imparfait for the state of the item (elle était cassée), and a polite request at the end. Note: “reçue” has an -e because the object l’ (= la bouilloire) comes BEFORE the verb; you will study this agreement at B1. Marked writing arrives in the writing lab; for now, have a teacher check your drafts.' },
  ],
  questions: [
    mcq('What did she order?', 'A kettle', ['A phone', 'A book', 'A coat'], 'une bouilloire.', { context: COMPLAINT_CONTEXT }),
    mcq('When did she order it?', 'On 3 March', ['Yesterday', 'On Monday', 'On 4 May'], 'le 3 mars.', { context: COMPLAINT_CONTEXT }),
    mcq('What was wrong with it?', 'It was broken', ['It was late', 'It was the wrong colour', 'It was too small'], 'elle était cassée.', { context: COMPLAINT_CONTEXT }),
    mcq('What did she already do?', 'She phoned on Monday', ['She wrote a letter', 'She went to the shop', 'Nothing'], 'téléphoné lundi.', { context: COMPLAINT_CONTEXT }),
    mcq('What does she ask for?', 'A refund or a new product', ['An apology only', 'A discount', 'A gift'], 'rembourser ou nouveau produit.', { context: COMPLAINT_CONTEXT }),
    mcq('What does she attach?', 'Two photos', ['The invoice', 'Her ID', 'A video'], 'deux photos.', { context: COMPLAINT_CONTEXT }),
    mcq('Why is “elle était cassée” in the imparfait?', 'It describes the state of the item', ['It happened once', 'It is a future plan', 'It is a command'], 'description → imparfait.'),
    mcq('Which request is polite?', 'Je vous demande de me rembourser.', ['Remboursez-moi maintenant !', 'Rembourse-moi !', 'Je veux mon argent !'], 'polite formula.'),
    typed('Type the French for “I attach two photos.”', ['je joins deux photos'], 'joindre.'),
    typed('Type the French for “I ordered a kettle.” (J’ai …)', ['j’ai commandé une bouilloire'], 'commander.'),
    order('Put the words in order: “I ask you to refund me.”', 'Je vous demande de me rembourser.', ['Je', 'vous', 'demande', 'de', 'me', 'rembourser.'], 'demander de + infinitive.'),
    order('Put the words in order: “I received it yesterday but it was broken.”', 'Je l’ai reçue hier, mais elle était cassée.', ['Je', 'l’ai', 'reçue', 'hier,', 'mais', 'elle', 'était', 'cassée.'], 'PC + imparfait.'),
  ],
}

export const review22: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Stage A2.2 review', body: 'This review mixes questions from every A2.2 lesson: the imparfait and its contrast with the passé composé, stories and biographies, the futur simple and the conditional, forecasts, work and education, CVs, applications and interviews, comparatives and superlatives, opinions, adverbs, culture, environment and technology, relative pronouns, cause and consequence, services, and complaints. When you pass, take the module assessment and then the stage exam to open Stage B1.' },
    { type: 'tip', body: 'If a topic keeps tripping you up, re-open that lesson from the curriculum map. Passed lessons always stay open.' },
  ],
  questions: [],
}
