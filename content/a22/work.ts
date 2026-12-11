import { mcq, order, typed, type LessonContentSeed } from '../types'

export const workVocab: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Work is central to immigration life — and to the TCF. You will be asked about your experience, your skills and your working conditions. Learn the vocabulary of a CV and a workplace, and practise answering with the passé composé (what you did) and the present (what you do).' },
    {
      type: 'table',
      title: 'The CV (résumé)',
      head: ['French', 'English'],
      rows: [
        ['l’expérience professionnelle', 'work experience'], ['la formation', 'education and training'], ['les compétences (f.)', 'skills'],
        ['les langues (f.)', 'languages'], ['les références (f.)', 'references'], ['le poste', 'the position'], ['l’entreprise (f.)', 'the company'],
      ],
    },
    {
      type: 'phrases',
      title: 'Conditions of work',
      items: [
        { fr: 'un emploi à temps plein / à temps partiel', en: 'a full-time / part-time job' }, { fr: 'un poste permanent / temporaire', en: 'a permanent / temporary position' },
        { fr: 'le salaire / le salaire horaire', en: 'salary / hourly wage' }, { fr: 'les horaires de travail', en: 'working hours' },
        { fr: 'les congés (m. pl.)', en: 'time off, leave' }, { fr: 'un stage', en: 'an internship' }, { fr: 'être au chômage / chercher un emploi', en: 'to be unemployed / look for a job' },
      ],
    },
    {
      type: 'phrases',
      title: 'Talking about your experience',
      items: [
        { fr: 'J’ai travaillé pendant cinq ans comme comptable.', en: 'I worked for five years as an accountant.' },
        { fr: 'Je travaille chez Desjardins depuis 2022.', en: 'I have worked at Desjardins since 2022.' },
        { fr: 'Je suis responsable de…', en: 'I am in charge of…' }, { fr: 'Mon travail consiste à…', en: 'My job consists of…' },
        { fr: 'Je m’entends bien avec mes collègues.', en: 'I get along well with my colleagues.' },
      ],
    },
    { type: 'tip', body: 'J’ai travaillé pendant cinq ans (finished) vs Je travaille depuis 2022 (still working): a very frequent exam contrast.' },
  ],
  questions: [
    mcq('“L’expérience professionnelle” is…', 'work experience', ['education', 'languages', 'references'], 'expérience professionnelle.'),
    mcq('“La formation” on a CV is…', 'education and training', ['the form to fill in', 'formation of the company', 'hobbies'], 'formation = training.'),
    mcq('“Les compétences” are…', 'skills', ['competitions', 'comparisons', 'conditions'], 'compétence = skill.'),
    mcq('“Un stage” is…', 'an internship', ['a stage (theatre)', 'a step', 'a holiday'], 'stage = internship.'),
    mcq('“À temps partiel” means…', 'part-time', ['full-time', 'overtime', 'on time'], 'partiel = part.'),
    mcq('“Les congés” are…', 'time off / leave', ['committees', 'conferences', 'contracts'], 'congé = leave.'),
    mcq('J’ai travaillé ___ cinq ans comme comptable. (finished)', 'pendant', ['depuis', 'il y a', 'dans'], 'finished duration.'),
    mcq('Je travaille chez Bell ___ 2022. (still working)', 'depuis', ['pendant', 'il y a', 'en'], 'continuing → depuis.'),
    mcq('“Mon travail consiste à répondre aux clients” means…', 'My job is to answer customers.', ['I do not work with customers.', 'I answered a customer.', 'I like customers.'], 'consister à.'),
    mcq('Listen. How long has she worked there?', 'Since 2022', ['For two years only', 'Since 2002', 'Not any more'], 'depuis 2022.', { audio: 'Je travaille dans cette entreprise depuis 2022.' }),
    typed('Type the French for “full-time”.', ['à temps plein', 'temps plein'], 'temps plein.'),
    typed('Type the French for “skills”.', ['compétences', 'les compétences'], 'compétences.'),
    order('Put the words in order: “I worked for five years as an accountant.”', 'J’ai travaillé pendant cinq ans comme comptable.', ['J’ai', 'travaillé', 'pendant', 'cinq', 'ans', 'comme', 'comptable.'], 'passé composé + pendant.'),
  ],
}

