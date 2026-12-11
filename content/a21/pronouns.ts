import { mcq, order, typed, type LessonContentSeed } from '../types'

export const cod: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'A direct object answers “what?” or “whom?” right after the verb (no preposition): Je vois Marie. Je mange la pomme. To avoid repeating a noun, replace it with a DIRECT OBJECT PRONOUN, which goes BEFORE the verb.' },
    {
      type: 'table',
      head: ['Pronoun', 'Replaces', 'Example'],
      rows: [
        ['me / m’', 'me', 'Il me regarde.'], ['te / t’', 'you (tu)', 'Je te vois.'], ['le / l’', 'him, it (masc.)', 'Je le connais. J’aime ce film : je l’adore.'],
        ['la / l’', 'her, it (fem.)', 'Je la vois. Tu l’aimes ?'], ['nous', 'us', 'Elle nous invite.'], ['vous', 'you (vous)', 'Je vous entends.'], ['les', 'them', 'Je les achète.'],
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Tu connais Paul ? — Oui, je le connais.', en: 'Do you know Paul? — Yes, I know him.' },
        { fr: 'Tu prends la voiture ? — Oui, je la prends.', en: 'Are you taking the car? — Yes, I am taking it.' },
        { fr: 'Elle regarde les photos. → Elle les regarde.', en: 'She looks at the photos. → She looks at them.' },
        { fr: 'Je l’ai vu hier.', en: 'I saw him/it yesterday.' },
      ],
    },
    { type: 'tip', body: 'Le / la become l’ before a vowel or silent h: Je l’aime, Je l’habite. In the passé composé the pronoun goes before the AUXILIARY: Je l’ai vu, not J’ai le vu. (Agreement with a preceding direct object is a B1 point.)' },
    { type: 'mistake', wrong: 'Je vois la.', right: 'Je la vois.', why: 'The pronoun goes before the verb, not after it.' },
  ],
  questions: [
    mcq('Tu connais Paul ? — Oui, je ___ connais.', 'le', ['la', 'les', 'lui'], 'Paul = masculine direct object.'),
    mcq('Tu prends la voiture ? — Oui, je ___ prends.', 'la', ['le', 'les', 'l’'], 'voiture is feminine.'),
    mcq('Elle regarde les photos. → Elle ___ regarde.', 'les', ['le', 'la', 'leur'], 'plural → les.'),
    mcq('J’aime ce film : je ___ adore.', 'l’', ['le', 'la', 'les'], 'before a vowel: l’.'),
    mcq('Il ___ regarde. (me)', 'me', ['moi', 'je', 'm’ai'], 'object pronoun me.'),
    mcq('Je ___ entends. (you, vous)', 'vous', ['te', 'tu', 'vos'], 'vous = vous.'),
    mcq('Elle ___ invite. (us)', 'nous', ['on', 'vous', 'les'], 'nous = nous.'),
    mcq('Hier, j’ai vu Marie. → Hier, je ___ ai vue.', 'l’', ['la', 'le', 'lui'], 'l’ before the auxiliary.'),
    mcq('Which is correct?', 'Je la vois.', ['Je vois la.', 'La je vois.', 'Je vois elle.'], 'pronoun before the verb.'),
    mcq('Which sentence uses a direct object pronoun?', 'Je les achète.', ['Je leur parle.', 'J’y vais.', 'J’en veux.'], 'les = direct object.'),
    typed('Replace the noun: Je mange la pomme. → Je ___ mange.', 'la', 'pomme is feminine.'),
    typed('Replace the noun: Nous voyons les enfants. → Nous ___ voyons.', 'les', 'plural.'),
    order('Put the words in order: “I know him.”', 'Je le connais.', ['Je', 'le', 'connais.'], 'pronoun before the verb.'),
  ],
}

