import { mcq, order, typed, type LessonContentSeed } from '../types'

export const prices: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Prices are a classic listening task: you must catch a number and a currency quickly. French prices are said as euros + cents (or dollars + cents in Canada): 12,50 € is “douze euros cinquante”. Note the DECIMAL COMMA in written French prices: 12,50 €.' },
    {
      type: 'phrases',
      title: 'Asking and answering',
      items: [
        { fr: 'Combien ça coûte ?', en: 'How much does it cost?' },
        { fr: 'C’est combien ?', en: 'How much is it?' },
        { fr: 'Ça coûte douze euros cinquante.', en: 'It costs €12.50.' },
        { fr: 'C’est cher / pas cher / bon marché.', en: 'It is expensive / not expensive / cheap.' },
        { fr: 'Vous avez la monnaie ?', en: 'Do you have change?' },
      ],
    },
    {
      type: 'phrases',
      title: 'Paying',
      items: [
        { fr: 'Je paie par carte.', en: 'I pay by card.' },
        { fr: 'Je paie en espèces. (Canada: comptant)', en: 'I pay in cash.' },
        { fr: 'Je voudrais un reçu, s’il vous plaît.', en: 'I would like a receipt, please.' },
        { fr: 'Les taxes sont en sus.', en: 'Taxes are extra (Canada: prices often exclude tax).' },
      ],
    },
    {
      type: 'phrases',
      title: 'Shops',
      items: [
        { fr: 'la boulangerie', en: 'bakery' }, { fr: 'la boucherie', en: 'butcher’s' }, { fr: 'la pharmacie', en: 'pharmacy' },
        { fr: 'le supermarché', en: 'supermarket' }, { fr: 'la librairie', en: 'bookshop' }, { fr: 'le magasin de vêtements', en: 'clothes shop' },
      ],
    },
  ],
  questions: [
    mcq('“Combien ça coûte ?” means…', 'How much does it cost?', ['Where is it?', 'What is it?', 'When does it open?'], 'combien = how much.'),
    mcq('“Douze euros cinquante” is…', '€12.50', ['€50.12', '€12.05', '€15.20'], 'euros + cents.'),
    mcq('“C’est bon marché” means…', 'It is cheap.', ['It is good.', 'It is far.', 'It is closed.'], 'bon marché = cheap.'),
    mcq('“C’est cher” means…', 'It is expensive.', ['It is dear to me.', 'It is cheap.', 'It is fresh.'], 'cher = expensive.'),
    mcq('Which phrase means “I pay by card”?', 'Je paie par carte.', ['Je paie en espèces.', 'Je paie la monnaie.', 'Je paie le reçu.'], 'par carte = by card.'),
    mcq('“La boulangerie” is where you buy…', 'bread', ['medicine', 'books', 'meat'], 'boulangerie = bakery.'),
    mcq('“La pharmacie” is where you buy…', 'medicine', ['bread', 'books', 'clothes'], 'pharmacie = pharmacy.'),
    mcq('Listen. How much is it?', '€15.30', ['€13.50', '€50.13', '€15.03'], 'quinze euros trente.', { audio: 'Ça coûte quinze euros trente.' }),
    mcq('Listen. How much is it?', '€8.75', ['€7.85', '€18.75', '€8.57'], 'huit euros soixante-quinze.', { audio: 'C’est huit euros soixante-quinze.' }),
    mcq('Listen. How does the customer pay?', 'By card', ['In cash', 'By cheque', 'He does not pay'], 'par carte.', { audio: 'Je paie par carte, s’il vous plaît.' }),
    typed('Type the French for “How much is it?”', ['c’est combien', 'combien ça coûte'], 'C’est combien ? / Combien ça coûte ?'),
    typed('Type the French for “a receipt”.', ['un reçu', 'le reçu'], 'reçu is masculine.'),
  ],
}

