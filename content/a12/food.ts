import { mcq, order, typed, type LessonContentSeed } from '../types'

export const foodVocab: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Learn each food WITH its article — you will need it in the next lesson. Foods that you cannot count (bread, cheese, milk) take du / de la / de l’ when you mean “some”; countable foods use un / une / des.' },
    {
      type: 'phrases',
      title: 'Drinks',
      items: [
        { fr: 'un café', en: 'a coffee' }, { fr: 'un thé', en: 'a tea' }, { fr: 'une eau (minérale)', en: 'a (mineral) water' },
        { fr: 'un jus d’orange', en: 'an orange juice' }, { fr: 'du lait', en: 'milk' }, { fr: 'du vin', en: 'wine' },
      ],
    },
    {
      type: 'phrases',
      title: 'Food',
      items: [
        { fr: 'du pain', en: 'bread' }, { fr: 'du fromage', en: 'cheese' }, { fr: 'du beurre', en: 'butter' },
        { fr: 'de la viande', en: 'meat' }, { fr: 'du poulet', en: 'chicken' }, { fr: 'du poisson', en: 'fish' },
        { fr: 'du riz', en: 'rice' }, { fr: 'des pâtes', en: 'pasta' }, { fr: 'des légumes', en: 'vegetables' },
        { fr: 'une pomme', en: 'an apple' }, { fr: 'un œuf', en: 'an egg' }, { fr: 'une salade', en: 'a salad' },
        { fr: 'de la soupe', en: 'soup' }, { fr: 'un gâteau', en: 'a cake' },
      ],
    },
    {
      type: 'table',
      title: 'Meals — France vs Québec (important for Canada!)',
      head: ['Meal', 'France', 'Québec'],
      rows: [['Breakfast', 'le petit-déjeuner', 'le déjeuner'], ['Lunch', 'le déjeuner', 'le dîner'], ['Dinner', 'le dîner', 'le souper']],
    },
    { type: 'tip', body: 'In the TCF Canada listening you may hear either usage. Recognise both; use the one that matches where you live.' },
  ],
  questions: [
    mcq('“Du pain” means…', 'some bread', ['some butter', 'some cheese', 'some milk'], 'pain = bread.'),
    mcq('“Le poisson” means…', 'the fish', ['the chicken', 'the meat', 'the egg'], 'poisson = fish.'),
    mcq('“Une pomme” is…', 'an apple', ['a pear', 'a cake', 'a tea'], 'pomme = apple.'),
    mcq('“Des légumes” means…', 'vegetables', ['fruits', 'noodles', 'eggs'], 'légumes = vegetables.'),
    mcq('“Un œuf” means…', 'an egg', ['an eye', 'an oven', 'an apple'], 'œuf = egg (pronounced “euf”).'),
    mcq('Which of these is a DRINK?', 'un jus d’orange', ['du riz', 'du fromage', 'des pâtes'], 'jus = juice.'),
    mcq('In Québec, “le déjeuner” is…', 'breakfast', ['lunch', 'dinner', 'a snack'], 'Québec: déjeuner (breakfast), dîner (lunch), souper (dinner).'),
    mcq('In Québec, “le souper” is…', 'dinner (evening meal)', ['breakfast', 'lunch', 'dessert'], 'Québec: souper = dinner.'),
    mcq('In France, “le déjeuner” is…', 'lunch', ['breakfast', 'dinner', 'a snack'], 'France: petit-déjeuner, déjeuner, dîner.'),
    mcq('Listen. What food do you hear?', 'cheese', ['bread', 'butter', 'fish'], 'du fromage = cheese.', { audio: 'du fromage' }),
    mcq('Listen. What food do you hear?', 'chicken', ['pasta', 'rice', 'soup'], 'du poulet = chicken.', { audio: 'du poulet' }),
    typed('Type the French for “rice” (with du).', 'du riz', 'riz is masculine → du riz.'),
    typed('Type the French for “milk” (with du).', 'du lait', 'lait is masculine → du lait.'),
  ],
}