export const education: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Describing your studies is a standard exam topic and a standard immigration question. Learn the levels, the diplomas and the verbs: étudier, suivre un cours, passer un examen, réussir, obtenir un diplôme. Beware of one big false friend for Canada.' },
    {
      type: 'table',
      title: 'Levels and diplomas',
      head: ['French', 'Meaning'],
      rows: [
        ['l’école primaire / secondaire', 'primary / secondary school'], ['le collège / le lycée (France)', 'lower / upper secondary (France)'],
        ['le cégep (Québec)', 'college between secondary school and university'], ['l’université (f.)', 'university'],
        ['la licence / le baccalauréat (Québec)', 'bachelor’s degree'], ['la maîtrise / le master', 'master’s degree'], ['le doctorat', 'doctorate'],
        ['un diplôme', 'a diploma / degree'],
      ],
    },
    { type: 'mistake', wrong: 'J’ai un baccalauréat (meaning: a high-school diploma, in Canada)', right: 'In Québec, “un baccalauréat” = a university bachelor’s degree; in France, “le bac” = the high-school exam.', why: 'A false friend between France and Québec: check which country is meant.' },
    {
      type: 'phrases',
      title: 'Verbs and phrases',
      items: [
        { fr: 'J’étudie le génie / la comptabilité / l’informatique.', en: 'I study engineering / accounting / computer science.' },
        { fr: 'J’ai obtenu mon diplôme en 2018.', en: 'I got my degree in 2018.' }, { fr: 'J’ai réussi mon examen.', en: 'I passed my exam.' },
        { fr: 'J’ai échoué à l’examen.', en: 'I failed the exam.' }, { fr: 'Je suis des cours du soir.', en: 'I take evening classes.' },
        { fr: 'une bourse', en: 'a scholarship' }, { fr: 'les frais de scolarité', en: 'tuition fees' },
      ],
    },
    { type: 'tip', body: '“Réussir un examen” = to pass; “passer un examen” = to take an exam (not to pass it!).' },
  ],
  questions: [
    mcq('In Québec, “un baccalauréat” is…', 'a university bachelor’s degree', ['a high-school diploma', 'a master’s degree', 'a college diploma'], 'Québec usage.'),
    mcq('In France, “le bac” is…', 'the high-school exam', ['a university degree', 'a master’s degree', 'a driving test'], 'France usage.'),
    mcq('“Le cégep” is found in…', 'Québec', ['France', 'Belgium', 'Switzerland'], 'collège d’enseignement général et professionnel.'),
    mcq('“Passer un examen” means…', 'to take an exam', ['to pass an exam', 'to fail an exam', 'to give an exam'], 'passer = take; réussir = pass.'),
    mcq('“Réussir un examen” means…', 'to pass an exam', ['to take an exam', 'to skip an exam', 'to write an exam question'], 'réussir = succeed.'),
    mcq('“J’ai échoué à l’examen” means…', 'I failed the exam.', ['I passed the exam.', 'I missed the exam.', 'I wrote the exam.'], 'échouer = to fail.'),
    mcq('“Une bourse” is…', 'a scholarship', ['a purse only', 'a stock market', 'tuition'], 'bourse = scholarship / grant.'),
    mcq('“Les frais de scolarité” are…', 'tuition fees', ['school supplies', 'school lunches', 'a school trip'], 'frais = fees.'),
    mcq('“La maîtrise” (Québec) is…', 'a master’s degree', ['a bachelor’s degree', 'a diploma', 'a mastery test'], 'maîtrise = master’s.'),
    mcq('Listen. What did she study?', 'Engineering', ['Law', 'Medicine', 'Art'], 'le génie.', { audio: 'J’ai étudié le génie à l’université et j’ai obtenu mon diplôme en 2018.' }),
    typed('Type the French for “a degree / diploma”.', ['un diplôme'], 'diplôme.'),
    typed('Type the French for “I passed my exam.” (J’ai …)', ['j’ai réussi mon examen'], 'réussir.'),
    order('Put the words in order: “I got my degree in 2018.”', 'J’ai obtenu mon diplôme en 2018.', ['J’ai', 'obtenu', 'mon', 'diplôme', 'en', '2018.'], 'obtenir → obtenu.'),
  ],
}

