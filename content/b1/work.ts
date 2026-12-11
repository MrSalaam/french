import { mcq, order, typed, type LessonContentSeed } from '../types'

export const formalRegister: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'French has three broad registers: INFORMAL (friends, family, social media), STANDARD (everyday neutral), FORMAL (letters, official situations, interviews). The TCF writing and speaking tasks assess whether you choose the register that fits the person you address.' },
    {
      type: 'table',
      head: ['Informal', 'Standard', 'Formal'],
      rows: [
        ['Tu viens ? / T’as le temps ?', 'Vous venez ? / Vous avez le temps ?', 'Pouvez-vous venir ? / Disposez-vous de temps ?'],
        ['Je veux un café.', 'Je voudrais un café.', 'Je souhaiterais un café.'], ['Ça marche pas.', 'Ça ne marche pas.', 'Cela ne fonctionne pas.'],
        ['On y va ?', 'Nous y allons ?', 'Nous pourrions y aller.'], ['le boulot / la bagnole', 'le travail / la voiture', 'l’emploi / le véhicule'],
        ['Salut ! / Bises', 'Bonjour. / À bientôt', 'Madame, Monsieur, / Cordialement'],
      ],
    },
    {
      type: 'phrases',
      title: 'Formal formulas',
      items: [
        { fr: 'Je me permets de vous contacter au sujet de…', en: 'I am taking the liberty of contacting you about…' }, { fr: 'Je vous prie de bien vouloir…', en: 'I would be grateful if you would…' },
        { fr: 'Je vous serais reconnaissant(e) de…', en: 'I would be grateful if you could…' }, { fr: 'Suite à votre message du…', en: 'Following your message of…' },
        { fr: 'Veuillez trouver ci-joint…', en: 'Please find attached…' }, { fr: 'Veuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.', en: 'Yours faithfully.' },
      ],
    },
    { type: 'mistake', wrong: 'Salut Madame, je veux un rendez-vous, ça marche pas.', right: 'Madame, je souhaiterais obtenir un rendez-vous ; le système en ligne ne fonctionne pas.', why: 'Do not mix registers: choose one and keep it consistent.' },
    { type: 'tip', body: 'In formal writing avoid on (use nous), contractions of speech (j’sais, t’as, y a) and slang. The conditional (je souhaiterais, pourriez-vous) is a key marker of politeness.' },
  ],
  questions: [
    mcq('Which sentence is FORMAL?', 'Pourriez-vous m’envoyer le document ?', ['Envoie-moi le doc !', 'Tu peux m’envoyer le doc ?', 'T’as le document ?'], 'conditional + vous.'),
    mcq('Which sentence is INFORMAL?', 'T’as le temps ?', ['Disposez-vous de temps ?', 'Avez-vous le temps ?', 'Auriez-vous du temps ?'], 't’as.'),
    mcq('Which closing is FORMAL?', 'Veuillez agréer mes salutations distinguées.', ['Bises !', 'À+', 'Salut !'], 'formal closing.'),
    mcq('“Cela ne fonctionne pas” is…', 'formal', ['informal', 'slang', 'very rude'], 'cela ≈ formal for ça.'),
    mcq('“Je souhaiterais” is a more formal version of…', 'je voudrais', ['je veux', 'j’ai voulu', 'je voulais'], 'conditional.'),
    mcq('“Suite à votre message” means…', 'Following your message', ['After your death', 'Instead of your message', 'Without your message'], 'suite à = following.'),
    mcq('“Le boulot” is…', 'informal for “work”', ['formal for “work”', 'a type of building', 'a place'], 'boulot = informal.'),
    mcq('“Veuillez trouver ci-joint…” is…', 'a formula for attached documents', ['a rude request', 'a refusal', 'a greeting'], 'ci-joint.'),
    mcq('In a formal text, “on” should usually be replaced by…', 'nous', ['tu', 'ils', 'je'], 'avoid on in formal writing.'),
    mcq('Which pair is consistent?', 'Madame, … Cordialement', ['Salut Madame, … Bises', 'Madame, … Bises', 'Salut, … Veuillez agréer…'], 'consistent registers.'),
    typed('Type the French for “Following your message” (2 words)', ['suite à votre message'], 'suite à.'),
    typed('Type the formal word for “le boulot”: l’… (work)', ['l’emploi', 'le travail'], 'emploi / travail.'),
    order('Put the words in order: “I would be grateful if you could reply.”', 'Je vous serais reconnaissant de bien vouloir répondre.', ['Je', 'vous', 'serais', 'reconnaissant', 'de', 'bien', 'vouloir', 'répondre.'], 'formal formula.'),
  ],
}

