import { mcq, order, typed, type LessonContentSeed } from '../types'

export const adjectives: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Adjectives agree with the noun in gender and number. Most are made feminine by adding -e and plural by adding -s. Many adjectives go AFTER the noun, but a small group goes BEFORE.' },
    {
      type: 'table',
      title: 'Agreement patterns',
      head: ['Masculine', 'Feminine', 'Plural (m / f)'],
      rows: [
        ['grand', 'grande', 'grands / grandes'], ['petit', 'petite', 'petits / petites'], ['intelligent', 'intelligente', 'intelligents / intelligentes'],
        ['gentil', 'gentille', 'gentils / gentilles'], ['sportif', 'sportive', 'sportifs / sportives'], ['content', 'contente', 'contents / contentes'],
        ['beau', 'belle', 'beaux / belles'], ['nouveau', 'nouvelle', 'nouveaux / nouvelles'], ['vieux', 'vieille', 'vieux / vieilles'],
        ['jeune', 'jeune', 'jeunes / jeunes'],
      ],
    },
    { type: 'text', title: 'Before or after the noun?', body: 'Short, common adjectives of Beauty, Age, Goodness and Size go BEFORE the noun (the “BAGS” rule): beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit, gros. Most others, including colours and nationalities, go AFTER: une voiture rouge, un étudiant canadien. Before a masculine vowel sound, beau / nouveau / vieux become bel / nouvel / vieil: un bel hôtel.' },
    {
      type: 'phrases',
      items: [
        { fr: 'une grande maison', en: 'a big house' }, { fr: 'un petit garçon', en: 'a little boy' },
        { fr: 'une jolie robe', en: 'a pretty dress' }, { fr: 'un étudiant intelligent', en: 'a clever student' },
        { fr: 'de belles chaussures', en: 'beautiful shoes' },
      ],
    },
    { type: 'tip', body: 'When an adjective comes before a plural noun, des becomes de: de belles chaussures, de grandes maisons.' },
  ],
  questions: [
    mcq('Une fille ___ (gentil)', 'gentille', ['gentil', 'gentile', 'gentilles'], 'gentil → gentille.'),
    mcq('Des étudiants ___ (intelligent)', 'intelligents', ['intelligent', 'intelligente', 'intelligentes'], 'masculine plural → add s.'),
    mcq('Une femme ___ (sportif)', 'sportive', ['sportif', 'sportifve', 'sportife'], '-if → -ive.'),
    mcq('Une ___ maison (beau)', 'belle', ['beau', 'bel', 'belles'], 'beau → belle.'),
    mcq('Un ___ hôtel (beau)', 'bel', ['beau', 'belle', 'beaux'], 'bel before a masculine vowel/h sound.'),
    mcq('Des ___ chaussures (nouveau)', 'nouvelles', ['nouveaux', 'nouvelle', 'nouveau'], 'feminine plural.'),
    mcq('Which phrase correctly says “a red car”?', 'une voiture rouge', ['une rouge voiture', 'un voiture rouge', 'une voiture rouges'], 'colours go after the noun; voiture is feminine.'),
    mcq('Which phrase correctly says “a little boy”?', 'un petit garçon', ['un garçon petit', 'une petit garçon', 'un petits garçon'], 'petit goes before the noun.'),
    mcq('Which phrase correctly says “beautiful shoes”?', 'de belles chaussures', ['des belles chaussures', 'de beaux chaussures', 'des chaussures belle'], 'des → de before a plural adjective + noun.'),
    mcq('The BAGS rule helps you decide…', 'which adjectives go before the noun', ['which adjectives are feminine', 'which adjectives take s', 'which adjectives are irregular verbs'], 'Beauty, Age, Goodness, Size.'),
    typed('Write the feminine of “petit”.', 'petite', 'Add -e.'),
    typed('Write the feminine of “vieux”.', 'vieille', 'vieux → vieille.'),
    order('Put the words in order: “She has a big house.”', 'Elle a une grande maison.', ['Elle', 'a', 'une', 'grande', 'maison.'], 'grand goes before the noun and agrees.'),
  ],
}

