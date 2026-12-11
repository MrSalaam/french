import { mcq, order, typed, type LessonContentSeed } from '../types'

export const greet: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'French separates formal and informal speech more clearly than English. With strangers, older people, clients and anyone in authority you use the formal register (vous). With friends, family and peers you can use the informal register (tu). When unsure, start formal.' },
    {
      type: 'phrases',
      title: 'Hello and goodbye',
      items: [
        { fr: 'Bonjour', en: 'Hello / good morning / good afternoon (formal or informal, until evening)' },
        { fr: 'Bonsoir', en: 'Good evening (from about 6 pm)' },
        { fr: 'Salut', en: 'Hi / bye (informal only)' },
        { fr: 'Au revoir', en: 'Goodbye' },
        { fr: 'À bientôt', en: 'See you soon' },
        { fr: 'À demain', en: 'See you tomorrow' },
        { fr: 'Bonne nuit', en: 'Good night (only before going to bed)' },
      ],
    },
    {
      type: 'phrases',
      title: 'How are you?',
      items: [
        { fr: 'Comment allez-vous ?', en: 'How are you? (formal)' },
        { fr: 'Comment vas-tu ? / Ça va ?', en: 'How are you? (informal)' },
        { fr: 'Je vais bien, merci. Et vous ?', en: 'I am well, thank you. And you?' },
        { fr: 'Ça va bien, merci.', en: 'I’m fine, thanks.' },
        { fr: 'Pas mal.', en: 'Not bad.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Politeness',
      items: [
        { fr: 'Merci / Merci beaucoup', en: 'Thank you / Thank you very much' },
        { fr: 'De rien / Je vous en prie', en: 'You’re welcome (informal / formal)' },
        { fr: 'S’il vous plaît / S’il te plaît', en: 'Please (formal / informal)' },
        { fr: 'Excusez-moi / Pardon', en: 'Excuse me / Sorry' },
      ],
    },
    {
      type: 'dialogue',
      title: 'At the office',
      lines: [
        { who: 'Mme Roy', fr: 'Bonjour, monsieur. Comment allez-vous ?', en: 'Good morning, sir. How are you?' },
        { who: 'M. Diallo', fr: 'Bonjour, madame. Je vais bien, merci. Et vous ?', en: 'Good morning, madam. I am well, thank you. And you?' },
        { who: 'Mme Roy', fr: 'Très bien, merci. À bientôt !', en: 'Very well, thanks. See you soon!' },
      ],
    },
  ],
  questions: [
    typed('Type the French for “Thank you”.', 'merci', 'Merci means thank you.'),
    typed('Type the French for “Good evening”.', 'bonsoir', 'Bonsoir is used from the early evening.'),
    typed('Type the French for “See you tomorrow”.', 'à demain', 'À demain = see you tomorrow.'),
    typed('Type the French for “You’re welcome” (informal).', 'de rien', 'De rien is the informal reply to merci.'),
    mcq('You meet your manager at 9 am. What do you say?', 'Bonjour, comment allez-vous ?', ['Salut, ça va ?', 'Bonsoir !', 'Bonne nuit !'], 'With a manager use the formal register: bonjour + vous.'),
    mcq('Which greeting is informal?', 'Salut', ['Bonjour', 'Bonsoir', 'Au revoir'], 'Salut is only for friends and peers.'),
    mcq('You leave a friend’s house late at night to go to bed. You say…', 'Bonne nuit', ['Bonjour', 'Bonsoir', 'À bientôt (formal)'], 'Bonne nuit is only used when someone is going to sleep.'),
    mcq('“Je vais bien, merci. Et vous ?” is a reply to…', 'Comment allez-vous ?', ['Comment vas-tu ?', 'Au revoir', 'Salut'], 'Both use vous (formal).'),
    mcq('“S’il vous plaît” means…', 'please', ['thank you', 'excuse me', 'goodbye'], 'S’il vous plaît = please (formal).'),
    mcq('“Excusez-moi” is used to…', 'get someone’s attention or apologise', ['say goodbye', 'say thank you', 'ask for the bill'], 'Excusez-moi = excuse me.'),
    order('Put the words in order: “I am well, thank you.”', 'Je vais bien, merci.', ['Je', 'vais', 'bien,', 'merci.'], 'Je vais bien, merci.'),
  ],
}

