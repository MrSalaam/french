export type LessonKind = 'GRAMMAR' | 'VOCABULARY' | 'LISTENING' | 'READING' | 'SPEAKING' | 'WRITING' | 'REVIEW'

export interface LessonSeed {
  slug: string
  title: string
  kind: LessonKind
  objective: string
  minutes?: number
}
export interface ModuleSeed {
  slug: string
  title: string
  objective: string
  /** Empty until the lessons for this module are authored (Phase 2+). The UI shows that honestly. */
  lessons: LessonSeed[]
}
export interface StageSeed {
  code: string
  title: string
  description: string
  modules: ModuleSeed[]
}

const m = (slug: string, title: string, objective: string, lessons: LessonSeed[] = []): ModuleSeed => ({
  slug,
  title,
  objective,
  lessons,
})

export const CURRICULUM: StageSeed[] = [
  {
    code: 'A1.1',
    title: 'Absolute foundations',
    description: 'Sounds, spelling, greetings, numbers and the first verbs. No prior French needed.',
    modules: [
      m('a11-sounds', 'French sounds and the alphabet', 'Read French aloud, spell your name and recognise the main sound patterns.', [
        { slug: 'a11-alphabet', title: 'The alphabet and spelling your name', kind: 'VOCABULARY', objective: 'Say all 26 letters and spell a name or email address.' },
        { slug: 'a11-accents', title: 'Accents and special characters', kind: 'GRAMMAR', objective: 'Recognise é è ê à ù ç ï and know how they change sounds.' },
        { slug: 'a11-vowels', title: 'Core vowel and nasal sounds', kind: 'LISTENING', objective: 'Tell apart u/ou, é/è and the nasal vowels an/on/in.' },
        { slug: 'a11-silent', title: 'Silent letters and liaison', kind: 'LISTENING', objective: 'Know which final letters are usually silent and when liaison happens.' },
      ]),
      m('a11-greetings', 'Greetings and introductions', 'Greet people, introduce yourself and say where you are from.', [
        { slug: 'a11-greet', title: 'Saying hello and goodbye', kind: 'VOCABULARY', objective: 'Use greetings correctly for the time of day and for formal vs informal situations.' },
        { slug: 'a11-pronouns', title: 'Subject pronouns and tu vs vous', kind: 'GRAMMAR', objective: 'Use je, tu, il, elle, on, nous, vous, ils, elles and choose tu or vous.' },
        { slug: 'a11-etre', title: 'The verb être', kind: 'GRAMMAR', objective: 'Conjugate être in the present and use it to say who you are.' },
        { slug: 'a11-nationalities', title: 'Countries, nationalities and languages', kind: 'VOCABULARY', objective: 'Say where you are from and which languages you speak, with correct gender agreement.' },
        { slug: 'a11-introduce', title: 'Introduce yourself aloud', kind: 'SPEAKING', objective: 'Give a 30-second spoken self-introduction.' },
      ]),
      m('a11-numbers', 'Numbers, dates and time', 'Use numbers, dates and times in everyday situations.', [
        { slug: 'a11-numbers-0-20', title: 'Numbers 0–20', kind: 'VOCABULARY', objective: 'Recognise and say numbers 0 to 20, including in phone numbers.' },
        { slug: 'a11-numbers-21-100', title: 'Numbers 21–100', kind: 'VOCABULARY', objective: 'Say numbers up to 100, including 70, 80 and 90.' },
        { slug: 'a11-days-months', title: 'Days, months and dates', kind: 'VOCABULARY', objective: 'Say and understand dates and your birthday.' },
        { slug: 'a11-time', title: 'Telling the time', kind: 'LISTENING', objective: 'Understand and give the time using the 24-hour and 12-hour forms.' },
      ]),
      m('a11-people', 'People, family and the first nouns', 'Name people and things and describe them with correct gender and articles.', [
        { slug: 'a11-gender', title: 'Masculine and feminine nouns', kind: 'GRAMMAR', objective: 'Recognise noun gender patterns and learn nouns with their article.' },
        { slug: 'a11-articles', title: 'Definite and indefinite articles', kind: 'GRAMMAR', objective: 'Use le/la/les and un/une/des correctly.' },
        { slug: 'a11-avoir', title: 'The verb avoir', kind: 'GRAMMAR', objective: 'Conjugate avoir and use it for age, possession and family.' },
        { slug: 'a11-family', title: 'Family and relationships', kind: 'VOCABULARY', objective: 'Talk about your family with possessive adjectives (mon, ma, mes).' },
        { slug: 'a11-review', title: 'Module review: Stage A1.1', kind: 'REVIEW', objective: 'Consolidate Stage A1.1 before the stage examination.' },
      ]),
    ],
  },
  {
    code: 'A1.2',
    title: 'Complete beginner communication',
    description: 'Everyday communication: food, shopping, directions, routines and simple descriptions.',
    modules: [
      m('a12-food', 'Ordering food and drinks', 'Order in a café or restaurant and understand a menu (partitive articles).', [
        { slug: 'a12-food-vocab', title: 'Food, drinks and meals', kind: 'VOCABULARY', objective: 'Name common foods and drinks and the meals of the day (France and Québec).' },
        { slug: 'a12-partitive', title: 'Partitive articles: du, de la, des', kind: 'GRAMMAR', objective: 'Say that you eat or drink some of something, and use de after a negation or quantity.' },
        { slug: 'a12-vouloir-prendre', title: 'Vouloir, prendre and boire', kind: 'GRAMMAR', objective: 'Conjugate three key irregular verbs and make polite requests with je voudrais.' },
        { slug: 'a12-order', title: 'At the café and restaurant', kind: 'LISTENING', objective: 'Understand and take part in an ordering conversation.' },
      ]),
      m('a12-shopping', 'Shopping', 'Ask prices, quantities and sizes; understand demonstrative adjectives.', [
        { slug: 'a12-prices', title: 'Shops, prices and paying', kind: 'VOCABULARY', objective: 'Ask how much something costs, understand prices and say how you will pay.' },
        { slug: 'a12-demonstratives', title: 'This, that, these: ce, cet, cette, ces', kind: 'GRAMMAR', objective: 'Point to things with the correct demonstrative adjective.' },
        { slug: 'a12-clothes-colours', title: 'Clothes and colours', kind: 'VOCABULARY', objective: 'Describe clothes and colours with the right agreement.' },
        { slug: 'a12-quantities', title: 'Quantities and containers', kind: 'GRAMMAR', objective: 'Ask for and give quantities with de.' },
      ]),
      m('a12-directions', 'Asking for directions', 'Ask for and understand directions; use aller and prepositions of place.', [
        { slug: 'a12-places', title: 'Places in town', kind: 'VOCABULARY', objective: 'Name common places in a town and on a street.' },
        { slug: 'a12-aller', title: 'Aller and à + place', kind: 'GRAMMAR', objective: 'Say where you are going, and how, with the correct preposition.' },
        { slug: 'a12-directions', title: 'Giving and following directions', kind: 'GRAMMAR', objective: 'Use prepositions of place and the imperative to give directions.' },
        { slug: 'a12-directions-listening', title: 'Listening: directions', kind: 'LISTENING', objective: 'Follow spoken directions to find a place.' },
      ]),
      m('a12-routine', 'Daily routines', 'Describe a typical day with regular -ER verbs and the near future.', [
        { slug: 'a12-er-verbs', title: 'Regular -ER verbs', kind: 'GRAMMAR', objective: 'Conjugate regular -er verbs in the present, including spelling changes.' },
        { slug: 'a12-routine-vocab', title: 'My daily routine', kind: 'VOCABULARY', objective: 'Describe your day with time expressions and frequency adverbs.' },
        { slug: 'a12-ir-verbs', title: 'Regular -IR verbs', kind: 'GRAMMAR', objective: 'Conjugate verbs like finir and choisir.' },
        { slug: 'a12-irregular', title: 'Faire, venir and pouvoir', kind: 'GRAMMAR', objective: 'Use three common irregular verbs, including weather and sport expressions.' },
        { slug: 'a12-futur-proche', title: 'The near future: aller + infinitive', kind: 'GRAMMAR', objective: 'Talk about plans and what is about to happen.' },
      ]),
      m('a12-describing', 'Likes, dislikes and descriptions', 'Describe people and places; use adjective agreement, negation and questions.', [
        { slug: 'a12-adjectives', title: 'Adjectives: agreement and position', kind: 'GRAMMAR', objective: 'Make adjectives agree and place them correctly.' },
        { slug: 'a12-negation', title: 'Negation: ne… pas, jamais, plus, rien', kind: 'GRAMMAR', objective: 'Say what you do not do, never do, no longer do, or nothing.' },
        { slug: 'a12-questions', title: 'Asking questions', kind: 'GRAMMAR', objective: 'Ask questions with intonation, est-ce que, inversion and question words.' },
        { slug: 'a12-cest-ilya', title: 'C’est, il est and il y a', kind: 'GRAMMAR', objective: 'Choose between c’est and il est, and say what there is.' },
        { slug: 'a12-likes', title: 'Likes, dislikes and describing people', kind: 'VOCABULARY', objective: 'Say what you like and describe a person’s looks and personality.' },
      ]),
      m('a12-functions', 'Everyday functions: help, appointments, invitations, weather', 'Handle real situations: ask for help, make appointments, invite and answer invitations, talk about the weather.', [
        { slug: 'a12-repeat-help', title: 'Asking for help and clarification', kind: 'SPEAKING', objective: 'Ask someone to repeat, speak slowly, spell or explain, and follow classroom instructions.' },
        { slug: 'a12-appointments', title: 'Appointments and phone calls', kind: 'LISTENING', objective: 'Make, confirm and cancel an appointment and handle a simple phone call.' },
        { slug: 'a12-invitations', title: 'Invitations, wishes and congratulations', kind: 'SPEAKING', objective: 'Invite, accept, refuse politely, and use common wishes and congratulations.' },
        { slug: 'a12-weather', title: 'Weather, seasons and holidays', kind: 'VOCABULARY', objective: 'Understand a weather forecast and talk about seasons and holidays.' },
      ]),
      m('a12-more-verbs', 'More essential verbs and pronouns', 'Use the imperative, tonic pronouns, modal verbs and the most common irregular verbs.', [
        { slug: 'a12-imperative', title: 'The imperative', kind: 'GRAMMAR', objective: 'Give instructions and advice with the imperative, including negatives and irregular verbs.' },
        { slug: 'a12-tonic-pronouns', title: 'Tonic pronouns: moi, toi, lui…', kind: 'GRAMMAR', objective: 'Use tonic pronouns after prepositions, for emphasis and in short answers.' },
        { slug: 'a12-devoir-falloir', title: 'Devoir, savoir, falloir and pour + infinitive', kind: 'GRAMMAR', objective: 'Express obligation, ability and necessity.' },
        { slug: 'a12-more-verbs-1', title: 'Dire, lire, écrire, voir, ouvrir, partir, mettre', kind: 'GRAMMAR', objective: 'Conjugate the most frequent irregular verbs of the A1 list.' },
        { slug: 'a12-spelling-verbs', title: 'Spelling-change and pronominal verbs', kind: 'GRAMMAR', objective: 'Conjugate acheter, appeler, payer, préférer and common pronominal verbs.' },
      ]),
      m('a12-lexicon', 'Everyday vocabulary', 'Name jobs, leisure, transport, objects, measures and personal details.', [
        { slug: 'a12-jobs', title: 'Jobs and workplaces', kind: 'VOCABULARY', objective: 'Say what you do and where you work.' },
        { slug: 'a12-leisure', title: 'Leisure and sports', kind: 'VOCABULARY', objective: 'Talk about hobbies, sports and free time, with jouer à / jouer de / faire de.' },
        { slug: 'a12-transport-travel', title: 'Transport, travel and holidays', kind: 'VOCABULARY', objective: 'Buy a ticket, ask about times and talk about a trip.' },
        { slug: 'a12-objects-measures', title: 'Everyday objects, materials and measures', kind: 'VOCABULARY', objective: 'Name personal objects and describe materials, patterns, weights and measures.' },
        { slug: 'a12-people-relations', title: 'Personal details and relationships', kind: 'VOCABULARY', objective: 'Give personal details and talk about friends, colleagues and neighbours.' },
      ]),
      m('a12-nouns-numbers', 'Nouns, numbers and -re verbs', 'Predict noun gender, form plurals, use numbers above 100, ordinals and fractions, and conjugate regular -re verbs.', [
        { slug: 'a12-gender-endings', title: 'Noun gender: endings and exceptions', kind: 'GRAMMAR', objective: 'Predict a noun’s gender from its ending and learn the key exceptions and two-gender pairs.' },
        { slug: 'a12-plurals', title: 'Plurals and nouns for people', kind: 'GRAMMAR', objective: 'Form regular and irregular plurals and the feminine of nouns for people.' },
        { slug: 'a12-numbers-big', title: 'Numbers above 100, years and prices', kind: 'VOCABULARY', objective: 'Say and understand numbers to millions, years and prices, with the cent / mille rules.' },
        { slug: 'a12-ordinals-fractions', title: 'Ordinals, fractions and percentages', kind: 'VOCABULARY', objective: 'Use ordinals, dates, fractions, percentages and approximate quantities.' },
        { slug: 'a12-re-verbs', title: 'Regular -RE verbs', kind: 'GRAMMAR', objective: 'Conjugate attendre, répondre, vendre and similar verbs in the present, past and imperative.' },
        { slug: 'a12-animals', title: 'Animals and their genders', kind: 'VOCABULARY', objective: 'Use male and female animal names and the animals that keep one fixed gender.' },
      ]),
      m('a12-read-write', 'Reading and writing for everyday life', 'Read signs and notices; fill in forms; write a postcard, a message and a friendly email; link ideas with simple connectors.', [
        { slug: 'a12-signs-notices', title: 'Reading signs, notices and ads', kind: 'READING', objective: 'Understand common signs, notices, timetables and short advertisements.' },
        { slug: 'a12-forms', title: 'Filling in a form', kind: 'WRITING', objective: 'Complete a registration or hotel form with your personal details.' },
        { slug: 'a12-postcard-message', title: 'Writing a postcard and a short message', kind: 'WRITING', objective: 'Write a short postcard or message with the correct opening and closing.' },
        { slug: 'a12-friendly-email', title: 'Writing a friendly email', kind: 'WRITING', objective: 'Write a short informal email that invites, thanks or asks for information.' },
        { slug: 'a12-connectors-adverbs', title: 'Connectors and adverbs', kind: 'GRAMMAR', objective: 'Link sentences with et, ou, mais, donc, parce que and use adverbs of intensity, place and time.' },
        { slug: 'a12-review', title: 'Module review: Stage A1.2', kind: 'REVIEW', objective: 'Consolidate Stage A1.2 before the stage examination.' },
      ]),
    ],
  },
  {
    code: 'A2.1',
    title: 'Elementary communication',
    description: 'Talk about the past, travel, health and housing.',
    modules: [
      m('a21-past', 'Past experiences', 'Tell what happened using the passé composé.', [
        { slug: 'a21-pc-avoir', title: 'Passé composé with avoir', kind: 'GRAMMAR', objective: 'Form the passé composé with avoir, including common irregular participles.' },
        { slug: 'a21-pc-etre', title: 'Passé composé with être', kind: 'GRAMMAR', objective: 'Use être for movement verbs and agree the participle with the subject.' },
        { slug: 'a21-pc-neg-adv', title: 'Questions, negation and adverbs in the passé composé', kind: 'GRAMMAR', objective: 'Make the passé composé negative, ask questions in it and place adverbs correctly.' },
        { slug: 'a21-past-time', title: 'Time markers for the past', kind: 'VOCABULARY', objective: 'Place events in time with hier, il y a, pendant, en and dernier.' },
        { slug: 'a21-write-weekend', title: 'Reading and writing about a past weekend', kind: 'WRITING', objective: 'Read a short account of a weekend and write your own.' },
      ]),
      m('a21-travel', 'Travel and transportation', 'Book, buy tickets and handle travel situations.', [
        { slug: 'a21-booking', title: 'Booking a trip and a hotel', kind: 'VOCABULARY', objective: 'Book a room, a ticket or a flight and understand the details.' },
        { slug: 'a21-airport-station', title: 'Airports, stations and announcements', kind: 'LISTENING', objective: 'Understand public announcements and handle common travel problems.' },
        { slug: 'a21-tourist-info', title: 'Reading tourist information', kind: 'READING', objective: 'Find key information in brochures, timetables and tourist-office texts.' },
        { slug: 'a21-travel-email', title: 'Writing to book or ask for information', kind: 'WRITING', objective: 'Write a clear email to book a room or ask for information.' },
      ]),
      m('a21-health', 'Health and appointments', 'Describe symptoms and make an appointment.', [
        { slug: 'a21-body-symptoms', title: 'The body and symptoms', kind: 'VOCABULARY', objective: 'Name parts of the body and describe how you feel.' },
        { slug: 'a21-doctor-pharmacy', title: 'At the doctor’s and the pharmacy', kind: 'LISTENING', objective: 'Follow a medical appointment and understand simple advice and instructions.' },
        { slug: 'a21-reflexive', title: 'Reflexive verbs: present and passé composé', kind: 'GRAMMAR', objective: 'Conjugate reflexive verbs and use them in the passé composé.' },
        { slug: 'a21-health-reading', title: 'Reading health notices and advice', kind: 'READING', objective: 'Understand a medicine leaflet, a clinic notice and health advice.' },
      ]),
      m('a21-housing', 'Housing', 'Describe a home and understand rental ads.', [
        { slug: 'a21-home-vocab', title: 'Rooms, furniture and types of housing', kind: 'VOCABULARY', objective: 'Name rooms and furniture and talk about where you live.' },
        { slug: 'a21-rental-ads', title: 'Reading rental ads', kind: 'READING', objective: 'Understand abbreviations and key details in rental ads.' },
        { slug: 'a21-describe-home', title: 'Describing your home', kind: 'SPEAKING', objective: 'Describe your home and neighbourhood in a short spoken presentation.' },
        { slug: 'a21-landlord-email', title: 'Writing to a landlord', kind: 'WRITING', objective: 'Write a polite, formal message about a rental or a problem.' },
      ]),
      m('a21-questions', 'Asking and answering questions', 'Ask any kind of question, formally or casually, and report questions indirectly.', [
        { slug: 'a21-q-forms', title: 'Yes/no questions: intonation, est-ce que, inversion', kind: 'GRAMMAR', objective: 'Ask yes/no questions three ways and answer negative questions with si.' },
        { slug: 'a21-q-words', title: 'Question words: où, quand, qui, que, quel…', kind: 'GRAMMAR', objective: 'Choose the right question word, including qui / qu’est-ce qui / qu’est-ce que and quoi after a preposition.' },
        { slug: 'a21-q-indirect', title: 'Indirect questions', kind: 'GRAMMAR', objective: 'Report a question with si, ce que, ce qui and question words, with no inversion.' },
        { slug: 'a21-q-listening', title: 'Listening: interviews and surveys', kind: 'LISTENING', objective: 'Identify what a spoken question is asking for after one listen.' },
        { slug: 'a21-q-tags', title: 'Tag questions: n’est-ce pas, non, hein', kind: 'GRAMMAR', objective: 'Ask for agreement with n’est-ce pas and informal tags, and answer negative statements with si.' },
      ]),
      m('a21-verb-structures', 'Useful verb structures', 'Use venir de, être en train de, causative faire, more pronominal verbs, more irregular verbs and exclamations.', [
        { slug: 'a21-recent-past', title: 'Just done, in progress, about to', kind: 'GRAMMAR', objective: 'Use venir de, être en train de and être sur le point de, in the present and the past.' },
        { slug: 'a21-causative', title: 'Faire + infinitive: having things done', kind: 'GRAMMAR', objective: 'Say that someone gets something done, with faire, se faire and laisser + infinitive.' },
        { slug: 'a21-pronominal-more', title: 'Reciprocal and idiomatic pronominal verbs', kind: 'GRAMMAR', objective: 'Use reciprocal, idiomatic and passive-sense pronominal verbs and make the past participle agree correctly.' },
        { slug: 'a21-irregular-more', title: 'Croire, connaître, vivre, suivre, recevoir', kind: 'GRAMMAR', objective: 'Conjugate five more irregular verbs and choose between savoir and connaître.' },
        { slug: 'a21-exclamations', title: 'Exclamations and interjections', kind: 'GRAMMAR', objective: 'Express surprise, admiration and disappointment with quel, que, comme and common interjections.' },
        { slug: 'a21-eindre-verbs', title: 'Peindre, craindre, joindre and their family', kind: 'GRAMMAR', objective: 'Conjugate verbs in -eindre, -aindre and -oindre, including éteindre, atteindre, rejoindre and se plaindre.' },
      ]),
      m('a21-pronouns', 'Object pronouns', 'Use direct and indirect object pronouns, y and en.', [
        { slug: 'a21-cod', title: 'Direct object pronouns', kind: 'GRAMMAR', objective: 'Replace a direct object with me, te, le, la, l’, nous, vous, les.' },
        { slug: 'a21-coi', title: 'Indirect object pronouns', kind: 'GRAMMAR', objective: 'Replace an indirect object with me, te, lui, nous, vous, leur.' },
        { slug: 'a21-y-en', title: 'The pronouns y and en', kind: 'GRAMMAR', objective: 'Replace a place or a quantity with y and en.' },
        { slug: 'a21-pronoun-position', title: 'Where pronouns go', kind: 'GRAMMAR', objective: 'Place pronouns correctly in simple tenses, the passé composé, negatives, infinitives and the imperative.' },
        { slug: 'a21-review', title: 'Module review: Stage A2.1', kind: 'REVIEW', objective: 'Consolidate Stage A2.1 before the stage exam.' },
      ]),
    ],
  },
  {
    code: 'A2.2',
    title: 'Independent everyday communication',
    description: 'Handle everyday situations independently; compare, plan and express preferences.',
    modules: [
      m('a22-imparfait', 'Imparfait and storytelling', 'Describe past situations and contrast imparfait with passé composé.', [
        { slug: 'a22-imparfait-form', title: 'The imparfait: forms and uses', kind: 'GRAMMAR', objective: 'Form the imparfait and use it for description, habits and background.' },
        { slug: 'a22-pc-vs-imparfait', title: 'Passé composé or imparfait?', kind: 'GRAMMAR', objective: 'Choose the right past tense and combine both in a short story.' },
        { slug: 'a22-memories-biography', title: 'Memories and life stories', kind: 'SPEAKING', objective: 'Talk about your childhood and tell someone’s life story.' },
        { slug: 'a22-anecdote-reading', title: 'Reading an anecdote', kind: 'READING', objective: 'Follow the sequence of events and the background in a short narrative.' },
        { slug: 'a22-write-anecdote', title: 'Writing an anecdote', kind: 'WRITING', objective: 'Write a short story or biography using both past tenses.' },
      ]),
      m('a22-future', 'Plans and the future', 'Make plans using the futur simple.', [
        { slug: 'a22-futur-simple', title: 'The futur simple', kind: 'GRAMMAR', objective: 'Form the futur simple, including common irregular stems.' },
        { slug: 'a22-plans-predictions', title: 'Plans, predictions and promises', kind: 'SPEAKING', objective: 'Talk about the future with the near future, the futur simple and si + présent.' },
        { slug: 'a22-conditional-intro', title: 'The conditional: politeness, wishes and advice', kind: 'GRAMMAR', objective: 'Form the present conditional and use it for polite requests, wishes and advice.' },
        { slug: 'a22-forecast-listening', title: 'Listening: forecasts and announcements about the future', kind: 'LISTENING', objective: 'Understand plans, forecasts and schedules in short recordings.' },
      ]),
      m('a22-work-study', 'Work and education', 'Talk about jobs, studies and daily work life.', [
        { slug: 'a22-work-vocab', title: 'Work, careers and the CV', kind: 'VOCABULARY', objective: 'Talk about your experience, skills and working conditions.' },
        { slug: 'a22-education', title: 'Studies and education', kind: 'VOCABULARY', objective: 'Describe your studies, diplomas and the school system.' },
        { slug: 'a22-job-ad-reading', title: 'Reading job ads', kind: 'READING', objective: 'Find requirements, conditions and deadlines in a job ad.' },
        { slug: 'a22-application', title: 'Writing a short application', kind: 'WRITING', objective: 'Write a short, formal application email.' },
        { slug: 'a22-interview', title: 'The job interview', kind: 'LISTENING', objective: 'Understand typical interview questions and give clear answers.' },
      ]),
      m('a22-comparing', 'Comparing and opinions', 'Compare things and people, give your opinion and justify it.', [
        { slug: 'a22-comparatives', title: 'Comparatives and superlatives', kind: 'GRAMMAR', objective: 'Compare with plus, moins, aussi; use meilleur and mieux; form superlatives.' },
        { slug: 'a22-opinions', title: 'Giving and justifying an opinion', kind: 'SPEAKING', objective: 'Say what you think, agree or disagree, and give reasons.' },
        { slug: 'a22-adverbs-ment', title: 'Adverbs in -ment and their position', kind: 'GRAMMAR', objective: 'Form adverbs and place them correctly.' },
        { slug: 'a22-culture-leisure', title: 'Culture, arts and traditions', kind: 'VOCABULARY', objective: 'Talk about films, music, books, shows and traditions.' },
        { slug: 'a22-environment-tech', title: 'Environment and technology', kind: 'VOCABULARY', objective: 'Talk about nature, ecology, the internet and everyday technology.' },
      ]),
      m('a22-prepositions', 'Prepositions', 'Use the right preposition for places, countries, time and common verbs.', [
        { slug: 'a22-prep-place', title: 'Places, countries and cities', kind: 'GRAMMAR', objective: 'Say in/to/from a city, country or province, and describe positions with dans, sur, chez, entre…' },
        { slug: 'a22-prep-time', title: 'Prepositions of time', kind: 'GRAMMAR', objective: 'Choose between dans / en, pendant / depuis / il y a / pour, and use jusqu’à, vers, de… à…' },
        { slug: 'a22-prep-verbs', title: 'Verbs and their prepositions', kind: 'GRAMMAR', objective: 'Use à, de or no preposition after common verbs, before nouns and infinitives.' },
        { slug: 'a22-prep-reading', title: 'Reading: an itinerary email', kind: 'READING', objective: 'Understand prepositions of place, time and manner in a real message.' },
      ]),
      m('a22-services', 'Services and linking ideas', 'Handle services and problems; use qui/que/où and connect ideas with cause and consequence.', [
        { slug: 'a22-relatives', title: 'Relative pronouns: qui, que, où', kind: 'GRAMMAR', objective: 'Join sentences with qui, que and où.' },
        { slug: 'a22-cause-consequence', title: 'Cause, consequence and purpose', kind: 'GRAMMAR', objective: 'Explain why with parce que, à cause de, grâce à; link results with donc and alors; give a purpose with pour.' },
        { slug: 'a22-services-listening', title: 'Banks, post offices and public services', kind: 'LISTENING', objective: 'Understand and handle simple transactions and procedures.' },
        { slug: 'a22-complaint', title: 'Writing a polite complaint or request', kind: 'WRITING', objective: 'Write a clear, polite message to ask for a solution.' },
        { slug: 'a22-review', title: 'Module review: Stage A2.2', kind: 'REVIEW', objective: 'Consolidate Stage A2.2 before the stage exam.' },
      ]),
    ],
  },
  {
    code: 'B1',
    title: 'Intermediate French',
    description: 'Explain opinions, narrate experiences and communicate in professional settings.',
    modules: [
      m('b1-narration', 'Narrating events', 'Tell a story with passé composé, imparfait and plus-que-parfait.', [
        { slug: 'b1-plus-que-parfait', title: 'The plus-que-parfait', kind: 'GRAMMAR', objective: 'Express an action that happened before another past action.' },
        { slug: 'b1-past-agreement', title: 'Agreement of the past participle', kind: 'GRAMMAR', objective: 'Agree the participle with être, with a preceding direct object and in pronominal verbs.' },
        { slug: 'b1-narrative-sequence', title: 'Sequencing a story', kind: 'GRAMMAR', objective: 'Order events precisely with après avoir, avant de, dès que, la veille, le lendemain.' },
        { slug: 'b1-news-story-reading', title: 'Reading a news story', kind: 'READING', objective: 'Follow a news report and identify what happened, when, and why.' },
        { slug: 'b1-write-narrative', title: 'Writing a narrative', kind: 'WRITING', objective: 'Write a structured account of an event using all three past tenses.' },
      ]),
      m('b1-opinions', 'Opinions and arguments', 'Give reasons, advantages and disadvantages; use the subjunctive.', [
        { slug: 'b1-subjunctive-form', title: 'The subjunctive: forms', kind: 'GRAMMAR', objective: 'Form the present subjunctive of regular and irregular verbs.' },
        { slug: 'b1-subjunctive-uses', title: 'The subjunctive: when to use it', kind: 'GRAMMAR', objective: 'Use the subjunctive after necessity, wish, emotion and common conjunctions.' },
        { slug: 'b1-opinion-nuance', title: 'Nuancing an opinion: certainty and doubt', kind: 'GRAMMAR', objective: 'Choose indicative or subjunctive to express certainty, probability and doubt.' },
        { slug: 'b1-pros-cons', title: 'Advantages and disadvantages', kind: 'SPEAKING', objective: 'Present both sides of a question and give your conclusion.' },
        { slug: 'b1-listening-debate', title: 'Listening: opinions and debates', kind: 'LISTENING', objective: 'Identify speakers’ opinions, arguments and attitudes.' },
      ]),
      m('b1-work', 'Professional communication', 'Write and speak in workplace situations; talk about hypotheses and regrets.', [
        { slug: 'b1-formal-register', title: 'Registers: informal, standard and formal', kind: 'VOCABULARY', objective: 'Recognise and choose the right register for the situation.' },
        { slug: 'b1-formal-letter', title: 'Writing a formal letter or email', kind: 'WRITING', objective: 'Write a formal letter that requests, complains or explains.' },
        { slug: 'b1-workplace-listening', title: 'Listening: meetings and phone messages', kind: 'LISTENING', objective: 'Understand workplace dialogues, voicemails and instructions.' },
        { slug: 'b1-workplace-reading', title: 'Reading workplace documents', kind: 'READING', objective: 'Understand a memo, a policy and a work schedule.' },
        { slug: 'b1-hypotheses', title: 'Hypotheses and regrets', kind: 'GRAMMAR', objective: 'Use si + imparfait / plus-que-parfait with the conditional and the past conditional.' },
      ]),
      m('b1-society', 'Society, media and technology', 'Discuss news, technology and social issues; use the passive and reported speech.', [
        { slug: 'b1-passive', title: 'The passive voice', kind: 'GRAMMAR', objective: 'Form and use the passive in several tenses, and know its alternatives.' },
        { slug: 'b1-reported-speech', title: 'Reported speech', kind: 'GRAMMAR', objective: 'Report statements, questions and orders in the present and the past.' },
        { slug: 'b1-media-news', title: 'Media and the news', kind: 'VOCABULARY', objective: 'Talk about newspapers, television, the internet and the news.' },
        { slug: 'b1-article-reading', title: 'Reading an opinion article', kind: 'READING', objective: 'Identify the thesis, arguments and examples of an article.' },
        { slug: 'b1-social-issues', title: 'Social issues for the TCF', kind: 'VOCABULARY', objective: 'Talk about immigration, work, housing, health, education and inequality.' },
      ]),
      m('b1-advice', 'Advice, relationships and complex sentences', 'Give advice, reproach and warn; build complex sentences; write an argumentative text.', [
        { slug: 'b1-relatives-dont', title: 'Dont, lequel and ce qui / ce que', kind: 'GRAMMAR', objective: 'Use dont, prepositions with lequel, and ce qui / ce que / ce dont.' },
        { slug: 'b1-pronouns-advanced', title: 'Double pronouns and indefinites', kind: 'GRAMMAR', objective: 'Combine pronouns and use chacun, plusieurs, certains, tout.' },
        { slug: 'b1-connectors', title: 'Opposition, concession and logical connectors', kind: 'GRAMMAR', objective: 'Link ideas with cependant, bien que, malgré, alors que, par conséquent.' },
        { slug: 'b1-advice-relationships', title: 'Advice, reproaches and relationships', kind: 'SPEAKING', objective: 'Give advice, make a reproach, warn, promise and talk about relationships.' },
        { slug: 'b1-write-argument', title: 'Writing an argumentative text', kind: 'WRITING', objective: 'Structure and write an argumentative text with introduction, arguments and conclusion.' },
        { slug: 'b1-review', title: 'Module review: Stage B1', kind: 'REVIEW', objective: 'Consolidate Stage B1 before the stage exam.' },
      ]),
    ],
  },
  {
    code: 'B2',
    title: 'Upper-intermediate and TCF preparation',
    description: 'Argue, analyse and understand authentic French at the level required for NCLC 7.',
    modules: [
      m('b2-argument', 'Structured argumentation', 'Defend an opinion with logical connectors and counter-arguments.'),
      m('b2-complex', 'Complex sentences', 'Use advanced subjunctive, complex relatives and pronoun combinations.'),
      m('b2-registers', 'Registers and formal writing', 'Adapt register; write formal letters and persuasive texts.'),
      m('b2-authentic', 'Authentic media comprehension', 'Understand news, interviews and implied meaning.'),
      m('b2-tcf', 'TCF Canada task training', 'Practise each TCF task type under exam conditions.'),
    ],
  },
]