export const coi: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'An indirect object is introduced by À: parler à Marie, donner un livre à Paul, téléphoner à ma mère. The indirect object pronouns replace “à + person” (people only) and also go BEFORE the verb.' },
    {
      type: 'table',
      head: ['Pronoun', 'Replaces', 'Example'],
      rows: [
        ['me / m’', 'to me', 'Il me parle.'], ['te / t’', 'to you (tu)', 'Je te donne le livre.'], ['lui', 'to him / to her', 'Je lui téléphone.'],
        ['nous', 'to us', 'Elle nous répond.'], ['vous', 'to you (vous)', 'Je vous écris.'], ['leur', 'to them', 'Je leur dis la vérité.'],
      ],
    },
    {
      type: 'phrases',
      title: 'Common verbs that take à + person',
      items: [
        { fr: 'parler à', en: 'to speak to' }, { fr: 'téléphoner à', en: 'to phone' }, { fr: 'donner à', en: 'to give to' }, { fr: 'dire à', en: 'to say to' },
        { fr: 'répondre à', en: 'to answer' }, { fr: 'demander à', en: 'to ask' }, { fr: 'écrire à', en: 'to write to' }, { fr: 'offrir à', en: 'to give (a gift) to' },
      ],
    },
    {
      type: 'phrases',
      items: [
        { fr: 'Tu parles à Marie ? — Oui, je lui parle.', en: 'Are you talking to Marie? — Yes, I am talking to her.' },
        { fr: 'Elle téléphone à ses parents. → Elle leur téléphone.', en: 'She phones her parents. → She phones them.' },
        { fr: 'Je ne lui ai pas répondu.', en: 'I did not answer him/her.' },
      ],
    },
    { type: 'mistake', wrong: 'Je lui regarde.', right: 'Je le regarde.', why: 'regarder takes a direct object (no à), so use le/la, not lui.' },
    { type: 'tip', body: 'Lui is both “to him” and “to her” — the context tells you which. A thing introduced by à is usually replaced by y, not lui (next lessons).' },
  ],
  questions: [
    mcq('Tu parles à Marie ? — Oui, je ___ parle.', 'lui', ['la', 'leur', 'elle'], 'parler à → lui.'),
    mcq('Elle téléphone à ses parents. → Elle ___ téléphone.', 'leur', ['les', 'lui', 'eux'], 'plural indirect → leur.'),
    mcq('Je donne le livre à Paul. → Je ___ donne le livre.', 'lui', ['le', 'leur', 'l’'], 'à Paul → lui.'),
    mcq('Il ___ répond. (to us)', 'nous', ['on', 'leur', 'lui'], 'nous.'),
    mcq('Je ___ écris. (to you, vous)', 'vous', ['te', 'leur', 'vos'], 'vous.'),
    mcq('Elle ___ dit la vérité. (to me)', 'me', ['moi', 'je', 'm’a'], 'me.'),
    mcq('Which verb takes an INDIRECT object?', 'téléphoner', ['regarder', 'voir', 'aimer'], 'téléphoner à.'),
    mcq('Which verb takes a DIRECT object?', 'regarder', ['parler', 'répondre', 'demander à'], 'regarder + someone: direct.'),
    mcq('Which sentence correctly says “I phoned him”?', 'Je lui ai téléphoné.', ['Je l’ai téléphoné.', 'Je la ai téléphoné.', 'Je lui téléphoné ai.'], 'téléphoner à → lui.'),
    mcq('Which sentence correctly says “I did not answer them”?', 'Je ne leur ai pas répondu.', ['Je ne les ai pas répondu.', 'Je ne ai leur pas répondu.', 'Je ne leur pas ai répondu.'], 'ne + pronoun + auxiliary + pas.'),
    typed('Replace: Je parle à Marie et à Paul. → Je ___ parle.', 'leur', 'plural → leur.'),
    typed('Replace: Tu écris à ta mère ? → Tu ___ écris ?', 'lui', 'singular → lui.'),
    order('Put the words in order: “I am talking to him.”', 'Je lui parle.', ['Je', 'lui', 'parle.'], 'pronoun before the verb.'),
  ],
}

