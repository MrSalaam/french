import { mcq, order, typed, type LessonContentSeed } from '../types'

export const futurSimple: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The futur simple is a single-word future used for plans, predictions, promises and formal announcements. It is formed from the INFINITIVE (dropping the final -e of -re verbs) + the endings of avoir: -ai, -as, -a, -ons, -ez, -ont.' },
    {
      type: 'table',
      head: ['Subject', 'parler', 'finir', 'prendre'],
      rows: [
        ['je', 'parlerai', 'finirai', 'prendrai'], ['tu', 'parleras', 'finiras', 'prendras'], ['il / elle / on', 'parlera', 'finira', 'prendra'],
        ['nous', 'parlerons', 'finirons', 'prendrons'], ['vous', 'parlerez', 'finirez', 'prendrez'], ['ils / elles', 'parleront', 'finiront', 'prendront'],
      ],
    },
    {
      type: 'table',
      title: 'Irregular stems (endings stay the same)',
      head: ['Verb', 'Stem', 'Example'],
      rows: [
        ['être', 'ser-', 'je serai'], ['avoir', 'aur-', 'j’aurai'], ['aller', 'ir-', 'j’irai'], ['faire', 'fer-', 'je ferai'],
        ['pouvoir', 'pourr-', 'je pourrai'], ['vouloir', 'voudr-', 'je voudrai'], ['venir', 'viendr-', 'je viendrai'], ['voir', 'verr-', 'je verrai'],
        ['devoir', 'devr-', 'je devrai'], ['savoir', 'saur-', 'je saurai'], ['envoyer', 'enverr-', 'j’enverrai'], ['falloir', 'faudr-', 'il faudra'],
      ],
    },
    { type: 'text', title: 'Spelling changes', body: 'acheter → j’achèterai, appeler → j’appellerai, payer → je paierai, préférer → je préférerai (the accent often stays: -érer). The stem always ends in -r before the endings: you hear the “r” sound.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Demain, il fera beau.', en: 'Tomorrow the weather will be nice.' }, { fr: 'Je t’appellerai ce soir.', en: 'I will call you tonight.' },
        { fr: 'L’année prochaine, nous habiterons à Ottawa.', en: 'Next year we will live in Ottawa.' }, { fr: 'Vous recevrez un courriel.', en: 'You will receive an email.' },
      ],
    },
    { type: 'tip', body: 'Futur proche (je vais partir) is common in speech; futur simple (je partirai) is more formal or distant, and is used for promises and announcements. In exams, you can use either, but be accurate.' },
  ],
  questions: [
    mcq('Demain, je ___ à Montréal. (aller)', 'irai', ['vais', 'allerai', 'ira'], 'aller → ir-.'),
    mcq('Nous ___ à neuf heures. (partir)', 'partirons', ['partons', 'partirez', 'partiront'], 'nous → -ons.'),
    mcq('Il ___ beau demain. (faire)', 'fera', ['fait', 'ferait', 'ferons'], 'faire → fer-.'),
    mcq('Tu ___ content. (être)', 'seras', ['serais', 'es', 'sera'], 'être → ser-; tu → -as.'),
    mcq('Vous ___ un courriel. (recevoir)', 'recevrez', ['recevez', 'recevrons', 'reçoivent'], 'recevoir → recevr-.'),
    mcq('Elle ___ ses amis. (voir)', 'verra', ['voira', 'voit', 'verrait'], 'voir → verr-.'),
    mcq('Je ___ venir à la fête. (pouvoir)', 'pourrai', ['pouvrai', 'peux', 'pourrais'], 'pouvoir → pourr-.'),
    mcq('Ils ___ une voiture. (avoir)', 'auront', ['avront', 'ont', 'auraient'], 'avoir → aur-.'),
    mcq('J’___ du pain. (acheter)', 'achèterai', ['acheterai', 'achetterai', 'achète'], 'accent grave in the stem.'),
    mcq('Which tense is “Je te téléphonerai ce soir”?', 'futur simple', ['passé composé', 'imparfait', 'present'], '-erai.'),
    typed('Write the futur simple: Nous ___ (finir) demain.', 'finirons', 'finir + ons.'),
    typed('Write the futur simple: Il ___ (venir) lundi.', 'viendra', 'venir → viendr-.'),
    order('Put the words in order: “Tomorrow it will be nice.”', 'Demain, il fera beau.', ['Demain,', 'il', 'fera', 'beau.'], 'faire → fer-.'),
  ],
}