export const negation: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'French negation has two parts around the verb: ne… + a second word. In everyday speech people often drop “ne”, but in writing and exams you must keep it. Before a vowel, ne becomes n’.' },
    {
      type: 'table',
      head: ['Form', 'Meaning', 'Example'],
      rows: [
        ['ne… pas', 'not', 'Je ne parle pas espagnol.'], ['ne… jamais', 'never', 'Il ne mange jamais de viande.'],
        ['ne… plus', 'no longer, not any more', 'Elle ne travaille plus ici.'], ['ne… rien', 'nothing', 'Je n’ai rien à dire.'],
        ['ne… personne', 'nobody', 'Je ne vois personne.'],
      ],
    },
    { type: 'text', title: 'Rules to remember', body: '1) ne goes before the verb and the second word after it: Je ne sais pas. 2) With two verbs (aller + infinitive, vouloir + infinitive) the negation surrounds the FIRST verb: Je ne veux pas partir. 3) After ne… pas / jamais / plus, un/une/du/de la/des become de/d’: Je n’ai pas de voiture. 4) After être, the article stays: Ce n’est pas un problème.' },
    { type: 'mistake', wrong: 'Je ne mange pas des légumes.', right: 'Je ne mange pas de légumes.', why: 'After a negation, the partitive/indefinite article becomes de.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je n’ai pas de frère.', en: 'I have no brother.' },
        { fr: 'Nous ne sommes jamais en retard.', en: 'We are never late.' },
        { fr: 'Il n’y a plus de pain.', en: 'There is no more bread.' },
        { fr: 'Elle ne dit rien.', en: 'She says nothing.' },
      ],
    },
  ],
  questions: [
    mcq('Je ___ parle ___ espagnol.', 'ne … pas', ['pas … ne', 'ne … jamais (as “not”)', 'ni … ni'], 'ne … pas surrounds the verb.'),
    mcq('How do you say “I never eat meat”?', 'Je ne mange jamais de viande.', ['Je ne mange jamais de la viande.', 'Je jamais ne mange de viande.', 'Je ne jamais mange viande.'], 'ne… jamais + de.'),
    mcq('How do you say “She no longer works here”?', 'Elle ne travaille plus ici.', ['Elle ne plus travaille ici.', 'Elle travaille ne plus ici.', 'Elle plus ne travaille ici.'], 'ne… plus.'),
    mcq('How do you say “I have nothing to say”?', 'Je n’ai rien à dire.', ['Je ne ai rien à dire.', 'Je n’ai pas rien à dire.', 'Je rien n’ai à dire.'], 'ne becomes n’ before a vowel.'),
    mcq('“Il n’y a plus de pain.” means…', 'There is no more bread.', ['There is more bread.', 'There is bread again.', 'He has no bread.'], 'ne… plus = no more.'),
    mcq('Complete: Je n’ai pas ___ voiture.', 'de', ['une', 'la', 'des'], 'after a negation → de.'),
    mcq('Complete: Ce n’est pas ___ problème.', 'un', ['de', 'du', 'des'], 'the article stays after être.'),
    mcq('Which is correct?', 'Je ne veux pas partir.', ['Je veux ne pas partir.', 'Je ne veux partir pas.', 'Je veux pas ne partir.'], 'Negation surrounds the first verb.'),
    mcq('Which sentence is correct in writing?', 'Je ne sais pas.', ['Je sais pas.', 'Je ne pas sais.', 'Ne je sais pas.'], 'Keep ne in writing and exams.'),
    typed('Make negative: Je parle anglais. (ne… pas)', ['je ne parle pas anglais'], 'Je ne parle pas anglais.'),
    typed('Make negative: Elle a une voiture. (ne… pas)', ['elle n’a pas de voiture'], 'The article becomes de: elle n’a pas de voiture.'),
    order('Put the words in order: “We are never late.”', 'Nous ne sommes jamais en retard.', ['Nous', 'ne', 'sommes', 'jamais', 'en', 'retard.'], 'ne + verb + jamais.'),
  ],
}

