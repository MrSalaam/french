import { mcq, order, typed, type LessonContentSeed } from '../types'

export const imperative: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The imperative gives orders, instructions, advice and invitations. It exists only in three forms — tu, nous, vous — and the subject pronoun is dropped: Tu parles → Parle ! Nous parlons → Parlons ! Vous parlez → Parlez !' },
    {
      type: 'table',
      head: ['Verb', 'tu', 'nous', 'vous'],
      rows: [
        ['parler', 'parle', 'parlons', 'parlez'], ['finir', 'finis', 'finissons', 'finissez'], ['prendre', 'prends', 'prenons', 'prenez'],
        ['être', 'sois', 'soyons', 'soyez'], ['avoir', 'aie', 'ayons', 'ayez'], ['aller', 'va', 'allons', 'allez'],
      ],
    },
    { type: 'text', title: 'Two rules to remember', body: '1) For -ER verbs (and aller), the tu form loses its final -s: tu parles → Parle ! ; tu vas → Va ! 2) Negation surrounds the verb: Ne parle pas ! Ne partez pas ! Pronouns follow the verb in the affirmative with a hyphen (Lève-toi !) and come before it in the negative (Ne te lève pas !).' },
    {
      type: 'phrases',
      items: [
        { fr: 'Tournez à gauche.', en: 'Turn left.' }, { fr: 'Ne touchez pas !', en: 'Do not touch!' },
        { fr: 'Sois à l’heure !', en: 'Be on time!' }, { fr: 'Allons au cinéma !', en: 'Let’s go to the cinema!' },
        { fr: 'Prenez le métro.', en: 'Take the metro.' }, { fr: 'Aie confiance.', en: 'Have confidence.' },
      ],
    },
    { type: 'tip', body: 'With the vous form the imperative is also the polite way to give instructions in offices and shops: Asseyez-vous, s’il vous plaît. Remplissez ce formulaire.' },
  ],
  questions: [
    mcq('Imperative (tu) of “parler”:', 'Parle !', ['Parles !', 'Parlons !', 'Parlez !'], '-ER verbs lose the -s in the tu imperative.'),
    mcq('Imperative (vous) of “finir”:', 'Finissez !', ['Finis !', 'Finissons !', 'Finissent !'], 'vous → -issez.'),
    mcq('Imperative (tu) of “prendre”:', 'Prends !', ['Prend !', 'Prenez !', 'Prenons !'], 'Not an -ER verb: keep the s.'),
    mcq('Imperative (tu) of “être”:', 'Sois !', ['Es !', 'Soit !', 'Étais !'], 'être is irregular: sois, soyons, soyez.'),
    mcq('Imperative (vous) of “avoir”:', 'Ayez !', ['Avez !', 'Aie !', 'Ayons !'], 'avoir: aie, ayons, ayez.'),
    mcq('“Allons au parc !” means…', 'Let’s go to the park!', ['Go to the park!', 'I go to the park.', 'We went to the park.'], 'nous form = “let’s”.'),
    mcq('How do you say “Do not touch!” (vous)?', 'Ne touchez pas !', ['Touchez ne pas !', 'Ne pas touchez !', 'Pas touchez !'], 'ne… pas around the verb.'),
    mcq('Imperative (tu) of “aller”:', 'Va !', ['Vas !', 'Allez !', 'Allons !'], 'aller loses the s too.'),
    mcq('Which is the correct affirmative imperative of “se lever” (tu)?', 'Lève-toi !', ['Toi lève !', 'Te lève !', 'Lève te !'], 'affirmative: verb-pronoun with a hyphen.'),
    mcq('Which is the correct negative imperative of “se lever” (tu)?', 'Ne te lève pas !', ['Ne lève-toi pas !', 'Ne lève pas te !', 'Pas te lève !'], 'negative: pronoun before the verb.'),
    typed('Give the imperative (vous) of “écouter”.', 'écoutez', 'vous → -ez.'),
    typed('Give the imperative (tu) of “regarder”.', 'regarde', 'No -s for the tu form of -ER verbs.'),
    typed('Give the imperative (nous) of “manger”.', 'mangeons', 'Keep the e before -ons.'),
    order('Put the words in order: “Take the second street on the right.”', 'Prenez la deuxième rue à droite.', ['Prenez', 'la', 'deuxième', 'rue', 'à', 'droite.'], 'Imperative first.'),
  ],
}