export const plansPredictions: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'TCF speaking task 1 and task 3 often include questions about the future: your plans in Canada, what you hope to do, what will happen if… Prepare a few clear sentences using the near future for plans and the futur simple for predictions and promises.' },
    {
      type: 'phrases',
      title: 'Plans and intentions',
      items: [
        { fr: 'Je vais m’installer à Toronto.', en: 'I am going to settle in Toronto. (near future)' }, { fr: 'J’ai l’intention de chercher un emploi.', en: 'I intend to look for a job.' },
        { fr: 'J’espère trouver un travail dans mon domaine.', en: 'I hope to find a job in my field.' }, { fr: 'Mon projet, c’est de…', en: 'My plan is to…' },
        { fr: 'Dans cinq ans, je serai ingénieur.', en: 'In five years I will be an engineer.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Predictions and promises',
      items: [
        { fr: 'Il y aura de la neige demain.', en: 'There will be snow tomorrow.' }, { fr: 'Je vous téléphonerai demain, je vous le promets.', en: 'I will phone you tomorrow, I promise.' },
        { fr: 'Ça ira mieux bientôt.', en: 'It will get better soon.' },
      ],
    },
    { type: 'text', title: 'Simple conditions: si + present → future', body: 'S’il fait beau demain, nous irons à la plage. (Si + il becomes s’il.) Si tu viens, je préparerai un gâteau. The “si” clause takes the PRESENT, the result takes the FUTURE (or imperative): Si tu as faim, mange ! Never put the future after si.' },
    { type: 'mistake', wrong: 'Si je serai riche, j’achèterai une maison.', right: 'Si je suis riche, j’achèterai une maison.', why: 'After si (condition), use the present, not the future.' },
    { type: 'tip', body: 'Time words: demain, la semaine prochaine, dans deux ans, bientôt, plus tard, un jour. “Quand” + future: Quand j’aurai mon permis, j’achèterai une voiture.' },
  ],
  questions: [
    mcq('Complete: S’il fait beau demain, nous ___ à la plage. (aller)', 'irons', ['allons', 'irions', 'allions'], 'si + present → future.'),
    mcq('Complete: Si tu ___, je préparerai un gâteau. (venir)', 'viens', ['viendras', 'viendrais', 'venais'], 'after si → present.'),
    mcq('Complete: Si j’___ le temps, je t’aiderai. (avoir)', 'ai', ['aurai', 'aurais', 'avais'], 'after si → present.'),
    mcq('“J’ai l’intention de chercher un emploi” expresses…', 'a plan', ['a habit', 'a memory', 'an order'], 'avoir l’intention de.'),
    mcq('“J’espère trouver un travail” means…', 'I hope to find a job.', ['I will find a job.', 'I found a job.', 'I must find a job.'], 'espérer = to hope.'),
    mcq('“Dans cinq ans” means…', 'in five years’ time', ['five years ago', 'for five years', 'every five years'], 'dans + duration = in the future.'),
    mcq('“Je vous le promets” means…', 'I promise you.', ['I thank you.', 'I ask you.', 'I forgot you.'], 'promettre.'),
    mcq('Which is correct?', 'Si je suis riche, j’achèterai une maison.', ['Si je serai riche, j’achèterai une maison.', 'Si je suis riche, j’achetais une maison.', 'Si je serai riche, j’achète une maison.'], 'si + present.'),
    mcq('Listen. What is the plan?', 'To settle in Toronto', ['To study in Paris', 'To visit Québec', 'To return home'], 's’installer à Toronto.', { audio: 'Mon projet, c’est de m’installer à Toronto et de chercher un emploi dans mon domaine.' }),
    mcq('Listen. When will the speaker phone?', 'Tomorrow', ['Tonight', 'Next week', 'Never'], 'demain.', { audio: 'Je vous téléphonerai demain matin, je vous le promets.' }),
    typed('Type the French for “I hope to find a job.”', ['j’espère trouver un travail', 'j’espère trouver un emploi'], 'espérer + infinitive.'),
    order('Put the words in order: “If you come, I will prepare a cake.”', 'Si tu viens, je préparerai un gâteau.', ['Si', 'tu', 'viens,', 'je', 'préparerai', 'un', 'gâteau.'], 'si + présent, futur.'),
    order('Put the words in order: “In five years I will be an engineer.”', 'Dans cinq ans, je serai ingénieur.', ['Dans', 'cinq', 'ans,', 'je', 'serai', 'ingénieur.'], 'être → serai.'),
  ],
}

