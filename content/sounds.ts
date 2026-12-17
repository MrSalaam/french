/**
 * Pronunciation drills: sets of words that differ by one sound. The student hears one word and picks which it was.
 * Every word is recorded with the same voice as the rest of the course (see docs/AUDIO.md).
 */
export interface SoundGroup {
  id: string
  title: string
  /** How to make the sound, in plain English. */
  tip: string
  /** Each set is two or three words that differ only in the sound being practised. */
  sets: string[][]
}

export const SOUND_GROUPS: SoundGroup[] = [
  {
    id: 'u-ou',
    title: 'u and ou',
    tip: 'For ou, round your lips and pull your tongue back, as in “you”. For u, keep exactly the same rounded lips but push your tongue forward, as if saying “ee”. English has no u, so the mouth position has to be learned.',
    sets: [['rue', 'roue'], ['tu', 'tout'], ['vu', 'vous'], ['su', 'sous'], ['pur', 'pour'], ['dessus', 'dessous'], ['lu', 'loup']],
  },
  {
    id: 'e-e',
    title: 'é and è',
    tip: 'é is a tight, closed sound with the lips spread, a little like the “ay” in “day” without the glide. è is more open, like the “e” in “bed”. Do not let é turn into “ay-ee”: keep it short and steady.',
    sets: [['les', 'lait'], ['mes', 'mais'], ['ses', 'sait'], ['été', 'était'], ['allé', 'allait']],
  },
  {
    id: 'nasals',
    title: 'Nasal vowels: an, on, in',
    tip: 'Say the vowel through your nose and do not pronounce the n. an is open, with the mouth wide (“ah” through the nose). on is rounded (“oh” through the nose). in is spread (“eh” through the nose). Hold the vowel: the letter n only tells you it is nasal.',
    sets: [['vent', 'vont', 'vin'], ['lent', 'long', 'lin'], ['sans', 'son', 'sain'], ['banc', 'bon', 'bain']],
  },
  {
    id: 's-z',
    title: 's and z between vowels',
    tip: 'A single s between two vowels is voiced, like z: poison, cousin, désert. A double ss stays a hiss: poisson, coussin, dessert. The spelling tells you which sound it is.',
    sets: [['poisson', 'poison'], ['dessert', 'désert'], ['coussin', 'cousin'], ['russe', 'ruse']],
  },
  {
    id: 'ch-j',
    title: 'ch and j',
    tip: 'ch is a “sh” sound, as in “shoe”. j (and g before e or i) is the voiced version, like the “s” in “measure”. Feel your throat vibrate for j and not for ch.',
    sets: [['chou', 'joue'], ['bouche', 'bouge'], ['cher', 'gère'], ['hache', 'âge']],
  },
  {
    id: 'r-l',
    title: 'r and l',
    tip: 'The French r is made at the back of the mouth, with the back of your tongue near your throat, a soft rubbing sound. l is made with the tip of the tongue touching just behind the upper teeth, as in English.',
    sets: [['rue', 'lue'], ['rire', 'lire'], ['rit', 'lit'], ['roue', 'loue']],
  },
]
