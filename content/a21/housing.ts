import { mcq, order, typed, type LessonContentSeed } from '../types'

export const homeVocab: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Finding and describing a place to live is one of the first big tasks for a newcomer. Learn the types of housing, the rooms and the furniture, and the questions you will be asked.' },
    {
      type: 'phrases',
      title: 'Types of housing',
      items: [
        { fr: 'un appartement', en: 'an apartment' }, { fr: 'un studio', en: 'a studio' }, { fr: 'une maison', en: 'a house' },
        { fr: 'un condo (Canada)', en: 'a condo' }, { fr: 'un sous-sol', en: 'a basement (apartment)' }, { fr: 'une colocation', en: 'a flat-share' },
      ],
    },
    {
      type: 'table',
      title: 'Rooms and furniture',
      head: ['Room', 'Typical furniture'],
      rows: [
        ['la cuisine', 'un frigo, une cuisinière, un évier, une table'], ['le salon / le séjour', 'un canapé, une télévision, une table basse'],
        ['la chambre', 'un lit, une armoire, une commode'], ['la salle de bain', 'une douche, une baignoire, un lavabo'],
        ['les toilettes', 'WC'], ['le balcon / la cour', 'une chaise, une table'],
      ],
    },
    {
      type: 'phrases',
      title: 'Renting',
      items: [
        { fr: 'le loyer', en: 'the rent' }, { fr: 'le propriétaire / la propriétaire', en: 'the landlord / landlady' }, { fr: 'le locataire / la locataire', en: 'the tenant' },
        { fr: 'un bail', en: 'a lease' }, { fr: 'meublé / non meublé', en: 'furnished / unfurnished' }, { fr: 'déménager', en: 'to move house' },
        { fr: 'Le loyer est de 900 $ par mois.', en: 'The rent is $900 a month.' },
      ],
    },
    { type: 'tip', body: 'In Québec ads you see “un 3½, un 4½…”: the ½ is the bathroom, so a 4½ has a kitchen, a living room, a bathroom and two bedrooms. 1er juillet is the traditional moving day.' },
  ],
  questions: [
    mcq('“Le loyer” is…', 'the rent', ['the lease', 'the landlord', 'the key'], 'loyer = rent.'),
    mcq('“Un locataire” is…', 'a tenant', ['a landlord', 'a neighbour', 'an agent'], 'locataire = tenant.'),
    mcq('“Le propriétaire” is…', 'the landlord / owner', ['the tenant', 'the neighbour', 'the caretaker'], 'propriétaire = owner.'),
    mcq('“Un bail” is…', 'a lease', ['a loan', 'a bill', 'a basement'], 'bail = lease.'),
    mcq('“Meublé” means…', 'furnished', ['empty', 'expensive', 'recent'], 'meuble = piece of furniture.'),
    mcq('“Déménager” means…', 'to move house', ['to rent', 'to clean', 'to pay'], 'déménager.'),
    mcq('“Un canapé” is…', 'a sofa', ['a bed', 'a cupboard', 'a table'], 'canapé = sofa.'),
    mcq('“Une armoire” is…', 'a wardrobe / cupboard', ['an armchair', 'an arm', 'a weapon'], 'armoire = wardrobe.'),
    mcq('In a Québec ad, a “4½” has…', 'a kitchen, a living room, a bathroom and two bedrooms', ['four bedrooms', 'four rooms and a half bedroom', 'two kitchens'], 'the ½ is the bathroom.'),
    mcq('Listen. What is the rent?', '$900 a month', ['$90 a month', '$900 a week', '$1,900 a month'], 'neuf cents dollars par mois.', { audio: 'Le loyer est de neuf cents dollars par mois.' }),
    typed('Type the French for “the kitchen”.', ['la cuisine'], 'cuisine is feminine.'),
    typed('Type the French for “the bedroom”.', ['la chambre'], 'chambre is feminine.'),
    order('Put the words in order: “The rent is $900 a month.”', 'Le loyer est de 900 $ par mois.', ['Le', 'loyer', 'est', 'de', '900', '$', 'par', 'mois.'], 'loyer est de + amount.'),
  ],
}