const LETTER =
  'Objet : Facture erronée n° 2217\n\nMadame, Monsieur,\nJe me permets de vous écrire au sujet de la facture n° 2217 du 5 mai. Elle indique un montant de 148 $, alors que le tarif annoncé lors de la commande était de 98 $. J’ai déjà contacté votre service à la clientèle le 8 mai, mais personne ne m’a rappelé. Je vous prie donc de bien vouloir corriger cette facture et de me rembourser la différence dans un délai de quinze jours. À défaut, je me verrais contraint de saisir l’Office de la protection du consommateur.\nDans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.\nA. Mensah'

export const formalLetter: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A formal letter or email that requests, complains or explains is a core TCF task. It needs a clear structure and a firm but polite tone: facts first (dates, numbers, what was promised), then what you already did, then what you demand and by when, then a courteous closing.' },
    { type: 'text', title: 'Model letter', body: LETTER },
    {
      type: 'phrases',
      title: 'Useful formulas',
      items: [
        { fr: 'Je me permets de vous écrire au sujet de…', en: 'I am writing to you about…' }, { fr: 'Elle indique… alors que…', en: 'It states… whereas…' },
        { fr: 'J’ai déjà contacté… le…, sans succès.', en: 'I already contacted… on…, without success.' }, { fr: 'Je vous prie de bien vouloir corriger / me rembourser…', en: 'I would ask you to correct / refund…' },
        { fr: 'dans un délai de quinze jours', en: 'within fifteen days' }, { fr: 'À défaut, …', en: 'Failing that, …' }, { fr: 'exiger / réclamer', en: 'to demand / to claim' },
      ],
    },
    { type: 'tip', body: 'Checklist: Objet ✔ formal opening ✔ facts with dates and amounts ✔ what you already did ✔ clear request + deadline ✔ formal closing ✔. Marked writing arrives with the writing lab; for now, have a teacher check your drafts.' },
  ],
  questions: [
    mcq('What is the problem?', 'The invoice amount is wrong', ['The goods never arrived', 'The goods are broken', 'The order was cancelled'], 'facture erronée.', { context: LETTER }),
    mcq('What amount was announced when ordering?', '$98', ['$148', '$50', '$198'], '98 $.', { context: LETTER }),
    mcq('What amount does the invoice show?', '$148', ['$98', '$248', '$14'], '148 $.', { context: LETTER }),
    mcq('What did the customer already do?', 'Contacted customer service on 8 May', ['Wrote on 5 May', 'Went to the shop', 'Nothing'], 'contacté le 8 mai.', { context: LETTER }),
    mcq('What does the writer demand?', 'A corrected invoice and a refund', ['An apology only', 'A discount on the next order', 'To cancel the account'], 'corriger et rembourser.', { context: LETTER }),
    mcq('Within what time?', 'Fifteen days', ['Five days', 'One month', 'Twenty-four hours'], 'quinze jours.', { context: LETTER }),
    mcq('What does the writer threaten if nothing happens?', 'To contact a consumer protection office', ['To go to the press', 'To stop paying', 'To sue the manager personally'], 'saisir l’Office.', { context: LETTER }),
    mcq('“À défaut” means…', 'failing that', ['by default of the invoice', 'in front of a fault', 'at the bottom'], 'à défaut = otherwise.'),
    mcq('“Un délai de quinze jours” is…', 'a period of fifteen days', ['a delay of fifteen days', 'a fine', 'a holiday'], 'délai = time limit.'),
    mcq('“Alors que” here expresses…', 'a contrast', ['a cause', 'a purpose', 'a time'], 'whereas.', { context: LETTER }),
    typed('Type the French for “within fifteen days”.', ['dans un délai de quinze jours'], 'dans un délai de.'),
    order('Put the words in order: “I would ask you to refund me.”', 'Je vous prie de bien vouloir me rembourser.', ['Je', 'vous', 'prie', 'de', 'bien', 'vouloir', 'me', 'rembourser.'], 'formal request.'),
  ],
}

