import { mcq, order, typed, type LessonContentSeed } from '../types'

export const alphabet: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Why start here', body: 'You will constantly need to spell your name, an email address or a street name — on the phone, at an office, in an exam. French uses the same 26 letters as English, but they are NAMED differently. Learn the names, and the letters that cause trouble: E, G, H, I, J, R, U, W, Y.' },
    {
      type: 'table',
      title: 'Letter names (approximate English guide)',
      head: ['Letter', 'Name', 'Sounds roughly like'],
      rows: [
        ['A a', 'a', 'ah'], ['B b', 'bé', 'bay'], ['C c', 'cé', 'say'], ['D d', 'dé', 'day'], ['E e', 'e', 'uh'], ['F f', 'effe', 'eff'],
        ['G g', 'gé', 'zhay'], ['H h', 'hache', 'ahsh'], ['I i', 'i', 'ee'], ['J j', 'ji', 'zhee'], ['K k', 'ka', 'kah'], ['L l', 'elle', 'el'],
        ['M m', 'emme', 'em'], ['N n', 'enne', 'en'], ['O o', 'o', 'oh'], ['P p', 'pé', 'pay'], ['Q q', 'ku', 'kü'], ['R r', 'erre', 'air'],
        ['S s', 'esse', 'ess'], ['T t', 'té', 'tay'], ['U u', 'u', 'ü'], ['V v', 'vé', 'vay'], ['W w', 'double vé', 'doo-bluh vay'],
        ['X x', 'iks', 'eeks'], ['Y y', 'i grec', 'ee grek'], ['Z z', 'zède', 'zed'],
      ],
    },
    {
      type: 'phrases',
      title: 'Spelling words aloud',
      items: [
        { fr: 'Comment ça s’écrit ?', en: 'How is that spelled?' },
        { fr: 'Ça s’écrit M-A-R-I-E.', en: 'It is spelled M-A-R-I-E.' },
        { fr: 'Pouvez-vous épeler votre nom ?', en: 'Can you spell your name?' },
        { fr: 'Je m’appelle Ada, A-D-A.', en: 'My name is Ada, A-D-A.' },
      ],
    },
    {
      type: 'phrases',
      title: 'Symbols in email addresses',
      items: [
        { fr: 'arobase', en: '@ (at)' },
        { fr: 'point', en: '. (dot)' },
        { fr: 'tiret', en: '- (hyphen)' },
        { fr: 'tiret bas', en: '_ (underscore)' },
      ],
    },
    { type: 'tip', body: 'The letter H is never pronounced at the start of a French word (hôtel sounds like “ôtel”), but you still say its name “hache” when spelling.' },
  ],
  questions: [
    mcq('Which letter is called “zède”?', 'Z', ['W', 'X', 'Y'], 'Z is called zède in French.'),
    mcq('How do you say the letter W in French?', 'double vé', ['double u', 'vé', 'dé'], 'W is “double vé” — literally “double V”.'),
    mcq('How do you say the letter Y?', 'i grec', ['igrec-i', 'y', 'ou'], 'Y is “i grec” (Greek i).'),
    mcq('What does “arobase” mean in an email address?', '@', ['.', '-', '_'], '“Arobase” is the @ sign; “point” is the dot.'),
    mcq('What is the French word for “dot” in an email address?', 'point', ['tiret', 'arobase', 'virgule'], '“Point” is the dot. “Tiret” is a hyphen.'),
    mcq('“Comment ça s’écrit ?” means…', 'How is that spelled?', ['How are you?', 'Where is it?', 'What is your name?'], 'Écrire means “to write”; ça s’écrit literally “it writes itself”.'),
    mcq('Someone says “Ça s’écrit M-A-R-I-E.” Which name is that?', 'Marie', ['Maria', 'Mario', 'Marc'], 'Spell it letter by letter: M, A, R, I, E.'),
    mcq('Which letter is NOT pronounced at the start of the French word “hôtel”?', 'H', ['O', 'T', 'L'], 'French H is silent at the start of words.'),
    typed('Type the French for the symbol “-” (hyphen) in an email address.', 'tiret', '“Tiret” is a hyphen/dash; “tiret bas” is the underscore.'),
    order('Put the words in order: “How is that spelled?”', 'Comment ça s’écrit ?', ['Comment', 'ça', 's’écrit', '?'], 'The question word comes first: Comment ça s’écrit ?'),
  ],
}