export const pronouns: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Subject pronouns replace the person doing the action. French has nine you need to know. The two biggest differences from English are TU vs VOUS (two ways to say “you”) and ON, an informal “we”.' },
    {
      type: 'table',
      title: 'Subject pronouns',
      head: ['Pronoun', 'Meaning'],
      rows: [
        ['je (j’)', 'I'], ['tu', 'you (one person, informal)'], ['il', 'he / it (masculine)'], ['elle', 'she / it (feminine)'],
        ['on', 'one / we / people (informal)'], ['nous', 'we'], ['vous', 'you (formal OR more than one person)'],
        ['ils', 'they (masculine or mixed group)'], ['elles', 'they (all female)'],
      ],
    },
    { type: 'text', title: 'Tu or vous?', body: 'Use tu with friends, family, children and people your own age in relaxed settings. Use vous with strangers, in formal or professional situations, with older people you do not know well, and always when speaking to more than one person. Some people will invite you to switch: “On peut se tutoyer ?” (Can we use tu?). In Québec, tu is common in many informal situations, but in exams and at work, vous is the safe choice.' },
    { type: 'tip', body: 'A mixed group — even 99 women and 1 man — takes ils. Only a group made entirely of women takes elles.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Tu es étudiant ?', en: 'Are you a student? (informal)' },
        { fr: 'Vous êtes étudiant ?', en: 'Are you a student? (formal)' },
        { fr: 'On est à Montréal.', en: 'We are in Montreal. (informal)' },
      ],
    },
  ],
  questions: [
    mcq('Which pronoun replaces “Marie”?', 'elle', ['il', 'elles', 'on'], 'Marie is feminine singular.'),
    mcq('Which pronoun replaces “Paul”?', 'il', ['elle', 'ils', 'tu'], 'Paul is masculine singular.'),
    mcq('Which pronoun replaces “Paul et Marie”?', 'ils', ['elles', 'elle', 'nous'], 'A mixed group takes ils.'),
    mcq('Which pronoun replaces “Anne et Sophie”?', 'elles', ['ils', 'elle', 'vous'], 'An all-female group takes elles.'),
    mcq('You speak to your teacher. Which pronoun?', 'vous', ['tu', 'on', 'il'], 'Use vous for formal situations.'),
    mcq('You speak to your close friend. Which pronoun is natural?', 'tu', ['vous', 'ils', 'elle'], 'Use tu with friends.'),
    mcq('You speak to two of your friends at once. Which pronoun?', 'vous', ['tu', 'ils', 'on'], 'Vous is also the plural “you”.'),
    mcq('Which pronoun is an informal way to say “we”?', 'on', ['ils', 'vous', 'je'], 'On = we (informal).'),
    mcq('Which pronoun replaces “trois hommes et une femme”?', 'ils', ['elles', 'elle', 'on'], 'Mixed group → ils.'),
    mcq('Before a vowel, “je” becomes…', 'j’', ['je’', 'jé', 'g'], 'je + aime → j’aime.'),
    typed('Which pronoun replaces “Pierre”? Type it.', 'il', 'Pierre is masculine singular.'),
    typed('Which pronoun replaces “Aminata et Fatou”? Type it.', 'elles', 'All-female group → elles.'),
  ],
}

export const etre: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'ÊTRE (to be) is the most important French verb. It is irregular — you must memorise it. You use it to say who you are, your nationality and profession, where you are, and how things are.' },
    {
      type: 'table',
      title: 'être — présent',
      head: ['Pronoun', 'Form', 'Example'],
      rows: [
        ['je', 'suis', 'Je suis canadien.'], ['tu', 'es', 'Tu es fatigué.'], ['il / elle / on', 'est', 'Elle est médecin.'],
        ['nous', 'sommes', 'Nous sommes à Ottawa.'], ['vous', 'êtes', 'Vous êtes prêt ?'], ['ils / elles', 'sont', 'Ils sont ici.'],
      ],
    },
    { type: 'text', title: 'Professions and nationalities', body: 'After être, a profession or nationality usually has NO article: Je suis étudiant. Elle est avocate. Il est nigérian. But with c’est you do use an article: C’est un étudiant. This is a very common source of mistakes.' },
    { type: 'mistake', wrong: 'Je suis un étudiant.', right: 'Je suis étudiant.', why: 'No article for professions after je suis / il est. Use C’est un étudiant instead if you need the article.' },
    {
      type: 'phrases',
      items: [
        { fr: 'Je suis à la maison.', en: 'I am at home.' },
        { fr: 'Nous sommes contents.', en: 'We are happy.' },
        { fr: 'Elles sont en retard.', en: 'They (f) are late.' },
        { fr: 'Je ne suis pas médecin.', en: 'I am not a doctor.' },
      ],
    },
  ],
  questions: [
    mcq('Je ___ canadien.', 'suis', ['es', 'est', 'sommes'], 'je → suis.'),
    mcq('Tu ___ fatigué ?', 'es', ['suis', 'est', 'êtes'], 'tu → es.'),
    mcq('Elle ___ médecin.', 'est', ['es', 'sont', 'suis'], 'elle → est.'),
    mcq('Nous ___ à Ottawa.', 'sommes', ['sont', 'êtes', 'est'], 'nous → sommes.'),
    mcq('Vous ___ prêt ?', 'êtes', ['sommes', 'est', 'sont'], 'vous → êtes.'),
    mcq('Ils ___ à l’école.', 'sont', ['est', 'sommes', 'êtes'], 'ils → sont.'),
    typed('Complete: Marie ___ étudiante.', 'est', 'Marie = elle → est.'),
    typed('Complete: Je ___ nigérian.', 'suis', 'je → suis.'),
    mcq('Which sentence is correct?', 'Je suis étudiant.', ['Je suis un étudiant.', 'J’ai étudiant.', 'Je es étudiant.'], 'No article for a profession after je suis.'),
    mcq('How do you say “They (women) are students”?', 'Elles sont étudiantes.', ['Ils sont étudiantes.', 'Elles est étudiantes.', 'Elles sommes étudiantes.'], 'elles + sont; étudiantes agrees (feminine plural).'),
    order('Put the words in order: “We are in Ottawa.”', 'Nous sommes à Ottawa.', ['Nous', 'sommes', 'à', 'Ottawa.'], 'Subject + être + place.'),
    order('Put the words in order: “She is a doctor.”', 'Elle est médecin.', ['Elle', 'est', 'médecin.'], 'No article before the profession.'),
  ],
}