export const workplaceListening: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Workplace listening covers voicemail messages, short meetings and instructions. The key information is practical: who, what, when, what action is needed. Practise catching times, dates, names of departments and requested actions. Each recording plays once.' },
    {
      type: 'phrases',
      title: 'Typical language',
      items: [
        { fr: 'Bonjour, c’est Marie Roy du service des ressources humaines.', en: 'Hello, it is Marie Roy from human resources.' }, { fr: 'Je vous appelle au sujet de…', en: 'I am calling about…' },
        { fr: 'La réunion est reportée à jeudi.', en: 'The meeting is postponed to Thursday.' }, { fr: 'Pouvez-vous me rappeler au poste 245 ?', en: 'Can you call me back on extension 245?' },
        { fr: 'Merci de confirmer votre présence avant vendredi.', en: 'Please confirm your attendance before Friday.' }, { fr: 'Apportez votre ordinateur portable.', en: 'Bring your laptop.' },
      ],
    },
    { type: 'tip', body: 'Words that change the plan: reporté (postponed), annulé (cancelled), avancé (moved earlier), déplacé (moved). Listen for these — exam questions often ask what changed.' },
  ],
  questions: [
    mcq('Listen. Who is calling?', 'The human resources department', ['The bank', 'A client', 'The police'], 'ressources humaines.', { audio: 'Bonjour, c’est Marie Roy du service des ressources humaines. Je vous appelle au sujet de votre dossier.' }),
    mcq('Listen. What has changed?', 'The meeting is postponed to Thursday', ['The meeting is cancelled', 'The meeting is earlier', 'The room has changed'], 'reportée à jeudi.', { audio: 'La réunion de lundi est reportée à jeudi, à quatorze heures.' }),
    mcq('Listen. At what time is the new meeting?', '2 pm', ['2 am', '4 pm', '12 pm'], 'quatorze heures.', { audio: 'La réunion de lundi est reportée à jeudi, à quatorze heures.' }),
    mcq('Listen. What must the listener do?', 'Confirm attendance before Friday', ['Call the manager', 'Bring a gift', 'Send a report today'], 'confirmer avant vendredi.', { audio: 'Merci de confirmer votre présence avant vendredi.' }),
    mcq('Listen. Which extension?', '245', ['254', '425', '24'], 'poste deux cent quarante-cinq.', { audio: 'Vous pouvez me rappeler au poste deux cent quarante-cinq.' }),
    mcq('Listen. What should participants bring?', 'A laptop', ['A phone', 'A report', 'Lunch'], 'ordinateur portable.', { audio: 'Pour la formation, apportez votre ordinateur portable.' }),
    mcq('Listen. What happened to the training?', 'It is cancelled', ['It is postponed', 'It is earlier', 'It is moved to another room'], 'annulée.', { audio: 'Nous sommes désolés : la formation de demain est annulée à cause d’une panne de courant.' }),
    mcq('Listen. Why?', 'A power failure', ['A strike', 'A snowstorm', 'A lack of participants'], 'panne de courant.', { audio: 'Nous sommes désolés : la formation de demain est annulée à cause d’une panne de courant.' }),
    mcq('“Reporté” means…', 'postponed', ['cancelled', 'confirmed', 'reported'], 'reporter = postpone.'),
    mcq('“Rappeler” means…', 'to call back', ['to remember', 'to remind', 'to recall a product'], 'rappeler.'),
    typed('Type the French for “human resources”.', ['les ressources humaines', 'ressources humaines'], 'ressources humaines.'),
    order('Put the words in order: “The meeting is postponed to Thursday.”', 'La réunion est reportée à jeudi.', ['La', 'réunion', 'est', 'reportée', 'à', 'jeudi.'], 'passive/state.'),
  ],
}

