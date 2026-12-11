import { mcq, order, typed, type LessonContentSeed } from '../types'

export const numbers20: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Numbers appear everywhere: phone numbers, prices, addresses, times and the listening section of the TCF. Learn 0–20 first; everything else builds on them.' },
    {
      type: 'table',
      head: ['Number', 'French', 'Number', 'French'],
      rows: [
        ['0', 'zéro', '11', 'onze'], ['1', 'un / une', '12', 'douze'], ['2', 'deux', '13', 'treize'], ['3', 'trois', '14', 'quatorze'],
        ['4', 'quatre', '15', 'quinze'], ['5', 'cinq', '16', 'seize'], ['6', 'six', '17', 'dix-sept'], ['7', 'sept', '18', 'dix-huit'],
        ['8', 'huit', '19', 'dix-neuf'], ['9', 'neuf', '20', 'vingt'], ['10', 'dix', '', ''],
      ],
    },
    {
      type: 'phrases',
      title: 'Listen and repeat',
      items: [
        { fr: 'un, deux, trois, quatre, cinq', en: '1 to 5' },
        { fr: 'six, sept, huit, neuf, dix', en: '6 to 10' },
        { fr: 'onze, douze, treize, quatorze, quinze', en: '11 to 15' },
        { fr: 'seize, dix-sept, dix-huit, dix-neuf, vingt', en: '16 to 20' },
      ],
    },
    { type: 'tip', body: 'Final consonants of cinq, six, huit, dix are pronounced when a number stands alone, but linking changes them before a noun: six livres sounds like “si livres”. You will hear this a lot in listening exams; keep your ears open rather than trying to learn the rule by heart.' },
    { type: 'text', title: 'Phone numbers', body: 'French phone numbers are read in pairs of digits: 06 12 34 56 78 is “zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit”. You will meet the larger numbers in the next lesson.' },
  ],
  questions: [
    typed('Write 7 in French.', 'sept', 'sept is pronounced “set”; the p is silent.'),
    typed('Write 12 in French.', 'douze', '12 = douze.'),
    typed('Write 16 in French.', 'seize', '16 = seize.'),
    typed('Write 14 in French.', 'quatorze', '14 = quatorze.'),
    typed('Write 17 in French.', ['dix-sept', 'dix sept'], '17 = dix-sept (dix + sept).'),
    typed('Write 20 in French.', 'vingt', '20 = vingt; the g and t are silent.'),
    mcq('Which number is “treize”?', '13', ['3', '30', '16'], 'treize = 13.'),
    mcq('Which number is “quatre”?', '4', ['14', '40', '9'], 'quatre = 4.'),
    mcq('Which number is “neuf”?', '9', ['6', '19', '90'], 'neuf = 9.'),
    mcq('Listen. Which number do you hear?', '15', ['5', '50', '16'], 'quinze = 15.', { audio: 'quinze' }),
    mcq('Listen. Which number do you hear?', '18', ['8', '80', '10'], 'dix-huit = 18.', { audio: 'dix-huit' }),
    mcq('Listen. Which number do you hear?', '11', ['1', '10', '12'], 'onze = 11.', { audio: 'onze' }),
  ],
}