export const nationalities: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'To say where you come from and where you live, French needs the gender of the country. Learn each country WITH its article: le Canada, la France, l’Inde, les États-Unis. Nationalities and languages are not capitalised in French.' },
    {
      type: 'table',
      title: 'Countries and nationalities (masculine / feminine)',
      head: ['Country', 'Nationality', 'Feminine'],
      rows: [
        ['le Canada', 'canadien', 'canadienne'], ['la France', 'français', 'française'], ['le Nigeria', 'nigérian', 'nigériane'],
        ['le Ghana', 'ghanéen', 'ghanéenne'], ['le Cameroun', 'camerounais', 'camerounaise'], ['l’Inde', 'indien', 'indienne'],
        ['les États-Unis', 'américain', 'américaine'], ['le Maroc', 'marocain', 'marocaine'], ['l’Algérie', 'algérien', 'algérienne'],
        ['le Sénégal', 'sénégalais', 'sénégalaise'],
      ],
    },
    {
      type: 'table',
      title: 'Prepositions: where from / where living',
      head: ['Type', 'I live in…', 'I come from…', 'Example'],
      rows: [
        ['City', 'à', 'de / d’', 'J’habite à Lagos. Je viens de Lagos.'],
        ['Masculine country', 'au', 'du', 'J’habite au Canada. Je viens du Nigeria.'],
        ['Feminine country / vowel', 'en', 'de / d’', 'J’habite en France. Je viens d’Algérie.'],
        ['Plural country', 'aux', 'des', 'J’habite aux États-Unis. Je viens des États-Unis.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Languages',
      items: [
        { fr: 'Je parle français et anglais.', en: 'I speak French and English.' },
        { fr: 'Je parle un peu français.', en: 'I speak a little French.' },
        { fr: 'Ma langue maternelle est le yoruba.', en: 'My mother tongue is Yoruba.' },
        { fr: 'D’où venez-vous ?', en: 'Where do you come from? (formal)' },
      ],
    },
    { type: 'tip', body: 'Most countries ending in -e are feminine (la France, l’Algérie); exceptions include le Mexique and le Cambodge. When in doubt, check the article.' },
  ],
  questions: [
    mcq('Je viens ___ Nigeria.', 'du', ['de', 'des', 'en'], 'Nigeria is masculine → du.'),
    mcq('J’habite ___ Canada.', 'au', ['en', 'à', 'aux'], 'Canada is masculine → au.'),
    mcq('J’habite ___ France.', 'en', ['au', 'à', 'aux'], 'France is feminine → en.'),
    mcq('Ils habitent ___ États-Unis.', 'aux', ['au', 'en', 'à'], 'Plural country → aux.'),
    mcq('J’habite ___ Lagos.', 'à', ['au', 'en', 'aux'], 'Cities take à.'),
    mcq('Elle vient d’Algérie. What is her nationality (feminine)?', 'algérienne', ['algérien', 'algérianne', 'algérienn'], 'Feminine adds -ne; nationalities are not capitalised.'),
    mcq('Il est ___ (from Cameroon).', 'camerounais', ['camerounaise', 'camerounien', 'Cameroun'], 'Masculine camerounais.'),
    mcq('Elle est ___ (from the United States).', 'américaine', ['américain', 'américane', 'américains'], 'Feminine américaine.'),
    mcq('Which is NOT capitalised in French?', 'anglais (the language)', ['Canada', 'France', 'Montréal'], 'Languages and nationalities are lowercase.'),
    typed('Type the French for “I speak French.”', ['je parle français', 'je parle le français'], 'Je parle français is the usual form.'),
    typed('Type the French for “I live in Canada.”', 'j’habite au Canada', 'Canada is masculine → au.'),
    typed('Type the feminine of “nigérian”.', 'nigériane', 'Add -e: nigériane.'),
  ],
}