export const tonicPronouns: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Tonic (or stressed) pronouns are used where a subject pronoun cannot stand alone: after prepositions, in short answers, and for emphasis. You already met some in “moi aussi / moi non plus”.' },
    {
      type: 'table',
      head: ['Subject', 'Tonic'],
      rows: [['je', 'moi'], ['tu', 'toi'], ['il', 'lui'], ['elle', 'elle'], ['nous', 'nous'], ['vous', 'vous'], ['ils', 'eux'], ['elles', 'elles']],
    },
    {
      type: 'phrases',
      title: 'When to use them',
      items: [
        { fr: 'Tu viens avec moi ?', en: 'Are you coming with me? (after a preposition)' },
        { fr: 'Je rentre chez moi.', en: 'I am going home. (chez + tonic)' },
        { fr: 'Qui est là ? — Moi.', en: 'Who is there? — Me.' },
        { fr: 'C’est lui qui parle.', en: 'It is he who is speaking. (c’est + tonic)' },
        { fr: 'Moi, j’aime le thé ; toi, tu préfères le café.', en: 'I like tea; you prefer coffee. (emphasis, contrast)' },
        { fr: 'Elle est plus grande que lui.', en: 'She is taller than him. (after que)' },
        { fr: 'Toi et moi, nous allons au cinéma.', en: 'You and I are going to the cinema.' },
      ],
    },
    { type: 'tip', body: 'Reflexive pronouns (me, te, se, nous, vous, se) are different: they go before the verb (je me lève). Do not confuse them with tonic pronouns.' },
    { type: 'mistake', wrong: 'Je vais avec il.', right: 'Je vais avec lui.', why: 'After a preposition use a tonic pronoun, never a subject pronoun.' },
  ],
  questions: [
    mcq('Tu viens avec ___ ? (me)', 'moi', ['je', 'me', 'mon'], 'after avec → moi.'),
    mcq('Elle habite chez ___. (him)', 'lui', ['il', 'le', 'eux'], 'chez + lui.'),
    mcq('Nous allons au cinéma sans ___. (them, masc.)', 'eux', ['ils', 'leur', 'lui'], 'eux = they (masc., tonic).'),
    mcq('Qui parle ? — C’est ___. (it’s me)', 'moi', ['je', 'me', 'mon'], 'c’est + moi.'),
    mcq('Il est plus grand que ___. (you, tu)', 'toi', ['tu', 'te', 'ton'], 'after que → toi.'),
    mcq('“Moi non plus” answers…', 'Je n’aime pas la pluie.', ['J’aime la pluie.', 'Je veux de la pluie.', 'Il pleut.'], 'moi non plus (negative).'),
    mcq('Tonic pronoun for “elles”:', 'elles', ['eux', 'lui', 'leur'], 'elles stays the same.'),
    mcq('Which sentence is correct?', 'Je rentre chez moi.', ['Je rentre chez je.', 'Je rentre chez mon.', 'Je rentre chez me.'], 'chez + moi.'),
    mcq('“Toi et moi” means…', 'you and me', ['you and him', 'me and her', 'them and us'], 'toi = you; moi = me.'),
    typed('Complete: Je travaille avec ___. (her)', 'elle', 'elle is both subject and tonic.'),
    typed('Complete: Vous venez avec ___ ? (us)', 'nous', 'nous is the same in both forms.'),
    order('Put the words in order: “I am going home.”', 'Je rentre chez moi.', ['Je', 'rentre', 'chez', 'moi.'], 'chez + moi.'),
  ],
}