export const conditionalIntro: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The present conditional is formed from the FUTURE STEM + IMPARFAIT endings (-ais, -ais, -ait, -ions, -iez, -aient). At A2 you need it for three things: polite requests, wishes and advice.' },
    {
      type: 'table',
      head: ['Subject', 'parler', 'aller', 'être', 'avoir'],
      rows: [
        ['je', 'parlerais', 'irais', 'serais', 'aurais'], ['tu', 'parlerais', 'irais', 'serais', 'aurais'], ['il / elle', 'parlerait', 'irait', 'serait', 'aurait'],
        ['nous', 'parlerions', 'irions', 'serions', 'aurions'], ['vous', 'parleriez', 'iriez', 'seriez', 'auriez'], ['ils / elles', 'parleraient', 'iraient', 'seraient', 'auraient'],
      ],
    },
    {
      type: 'phrases',
      title: 'Three uses',
      items: [
        { fr: 'Je voudrais un café. / Pourriez-vous m’aider ?', en: 'I would like a coffee. / Could you help me? (polite request)' },
        { fr: 'J’aimerais voyager au Japon.', en: 'I would like to travel to Japan. (wish)' },
        { fr: 'Tu devrais te reposer. / À ta place, j’irais chez le médecin.', en: 'You should rest. / In your place I would go to the doctor. (advice)' },
        { fr: 'On pourrait aller au cinéma ?', en: 'We could go to the cinema? (suggestion)' },
      ],
    },
    { type: 'text', title: 'Contrast', body: 'Je veux un café (blunt, almost an order) → Je voudrais un café (polite). Tu peux m’aider ? (informal) → Pourriez-vous m’aider ? (formal). Il faut partir → Vous devriez partir (softer advice).' },
    { type: 'tip', body: 'Si + imparfait + conditional (Si j’avais du temps, je voyagerais) is for imagined situations — you will study it at B1. For now, use the conditional alone for politeness, wishes and advice.' },
  ],
  questions: [
    mcq('Which request is most polite?', 'Pourriez-vous m’aider, s’il vous plaît ?', ['Aide-moi.', 'Vous pouvez m’aider ?', 'Je veux de l’aide.'], 'pourriez-vous.'),
    mcq('Je ___ un café, s’il vous plaît. (vouloir, polite)', 'voudrais', ['veux', 'voudrai', 'voulais'], 'conditional.'),
    mcq('J’___ voyager au Japon. (aimer, wish)', 'aimerais', ['aimerai', 'aime', 'aimais'], 'aimer + conditional.'),
    mcq('Tu ___ te reposer. (devoir, advice)', 'devrais', ['devras', 'dois', 'devais'], 'devoir → devr-.'),
    mcq('À ta place, j’___ chez le médecin. (aller)', 'irais', ['irai', 'allais', 'vais'], 'aller → ir-.'),
    mcq('On ___ aller au cinéma ? (pouvoir, suggestion)', 'pourrait', ['pourra', 'peut', 'pouvait'], 'pouvoir → pourr- + -ait.'),
    mcq('The conditional endings are the same as the…', 'imparfait', ['futur simple', 'passé composé', 'present'], '-ais, -ait…'),
    mcq('The conditional stem is the same as the…', 'futur simple', ['imparfait', 'present', 'participle'], 'future stem.'),
    mcq('Which is the formal version of “Tu peux m’aider ?”', 'Pourriez-vous m’aider ?', ['Peux-tu m’aider ?', 'Aidez-moi !', 'Vous aidez-moi ?'], 'conditional + vous.'),
    mcq('Listen. What is the speaker doing?', 'Giving advice', ['Giving an order', 'Telling a story', 'Asking the time'], 'tu devrais.', { audio: 'Tu devrais te reposer un peu, tu as l’air très fatigué.' }),
    typed('Write the conditional: Nous ___ (aimer) partir.', 'aimerions', 'aimer + ions.'),
    typed('Write the conditional: Elle ___ (être) contente.', 'serait', 'être → ser- + ait.'),
    order('Put the words in order: “You should rest.”', 'Tu devrais te reposer.', ['Tu', 'devrais', 'te', 'reposer.'], 'devoir (conditional) + infinitive.'),
  ],
}