const JOB_AD =
  'Entreprise de transport — Laval\nNous recherchons un(e) agent(e) du service à la clientèle, temps plein, du lundi au vendredi (8 h – 16 h). Exigences : diplôme d’études secondaires, un an d’expérience en service à la clientèle, bonne maîtrise du français et de l’anglais. Salaire : 22 $ de l’heure. Avantages : assurance collective, trois semaines de vacances. Envoyez votre CV avant le 15 mars à rh@exemple.ca.'

export const jobAdReading: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A job ad has a predictable structure: the position, the requirements, the conditions, the application procedure. Scan for the exact detail asked. Exam questions test whether you can match your own situation to the requirements.' },
    { type: 'text', title: 'Job ad', body: JOB_AD },
    {
      type: 'phrases',
      title: 'Words to know',
      items: [
        { fr: 'nous recherchons', en: 'we are looking for' }, { fr: 'les exigences (f. pl.)', en: 'requirements' }, { fr: 'les avantages (m. pl.)', en: 'benefits' },
        { fr: 'l’assurance collective', en: 'group insurance' }, { fr: 'avant le 15 mars', en: 'before 15 March' }, { fr: 'bonne maîtrise de…', en: 'good command of…' },
      ],
    },
    { type: 'tip', body: 'Check numbers and negatives. “Avant le 15 mars” is a deadline; “un an d’expérience” is the minimum required.' },
  ],
  questions: [
    mcq('What is the position?', 'Customer service agent', ['Driver', 'Accountant', 'Manager'], 'agent du service à la clientèle.', { context: JOB_AD }),
    mcq('Where is the job?', 'In Laval', ['In Montréal', 'In Toronto', 'In Québec City'], 'Laval.', { context: JOB_AD }),
    mcq('Which are the working days?', 'Monday to Friday', ['Saturday and Sunday', 'Every day', 'Monday to Saturday'], 'du lundi au vendredi.', { context: JOB_AD }),
    mcq('What are the hours?', '8 am to 4 pm', ['8 am to 6 pm', '9 am to 5 pm', '8 pm to 4 am'], '8 h – 16 h.', { context: JOB_AD }),
    mcq('How much experience is required?', 'One year', ['None', 'Five years', 'Ten years'], 'un an d’expérience.', { context: JOB_AD }),
    mcq('Which languages are required?', 'French and English', ['French only', 'English only', 'Spanish and French'], 'français et anglais.', { context: JOB_AD }),
    mcq('What is the wage?', '$22 an hour', ['$22 a week', '$220 an hour', '$22 a month'], '22 $ de l’heure.', { context: JOB_AD }),
    mcq('Which benefit is offered?', 'Group insurance and three weeks of holidays', ['A company car', 'Free housing', 'Stock options'], 'assurance collective, vacances.', { context: JOB_AD }),
    mcq('What is the deadline?', '15 March', ['1 March', '15 April', '15 May'], 'avant le 15 mars.', { context: JOB_AD }),
    mcq('How do you apply?', 'By sending your CV by email', ['By phoning', 'In person only', 'By letter only'], 'envoyez votre CV à rh@…', { context: JOB_AD }),
    typed('Type the French for “requirements”.', ['les exigences', 'exigences'], 'exigences.'),
    order('Put the words in order: “We are looking for an agent.”', 'Nous recherchons un agent.', ['Nous', 'recherchons', 'un', 'agent.'], 'rechercher.'),
  ],
}