export const questions: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'There are three ways to ask a yes/no question in French, from informal to formal. For the TCF speaking task (interaction), you need all three, especially est-ce que and inversion.' },
    {
      type: 'table',
      head: ['Style', 'Example', 'Register'],
      rows: [
        ['Intonation (rising voice)', 'Tu parles français ?', 'informal / spoken'],
        ['Est-ce que…', 'Est-ce que tu parles français ?', 'neutral'],
        ['Inversion (verb + subject)', 'Parlez-vous français ?', 'formal / written'],
      ],
    },
    {
      type: 'table',
      title: 'Question words',
      head: ['Word', 'Meaning', 'Example'],
      rows: [
        ['qui', 'who', 'Qui est-ce ?'], ['que / qu’est-ce que', 'what', 'Qu’est-ce que vous faites ?'], ['où', 'where', 'Où habitez-vous ?'],
        ['quand', 'when', 'Quand partez-vous ?'], ['comment', 'how', 'Comment allez-vous ?'], ['pourquoi', 'why', 'Pourquoi étudiez-vous ?'],
        ['combien (de)', 'how much / many', 'Combien d’enfants avez-vous ?'], ['quel / quelle', 'which / what', 'Quelle heure est-il ?'],
      ],
    },
    { type: 'text', title: 'Inversion rules', body: 'Join verb and pronoun with a hyphen: Parlez-vous ? Habites-tu ici ? With il/elle/on after a vowel add -t-: A-t-il faim ? Parle-t-elle français ? Use pourquoi to ask why; reply with parce que (because).' },
    { type: 'mistake', wrong: 'Où vous habitez ?', right: 'Où habitez-vous ? / Où est-ce que vous habitez ?', why: 'In writing and formal speech use inversion or est-ce que after the question word.' },
  ],
  questions: [
    mcq('Which is the formal (inverted) question?', 'Parlez-vous français ?', ['Tu parles français ?', 'Est-ce que tu parles français ?', 'Vous parlez français ?'], 'Inversion: verb-subject.'),
    mcq('Which is the neutral question?', 'Est-ce que vous habitez ici ?', ['Habitez-vous ici ?', 'Vous habitez ici ?', 'Habite vous ici ?'], 'est-ce que + statement.'),
    mcq('“Où habitez-vous ?” means…', 'Where do you live?', ['Who lives here?', 'When do you live?', 'How do you live?'], 'où = where.'),
    mcq('“Pourquoi étudiez-vous le français ?” — “___ je veux immigrer.”', 'Parce que', ['Pourquoi', 'Quand', 'Puisque je'], 'parce que = because.'),
    mcq('“Combien d’enfants avez-vous ?” asks…', 'how many children', ['how old the children are', 'where the children are', 'who the children are'], 'combien de = how many.'),
    mcq('“Quand partez-vous ?” asks…', 'when you leave', ['where you go', 'why you leave', 'who leaves'], 'quand = when.'),
    mcq('How do you say “Does she speak French?” with inversion?', 'Parle-t-elle français ?', ['Parle elle français ?', 'Parle-elle français ?', 'Elle-t-parle français ?'], 'add -t- between two vowels.'),
    mcq('How do you say “Has he got hunger?” (Is he hungry?) with inversion?', 'A-t-il faim ?', ['A il faim ?', 'A-il faim ?', 'Il a-t faim ?'], 'a-t-il: -t- between vowels.'),
    mcq('Complete: ___ heure est-il ?', 'Quelle', ['Quel', 'Qui', 'Que'], 'heure is feminine → quelle.'),
    mcq('Which word asks “how”?', 'comment', ['combien', 'pourquoi', 'quand'], 'comment = how.'),
    typed('Type the French question word for “why”.', 'pourquoi', 'pourquoi = why.'),
    typed('Make a question with est-ce que: Vous parlez français. (Est-ce que…)', ['est-ce que vous parlez français', 'est-ce que vous parlez français ?'], 'Est-ce que + statement.'),
    order('Put the words in order: “Where do you live?”', 'Où habitez-vous ?', ['Où', 'habitez-vous', '?'], 'Où + verb-subject.'),
  ],
}