export const numbers100: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'From 21 to 69 the system is regular: tens + units. The surprises come at 70, 80 and 90, where French counts in twenties — a reminder of an old base-20 counting system.' },
    {
      type: 'table',
      title: 'Tens',
      head: ['Number', 'French', 'Literal sense'],
      rows: [
        ['30', 'trente', ''], ['40', 'quarante', ''], ['50', 'cinquante', ''], ['60', 'soixante', ''],
        ['70', 'soixante-dix', '60 + 10'], ['80', 'quatre-vingts', '4 × 20'], ['90', 'quatre-vingt-dix', '4 × 20 + 10'], ['100', 'cent', ''],
      ],
    },
    {
      type: 'phrases',
      title: 'Examples',
      items: [
        { fr: 'vingt et un (21)', en: 'et is used for 21, 31, 41, 51, 61 and 71' },
        { fr: 'vingt-deux (22)', en: 'hyphen from 22 onward' },
        { fr: 'soixante et onze (71)', en: '60 + 11' },
        { fr: 'soixante-quinze (75)', en: '60 + 15' },
        { fr: 'quatre-vingt-un (81)', en: 'no et and no s on vingt when another number follows' },
        { fr: 'quatre-vingt-douze (92)', en: '80 + 12' },
        { fr: 'quatre-vingt-dix-neuf (99)', en: '80 + 19' },
      ],
    },
    { type: 'tip', body: 'In Belgium and Switzerland you will hear septante (70) and nonante (90), and in Switzerland huitante or octante (80). In Canada and France standard French uses soixante-dix and quatre-vingt-dix; use those in the TCF.' },
    { type: 'mistake', wrong: 'quatre-vingt-cinq(s)', right: 'quatre-vingt-cinq', why: 'quatre-vingts takes an s only when it is the last word of the number (80, 80 euros, 180 — not 85).' },
  ],
  questions: [
    typed('Write 21 in French.', 'vingt et un', 'et appears with 21, 31, 41, 51, 61 and 71.'),
    typed('Write 35 in French.', ['trente-cinq', 'trente cinq'], '35 = trente-cinq.'),
    typed('Write 42 in French.', ['quarante-deux', 'quarante deux'], '42 = quarante-deux.'),
    typed('Write 60 in French.', 'soixante', '60 = soixante.'),
    typed('Write 70 in French.', ['soixante-dix', 'soixante dix'], '70 = 60 + 10.'),
    typed('Write 71 in French.', 'soixante et onze', '71 = soixante et onze.'),
    typed('Write 80 in French.', 'quatre-vingts', '80 = quatre-vingts (with an s).'),
    typed('Write 90 in French.', ['quatre-vingt-dix', 'quatre vingt dix'], '90 = quatre-vingt-dix.'),
    typed('Write 99 in French.', ['quatre-vingt-dix-neuf', 'quatre vingt dix neuf'], '99 = quatre-vingt-dix-neuf.'),
    mcq('Which number is “soixante-dix-sept”?', '77', ['67', '87', '97'], '60 + 17 = 77.'),
    mcq('Which number is “quatre-vingt-huit”?', '88', ['48', '78', '98'], '80 + 8 = 88.'),
    mcq('Listen. Which number do you hear?', '75', ['65', '85', '95'], 'soixante-quinze = 60 + 15.', { audio: 'soixante-quinze' }),
    mcq('Listen. Which number do you hear?', '92', ['82', '72', '62'], 'quatre-vingt-douze = 80 + 12.', { audio: 'quatre-vingt-douze' }),
    mcq('Which is the correct way to write 81?', 'quatre-vingt-un', ['quatre-vingts-un', 'quatre-vingt et un', 'huitante et un'], 'No s and no et with 81.'),
  ],
}

export const daysMonths: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Days and months are written in lowercase in French. The week starts on Monday on French calendars. Dates are said as day + month (not month + day): 5/3 is 5 March.' },
    {
      type: 'table',
      head: ['Days', 'Months (Jan–Jun)', 'Months (Jul–Dec)'],
      rows: [
        ['lundi', 'janvier', 'juillet'], ['mardi', 'février', 'août'], ['mercredi', 'mars', 'septembre'],
        ['jeudi', 'avril', 'octobre'], ['vendredi', 'mai', 'novembre'], ['samedi', 'juin', 'décembre'], ['dimanche', '', ''],
      ],
    },
    {
      type: 'phrases',
      title: 'Saying the date',
      items: [
        { fr: 'Quelle est la date aujourd’hui ?', en: 'What is today’s date?' },
        { fr: 'Nous sommes le 5 mars.', en: 'It is 5 March.' },
        { fr: 'le premier mai', en: '1 May — use premier (not un) for the 1st only' },
        { fr: 'Mon anniversaire est le 14 juillet.', en: 'My birthday is on 14 July.' },
        { fr: 'Je pars en janvier.', en: 'I leave in January. (en + month)' },
      ],
    },
    { type: 'tip', body: 'Le lundi (with “le”) means “on Mondays, every Monday”; lundi alone means “this coming Monday”. Je travaille le lundi = I work on Mondays. Je travaille lundi = I work (this) Monday.' },
  ],
  questions: [
    typed('Type the French for “Wednesday”.', 'mercredi', 'Days are lowercase.'),
    typed('Type the French for “February”.', 'février', 'février has an accent.'),
    typed('Type the French for “December”.', 'décembre', 'décembre has an accent.'),
    typed('Type the French for “August”.', 'août', 'août has a circumflex.'),
    mcq('Which day comes after “jeudi”?', 'vendredi', ['mercredi', 'samedi', 'mardi'], 'lundi, mardi, mercredi, jeudi, vendredi…'),
    mcq('“Le premier mai” means…', 'May 1st', ['January 5th', 'the first of March', 'May 5th'], 'premier = first; used for the 1st only.'),
    mcq('How do you read 5/3 in French?', 'le 5 mars', ['le 3 mai', 'le 5 mai', 'le 3 mars'], 'French puts the day before the month.'),
    mcq('Complete: “Mon anniversaire est ___ mars.”', 'en', ['à', 'au', 'dans le'], 'Use en before a month name: en mars.'),
    mcq('“Je travaille le lundi” means…', 'I work on Mondays (every Monday)', ['I work this Monday', 'I worked Monday', 'I will work Monday'], 'le + day = a habit.'),
    mcq('Which month is “juillet”?', 'July', ['June', 'January', 'August'], 'juillet = July; juin = June.'),
    mcq('Listen. Which day do you hear?', 'samedi', ['dimanche', 'mardi', 'jeudi'], 'samedi = Saturday.', { audio: 'samedi' }),
    order('Put the words in order: “Today is 5 March.”', 'Nous sommes le 5 mars.', ['Nous', 'sommes', 'le', '5', 'mars.'], 'Nous sommes le + date.'),
  ],
}