const AD =
  'MONTRÉAL — Plateau\n4½ lumineux, 2 ch., 1 sdb, cuisine équipée, balcon. Non chauffé, non éclairé. Libre le 1er juillet. 1 150 $/mois. Animaux non admis. Près du métro Mont-Royal. Tél. : 514 555 0142.'

const AD2 =
  'COLOCATION — Québec\nChambre meublée dans un grand appartement partagé avec deux étudiants. Cuisine et salon communs. Internet inclus. 520 $/mois, tout compris. Disponible tout de suite. Non-fumeurs seulement.'

export const rentalAds: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Rental ads use abbreviations and compressed language. Learn the common ones so you can scan quickly, then check the details that matter most: price, what is included, date, rules.' },
    {
      type: 'table',
      title: 'Abbreviations and phrases',
      head: ['In the ad', 'Meaning'],
      rows: [
        ['ch.', 'chambre(s) — bedroom(s)'], ['sdb', 'salle de bain — bathroom'], ['cuisine équipée', 'kitchen with appliances'],
        ['chauffé, éclairé', 'heating and electricity included in the rent'], ['non chauffé, non éclairé', 'heating and electricity NOT included'],
        ['libre le 1er juillet', 'available on 1 July'], ['animaux non admis', 'no pets'], ['tout compris', 'all included'],
        ['disponible tout de suite', 'available immediately'], ['$/mois', 'dollars per month'],
      ],
    },
    { type: 'text', title: 'Ad 1', body: AD },
    { type: 'text', title: 'Ad 2', body: AD2 },
    { type: 'tip', body: 'A good reader finds the “catch”: here, Ad 1 is not heated and has no pets; Ad 2 is a shared flat with non-smokers only. Always read the last lines.' },
  ],
  questions: [
    mcq('How many bedrooms?', 'Two', ['One', 'Three', 'Four'], '2 ch.', { context: AD }),
    mcq('Is heating included in the rent?', 'No', ['Yes', 'Only in summer', 'It does not say'], 'non chauffé.', { context: AD }),
    mcq('When can you move in?', 'On 1 July', ['Immediately', 'On 1 January', 'On 1 June'], 'libre le 1er juillet.', { context: AD }),
    mcq('Can you keep a dog?', 'No', ['Yes', 'Only a small one', 'It does not say'], 'animaux non admis.', { context: AD }),
    mcq('How much is the rent?', '$1,150 a month', ['$150 a month', '$1,115 a month', '$11,500 a year'], '1 150 $/mois.', { context: AD }),
    mcq('What is near the apartment?', 'A metro station', ['A school', 'A hospital', 'A beach'], 'près du métro.', { context: AD }),
    mcq('What kind of housing is Ad 2?', 'A room in a shared apartment', ['A house', 'A studio', 'A condo'], 'colocation.', { context: AD2 }),
    mcq('Who lives there already?', 'Two students', ['A family', 'A landlord only', 'Nobody'], 'avec deux étudiants.', { context: AD2 }),
    mcq('Is the room furnished?', 'Yes', ['No', 'Only the kitchen', 'It does not say'], 'chambre meublée.', { context: AD2 }),
    mcq('Is internet included?', 'Yes', ['No', 'For an extra fee', 'It does not say'], 'Internet inclus.', { context: AD2 }),
    mcq('Can a smoker rent the room?', 'No', ['Yes', 'Only on the balcony', 'It does not say'], 'non-fumeurs seulement.', { context: AD2 }),
    typed('Type the French for “no pets”.', ['animaux non admis'], 'animaux non admis.'),
    order('Put the words in order: “Available immediately.”', 'Disponible tout de suite.', ['Disponible', 'tout', 'de', 'suite.'], 'fixed expression.'),
  ],
}