export const cestIlYA: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'C’EST and IL EST both mean “it is / he is”, but they are used differently. IL Y A means “there is / there are”.' },
    {
      type: 'table',
      head: ['Use', 'Form', 'Example'],
      rows: [
        ['Identify with an article + noun', 'c’est un / une…', 'C’est un étudiant.'], ['With a name', 'c’est…', 'C’est Marie.'],
        ['Describe a person by profession/nationality (no article)', 'il / elle est…', 'Elle est médecin.'],
        ['Describe a thing / give an opinion', 'c’est + adjective', 'C’est intéressant.'], ['Plural', 'ce sont…', 'Ce sont mes amis.'],
      ],
    },
    {
      type: 'table',
      title: 'Il y a',
      head: ['Form', 'Example'],
      rows: [
        ['il y a (singular and plural)', 'Il y a un café près d’ici. / Il y a deux hôpitaux.'],
        ['il n’y a pas de', 'Il n’y a pas de métro.'], ['est-ce qu’il y a… ?', 'Est-ce qu’il y a une pharmacie ?'],
      ],
    },
    {
      type: 'phrases',
      title: 'Voici and voilà',
      items: [
        { fr: 'Voici ma sœur.', en: 'This is my sister. (here)' }, { fr: 'Voilà le bus !', en: 'There is the bus!' },
      ],
    },
    { type: 'mistake', wrong: 'Il y a une pharmacie ici ? Oui, c’est.', right: 'Oui, il y en a une.', why: 'Answer il y a questions with il y a (en), not c’est.' },
  ],
  questions: [
    mcq('___ un étudiant. (He is a student — with the article)', 'C’est', ['Il est', 'Elle est', 'Ce sont'], 'c’est + un/une.'),
    mcq('Elle ___ médecin. (no article)', 'est', ['c’est', 'ce sont', 'il y a'], 'elle est + profession.'),
    mcq('___ mes amis. (These are my friends.)', 'Ce sont', ['C’est', 'Ils sont', 'Il y a'], 'ce sont + plural noun.'),
    mcq('___ très intéressant ! (This is very interesting.)', 'C’est', ['Il est', 'Elle est', 'Il y a'], 'c’est + adjective for things/opinions.'),
    mcq('___ une pharmacie près d’ici ? (Is there…)', 'Est-ce qu’il y a', ['Est-ce que c’est', 'Est-ce qu’il est', 'Est-ce que ça a'], 'il y a = there is.'),
    mcq('How do you say “There is no metro”?', 'Il n’y a pas de métro.', ['Il n’y a pas un métro.', 'Ce n’est pas de métro.', 'Il y a pas métro.'], 'ne… pas de after il y a.'),
    mcq('“Voici ma sœur” means…', 'This is my sister.', ['Where is my sister?', 'Look at my sister.', 'I see my sister.'], 'voici = here is.'),
    mcq('“Il y a deux hôpitaux” — how many hospitals?', 'two', ['one', 'twelve', 'none'], 'deux = two.'),
    mcq('Which is correct?', 'C’est Marie.', ['Il est Marie.', 'Elle est Marie (introducing).', 'Ce sont Marie.'], 'c’est + name.'),
    typed('Complete: ___ un problème. (There is a problem.)', ['il y a'], 'il y a un problème.'),
    typed('Complete: ___ pas de problème. (There is no problem.) — type the first words', ['il n’y a'], 'il n’y a pas de problème.'),
    order('Put the words in order: “There is a café near here.”', 'Il y a un café près d’ici.', ['Il', 'y', 'a', 'un', 'café', 'près', 'd’ici.'], 'il y a + noun + place.'),
  ],
}