const MEMO =
  'NOTE DE SERVICE — Politique de télétravail (à compter du 1er septembre)\nLes employés pourront travailler à distance deux jours par semaine, à condition d’en informer leur supérieur au moins une semaine à l’avance. Les réunions d’équipe auront lieu le mardi, en présentiel. Le matériel informatique est fourni par l’entreprise ; en revanche, la connexion Internet reste à la charge de l’employé. Les employés en période d’essai ne sont pas concernés par cette mesure.'

export const workplaceReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Internal memos and policies are dense with conditions: “à condition de”, “sauf”, “en revanche”. Reading them well means identifying WHO is concerned, WHAT is allowed, UNDER WHAT CONDITIONS, and WHAT IS EXCLUDED.' },
    { type: 'text', title: 'Memo', body: MEMO },
    {
      type: 'phrases',
      title: 'Vocabulary',
      items: [
        { fr: 'à compter du…', en: 'starting from…' }, { fr: 'à distance / en présentiel', en: 'remotely / in person' }, { fr: 'un supérieur', en: 'a supervisor' },
        { fr: 'à la charge de…', en: 'at the expense of…' }, { fr: 'une période d’essai', en: 'a probation period' }, { fr: 'concerné(e)', en: 'concerned, affected' },
      ],
    },
    { type: 'tip', body: 'Underline the conditions and exclusions in your head: “à condition de”, “en revanche”, “ne sont pas concernés”. These are the words exam questions are built on.' },
  ],
  questions: [
    mcq('When does the policy start?', '1 September', ['1 January', '1 June', 'Immediately'], 'à compter du 1er septembre.', { context: MEMO }),
    mcq('How many days a week can employees work remotely?', 'Two', ['One', 'Three', 'Five'], 'deux jours par semaine.', { context: MEMO }),
    mcq('What condition applies?', 'Warn the supervisor a week in advance', ['Get a doctor’s note', 'Work at the office on Fridays', 'Pay for the equipment'], 'une semaine à l’avance.', { context: MEMO }),
    mcq('When are team meetings?', 'On Tuesday, in person', ['On Monday, online', 'Every day', 'On Friday, online'], 'le mardi, en présentiel.', { context: MEMO }),
    mcq('Who provides the computer equipment?', 'The company', ['The employee', 'The government', 'A supplier'], 'fourni par l’entreprise.', { context: MEMO }),
    mcq('Who pays for the internet connection?', 'The employee', ['The company', 'The government', 'Nobody'], 'à la charge de l’employé.', { context: MEMO }),
    mcq('Who is NOT concerned by the measure?', 'Employees in a probation period', ['Managers', 'Part-time employees', 'New customers'], 'période d’essai.', { context: MEMO }),
    mcq('“En revanche” in the memo introduces…', 'a contrast', ['a cause', 'a date', 'an example'], 'on the other hand.', { context: MEMO }),
    mcq('“En présentiel” means…', 'in person', ['online', 'in the present tense', 'for presentation'], 'présentiel.'),
    typed('Type the French for “a probation period”.', ['une période d’essai'], 'période d’essai.'),
    order('Put the words in order: “Employees can work remotely two days a week.”', 'Les employés peuvent travailler à distance deux jours par semaine.', ['Les', 'employés', 'peuvent', 'travailler', 'à', 'distance', 'deux', 'jours', 'par', 'semaine.'], 'pouvoir + infinitive.'),
  ],
}