export const demonstratives: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Demonstrative adjectives point to things: this, that, these, those. They agree with the noun.' },
    {
      type: 'table',
      head: ['', 'Singular', 'Plural'],
      rows: [
        ['masculine', 'ce (livre)', 'ces (livres)'], ['masculine before a vowel / silent h', 'cet (ami, hôtel)', 'ces (amis)'],
        ['feminine', 'cette (table)', 'ces (tables)'],
      ],
    },
    { type: 'text', title: '“This” vs “that”', body: 'French usually uses the same word for “this” and “that”. To contrast, add -ci (here) or -là (there) after the noun: Je préfère ce pull-ci, pas ce pull-là. In everyday speech, “ça” replaces ce/ceci/cela: Ça coûte combien ?' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je voudrais ce livre.', en: 'I would like this book.' },
        { fr: 'Cet hôtel est cher.', en: 'This hotel is expensive.' },
        { fr: 'Cette robe est jolie.', en: 'This dress is pretty.' },
        { fr: 'Ces chaussures sont confortables.', en: 'These shoes are comfortable.' },
        { fr: 'Je prends ce pull-ci.', en: 'I will take this sweater.' },
      ],
    },
  ],
  questions: [
    mcq('___ livre est intéressant.', 'Ce', ['Cet', 'Cette', 'Ces'], 'livre is masculine → ce.'),
    mcq('___ hôtel est très cher.', 'Cet', ['Ce', 'Cette', 'Ces'], 'masculine before a silent h → cet.'),
    mcq('___ robe est jolie.', 'Cette', ['Ce', 'Cet', 'Ces'], 'robe is feminine → cette.'),
    mcq('___ chaussures sont confortables.', 'Ces', ['Ce', 'Cette', 'Cet'], 'plural → ces.'),
    mcq('Je voudrais ___ ami. (that friend, masculine)', 'cet', ['ce', 'cette', 'ces'], 'ami starts with a vowel → cet.'),
    mcq('Je préfère ___ pantalon. (this one)', 'ce', ['cet', 'cette', 'ces'], 'pantalon is masculine → ce.'),
    mcq('Elle aime ___ école. (this school)', 'cette', ['ce', 'cet', 'ces'], 'école is feminine → cette.'),
    mcq('To say “this sweater, not that one”, you add…', '-ci / -là', ['-ce / -ça', '-ici / -là-bas', 'nothing'], 'ce pull-ci, ce pull-là.'),
    mcq('Which is correct?', 'Cet appartement est grand.', ['Ce appartement est grand.', 'Cette appartement est grand.', 'Ces appartement est grand.'], 'appartement is masculine before a vowel.'),
    typed('Complete: ___ femme est médecin. (this woman)', 'cette', 'femme is feminine → cette.'),
    typed('Complete: ___ enfants sont contents. (these children)', 'ces', 'plural → ces.'),
    order('Put the words in order: “I would like this book.”', 'Je voudrais ce livre.', ['Je', 'voudrais', 'ce', 'livre.'], 'ce + masculine noun.'),
  ],
}

export const clothesColours: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Colour adjectives go AFTER the noun and agree with it in gender and number. A few are invariable.' },
    {
      type: 'phrases',
      title: 'Clothes',
      items: [
        { fr: 'une chemise', en: 'a shirt' }, { fr: 'un pantalon', en: 'trousers / pants' }, { fr: 'une robe', en: 'a dress' },
        { fr: 'un manteau', en: 'a coat' }, { fr: 'des chaussures', en: 'shoes' }, { fr: 'un pull', en: 'a sweater' },
        { fr: 'une veste', en: 'a jacket' }, { fr: 'la taille', en: 'the size' },
      ],
    },
    {
      type: 'table',
      title: 'Colours',
      head: ['Masculine', 'Feminine', 'Meaning'],
      rows: [
        ['rouge', 'rouge', 'red'], ['bleu', 'bleue', 'blue'], ['vert', 'verte', 'green'], ['jaune', 'jaune', 'yellow'],
        ['noir', 'noire', 'black'], ['blanc', 'blanche', 'white'], ['gris', 'grise', 'grey'], ['violet', 'violette', 'purple'],
        ['orange', 'orange', 'orange — never changes'], ['marron', 'marron', 'brown — never changes'],
      ],
    },
    { type: 'text', title: 'Plural and invariable', body: 'Add -s for the plural (des chaussures noires), except words that already end in -s (gris) and the invariable orange, marron: des chaussures marron.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je cherche une robe rouge.', en: 'I am looking for a red dress.' },
        { fr: 'Il porte un manteau noir.', en: 'He is wearing a black coat.' },
        { fr: 'Quelle est votre taille ?', en: 'What is your size?' },
        { fr: 'Je peux essayer ?', en: 'Can I try it on?' },
      ],
    },
  ],
  questions: [
    mcq('Une robe ___ (white)', 'blanche', ['blanc', 'blanches', 'blancs'], 'feminine singular: blanche.'),
    mcq('Des chaussures ___ (black)', 'noires', ['noir', 'noire', 'noirs'], 'feminine plural: noires.'),
    mcq('Une chemise ___ (red)', 'rouge', ['rougue', 'rouges', 'rougée'], 'rouge does not change in the feminine.'),
    mcq('Un manteau ___ (grey)', 'gris', ['grise', 'griss', 'grises'], 'masculine singular: gris.'),
    mcq('Des chaussures ___ (orange)', 'orange', ['oranges', 'orangées', 'orangeuses'], 'orange is invariable.'),
    mcq('Une veste ___ (green)', 'verte', ['vert', 'verts', 'vertes'], 'feminine singular: verte.'),
    mcq('Colour adjectives go…', 'after the noun', ['before the noun', 'before or after, same meaning', 'only with être'], 'une robe rouge.'),
    mcq('“Je peux essayer ?” means…', 'Can I try it on?', ['Can I pay?', 'Can I help?', 'Can I leave?'], 'essayer = to try on.'),
    mcq('Which is correct?', 'une jupe bleue', ['une bleue jupe', 'un jupe bleu', 'une jupe bleus'], 'jupe is feminine; adjective follows.'),
    typed('Type the French for “a blue shirt” (une chemise …).', 'une chemise bleue', 'chemise is feminine → bleue.'),
    typed('Type the French for “white shoes”.', 'des chaussures blanches', 'feminine plural → blanches.'),
    typed('Type the French for “a black coat”.', 'un manteau noir', 'manteau is masculine → noir.'),
  ],
}