export const partitive: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The partitive article means “some” (an unspecified amount) of something you cannot count. English often drops it (“I eat bread”); French cannot: Je mange du pain.' },
    {
      type: 'table',
      head: ['Noun type', 'Partitive', 'Example'],
      rows: [
        ['masculine', 'du', 'Je mange du fromage.'], ['feminine', 'de la', 'Elle boit de la limonade.'],
        ['before a vowel / silent h', 'de l’', 'Il prend de l’eau.'], ['plural', 'des', 'Nous mangeons des légumes.'],
      ],
    },
    { type: 'text', title: 'Three situations', body: '1) Eating or drinking an amount: Je bois du café. 2) General likes and dislikes use the DEFINITE article: J’aime le café (the idea of coffee). 3) After a negation or an expression of quantity, du / de la / des all become de (d’): Je ne mange pas de viande. Il y a beaucoup de monde.' },
    { type: 'mistake', wrong: 'Je ne mange pas du pain.', right: 'Je ne mange pas de pain.', why: 'After ne… pas the partitive becomes de. Exception: after être, c’est… keeps the article: Ce n’est pas du café.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je mange du pain.', en: 'I eat (some) bread.' },
        { fr: 'Je ne mange pas de pain.', en: 'I do not eat bread.' },
        { fr: 'J’aime le pain.', en: 'I like bread. (in general)' },
        { fr: 'Il y a beaucoup de pain.', en: 'There is a lot of bread.' },
      ],
    },
  ],
  questions: [
    mcq('Je mange ___ pain.', 'du', ['de la', 'des', 'de'], 'pain is masculine → du.'),
    mcq('Elle boit ___ eau.', 'de l’', ['du', 'de la', 'des'], 'eau starts with a vowel → de l’.'),
    mcq('Nous prenons ___ soupe.', 'de la', ['du', 'des', 'de l’'], 'soupe is feminine → de la.'),
    mcq('Il mange ___ légumes.', 'des', ['du', 'de la', 'de l’'], 'plural → des.'),
    mcq('Je ne bois pas ___ café.', 'de', ['du', 'le', 'des'], 'after ne… pas → de.'),
    mcq('Il y a beaucoup ___ monde.', 'de', ['du', 'des', 'de la'], 'after an expression of quantity → de.'),
    mcq('J’aime ___ chocolat. (in general)', 'le', ['du', 'un', 'de'], 'general likes use the definite article.'),
    mcq('Nous n’avons pas ___ sucre.', 'de', ['du', 'le', 'des'], 'negation → de.'),
    mcq('Which sentence is correct?', 'Je ne mange jamais de viande.', ['Je ne mange jamais de la viande.', 'Je ne mange jamais des viande.', 'Je ne mange jamais du viande.'], 'ne… jamais also triggers de.'),
    typed('Complete: Je veux ___ lait.', 'du', 'lait is masculine → du.'),
    typed('Complete: Tu veux ___ salade ?', 'de la', 'salade is feminine → de la.'),
    order('Put the words in order: “I eat some cheese.”', 'Je mange du fromage.', ['Je', 'mange', 'du', 'fromage.'], 'Subject + verb + partitive + noun.'),
    order('Put the words in order: “She does not drink milk.”', 'Elle ne boit pas de lait.', ['Elle', 'ne', 'boit', 'pas', 'de', 'lait.'], 'ne… pas surrounds the verb; de after the negation.'),
  ],
}

export const vouloirPrendre: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Three irregular verbs you will use daily in cafés, shops and conversations: VOULOIR (to want), PRENDRE (to take / have) and BOIRE (to drink). Learn them as sets.' },
    {
      type: 'table',
      head: ['', 'vouloir', 'prendre', 'boire'],
      rows: [
        ['je', 'veux', 'prends', 'bois'], ['tu', 'veux', 'prends', 'bois'], ['il / elle / on', 'veut', 'prend', 'boit'],
        ['nous', 'voulons', 'prenons', 'buvons'], ['vous', 'voulez', 'prenez', 'buvez'], ['ils / elles', 'veulent', 'prennent', 'boivent'],
      ],
    },
    { type: 'text', title: 'Polite requests', body: 'Je veux un café sounds blunt, almost demanding. In shops, cafés and offices use JE VOUDRAIS (“I would like”): Je voudrais un café, s’il vous plaît. Or ask: Pourrais-je avoir… ? / Je vais prendre… (I’ll have…).' },
    { type: 'tip', body: 'Prendre also means to have food or drink (Je prends un thé) and to take transport (Je prends le bus).' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je voudrais un café, s’il vous plaît.', en: 'I would like a coffee, please.' },
        { fr: 'Vous voulez autre chose ?', en: 'Would you like anything else?' },
        { fr: 'Ils prennent le métro.', en: 'They take the metro.' },
        { fr: 'Nous buvons de l’eau.', en: 'We drink water.' },
      ],
    },
  ],
  questions: [
    mcq('Je ___ un café, s’il vous plaît. (polite)', 'voudrais', ['veux', 'voulons', 'veulent'], 'Polite request → voudrais.'),
    mcq('Nous ___ partir maintenant.', 'voulons', ['veulent', 'voulez', 'veux'], 'nous → voulons.'),
    mcq('Ils ___ du thé.', 'veulent', ['veut', 'voulons', 'veux'], 'ils → veulent.'),
    mcq('Tu ___ le bus ?', 'prends', ['prend', 'prenez', 'prennent'], 'tu → prends.'),
    mcq('Vous ___ un dessert ?', 'prenez', ['prenons', 'prend', 'prennent'], 'vous → prenez.'),
    mcq('Elles ___ le train.', 'prennent', ['prend', 'prenons', 'prenez'], 'elles → prennent.'),
    mcq('Vous ___ de l’eau ?', 'buvez', ['buvons', 'boivent', 'boit'], 'vous → buvez.'),
    mcq('Il ___ du lait chaque matin.', 'boit', ['bois', 'boivent', 'buvons'], 'il → boit.'),
    mcq('Which request is most polite?', 'Je voudrais un thé, s’il vous plaît.', ['Je veux un thé.', 'Donnez-moi un thé.', 'Un thé !'], 'je voudrais + s’il vous plaît.'),
    typed('Complete: Nous ___ du pain. (prendre)', 'prenons', 'nous → prenons.'),
    typed('Complete: Ils ___ de l’eau. (boire)', 'boivent', 'ils → boivent.'),
    typed('Complete: Elle ___ aller au cinéma. (vouloir)', 'veut', 'elle → veut.'),
    order('Put the words in order: “I would like a coffee, please.”', 'Je voudrais un café, s’il vous plaît.', ['Je', 'voudrais', 'un', 'café,', 's’il', 'vous', 'plaît.'], 'Polite request.'),
  ],
}