export const yEn: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'Y and EN are small but powerful pronouns. Y replaces À + place or thing; EN replaces DE + noun, a partitive, or a noun counted by a number or quantity.' },
    {
      type: 'table',
      head: ['Pronoun', 'Replaces', 'Examples'],
      rows: [
        ['y', 'à / dans / sur / chez + place', 'Tu vas au marché ? — Oui, j’y vais.'], ['y', 'à + thing', 'Tu penses à ton examen ? — Oui, j’y pense.'],
        ['en', 'du / de la / des + noun (some)', 'Tu veux du café ? — Oui, j’en veux.'], ['en', 'a quantity (number, beaucoup…)', 'Tu as des frères ? — J’en ai deux.'],
        ['en', 'de + place (from there)', 'Tu viens de la gare ? — Oui, j’en viens.'],
      ],
    },
    { type: 'text', title: 'Keep the number or quantity', body: 'With EN, the number or quantity stays after the verb: J’en ai deux. Il en mange beaucoup. In the negative, the partitive disappears: Tu veux du pain ? — Non, je n’en veux pas.' },
    { type: 'mistake', wrong: 'J’ai deux frères. → Je les ai deux.', right: 'J’en ai deux.', why: 'A noun with a number is replaced by en, and the number stays.' },
    { type: 'tip', body: 'Y is also used with aller in the imperative: Vas-y ! (Go ahead!) Allons-y ! (Let’s go!). Y never replaces a person with à — use lui / leur.' },
  ],
  questions: [
    mcq('Tu vas au marché ? — Oui, j’___ vais.', 'y', ['en', 'le', 'lui'], 'au marché = place → y.'),
    mcq('Tu penses à ton examen ? — Oui, j’___ pense.', 'y', ['en', 'lui', 'le'], 'à + thing → y.'),
    mcq('Tu veux du café ? — Oui, j’___ veux.', 'en', ['y', 'le', 'la'], 'partitive → en.'),
    mcq('Tu as des frères ? — J’___ ai deux.', 'en', ['y', 'les', 'leur'], 'number + noun → en.'),
    mcq('Tu viens de la gare ? — Oui, j’___ viens.', 'en', ['y', 'la', 'lui'], 'de + place → en.'),
    mcq('Tu veux du pain ? — Non, je n’___ veux pas.', 'en', ['y', 'le', 'du'], 'negation: en.'),
    mcq('How do you say “Let’s go!”?', 'Allons-y !', ['Allons-en !', 'Y allons !', 'Allons-le !'], 'allons-y.'),
    mcq('Il mange beaucoup de pommes. → Il ___ mange beaucoup.', 'en', ['y', 'les', 'leur'], 'beaucoup de + noun → en.'),
    mcq('Which pronoun replaces a PERSON introduced by à?', 'lui / leur', ['y', 'en', 'le'], 'people take lui/leur.'),
    mcq('Which is correct?', 'J’en ai trois.', ['J’ai trois en.', 'Je les ai trois.', 'J’y ai trois.'], 'en + number.'),
    typed('Replace the place: Elle habite à Toronto. → Elle ___ habite.', 'y', 'à + place → y.'),
    typed('Replace the noun: Je bois de l’eau. → J’___ bois.', 'en', 'partitive → en.'),
    order('Put the words in order: “I have two.” (brothers)', 'J’en ai deux.', ['J’en', 'ai', 'deux.'], 'en + verb + number.'),
  ],
}