export const time: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To ask the time you say Quelle heure est-il ? The answer uses Il est… + number + heure(s). In formal and written contexts, and in timetables and the TCF, the 24-hour clock is common.' },
    {
      type: 'table',
      title: '12-hour clock',
      head: ['Time', 'French'],
      rows: [
        ['1:00', 'Il est une heure.'], ['3:00', 'Il est trois heures.'], ['3:15', 'Il est trois heures et quart.'],
        ['3:30', 'Il est trois heures et demie.'], ['3:45', 'Il est quatre heures moins le quart.'],
        ['3:10', 'Il est trois heures dix.'], ['12:00 noon', 'Il est midi.'], ['12:00 midnight', 'Il est minuit.'],
      ],
    },
    {
      type: 'table',
      title: '24-hour clock',
      head: ['Time', 'French'],
      rows: [['14:30', 'quatorze heures trente'], ['17:15', 'dix-sept heures quinze'], ['20:45', 'vingt heures quarante-cinq'], ['08:05', 'huit heures cinq']],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'À quelle heure commence le cours ?', en: 'What time does the class start?' },
        { fr: 'Le cours commence à neuf heures.', en: 'The class starts at nine.' },
        { fr: 'Il est une heure.', en: 'It is one o’clock. (une, singular — not “heures”)' },
      ],
    },
    { type: 'mistake', wrong: 'Il est une heures.', right: 'Il est une heure.', why: 'heure is singular only for 1 o’clock. Two o’clock onward: heures.' },
  ],
  questions: [
    mcq('How do you say 3:00?', 'Il est trois heures.', ['Il est trois heure.', 'Il est trente heures.', 'Il a trois heures.'], 'heures takes an s from 2 o’clock on.'),
    mcq('How do you say 3:15?', 'Il est trois heures et quart.', ['Il est trois heures moins le quart.', 'Il est trois heures et demie.', 'Il est trois et quart heures.'], 'et quart = quarter past, placed after heures.'),
    mcq('How do you say 3:30?', 'Il est trois heures et demie.', ['Il est trois heures et quart.', 'Il est quatre heures et demie.', 'Il est trois heures moins demie.'], 'et demie = half past.'),
    mcq('How do you say 2:45 (quarter to three)?', 'Il est trois heures moins le quart.', ['Il est deux heures et quart.', 'Il est trois heures et quart.', 'Il est deux heures et demie.'], 'moins le quart = quarter to.'),
    mcq('How do you say 12:00 noon?', 'Il est midi.', ['Il est minuit.', 'Il est douze.', 'Il est midi heures.'], 'midi = noon; minuit = midnight.'),
    mcq('14:30 in 24-hour French is…', 'quatorze heures trente', ['quatre heures trente', 'quinze heures trente', 'quatorze heures et demie de la nuit'], '14 = quatorze.'),
    mcq('Listen. What time is it?', '8:30', ['8:15', '8:45', '9:30'], 'huit heures et demie = 8:30.', { audio: 'Il est huit heures et demie.' }),
    mcq('Listen. What time is it?', '17:15', ['15:17', '7:15', '17:50'], 'dix-sept heures quinze = 17:15.', { audio: 'Il est dix-sept heures quinze.' }),
    mcq('Listen. What time is it?', '1:00', ['10:00', '11:00', '2:00'], 'une heure = 1:00.', { audio: 'Il est une heure.' }),
    typed('Type the French for “It is one o’clock.”', 'il est une heure', 'une heure — singular.'),
    typed('Type the French for “It is noon.”', 'il est midi', 'midi = noon.'),
    order('Put the words in order: “What time is it?”', 'Quelle heure est-il ?', ['Quelle', 'heure', 'est-il', '?'], 'Quelle heure est-il ?'),
  ],
}