export const application: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A short application email (TCF task 1 style) states the position, summarises your fit in two or three sentences, mentions the attached CV, and invites a reply. Keep it formal and concrete — facts, not adjectives.' },
    {
      type: 'text',
      title: 'Model application',
      body: 'Objet : Candidature — agent du service à la clientèle\n\nMadame, Monsieur,\nJe vous écris pour poser ma candidature au poste d’agent du service à la clientèle. J’ai deux ans d’expérience dans un centre d’appels et je parle couramment le français et l’anglais. Je suis organisé, ponctuel et j’aime travailler en équipe. Vous trouverez ci-joint mon CV. Je serais heureux de vous rencontrer et je reste disponible pour un entretien.\nDans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.\nKarim Benali',
    },
    {
      type: 'phrases',
      title: 'Formulas',
      items: [
        { fr: 'Je vous écris pour poser ma candidature au poste de…', en: 'I am writing to apply for the position of…' }, { fr: 'J’ai deux ans d’expérience dans…', en: 'I have two years’ experience in…' },
        { fr: 'Vous trouverez ci-joint mon CV.', en: 'Please find my résumé attached.' }, { fr: 'Je reste disponible pour un entretien.', en: 'I remain available for an interview.' },
        { fr: 'Je serais heureux de vous rencontrer.', en: 'I would be happy to meet you.' }, { fr: 'Cordialement / Salutations distinguées', en: 'Kind regards / Yours faithfully' },
      ],
    },
    { type: 'mistake', wrong: 'Salut, je cherche du boulot. Appelle-moi.', right: 'Madame, Monsieur, je vous écris pour poser ma candidature… Cordialement.', why: 'Use a formal register: vous, polite formulas, and a formal closing.' },
    { type: 'tip', body: 'Checklist: Objet ✔ Madame, Monsieur ✔ reason for writing ✔ two facts about you ✔ CV attached ✔ available for interview ✔ formal closing ✔. Marked writing arrives with the writing lab; for now, have a teacher check your drafts.' },
  ],
  questions: [
    mcq('Which opening suits a job application?', 'Madame, Monsieur,', ['Salut,', 'Coucou,', 'Hé,'], 'formal.'),
    mcq('“Poser sa candidature” means…', 'to apply', ['to place a candidate', 'to refuse a job', 'to resign'], 'poser sa candidature.'),
    mcq('“Ci-joint” means…', 'attached', ['inside', 'below the line', 'together'], 'ci-joint = enclosed.'),
    mcq('“Un entretien” here is…', 'an interview', ['a maintenance job', 'a conversation about food', 'an entrance exam only'], 'entretien = interview.'),
    mcq('Which sentence is best in an application?', 'J’ai deux ans d’expérience dans un centre d’appels.', ['J’aime beaucoup les chats.', 'Je suis très sympa.', 'Je cherche du boulot.'], 'relevant facts.'),
    mcq('Which closing is appropriate?', 'Cordialement,', ['Bises,', 'À+ !', 'Gros bisous,'], 'formal.'),
    mcq('Which tense is “Je serais heureux de vous rencontrer”?', 'conditional', ['futur simple', 'imparfait', 'passé composé'], 'serais → conditional (polite).'),
    mcq('“Je parle couramment le français” means…', 'I speak French fluently.', ['I speak French currently.', 'I speak French slowly.', 'I run in French.'], 'couramment = fluently.'),
    typed('Type the French for “Please find my CV attached.”', ['vous trouverez ci-joint mon cv'], 'Vous trouverez ci-joint mon CV.'),
    typed('Type the French for “subject line”.', ['objet', 'l’objet'], 'Objet.'),
    order('Put the words in order: “I am writing to apply for the position.”', 'Je vous écris pour poser ma candidature au poste.', ['Je', 'vous', 'écris', 'pour', 'poser', 'ma', 'candidature', 'au', 'poste.'], 'fixed formula.'),
    order('Put the words in order: “I remain available for an interview.”', 'Je reste disponible pour un entretien.', ['Je', 'reste', 'disponible', 'pour', 'un', 'entretien.'], 'rester + adjective.'),
  ],
}

