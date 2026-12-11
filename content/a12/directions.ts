import { mcq, order, typed, type LessonContentSeed } from '../types'

export const places: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Getting around means knowing the names of places. Learn them with their article and gender; you will use them with à (to) in the next lesson.' },
    {
      type: 'phrases',
      title: 'Places',
      items: [
        { fr: 'la gare', en: 'train station' }, { fr: 'la poste', en: 'post office' }, { fr: 'la banque', en: 'bank' },
        { fr: 'la mairie', en: 'town hall' }, { fr: 'l’hôpital (m)', en: 'hospital' }, { fr: 'l’école (f)', en: 'school' },
        { fr: 'le musée', en: 'museum' }, { fr: 'le parc', en: 'park' }, { fr: 'le restaurant', en: 'restaurant' },
        { fr: 'la pharmacie', en: 'pharmacy' }, { fr: 'le supermarché', en: 'supermarket' }, { fr: 'la bibliothèque', en: 'library' },
      ],
    },
    {
      type: 'phrases',
      title: 'Streets and transport',
      items: [
        { fr: 'la rue / l’avenue', en: 'street / avenue' }, { fr: 'le carrefour', en: 'crossroads' }, { fr: 'le feu (rouge)', en: 'traffic light' },
        { fr: 'le pont', en: 'bridge' }, { fr: 'l’arrêt d’autobus', en: 'bus stop' }, { fr: 'la station de métro', en: 'metro station' },
      ],
    },
    { type: 'tip', body: 'Careful: une librairie is a bookshop; une bibliothèque is a library. A common false friend for English speakers.' },
  ],
  questions: [
    mcq('“La gare” is…', 'the train station', ['the garage', 'the bank', 'the park'], 'gare = station.'),
    mcq('“La poste” is…', 'the post office', ['the bank', 'the town hall', 'the museum'], 'poste = post office.'),
    mcq('“La mairie” is…', 'the town hall', ['the library', 'the market', 'the school'], 'mairie = town hall.'),
    mcq('“Une bibliothèque” is…', 'a library', ['a bookshop', 'a school', 'a museum'], 'False friend! bookshop = librairie.'),
    mcq('“Une librairie” is…', 'a bookshop', ['a library', 'a stationery', 'a school'], 'librairie = bookshop.'),
    mcq('“Le carrefour” is…', 'the crossroads', ['the car park', 'the bridge', 'the stop'], 'carrefour = crossroads.'),
    mcq('“Le feu rouge” is…', 'the red light', ['the fire station', 'the fireplace', 'the red car'], 'feu = light (also “fire”).'),
    mcq('Where do you take money out?', 'à la banque', ['à la poste', 'à l’école', 'au parc'], 'banque = bank.'),
    mcq('Listen. Which place do you hear?', 'the pharmacy', ['the bank', 'the park', 'the station'], 'la pharmacie.', { audio: 'la pharmacie' }),
    mcq('Listen. Which place do you hear?', 'the museum', ['the library', 'the market', 'the restaurant'], 'le musée.', { audio: 'le musée' }),
    typed('Type the French for “the school” (with l’).', ['l’école', 'l’ecole'], 'école starts with a vowel → l’école.'),
    typed('Type the French for “the bridge”.', 'le pont', 'pont is masculine.'),
  ],
}