export const devoirFalloir: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Three useful ways to express obligation, ability and necessity: DEVOIR (must, have to; also “owe”), SAVOIR (to know; to know how to) and the impersonal IL FAUT (it is necessary). All are followed by an infinitive.' },
    {
      type: 'table',
      head: ['', 'devoir', 'savoir'],
      rows: [
        ['je', 'dois', 'sais'], ['tu', 'dois', 'sais'], ['il / elle / on', 'doit', 'sait'],
        ['nous', 'devons', 'savons'], ['vous', 'devez', 'savez'], ['ils / elles', 'doivent', 'savent'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Je dois partir à huit heures.', en: 'I have to leave at eight.' },
        { fr: 'Tu sais nager ?', en: 'Can you swim? (do you know how)' },
        { fr: 'Elle sait que tu es là.', en: 'She knows that you are here.' },
        { fr: 'Il faut étudier tous les jours.', en: 'You must study every day.' },
        { fr: 'Il ne faut pas fumer ici.', en: 'You must not smoke here. (forbidden)' },
        { fr: 'Il faut du temps.', en: 'It takes time. (il faut + noun)' },
        { fr: 'Je vais à la poste pour envoyer un colis.', en: 'I am going to the post office to send a parcel.' },
      ],
    },
    { type: 'tip', body: 'Il faut is always singular and impersonal; il ne faut pas = it is forbidden / you must not. To say “you do not have to”, use “Tu n’es pas obligé de…”.' },
    { type: 'text', title: 'Savoir vs connaître vs pouvoir', body: 'savoir = know a fact or know how (Je sais qu’il est là. Je sais conduire.). connaître = be familiar with a person or place (Je connais Marie. Je connais Paris.). pouvoir = be able / be allowed (Je peux venir demain.).' },
  ],
  questions: [
    mcq('Je ___ partir à huit heures. (must)', 'dois', ['doit', 'devons', 'doivent'], 'je → dois.'),
    mcq('Nous ___ travailler samedi. (must)', 'devons', ['devez', 'doivent', 'dois'], 'nous → devons.'),
    mcq('Ils ___ rentrer avant minuit. (must)', 'doivent', ['doit', 'devez', 'devons'], 'ils → doivent.'),
    mcq('Tu ___ nager ? (can you swim?)', 'sais', ['sait', 'savez', 'savons'], 'tu → sais.'),
    mcq('Vous ___ parler français ? (can you…)', 'savez', ['savons', 'savent', 'sait'], 'vous → savez.'),
    mcq('Il ___ étudier tous les jours.', 'faut', ['faute', 'fait', 'fallait'], 'il faut + infinitive.'),
    mcq('“Il ne faut pas fumer ici” means…', 'You must not smoke here.', ['You do not have to smoke here.', 'You may smoke here.', 'Nobody smokes here.'], 'il ne faut pas = forbidden.'),
    mcq('Je ___ Marie depuis deux ans. (know a person)', 'connais', ['sais', 'peux', 'dois'], 'connaître for people and places.'),
    mcq('Je ___ que tu es fatigué. (know a fact)', 'sais', ['connais', 'peux', 'dois'], 'savoir + que.'),
    mcq('Je vais à la gare ___ acheter un billet.', 'pour', ['de', 'à', 'en'], 'pour + infinitive = in order to.'),
    typed('Complete: Elle ___ aller chez le médecin. (devoir)', 'doit', 'elle → doit.'),
    typed('Complete: Il ___ prendre le métro. (falloir)', 'faut', 'il faut + infinitive.'),
    order('Put the words in order: “You must study every day.”', 'Il faut étudier tous les jours.', ['Il', 'faut', 'étudier', 'tous', 'les', 'jours.'], 'Il faut + infinitive.'),
  ],
}