export const introduce: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'In the TCF Canada speaking test, Task 1 is a guided interview with no preparation: you introduce yourself and answer simple personal questions. Master a short, accurate self-introduction now — it is your first real exam skill. This lesson builds the sentences and checks that you can assemble them correctly.' },
    {
      type: 'dialogue',
      title: 'Model self-introduction',
      lines: [
        { who: 'Examinateur', fr: 'Bonjour. Pouvez-vous vous présenter ?', en: 'Hello. Can you introduce yourself?' },
        { who: 'Candidate', fr: 'Bonjour. Je m’appelle Amina. Je viens du Nigeria et j’habite à Lagos.', en: 'Hello. My name is Amina. I come from Nigeria and I live in Lagos.' },
        { who: 'Candidate', fr: 'Je suis étudiante. Je parle anglais et un peu français.', en: 'I am a student. I speak English and a little French.' },
        { who: 'Examinateur', fr: 'Pourquoi voulez-vous aller au Canada ?', en: 'Why do you want to go to Canada?' },
      ],
    },
    {
      type: 'phrases',
      title: 'Building blocks',
      items: [
        { fr: 'Je m’appelle…', en: 'My name is…' },
        { fr: 'Je viens de / du / d’…', en: 'I come from…' },
        { fr: 'J’habite à / au / en…', en: 'I live in…' },
        { fr: 'Je suis étudiant(e) / ingénieur / infirmier(ère).', en: 'I am a student / an engineer / a nurse.' },
        { fr: 'Je parle anglais et un peu français.', en: 'I speak English and a little French.' },
        { fr: 'Comment vous appelez-vous ?', en: 'What is your name? (formal)' },
        { fr: 'Comment tu t’appelles ?', en: 'What is your name? (informal)' },
        { fr: 'Enchanté(e).', en: 'Nice to meet you.' },
      ],
    },
    { type: 'tip', body: 'Practise aloud, standing up, with the model audio. Recording your voice and getting speaking feedback arrives with the speaking labs in a later phase; for now, say each sentence out loud three times before you start the practice below.' },
  ],
  questions: [
    order('Put the words in order: “My name is Amina.”', 'Je m’appelle Amina.', ['Je', 'm’appelle', 'Amina.'], 'Je m’appelle + name.'),
    order('Put the words in order: “I come from Nigeria.”', 'Je viens du Nigeria.', ['Je', 'viens', 'du', 'Nigeria.'], 'Masculine country → du.'),
    order('Put the words in order: “I live in Lagos.”', 'J’habite à Lagos.', ['J’habite', 'à', 'Lagos.'], 'Cities take à.'),
    order('Put the words in order: “I speak English and French.”', 'Je parle anglais et français.', ['Je', 'parle', 'anglais', 'et', 'français.'], 'Languages are lowercase, no article after parler here.'),
    order('Put the words in order: “Hello. My name is Amina.”', 'Bonjour. Je m’appelle Amina.', ['Bonjour.', 'Je', 'm’appelle', 'Amina.'], 'Greeting first, then Je m’appelle + name.'),
    typed('Type the French for “My name is Paul.”', ['je m’appelle paul', 'je m appelle paul'], 'Je m’appelle + name.'),
    mcq('How do you ask “What is your name?” politely?', 'Comment vous appelez-vous ?', ['Comment tu t’appelles ?', 'Qui es-tu ?', 'Où habitez-vous ?'], 'Vous = formal.'),
    mcq('How do you say “I am a student” (a woman)?', 'Je suis étudiante.', ['Je suis un étudiante.', 'J’ai étudiante.', 'Je suis étudiant.'], 'Feminine -e; no article.'),
    mcq('“Pouvez-vous vous présenter ?” means…', 'Can you introduce yourself?', ['Can you help me?', 'Where are you from?', 'How are you?'], 'Se présenter = to introduce oneself.'),
    mcq('Which sentence is correct?', 'J’habite au Canada.', ['J’habite à Canada.', 'J’habite en Canada.', 'Je habite au Canada.'], 'Canada is masculine → au; je → j’ before h.'),
  ],
}