export const forecastListening: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Forecasts, schedules and announcements about the future use the futur simple and lots of numbers. In the TCF listening, you hear each recording once, so train yourself to catch the key facts — day, time, number, place — on a single listening. Try each audio ONCE before answering.' },
    {
      type: 'phrases',
      title: 'Typical formulas',
      items: [
        { fr: 'Demain, le temps sera ensoleillé.', en: 'Tomorrow the weather will be sunny.' }, { fr: 'Les températures varieront entre cinq et douze degrés.', en: 'Temperatures will range between 5 and 12 degrees.' },
        { fr: 'La bibliothèque fermera à vingt heures.', en: 'The library will close at 8 pm.' }, { fr: 'Les cours reprendront le lundi trois septembre.', en: 'Classes will resume on Monday 3 September.' },
        { fr: 'Le prochain train partira dans dix minutes.', en: 'The next train will leave in ten minutes.' },
      ],
    },
    { type: 'tip', body: 'Numbers to practise: dates (le trois septembre), times (vingt heures), temperatures (moins cinq), durations (dans dix minutes). Write them as digits as you listen.' },
  ],
  questions: [
    mcq('Listen. What will the weather be tomorrow?', 'Sunny', ['Rainy', 'Snowy', 'Foggy'], 'ensoleillé.', { audio: 'Demain, le temps sera ensoleillé sur toute la région.' }),
    mcq('Listen. What will the temperatures be?', 'Between 5 and 12 degrees', ['Between 15 and 20 degrees', 'Below zero', 'Above 30 degrees'], 'entre cinq et douze.', { audio: 'Les températures varieront entre cinq et douze degrés.' }),
    mcq('Listen. When will the library close?', '8 pm', ['8 am', '6 pm', '9 pm'], 'vingt heures.', { audio: 'La bibliothèque fermera à vingt heures ce soir.' }),
    mcq('Listen. When do classes resume?', 'Monday 3 September', ['Friday 3 September', 'Monday 13 September', 'Monday 30 September'], 'lundi trois septembre.', { audio: 'Les cours reprendront le lundi trois septembre.' }),
    mcq('Listen. When does the next train leave?', 'In ten minutes', ['In two minutes', 'At ten o’clock', 'In an hour'], 'dans dix minutes.', { audio: 'Le prochain train partira dans dix minutes, voie quatre.' }),
    mcq('Listen. Which platform?', '4', ['14', '40', '1'], 'voie quatre.', { audio: 'Le prochain train partira dans dix minutes, voie quatre.' }),
    mcq('Listen. What will happen on Saturday?', 'It will snow', ['It will rain', 'It will be sunny', 'The shop will close'], 'il neigera.', { audio: 'Samedi, il neigera dans le nord et il fera moins dix.' }),
    mcq('Listen. How cold will it be?', '−10°', ['−1°', '−100°', '10°'], 'moins dix.', { audio: 'Samedi, il neigera dans le nord et il fera moins dix.' }),
    mcq('“Reprendre” (classes resume) means…', 'to start again', ['to stop', 'to take back', 'to cancel'], 'reprendre = resume.'),
    typed('Type the French for “tomorrow”.', ['demain'], 'demain.'),
    typed('Type the French for “in ten minutes”.', ['dans dix minutes'], 'dans + duration.'),
    order('Put the words in order: “The library will close at eight.”', 'La bibliothèque fermera à vingt heures.', ['La', 'bibliothèque', 'fermera', 'à', 'vingt', 'heures.'], 'futur simple.'),
  ],
}