export const moreVerbs1: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'These seven irregular verbs are on every A1 list and appear constantly in the TCF. Learn the present in sets of three: the singular forms (je / tu / il) look alike, then nous, vous, ils change.' },
    {
      type: 'table',
      head: ['', 'dire', 'lire', 'écrire', 'voir'],
      rows: [
        ['je', 'dis', 'lis', 'écris', 'vois'], ['tu', 'dis', 'lis', 'écris', 'vois'], ['il / elle', 'dit', 'lit', 'écrit', 'voit'],
        ['nous', 'disons', 'lisons', 'écrivons', 'voyons'], ['vous', 'dites', 'lisez', 'écrivez', 'voyez'], ['ils / elles', 'disent', 'lisent', 'écrivent', 'voient'],
      ],
    },
    {
      type: 'table',
      head: ['', 'ouvrir', 'partir', 'mettre'],
      rows: [
        ['je', 'ouvre', 'pars', 'mets'], ['tu', 'ouvres', 'pars', 'mets'], ['il / elle', 'ouvre', 'part', 'met'],
        ['nous', 'ouvrons', 'partons', 'mettons'], ['vous', 'ouvrez', 'partez', 'mettez'], ['ils / elles', 'ouvrent', 'partent', 'mettent'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Je dis bonjour à tout le monde.', en: 'I say hello to everyone.' },
        { fr: 'Elle écrit un courriel.', en: 'She writes an email.' },
        { fr: 'Nous lisons le journal.', en: 'We read the newspaper.' },
        { fr: 'Vous voyez le musée ?', en: 'Do you see the museum?' },
        { fr: 'Le train part à huit heures.', en: 'The train leaves at eight.' },
        { fr: 'Je mets mon manteau.', en: 'I put on my coat.' },
      ],
    },
    { type: 'mistake', wrong: 'Vous disez la vérité.', right: 'Vous dites la vérité.', why: 'dire has an irregular vous form: dites (like faites).' },
  ],
  questions: [
    mcq('Je ___ bonjour. (dire)', 'dis', ['dit', 'disent', 'dites'], 'je → dis.'),
    mcq('Vous ___ la vérité. (dire)', 'dites', ['disez', 'disons', 'disent'], 'dire: vous dites.'),
    mcq('Elle ___ un livre. (lire)', 'lit', ['lis', 'lisent', 'lisez'], 'elle → lit.'),
    mcq('Nous ___ un courriel. (écrire)', 'écrivons', ['écrivez', 'écrivent', 'écrit'], 'nous → écrivons.'),
    mcq('Ils ___ la mer. (voir)', 'voient', ['voit', 'voyez', 'voyons'], 'ils → voient.'),
    mcq('Tu ___ la porte ? (ouvrir)', 'ouvres', ['ouvre', 'ouvrez', 'ouvrent'], 'ouvrir looks like an -ER verb.'),
    mcq('Le train ___ à huit heures. (partir)', 'part', ['pars', 'partent', 'partez'], 'il → part.'),
    mcq('Je ___ mon manteau. (mettre)', 'mets', ['met', 'mettons', 'mettez'], 'je → mets.'),
    mcq('Elles ___ demain matin. (partir)', 'partent', ['part', 'partons', 'partez'], 'elles → partent.'),
    mcq('Which is correct?', 'Vous écrivez une lettre.', ['Vous écrisez une lettre.', 'Vous écrit une lettre.', 'Vous écrivent une lettre.'], 'écrire: vous écrivez.'),
    typed('Complete: Nous ___ le journal. (lire)', 'lisons', 'nous → lisons.'),
    typed('Complete: Tu ___ la porte. (ouvrir)', 'ouvres', 'tu → ouvres.'),
    typed('Complete: Vous ___ ça ? (voir)', 'voyez', 'vous → voyez.'),
    order('Put the words in order: “The train leaves at eight o’clock.”', 'Le train part à huit heures.', ['Le', 'train', 'part', 'à', 'huit', 'heures.'], 'Subject + partir + time.'),
  ],
}