export const orderLesson: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In this lesson you listen to real-life ordering language. TCF Canada listening and speaking both use everyday situations like this. Read the dialogue and play each line, then answer the questions without looking back.' },
    {
      type: 'dialogue',
      title: 'Au restaurant',
      lines: [
        { who: 'Serveur', fr: 'Bonsoir, vous avez réservé ?', en: 'Good evening, did you book?' },
        { who: 'Cliente', fr: 'Non, mais une table pour deux, s’il vous plaît.', en: 'No, but a table for two, please.' },
        { who: 'Serveur', fr: 'Bien sûr. Voici la carte. Que désirez-vous boire ?', en: 'Of course. Here is the menu. What would you like to drink?' },
        { who: 'Cliente', fr: 'Une eau minérale et un verre de vin rouge, s’il vous plaît.', en: 'A mineral water and a glass of red wine, please.' },
        { who: 'Serveur', fr: 'Et pour le plat principal ?', en: 'And for the main course?' },
        { who: 'Cliente', fr: 'Je vais prendre le poulet avec du riz.', en: 'I’ll have the chicken with rice.' },
        { who: 'Cliente', fr: 'L’addition, s’il vous plaît.', en: 'The bill, please.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Useful phrases',
      items: [
        { fr: 'Une table pour deux personnes.', en: 'A table for two.' },
        { fr: 'Qu’est-ce que vous désirez ?', en: 'What would you like?' },
        { fr: 'Je vais prendre…', en: 'I’ll have…' },
        { fr: 'Le plat du jour', en: 'Today’s special' },
        { fr: 'Une entrée, un plat, un dessert', en: 'A starter, a main course, a dessert' },
        { fr: 'C’est combien ?', en: 'How much is it?' },
        { fr: 'L’addition, s’il vous plaît.', en: 'The bill, please.' },
      ],
    },
    { type: 'tip', body: 'In Canada you will also see “la facture” for a bill and “le service est inclus / non inclus”. Tipping (le pourboire) is customary in Canada.' },
  ],
  questions: [
    mcq('Listen. What does the customer want to drink?', 'A mineral water', ['A coffee', 'A beer', 'A juice'], 'une eau minérale.', { audio: 'Une eau minérale, s’il vous plaît.' }),
    mcq('Listen. What does the customer order as a main course?', 'Chicken with rice', ['Fish with pasta', 'Soup', 'A salad'], 'le poulet avec du riz.', { audio: 'Je vais prendre le poulet avec du riz.' }),
    mcq('Listen. What does the customer ask for?', 'The bill', ['The menu', 'A table', 'Some water'], 'L’addition = the bill.', { audio: 'L’addition, s’il vous plaît.' }),
    mcq('Listen. How many people is the table for?', 'Two', ['One', 'Three', 'Four'], 'pour deux = for two.', { audio: 'Bonsoir. Une table pour deux, s’il vous plaît.' }),
    mcq('“Le plat du jour” is…', 'today’s special', ['the main ingredient', 'the dessert', 'the bill'], 'plat du jour = daily special.'),
    mcq('“Que désirez-vous ?” means…', 'What would you like?', ['Who are you?', 'Where is the toilet?', 'How much is it?'], 'désirer = to want (polite).'),
    mcq('“Vous avez réservé ?” means…', 'Did you book?', ['Are you tired?', 'Are you hungry?', 'Is it for you?'], 'réserver = to book.'),
    mcq('Which phrase asks for the bill?', 'L’addition, s’il vous plaît.', ['La carte, s’il vous plaît.', 'Une table, s’il vous plaît.', 'De l’eau, s’il vous plaît.'], 'addition = bill.'),
    mcq('In Canada, the bill may also be called…', 'la facture', ['la carte', 'le pourboire', 'le plat'], 'facture = bill/invoice; pourboire = tip.'),
    mcq('Complete the waiter’s question: “___ désirez-vous boire ?”', 'Que', ['Qui', 'Où', 'Quand'], 'Que = what.'),
    typed('Type the French for “The bill, please.”', ['l’addition, s’il vous plaît', 'l’addition s’il vous plaît'], 'L’addition, s’il vous plaît.'),
    order('Put the words in order: “A table for two, please.”', 'Une table pour deux, s’il vous plaît.', ['Une', 'table', 'pour', 'deux,', 's’il', 'vous', 'plaît.'], 'Une table pour + number.'),
  ],
}