export const hypotheses: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'There are three kinds of “if” sentences. Each pairs a tense after SI with a tense in the result clause. Never put a conditional after si.' },
    {
      type: 'table',
      head: ['Situation', 'si-clause', 'Result', 'Example'],
      rows: [
        ['Real / likely', 'présent', 'futur, présent or impératif', 'Si tu viens, je serai content. / Si tu as faim, mange !'],
        ['Unreal or unlikely (present / future)', 'imparfait', 'conditionnel présent', 'Si j’avais le temps, je voyagerais.'],
        ['Unreal past (it did not happen)', 'plus-que-parfait', 'conditionnel passé', 'Si j’avais étudié, j’aurais réussi.'],
      ],
    },
    { type: 'text', title: 'The past conditional', body: 'Formed with the CONDITIONAL of avoir or être + past participle: j’aurais fini, tu serais venu(e), nous nous serions levés. It expresses regret, reproach and unrealised possibilities: J’aurais dû étudier. Tu aurais pu m’appeler. Il serait venu s’il avait su.' },
    {
      type: 'phrases',
      title: 'Regret and advice',
      items: [
        { fr: 'Si seulement j’avais su !', en: 'If only I had known!' }, { fr: 'À ta place, j’irais chez le médecin.', en: 'In your place, I would go to the doctor.' },
        { fr: 'Si j’étais toi, j’accepterais.', en: 'If I were you, I would accept.' }, { fr: 'Et si on sortait ce soir ?', en: 'How about going out tonight? (suggestion)' },
      ],
    },
    { type: 'mistake', wrong: 'Si j’aurais le temps, je viendrais.', right: 'Si j’avais le temps, je viendrais.', why: 'Never use the conditional after si: use the imparfait.' },
  ],
  questions: [
    mcq('Si j’___ le temps, je voyagerais. (avoir)', 'avais', ['aurais', 'aurai', 'ai eu'], 'si + imparfait.'),
    mcq('Si j’avais le temps, je ___. (voyager)', 'voyagerais', ['voyagerai', 'voyageais', 'voyage'], 'conditionnel présent.'),
    mcq('Si tu viens, je ___ content. (être)', 'serai', ['serais', 'étais', 'sois'], 'real: si + présent → futur.'),
    mcq('Si j’avais étudié, j’___ réussi. (avoir)', 'aurais', ['avais', 'aurai', 'ai'], 'conditionnel passé.'),
    mcq('Si elle avait su, elle ___ venue. (être)', 'serait', ['était', 'sera', 'a été'], 'conditionnel passé of venir.'),
    mcq('J’___ dû étudier. (regret)', 'aurais', ['avais', 'aurai', 'ai'], 'j’aurais dû.'),
    mcq('Tu ___ pu m’appeler. (reproach)', 'aurais', ['avais', 'aurai', 'as'], 'tu aurais pu.'),
    mcq('Which is correct?', 'Si j’avais le temps, je viendrais.', ['Si j’aurais le temps, je viendrais.', 'Si j’aurai le temps, je viendrais.', 'Si je viendrais, j’aurais le temps.'], 'never conditional after si.'),
    mcq('“Si seulement j’avais su !” expresses…', 'regret', ['a promise', 'an order', 'a plan'], 'if only.'),
    mcq('Listen. What does the speaker regret?', 'Not studying', ['Not travelling', 'Not working', 'Not phoning'], 'j’aurais dû étudier.', { audio: 'Si j’avais étudié plus sérieusement, j’aurais réussi mon examen.' }),
    typed('Complete: Si j’étais toi, j’___ (accepter) cette offre.', 'accepterais', 'imparfait → conditionnel.'),
    typed('Past conditional of venir (nous, masculine): Si nous avions su, nous ___ plus tôt.', 'serions venus', 'conditionnel passé: serions + venus.'),
    order('Put the words in order: “If I had more time, I would travel.”', 'Si j’avais plus de temps, je voyagerais.', ['Si', 'j’avais', 'plus', 'de', 'temps,', 'je', 'voyagerais.'], 'si + imparfait → conditionnel.'),
  ],
}