export const spellingVerbs: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Some -ER verbs change spelling in the forms where the ending is silent (je, tu, il, ils). They are all common at A1: acheter, appeler, payer, préférer. Nous and vous forms are regular.' },
    {
      type: 'table',
      head: ['', 'acheter', 'appeler', 'payer', 'préférer'],
      rows: [
        ['je', 'achète', 'appelle', 'paie / paye', 'préfère'], ['tu', 'achètes', 'appelles', 'paies / payes', 'préfères'],
        ['il / elle', 'achète', 'appelle', 'paie / paye', 'préfère'], ['nous', 'achetons', 'appelons', 'payons', 'préférons'],
        ['vous', 'achetez', 'appelez', 'payez', 'préférez'], ['ils / elles', 'achètent', 'appellent', 'paient / payent', 'préfèrent'],
      ],
    },
    {
      type: 'table',
      title: 'Pronominal verbs: the pronoun agrees with the subject',
      head: ['Pronoun', 's’appeler', 'se lever'],
      rows: [
        ['je', 'je m’appelle', 'je me lève'], ['tu', 'tu t’appelles', 'tu te lèves'], ['il / elle', 'il s’appelle', 'il se lève'],
        ['nous', 'nous nous appelons', 'nous nous levons'], ['vous', 'vous vous appelez', 'vous vous levez'], ['ils / elles', 'ils s’appellent', 'ils se lèvent'],
      ],
    },
    {
      type: 'phrases',
      title: 'Useful pronominal verbs',
      items: [
        { fr: 'se laver', en: 'to wash (oneself)' }, { fr: 'se promener', en: 'to go for a walk' }, { fr: 'se reposer', en: 'to rest' },
        { fr: 'se dépêcher', en: 'to hurry' }, { fr: 'se souvenir de', en: 'to remember' },
      ],
    },
    { type: 'tip', body: 'The accent or double consonant in je/tu/il/ils forms exists to keep the vowel sound consistent: j’achète (open è), j’appelle (ll). Learn them as a pattern: the boot of the verb changes; nous and vous do not.' },
  ],
  questions: [
    mcq('J’___ du pain. (acheter)', 'achète', ['achete', 'achetons', 'achètent'], 'je → achète with accent grave.'),
    mcq('Nous ___ du lait. (acheter)', 'achetons', ['achètons', 'achetez', 'achetent'], 'nous is regular: achetons.'),
    mcq('Je m’___ Amina. (appeler)', 'appelle', ['appel', 'appèle', 'appelles'], 'je → appelle (double l).'),
    mcq('Ils ___ un taxi. (appeler)', 'appellent', ['appelent', 'appelèrent', 'appelez'], 'ils → appellent.'),
    mcq('Tu ___ par carte ? (payer)', 'paies', ['paye', 'payons', 'paient'], 'tu → paies (or payes).'),
    mcq('Nous ___ en espèces. (payer)', 'payons', ['paions', 'paiyons', 'paient'], 'nous → payons.'),
    mcq('Je ___ le thé au café. (préférer)', 'préfère', ['prefère', 'préfere', 'préférons'], 'je → préfère (é then è).'),
    mcq('Vous ___ quoi ? (préférer)', 'préférez', ['préfère', 'préférons', 'préfèrent'], 'vous → préférez.'),
    mcq('Nous nous ___ à sept heures. (se lever)', 'levons', ['lèvons', 'levez', 'lèvent'], 'nous is regular: levons.'),
    mcq('Elle ___ à midi. (se reposer)', 'se repose', ['te repose', 'me repose', 'repose'], 'elle → se.'),
    typed('Complete: Tu t’___ comment ? (appeler)', 'appelles', 'tu → appelles.'),
    typed('Complete: Ils ___ le thé. (préférer)', 'préfèrent', 'ils → préfèrent.'),
    typed('Complete: Je me ___ à six heures. (lever)', 'lève', 'je → lève (accent grave).'),
    order('Put the words in order: “What is your name?” (informal)', 'Comment tu t’appelles ?', ['Comment', 'tu', 't’appelles', '?'], 'Comment tu t’appelles ?'),
  ],
}