export const pronounPosition: LessonContentSeed = {
  blocks: [
    { type: 'text', body: 'The pronouns you have learned (le, la, les, lui, leur, y, en…) follow position rules that depend on the verb form. This lesson collects them.' },
    {
      type: 'table',
      head: ['Verb form', 'Where the pronoun goes', 'Example'],
      rows: [
        ['Simple tense', 'before the verb', 'Je la vois.'], ['Negative', 'between ne and the verb', 'Je ne la vois pas.'],
        ['Passé composé', 'before the auxiliary', 'Je l’ai vue. Je ne l’ai pas vue.'], ['Infinitive after another verb', 'before the infinitive', 'Je veux la voir. Je vais le faire.'],
        ['Affirmative imperative', 'AFTER the verb, with a hyphen', 'Regarde-le ! Donnez-lui le livre.'], ['Negative imperative', 'before the verb', 'Ne le regarde pas !'],
      ],
    },
    { type: 'text', title: 'Imperative notes', body: 'In the affirmative imperative, me and te become MOI and TOI: Regarde-moi ! Lève-toi ! In the negative imperative they return to me and te: Ne me regarde pas ! Ne te lève pas !' },
    {
      type: 'phrases',
      title: 'Two pronouns together (recognition)',
      items: [
        { fr: 'Je te le donne.', en: 'I give it to you.' }, { fr: 'Il me les a montrés.', en: 'He showed them to me.' },
        { fr: 'Donne-le-moi !', en: 'Give it to me!' },
      ],
    },
    { type: 'tip', body: 'Order of two pronouns, simple version: me/te/nous/vous come first, then le/la/les (Je te le donne); lui/leur come after le/la/les (Je le lui donne).' },
  ],
  questions: [
    mcq('How do you say “I do not see her”?', 'Je ne la vois pas.', ['Je ne vois la pas.', 'Je la ne vois pas.', 'Je ne vois pas la.'], 'ne + pronoun + verb + pas.'),
    mcq('How do you say “I saw her”?', 'Je l’ai vue.', ['J’ai la vu.', 'Je ai la vue.', 'Je la ai vu.'], 'pronoun before the auxiliary.'),
    mcq('How do you say “I want to see her”?', 'Je veux la voir.', ['Je la veux voir.', 'Je veux voir la.', 'Je veux la vois.'], 'pronoun before the infinitive.'),
    mcq('How do you say “Look at him!” (tu)?', 'Regarde-le !', ['Le regarde !', 'Regarde le !', 'Regardes-le !'], 'affirmative imperative: verb-pronoun.'),
    mcq('How do you say “Don’t look at him!” (tu)?', 'Ne le regarde pas !', ['Ne regarde-le pas !', 'Ne regarde pas le !', 'Pas le regarde !'], 'negative: pronoun before the verb.'),
    mcq('“Regarde-___ !” (look at me)', 'moi', ['me', 'je', 'mon'], 'me → moi after an affirmative imperative.'),
    mcq('“Ne ___ regarde pas !” (don’t look at me)', 'me', ['moi', 'je', 'mon'], 'negative: me.'),
    mcq('Which sentence correctly says “I am not going to do it”?', 'Je ne vais pas le faire.', ['Je ne vais le pas faire.', 'Je ne le vais pas faire.', 'Je ne vais pas faire le.'], 'pronoun before the infinitive.'),
    mcq('Which sentence correctly says “Give him the book”?', 'Donnez-lui le livre.', ['Donnez lui le livre.', 'Lui donnez le livre.', 'Donnez-le lui livre.'], 'hyphen after the verb.'),
    mcq('Je ___ donne. (it to you)', 'te le', ['le te', 'te lui', 'lui te'], 'me/te before le/la/les.'),
    typed('Make negative: Je la vois. (ne… pas)', ['je ne la vois pas'], 'ne + la + vois + pas.'),
    typed('Make the passé composé: Je le vois. → Je l’___ vu.', 'ai', 'avoir + vu.'),
    order('Put the words in order: “Give it to me!”', 'Donne-le-moi !', ['Donne-le-moi', '!'], 'affirmative imperative with two pronouns.'),
  ],
}

export const review21: LessonContentSeed = {
  blocks: [
    { type: 'text', title: 'Stage A2.1 review', body: 'This review mixes questions from every A2.1 lesson: the passé composé with avoir and être, negation and questions, time markers, writing about a weekend, booking and travel, announcements, tourist and health texts, reflexive verbs, housing and rental ads, and object pronouns. When you pass, take the module assessment and then the stage exam to open Stage A2.2.' },
    { type: 'tip', body: 'If a topic keeps tripping you up, re-open that lesson from the curriculum map. Passed lessons always stay open.' },
  ],
  questions: [],
}