export const accents: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'French uses accents on letters. They are not decoration: they change the SOUND of a letter and sometimes the MEANING of a word. Omitting them is a spelling mistake, just like leaving out a letter. On an English keyboard you can type them with the accent keys shown under each typed answer.' },
    {
      type: 'table',
      title: 'The accents',
      head: ['Mark', 'Name', 'Effect', 'Example'],
      rows: [
        ['é', 'accent aigu', 'closed “ay” sound', 'étudiant'],
        ['è, ê', 'accent grave / circonflexe', 'open “eh” sound', 'père, fête'],
        ['à, ù', 'accent grave', 'does not change the sound; separates words', 'à (to) / a (has); où (where) / ou (or)'],
        ['â, î, ô, û', 'accent circonflexe', 'often shows a lost “s” from older French', 'forêt (forest)'],
        ['ç', 'cédille', 'c is pronounced “s” before a, o, u', 'français, garçon'],
        ['ë, ï', 'tréma', 'the vowel is pronounced separately', 'Noël, naïf'],
      ],
    },
    {
      type: 'phrases',
      title: 'Words where the accent changes the meaning',
      items: [
        { fr: 'Il a un frère.', en: 'He has a brother. (a = has)' },
        { fr: 'Il habite à Paris.', en: 'He lives in Paris. (à = in/at)' },
        { fr: 'Tu veux du thé ou du café ?', en: 'Do you want tea or coffee? (ou = or)' },
        { fr: 'Où est la gare ?', en: 'Where is the station? (où = where)' },
      ],
    },
    { type: 'mistake', wrong: 'ecole, francais', right: 'école, français', why: 'Missing accents count as spelling errors in the TCF writing task.' },
  ],
  questions: [
    typed('Add the missing accent: ecole', 'école', 'É (accent aigu) starts école.'),
    typed('Add the missing accents: tres', 'très', 'très (very) takes an accent grave.'),
    typed('Add the missing accents: etudiant', 'étudiant', 'étudiant starts with é.'),
    typed('Add the missing accent: francais', 'français', 'The cédille makes c sound like “s” before a.'),
    mcq('Which letter makes c sound like “s” before a, o or u?', 'ç', ['é', 'è', 'ï'], 'The cédille (ç) softens the c.'),
    mcq('“Où est la gare ?” means…', 'Where is the station?', ['Or is the station?', 'Who is the station?', 'The station is here.'], 'où (with accent) means “where”.'),
    mcq('Choose the correct word: “Il ___ un frère.”', 'a', ['à', 'as', 'ah'], 'a (no accent) is the verb avoir: he has.'),
    mcq('Choose the correct word: “Elle habite ___ Lyon.”', 'à', ['a', 'as', 'ah'], 'à is the preposition “in/at”.'),
    mcq('What is the name of the mark on é?', 'accent aigu', ['accent grave', 'cédille', 'tréma'], 'é = accent aigu; è = accent grave.'),
    mcq('Which pair shows a vowel pronounced separately (tréma)?', 'Noël, naïf', ['père, mère', 'français, garçon', 'à, où'], 'The tréma (ë, ï) marks a separate vowel sound.'),
  ],
}

export const vowels: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Three families of sounds trip up English speakers: the French U, the difference between U and OU, and the nasal vowels. Listen first, repeat aloud second. Use the speaker button on each word and exaggerate the mouth shape.' },
    {
      type: 'phrases',
      title: 'U (“ü”) vs OU (“oo”)',
      items: [
        { fr: 'rue', en: 'street — lips rounded, tongue forward (say “ee” with rounded lips)' },
        { fr: 'roue', en: 'wheel — like English “oo”' },
        { fr: 'dessus', en: 'above' },
        { fr: 'dessous', en: 'below' },
      ],
    },
    {
      type: 'phrases',
      title: 'Nasal vowels: air goes through the nose; the final n/m is NOT pronounced separately',
      items: [
        { fr: 'bon', en: 'good — on sound' },
        { fr: 'banc', en: 'bench — an/en sound' },
        { fr: 'vin', en: 'wine — in/ain sound' },
        { fr: 'pain', en: 'bread — in/ain sound' },
      ],
    },
    { type: 'tip', body: 'If you can pronounce the “n” of bon with your tongue touching the roof of your mouth, it is not a nasal vowel yet. Keep the tongue down and let the sound resonate in the nose.' },
    { type: 'text', body: 'Note: the audio is a synthetic French voice, which is a good guide but not a perfect one. Compare it with real speech from French radio or video whenever you can.' },
  ],
  questions: [
    mcq('Listen. Which word do you hear?', 'rue', ['roue', 'rit', 'ru'], 'rue has the French U sound.', { audio: 'rue' }),
    mcq('Listen. Which word do you hear?', 'roue', ['rue', 'rouge', 'rond'], 'roue has the OU sound (like “oo”).', { audio: 'roue' }),
    mcq('Listen. Which word do you hear?', 'dessous', ['dessus', 'dessin', 'dessert'], 'dessous (below) has OU; dessus (above) has U.', { audio: 'dessous' }),
    mcq('Listen. Which word do you hear?', 'bon', ['banc', 'bain', 'beau'], 'bon has the nasal “on” sound.', { audio: 'bon' }),
    mcq('Listen. Which word do you hear?', 'banc', ['bon', 'bain', 'beau'], 'banc has the nasal “an” sound.', { audio: 'banc' }),
    mcq('Listen. Which word do you hear?', 'vin', ['vont', 'vent', 'vain'], 'vin has the nasal “in” sound.', { audio: 'vin' }),
    mcq('Which letters together make a nasal vowel in the word “bon”?', 'on', ['bo', 'bn', 'oo'], 'The vowel + n makes one nasal vowel; the n is not pronounced separately.'),
    mcq('The French “u” sound is made with…', 'rounded lips and the tongue forward', ['open lips and the tongue back', 'lips closed', 'a long “oo” sound'], 'Say “ee” and round your lips — that is French u.'),
    mcq('Which pair differs ONLY by u vs ou?', 'rue / roue', ['bon / banc', 'vin / vent', 'pain / pont'], 'rue (street) and roue (wheel) differ by u / ou.'),
    mcq('In “pain”, the “n” is…', 'not pronounced as a separate consonant', ['pronounced strongly', 'dropped, leaving a plain "pa" sound', 'pronounced like “ng”'], 'The n only marks that the vowel is nasal.'),
  ],
}