export const likes: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Talking about likes and describing people is core to the TCF speaking interview. After aimer, adorer, détester and préférer use the DEFINITE article for things in general: J’aime la musique. You can also follow them with an infinitive: J’aime voyager.' },
    {
      type: 'phrases',
      title: 'Likes and dislikes',
      items: [
        { fr: 'J’adore le football.', en: 'I love football.' }, { fr: 'J’aime beaucoup la musique.', en: 'I like music a lot.' },
        { fr: 'J’aime bien cuisiner.', en: 'I quite like cooking.' }, { fr: 'Je n’aime pas le froid.', en: 'I do not like the cold.' },
        { fr: 'Je déteste attendre.', en: 'I hate waiting.' }, { fr: 'Je préfère le thé au café.', en: 'I prefer tea to coffee.' },
        { fr: 'Moi aussi. / Moi non plus.', en: 'Me too. / Me neither.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Describing a person: looks',
      items: [
        { fr: 'Il est grand et mince.', en: 'He is tall and slim.' }, { fr: 'Elle est petite.', en: 'She is short.' },
        { fr: 'Il a les cheveux courts et noirs.', en: 'He has short black hair.' }, { fr: 'Elle a les yeux bleus.', en: 'She has blue eyes.' },
        { fr: 'Il porte des lunettes.', en: 'He wears glasses.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Describing a person: personality',
      items: [
        { fr: 'sympathique / sympa', en: 'nice' }, { fr: 'drôle', en: 'funny' }, { fr: 'timide', en: 'shy' },
        { fr: 'sérieux / sérieuse', en: 'serious' }, { fr: 'travailleur / travailleuse', en: 'hard-working' }, { fr: 'généreux / généreuse', en: 'generous' },
      ],
    },
    { type: 'mistake', wrong: 'Je suis les cheveux noirs.', right: 'J’ai les cheveux noirs.', why: 'Hair and eyes use avoir, not être.' },
  ],
  questions: [
    mcq('“J’adore le football” means…', 'I love football.', ['I hate football.', 'I watch football.', 'I play football badly.'], 'adorer = to love.'),
    mcq('“Je déteste attendre” means…', 'I hate waiting.', ['I love waiting.', 'I am waiting.', 'I will wait.'], 'détester = to hate.'),
    mcq('“Je préfère le thé au café” means…', 'I prefer tea to coffee.', ['I like tea and coffee.', 'I prefer coffee to tea.', 'I never drink tea.'], 'préférer A à B.'),
    mcq('“Moi non plus” answers “Je n’aime pas le froid.” It means…', 'Me neither.', ['Me too.', 'Not me.', 'Only me.'], 'moi non plus = me neither.'),
    mcq('“Moi aussi” means…', 'Me too.', ['Me neither.', 'Not me.', 'Only me.'], 'moi aussi = me too.'),
    mcq('How do you say “She has blue eyes”?', 'Elle a les yeux bleus.', ['Elle est les yeux bleus.', 'Elle a yeux bleu.', 'Elle est bleue des yeux.'], 'avoir + les yeux + adjective.'),
    mcq('“Il porte des lunettes” means…', 'He wears glasses.', ['He carries luggage.', 'He is tall.', 'He is nice.'], 'porter = to wear/carry.'),
    mcq('Which means “funny”?', 'drôle', ['timide', 'sérieux', 'généreux'], 'drôle = funny.'),
    mcq('Which means “shy”?', 'timide', ['drôle', 'travailleur', 'sympathique'], 'timide = shy.'),
    mcq('Complete: J’aime beaucoup ___ musique.', 'la', ['de la', 'une', 'du'], 'aimer takes the definite article.'),
    typed('Type the French for “I love music”.', ['j’adore la musique', 'j’aime la musique'], 'J’adore / J’aime la musique.'),
    typed('Type the French for “He is tall”.', 'il est grand', 'Il est grand.'),
    order('Put the words in order: “I prefer coffee to tea.”', 'Je préfère le café au thé.', ['Je', 'préfère', 'le', 'café', 'au', 'thé.'], 'préférer A à B (à + le = au).'),
  ],
}

export const review12: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Stage A1.2 review', body: 'This review mixes questions from every A1.2 lesson: food and ordering, partitive articles, vouloir/prendre/boire, shopping, demonstratives, colours, quantities, directions, aller, regular -er/-ir verbs, faire/venir/pouvoir, the near future, adjectives, negation, questions, c’est/il y a, and describing people. When you pass, take the module assessment, then you will be ready for Stage A2.1.' },
    { type: 'tip', body: 'If a topic keeps tripping you up, re-open that lesson from the curriculum map. Passed lessons always stay open.' },
  ],
  questions: [],
}