export const describeHome: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In the TCF speaking interview you may be asked to describe where you live. Build a short, organised description: type of home → where it is → rooms → what you like. Use il y a, être + adjective and prepositions of place.' },
    {
      type: 'text',
      title: 'Model presentation (speak it aloud)',
      body: 'J’habite dans un appartement au troisième étage d’un immeuble près du centre-ville. Il y a un salon, une cuisine, deux chambres et une salle de bain. Le salon est grand et lumineux ; il y a un canapé, une table basse et une grande fenêtre. Ma chambre est à droite de la cuisine. Le quartier est calme et il y a un parc à cinq minutes à pied. J’aime mon appartement parce qu’il est près de mon travail.',
    },
    {
      type: 'phrases',
      title: 'Structures',
      items: [
        { fr: 'J’habite dans un… / une…', en: 'I live in a…' }, { fr: 'Il y a… / Il n’y a pas de…', en: 'There is… / There is no…' },
        { fr: 'Au premier étage / au rez-de-chaussée', en: 'On the 2nd floor (UK 1st) / on the ground floor' },
        { fr: 'à gauche / à droite de…', en: 'to the left / right of…' }, { fr: 'C’est grand / petit / lumineux / calme / bruyant', en: 'It is big / small / bright / quiet / noisy' },
        { fr: 'J’aime… parce que…', en: 'I like… because…' },
      ],
    },
    { type: 'tip', body: '“Le rez-de-chaussée” is the ground floor. Floor numbering can differ between regions, so when an ad says “au premier étage”, check which floor it means. Spoken practice with recording and feedback arrives in the speaking lab; for now, say it aloud and build the sentences below.' },
  ],
  questions: [
    mcq('Where is the apartment?', 'On the third floor', ['On the ground floor', 'In a house', 'In the basement'], 'au troisième étage.', { context: 'J’habite dans un appartement au troisième étage d’un immeuble près du centre-ville.' }),
    mcq('How many bedrooms does it have?', 'Two', ['One', 'Three', 'None'], 'deux chambres.', { context: 'Il y a un salon, une cuisine, deux chambres et une salle de bain.' }),
    mcq('Where is the bedroom?', 'To the right of the kitchen', ['To the left of the kitchen', 'Behind the living room', 'Above the kitchen'], 'à droite de la cuisine.', { context: 'Ma chambre est à droite de la cuisine.' }),
    mcq('What is nearby?', 'A park five minutes away', ['A metro station', 'A school', 'A shop only'], 'un parc à cinq minutes.', { context: 'Le quartier est calme et il y a un parc à cinq minutes à pied.' }),
    mcq('Why does the speaker like the apartment?', 'It is near work', ['It is cheap', 'It is big', 'It has a view'], 'près de mon travail.', { context: 'J’aime mon appartement parce qu’il est près de mon travail.' }),
    mcq('“Lumineux” means…', 'bright', ['dark', 'old', 'noisy'], 'lumineux = full of light.'),
    mcq('“Bruyant” means…', 'noisy', ['quiet', 'dirty', 'expensive'], 'bruit = noise.'),
    mcq('“Il n’y a pas de balcon” means…', 'There is no balcony.', ['There is a balcony.', 'The balcony is small.', 'I do not like balconies.'], 'il n’y a pas de.'),
    mcq('Complete: La chambre est ___ de la cuisine. (to the left of)', 'à gauche', ['en face', 'au', 'sur'], 'à gauche de.'),
    typed('Type the French for “the living room”.', ['le salon', 'le séjour'], 'salon / séjour.'),
    typed('Type the French for “ground floor”.', ['rez-de-chaussée', 'le rez-de-chaussée'], 'rez-de-chaussée.'),
    order('Put the words in order: “There is a park near here.”', 'Il y a un parc près d’ici.', ['Il', 'y', 'a', 'un', 'parc', 'près', 'd’ici.'], 'il y a + noun.'),
    order('Put the words in order: “My apartment is bright and quiet.”', 'Mon appartement est lumineux et calme.', ['Mon', 'appartement', 'est', 'lumineux', 'et', 'calme.'], 'être + adjectives.'),
  ],
}