export const quantities: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'After a word of quantity, French uses DE (no article): beaucoup de pain, un kilo de pommes. Do not use du / de la / des here.' },
    {
      type: 'phrases',
      title: 'Quantities',
      items: [
        { fr: 'beaucoup de', en: 'a lot of' }, { fr: 'un peu de', en: 'a little of' }, { fr: 'trop de', en: 'too much / too many' },
        { fr: 'assez de', en: 'enough' }, { fr: 'peu de', en: 'few / little' },
      ],
    },
    {
      type: 'phrases',
      title: 'Containers and measures',
      items: [
        { fr: 'un kilo de pommes', en: 'a kilo of apples' }, { fr: 'cinq cents grammes de fromage', en: '500 g of cheese' },
        { fr: 'une bouteille d’eau', en: 'a bottle of water' }, { fr: 'un paquet de pâtes', en: 'a packet of pasta' },
        { fr: 'une douzaine d’œufs', en: 'a dozen eggs' }, { fr: 'un litre de lait', en: 'a litre of milk' },
      ],
    },
    { type: 'mistake', wrong: 'Je veux beaucoup du pain.', right: 'Je veux beaucoup de pain.', why: 'After beaucoup / un peu / trop / assez / a measure: de (d’ before a vowel) with no article.' },
    { type: 'tip', body: 'Exception: bien des / la plupart des / encore du do keep the article. You will meet them later.' },
  ],
  questions: [
    mcq('Il mange beaucoup ___ pain.', 'de', ['du', 'des', 'de la'], 'after beaucoup → de.'),
    mcq('Je voudrais un kilo ___ pommes.', 'de', ['des', 'du', 'de la'], 'after a measure → de.'),
    mcq('Elle boit un peu ___ eau.', 'd’', ['de', 'du', 'de l’'], 'de before a vowel → d’.'),
    mcq('Il y a trop ___ monde.', 'de', ['du', 'des', 'le'], 'trop de.'),
    mcq('Nous avons assez ___ argent.', 'd’', ['de', 'du', 'des'], 'assez d’argent.'),
    mcq('Une ___ d’œufs (twelve)', 'douzaine', ['dizaine', 'quinzaine', 'centaine'], 'douzaine = dozen.'),
    mcq('Une ___ d’eau (a bottle)', 'bouteille', ['boîte', 'paquet', 'tranche'], 'bouteille = bottle.'),
    mcq('Un ___ de pâtes (a packet)', 'paquet', ['bouteille', 'litre', 'kilo'], 'paquet = packet.'),
    mcq('Which is correct?', 'Je voudrais un litre de lait.', ['Je voudrais un litre du lait.', 'Je voudrais un litre des lait.', 'Je voudrais un litre de le lait.'], 'litre de + noun.'),
    typed('Complete: un kilo ___ riz', 'de', 'measure + de.'),
    typed('Complete: beaucoup ___ amis (a lot of friends)', ['d’', 'd’amis'], 'de + vowel → d’.'),
    order('Put the words in order: “I would like a kilo of apples.”', 'Je voudrais un kilo de pommes.', ['Je', 'voudrais', 'un', 'kilo', 'de', 'pommes.'], 'Je voudrais + measure + de + noun.'),
  ],
}