export const aller: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'ALLER (to go) is irregular and extremely common. It also builds the near future (see the routines module).' },
    {
      type: 'table',
      title: 'aller — présent',
      head: ['Pronoun', 'Form'],
      rows: [['je', 'vais'], ['tu', 'vas'], ['il / elle / on', 'va'], ['nous', 'allons'], ['vous', 'allez'], ['ils / elles', 'vont']],
    },
    {
      type: 'table',
      title: 'Going TO a place: à + article',
      head: ['Noun', 'Form', 'Example'],
      rows: [
        ['masculine', 'au (à + le)', 'Je vais au musée.'], ['feminine', 'à la', 'Je vais à la gare.'],
        ['vowel / silent h', 'à l’', 'Je vais à l’hôpital.'], ['plural', 'aux (à + les)', 'Je vais aux États-Unis.'],
        ['city', 'à', 'Je vais à Ottawa.'], ['feminine country', 'en', 'Je vais en France.'],
      ],
    },
    {
      type: 'phrases',
      title: 'How you go',
      items: [
        { fr: 'à pied', en: 'on foot' }, { fr: 'en voiture', en: 'by car' }, { fr: 'en bus / en train / en avion', en: 'by bus / train / plane' },
        { fr: 'à vélo', en: 'by bike' }, { fr: 'en métro', en: 'by metro' },
      ],
    },
    { type: 'mistake', wrong: 'Je vais à le marché.', right: 'Je vais au marché.', why: 'à + le always contracts to au; à + les to aux.' },
  ],
  questions: [
    mcq('Je ___ au musée.', 'vais', ['va', 'vas', 'vont'], 'je → vais.'),
    mcq('Tu ___ à la gare ?', 'vas', ['vais', 'va', 'allez'], 'tu → vas.'),
    mcq('Elle ___ à Montréal.', 'va', ['vas', 'vont', 'allons'], 'elle → va.'),
    mcq('Nous ___ au restaurant.', 'allons', ['allez', 'vont', 'va'], 'nous → allons.'),
    mcq('Vous ___ à la banque ?', 'allez', ['allons', 'vont', 'vas'], 'vous → allez.'),
    mcq('Ils ___ à l’école.', 'vont', ['va', 'allons', 'vais'], 'ils → vont.'),
    mcq('Je vais ___ supermarché.', 'au', ['à le', 'à la', 'aux'], 'à + le = au.'),
    mcq('Elle va ___ pharmacie.', 'à la', ['au', 'aux', 'à l’'], 'pharmacie is feminine.'),
    mcq('Ils vont ___ États-Unis.', 'aux', ['au', 'à les', 'en'], 'à + les = aux.'),
    mcq('Je vais ___ travail à vélo.', 'au', ['à le', 'à', 'en'], 'travail is masculine → au travail.'),
    typed('Complete: Nous ___ à Toronto en train. (aller)', 'allons', 'nous → allons.'),
    typed('Type the French for “by bus”.', 'en bus', 'en bus / en train / en voiture; but à pied and à vélo.'),
    order('Put the words in order: “I am going to the train station.”', 'Je vais à la gare.', ['Je', 'vais', 'à', 'la', 'gare.'], 'aller + à + la + feminine noun.'),
  ],
}

export const directions: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To give directions you need prepositions of place (where something is) and the imperative (commands). The imperative uses the vous form without the pronoun: Vous tournez → Tournez !' },
    {
      type: 'phrases',
      title: 'Where is it?',
      items: [
        { fr: 'près de / loin de', en: 'near / far from' }, { fr: 'à côté de', en: 'next to' }, { fr: 'en face de', en: 'opposite' },
        { fr: 'devant / derrière', en: 'in front of / behind' }, { fr: 'entre … et …', en: 'between … and …' },
        { fr: 'sur / sous / dans', en: 'on / under / in' },
      ],
    },
    {
      type: 'phrases',
      title: 'Giving directions',
      items: [
        { fr: 'Allez tout droit.', en: 'Go straight ahead.' }, { fr: 'Tournez à gauche / à droite.', en: 'Turn left / right.' },
        { fr: 'Continuez jusqu’au feu.', en: 'Continue to the traffic light.' }, { fr: 'Traversez le pont.', en: 'Cross the bridge.' },
        { fr: 'Prenez la deuxième rue à droite.', en: 'Take the second street on the right.' },
        { fr: 'C’est à cinq minutes à pied.', en: 'It is five minutes away on foot.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Asking',
      items: [
        { fr: 'Excusez-moi, où est la gare ?', en: 'Excuse me, where is the station?' },
        { fr: 'Pour aller à la poste, s’il vous plaît ?', en: 'How do I get to the post office, please?' },
        { fr: 'Est-ce qu’il y a une pharmacie près d’ici ?', en: 'Is there a pharmacy near here?' },
      ],
    },
    { type: 'tip', body: 'de contracts: près du parc (de + le), près de la gare, près de l’école, près des magasins (de + les).' },
  ],
  questions: [
    mcq('“Tournez à gauche” means…', 'Turn left', ['Turn right', 'Go straight', 'Stop'], 'gauche = left.'),
    mcq('“Tournez à droite” means…', 'Turn right', ['Turn left', 'Go back', 'Cross'], 'droite = right.'),
    mcq('“Allez tout droit” means…', 'Go straight ahead', ['Turn around', 'Turn left', 'Turn right'], 'tout droit = straight on.'),
    mcq('“En face de la banque” means…', 'opposite the bank', ['behind the bank', 'inside the bank', 'next to the bank'], 'en face de = opposite.'),
    mcq('“À côté de la poste” means…', 'next to the post office', ['far from the post office', 'under the post office', 'in front of the post office'], 'à côté de = next to.'),
    mcq('“Traversez le pont” means…', 'Cross the bridge', ['Look at the bridge', 'Build a bridge', 'Walk along the bridge'], 'traverser = to cross.'),
    mcq('Complete: Le parc est près ___ gare.', 'de la', ['du', 'de le', 'à la'], 'de + la stays de la.'),
    mcq('Complete: L’école est près ___ parc.', 'du', ['de le', 'de la', 'des'], 'de + le = du.'),
    mcq('The imperative of “Vous tournez à gauche” is…', 'Tournez à gauche !', ['Vous tournez à gauche !', 'Tourner à gauche !', 'Tourne à gauche vous !'], 'Drop vous.'),
    mcq('“C’est loin ?” — “Non, c’est ___ cinq minutes.”', 'à', ['de', 'en', 'sur'], 'à cinq minutes.'),
    typed('Type the French for “turn left”.', ['tournez à gauche', 'tourne à gauche'], 'Tournez à gauche (vous form).'),
    order('Put the words in order: “Go straight ahead.”', 'Allez tout droit.', ['Allez', 'tout', 'droit.'], 'Allez tout droit.'),
    order('Put the words in order: “Where is the station?”', 'Où est la gare ?', ['Où', 'est', 'la', 'gare', '?'], 'Où + est + noun.'),
  ],
}