export const silent: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Most final consonants are silent', body: 'In French, the last consonant of a word is usually NOT pronounced: petit (“puh-tee”), grand, vous, Paris, trop. Exceptions are often found in the letters of the word “CaReFuL” — c, r, f, l: sac, bonjour, chef, sel. This is a tendency, not an absolute rule, so learn each new word with its audio.' },
    {
      type: 'phrases',
      title: 'Silent vs pronounced endings',
      items: [
        { fr: 'petit', en: 'small — the t is silent' },
        { fr: 'vous', en: 'you — the s is silent' },
        { fr: 'sac', en: 'bag — the c is pronounced' },
        { fr: 'bonjour', en: 'hello — the r is pronounced' },
      ],
    },
    { type: 'text', title: 'Liaison: a hidden consonant appears', body: 'When a word ending in a normally silent consonant is followed by a word starting with a vowel, the consonant is often pronounced and joins the next word. s and x sound like z; d sounds like t. Liaison is obligatory after articles and pronouns such as les, des, vous, nous, ils.' },
    {
      type: 'phrases',
      items: [
        { fr: 'vous avez', en: 'you have — vou-z-avez' },
        { fr: 'les amis', en: 'the friends — lé-z-ami' },
        { fr: 'un ami', en: 'a friend — u-n-ami' },
        { fr: 'ils ont', en: 'they have — il-z-ont' },
      ],
    },
    { type: 'text', title: 'Elision: dropping a vowel', body: 'Short words ending in a vowel (je, le, la, ce, de, ne, me, te, se) lose it before a word that begins with a vowel or a silent h, and are joined with an apostrophe: l’ami, j’aime, c’est, d’accord, l’hôtel.' },
    { type: 'mistake', wrong: 'je aime', right: 'j’aime', why: 'je becomes j’ before a vowel or silent h.' },
  ],
  questions: [
    mcq('In “petit”, the final “t” is…', 'silent', ['pronounced like t', 'pronounced like d', 'pronounced like s'], 'Most final consonants are silent.'),
    mcq('In “sac” (bag) the final “c” is…', 'pronounced', ['silent', 'pronounced like s', 'pronounced like z'], 'c is one of the “CaReFuL” letters that are often pronounced.'),
    mcq('In “les amis”, the “s” of “les” sounds like…', 'z', ['s', 't', 'it is silent'], 'This is a liaison: lé-z-ami.'),
    mcq('In “vous avez”, the liaison consonant sounds like…', 'z', ['s', 'v', 'k'], 'vous + avez → vou-z-avez.'),
    mcq('Which is the correct elision of “le ami”?', 'l’ami', ['le ami', 'la ami', 'l ami'], 'le becomes l’ before a vowel.'),
    mcq('Which is the correct form of “ce est”?', 'c’est', ['ce est', 'ce’st', 'cet'], 'ce + est → c’est.'),
    typed('Write correctly with elision: je habite', 'j’habite', 'je → j’ before a silent h (habiter).'),
    typed('Write correctly with elision: le hôtel', 'l’hôtel', 'le → l’ before a silent h.'),
    typed('Write correctly with elision: je aime', 'j’aime', 'je → j’ before a vowel.'),
    mcq('Which word usually has a PRONOUNCED final consonant?', 'bonjour', ['petit', 'vous', 'grand'], 'r is one of the “CaReFuL” letters.'),
  ],
}