export const interview: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Interview questions are predictable. Prepare short, structured answers: a fact, an example, a result. Use the passé composé for experience, the present for your qualities, and the futur simple or the conditional for plans and availability.' },
    {
      type: 'dialogue',
      title: 'Entretien d’embauche',
      lines: [
        { who: 'Recruteuse', fr: 'Bonjour. Pouvez-vous vous présenter en quelques mots ?', en: 'Hello. Can you introduce yourself in a few words?' },
        { who: 'Candidat', fr: 'Je m’appelle Karim. J’ai deux ans d’expérience dans un centre d’appels et je cherche un poste plus stable.', en: 'My name is Karim. I have two years’ experience in a call centre and I am looking for a more stable position.' },
        { who: 'Recruteuse', fr: 'Quelles sont vos qualités ?', en: 'What are your strengths?' },
        { who: 'Candidat', fr: 'Je suis organisé, ponctuel et j’aime travailler en équipe.', en: 'I am organised, punctual and like teamwork.' },
        { who: 'Recruteuse', fr: 'Quand pouvez-vous commencer ?', en: 'When can you start?' },
        { who: 'Candidat', fr: 'Je pourrai commencer dans deux semaines.', en: 'I will be able to start in two weeks.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Typical questions',
      items: [
        { fr: 'Parlez-moi de vous.', en: 'Tell me about yourself.' }, { fr: 'Pourquoi voulez-vous ce poste ?', en: 'Why do you want this job?' },
        { fr: 'Quelles sont vos qualités / vos points faibles ?', en: 'What are your strengths / weaknesses?' }, { fr: 'Avez-vous de l’expérience dans ce domaine ?', en: 'Do you have experience in this field?' },
        { fr: 'Avez-vous des questions ?', en: 'Do you have any questions?' },
      ],
    },
    { type: 'tip', body: 'Answer in complete sentences and give one example. Do not say only “oui” or “non”. If you need time: “C’est une bonne question, laissez-moi réfléchir un instant.”' },
  ],
  questions: [
    mcq('Listen. What does the candidate say about experience?', 'Two years in a call centre', ['Five years in a bank', 'No experience', 'One year as a teacher'], 'deux ans d’expérience.', { audio: 'J’ai deux ans d’expérience dans un centre d’appels.' }),
    mcq('Listen. What qualities does he mention?', 'Organised and punctual', ['Funny and fast', 'Shy and quiet', 'Strong and tall'], 'organisé, ponctuel.', { audio: 'Je suis organisé, ponctuel et j’aime travailler en équipe.' }),
    mcq('Listen. When can he start?', 'In two weeks', ['Tomorrow', 'In two months', 'Never'], 'dans deux semaines.', { audio: 'Je pourrai commencer dans deux semaines.' }),
    mcq('“Quelles sont vos qualités ?” asks…', 'what your strengths are', ['what your qualifications cost', 'where you studied', 'when you arrived'], 'qualité = strength.'),
    mcq('“Un point faible” is…', 'a weakness', ['a weak point in the contract', 'a weak wind', 'a small point'], 'point faible = weakness.'),
    mcq('“Parlez-moi de vous” asks you to…', 'introduce yourself', ['describe the job', 'say goodbye', 'sign a contract'], 'tell me about yourself.'),
    mcq('Which is the best answer to “Pourquoi voulez-vous ce poste ?”', 'Parce que mon expérience correspond au poste et que j’aime le contact avec les clients.', ['Parce que.', 'Je ne sais pas.', 'Oui.'], 'complete sentence with reasons.'),
    mcq('Which tense is “Je pourrai commencer”?', 'futur simple', ['conditional', 'imparfait', 'passé composé'], 'pourrai → futur.'),
    mcq('“Laissez-moi réfléchir” means…', 'Let me think.', ['Leave me alone.', 'Let me leave.', 'Let me refuse.'], 'réfléchir = to think.'),
    typed('Type the French for “Tell me about yourself.”', ['parlez-moi de vous'], 'Parlez-moi de vous.'),
    typed('Type the French for “I am organised.” (a man)', ['je suis organisé'], 'organisé.'),
    order('Put the words in order: “I like working in a team.”', 'J’aime travailler en équipe.', ['J’aime', 'travailler', 'en', 'équipe.'], 'aimer + infinitive.'),
    order('Put the words in order: “Do you have any questions?”', 'Avez-vous des questions ?', ['Avez-vous', 'des', 'questions', '?'], 'inversion.'),
  ],
}