export const landlordEmail: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Writing to a landlord, a bank or an office needs the formal register: vous, polite requests, clear facts, and a formal closing. The structure is always the same: why you write → the problem or request with facts → what you want them to do → thanks and closing.' },
    {
      type: 'text',
      title: 'Model message',
      body: 'Objet : Chauffage en panne — appartement 4\n\nMadame,\nJe vous écris au sujet de mon appartement, au 12, rue Saint-Denis. Le chauffage ne fonctionne plus depuis lundi et il fait très froid. J’ai déjà téléphoné hier, mais personne n’a répondu. Pourriez-vous envoyer quelqu’un cette semaine ? Je suis disponible tous les jours après dix-huit heures.\nJe vous remercie d’avance.\nCordialement,\nAmina Diallo',
    },
    {
      type: 'phrases',
      title: 'Formulas',
      items: [
        { fr: 'Je vous écris au sujet de…', en: 'I am writing to you about…' }, { fr: 'Le chauffage ne fonctionne plus depuis lundi.', en: 'The heating has not worked since Monday.' },
        { fr: 'J’ai déjà téléphoné, mais…', en: 'I have already phoned, but…' }, { fr: 'Pourriez-vous envoyer quelqu’un ?', en: 'Could you send someone?' },
        { fr: 'Je suis disponible…', en: 'I am available…' }, { fr: 'Dans l’attente de votre réponse,', en: 'Awaiting your reply,' },
        { fr: 'Veuillez agréer, Madame, mes salutations distinguées.', en: 'Yours sincerely (very formal).' },
      ],
    },
    { type: 'mistake', wrong: 'Le chauffage ne fonctionne plus pendant lundi.', right: 'Le chauffage ne fonctionne plus depuis lundi.', why: 'The problem is still true now: depuis + present.' },
    { type: 'tip', body: 'Give facts (dates, address), ask for ONE clear action, and keep sentences short. That is also how TCF writing task 1 is marked: task completion, register and clarity.' },
  ],
  questions: [
    mcq('What is the problem?', 'The heating does not work', ['The rent is too high', 'The neighbour is noisy', 'The door is broken'], 'le chauffage ne fonctionne plus.', { context: 'Le chauffage ne fonctionne plus depuis lundi et il fait très froid. J’ai déjà téléphoné hier, mais personne n’a répondu.' }),
    mcq('Since when?', 'Since Monday', ['For one day', 'Yesterday only', 'Since January'], 'depuis lundi.', { context: 'Le chauffage ne fonctionne plus depuis lundi et il fait très froid.' }),
    mcq('What did the tenant already do?', 'Phoned yesterday', ['Wrote a letter', 'Called a repairer', 'Moved out'], 'j’ai déjà téléphoné hier.', { context: 'J’ai déjà téléphoné hier, mais personne n’a répondu.' }),
    mcq('What does the tenant ask for?', 'That someone is sent this week', ['A lower rent', 'A new lease', 'A refund'], 'envoyer quelqu’un cette semaine.', { context: 'Pourriez-vous envoyer quelqu’un cette semaine ?' }),
    mcq('Which opening suits?', 'Madame,', ['Salut,', 'Coucou Madame,', 'Hé,'], 'formal.'),
    mcq('Which closing suits?', 'Cordialement,', ['Bises,', 'À plus,', 'Ciao,'], 'formal.'),
    mcq('“Au sujet de” means…', 'about / concerning', ['under', 'next to', 'instead of'], 'au sujet de = about.'),
    mcq('“Le chauffage ne fonctionne plus” means…', 'The heating no longer works.', ['The heating works well.', 'The heating is new.', 'The heating costs more.'], 'ne… plus.'),
    mcq('Which tense for “since Monday”?', 'present with depuis', ['passé composé with depuis', 'futur with depuis', 'imparfait with depuis'], 'depuis + present for something still true.'),
    typed('Type the French for “I am writing to you about…” (Je vous …)', ['je vous écris au sujet de'], 'Je vous écris au sujet de…'),
    typed('Type the French for “Thank you in advance.”', ['je vous remercie d’avance'], 'Je vous remercie d’avance.'),
    order('Put the words in order: “Could you send someone this week?”', 'Pourriez-vous envoyer quelqu’un cette semaine ?', ['Pourriez-vous', 'envoyer', 'quelqu’un', 'cette', 'semaine', '?'], 'Pourriez-vous + infinitive.'),
    order('Put the words in order: “The heating has not worked since Monday.”', 'Le chauffage ne fonctionne plus depuis lundi.', ['Le', 'chauffage', 'ne', 'fonctionne', 'plus', 'depuis', 'lundi.'], 'ne… plus + depuis.'),
  ],
}