export const directionsListening: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Listen to the direction first with the text hidden, then check yourself. In the TCF listening you hear each recording ONCE, so practise answering after a single listen: use the “play” buttons only once per line.' },
    {
      type: 'dialogue',
      title: 'Pour aller à la bibliothèque',
      lines: [
        { who: 'Touriste', fr: 'Excusez-moi, monsieur. Pour aller à la bibliothèque, s’il vous plaît ?', en: 'Excuse me, sir. How do I get to the library?' },
        { who: 'Passant', fr: 'Alors, vous allez tout droit jusqu’au feu rouge.', en: 'Well, you go straight on to the red light.' },
        { who: 'Passant', fr: 'Ensuite, tournez à gauche et prenez la deuxième rue à droite.', en: 'Then turn left and take the second street on the right.' },
        { who: 'Passant', fr: 'La bibliothèque est en face de la poste, à côté de la banque.', en: 'The library is opposite the post office, next to the bank.' },
        { who: 'Touriste', fr: 'C’est loin ?', en: 'Is it far?' },
        { who: 'Passant', fr: 'Non, c’est à dix minutes à pied.', en: 'No, it is ten minutes on foot.' },
      ],
    },
  ],
  questions: [
    mcq('Listen. Where does the person turn at the red light?', 'Left', ['Right', 'They go straight', 'They turn around'], 'Tournez à gauche.', { audio: 'Vous allez tout droit jusqu’au feu rouge, puis tournez à gauche.' }),
    mcq('Listen. Which street should they take?', 'The second on the right', ['The first on the left', 'The third on the right', 'The second on the left'], 'la deuxième rue à droite.', { audio: 'Prenez la deuxième rue à droite.' }),
    mcq('Listen. The library is…', 'opposite the post office', ['next to the post office', 'behind the bank', 'inside the station'], 'en face de la poste.', { audio: 'La bibliothèque est en face de la poste.' }),
    mcq('Listen. How long does it take on foot?', '10 minutes', ['5 minutes', '15 minutes', '20 minutes'], 'dix minutes à pied.', { audio: 'C’est à dix minutes à pied.' }),
    mcq('Listen. What does the tourist ask?', 'How to get to the library', ['Where the bank is', 'What time it is', 'How much it costs'], 'Pour aller à la bibliothèque.', { audio: 'Pour aller à la bibliothèque, s’il vous plaît ?' }),
    mcq('Listen. Where is the pharmacy?', 'Next to the bank', ['Opposite the bank', 'Behind the school', 'Near the park'], 'à côté de la banque.', { audio: 'La pharmacie est à côté de la banque.' }),
    mcq('Listen. Which transport is mentioned?', 'By bus', ['On foot', 'By car', 'By train'], 'en bus.', { audio: 'Pour aller au musée, prenez le bus numéro douze.' }),
    mcq('Listen. How far is the station?', '500 metres', ['50 metres', '5 kilometres', '15 minutes'], 'cinq cents mètres.', { audio: 'La gare est à cinq cents mètres d’ici.' }),
    mcq('“Jusqu’au feu rouge” means…', 'as far as the red light', ['after the red light', 'at the red light only', 'instead of the red light'], 'jusqu’à = as far as.'),
    mcq('“Ensuite” means…', 'then / next', ['before', 'finally', 'instead'], 'ensuite = then.'),
    typed('Type the French for “opposite the post office” (en face de la …).', 'en face de la poste', 'en face de la poste.'),
    order('Put the words in order: “It is ten minutes on foot.”', 'C’est à dix minutes à pied.', ['C’est', 'à', 'dix', 'minutes', 'à', 'pied.'], 'à + time + à pied.'),
  ],
}
