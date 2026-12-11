import { mcq, type QuestionSeed } from './types'

const A1 = (p: string, c: string, w: string[], why: string, audio?: string) => mcq(p, c, w, why, { level: 'A1', audio })
const A2 = (p: string, c: string, w: string[], why: string, audio?: string) => mcq(p, c, w, why, { level: 'A2', audio })
const B1 = (p: string, c: string, w: string[], why: string, audio?: string) => mcq(p, c, w, why, { level: 'B1', audio })
const B2 = (p: string, c: string, w: string[], why: string, audio?: string) => mcq(p, c, w, why, { level: 'B2', audio })

/** Six items per level. Blocks are scored separately; see src/domain/placement.ts for how the estimate is formed. */
export const PLACEMENT: QuestionSeed[] = [
  // A1
  A1('Je ___ étudiant.', 'suis', ['es', 'est', 'sommes'], 'être: je suis.'),
  A1('Elle ___ deux enfants.', 'a', ['est', 'as', 'ont'], 'avoir: elle a.'),
  A1('___ habitez-vous ? — J’habite à Toronto.', 'Où', ['Qui', 'Quand', 'Comment'], 'Où asks about place.'),
  A1('Listen. What is the person’s name?', 'Karim', ['Kamel', 'Karl', 'Carine'], 'Je m’appelle Karim.', 'Bonjour, je m’appelle Karim.'),
  A1('Nous allons ___ marché.', 'au', ['à la', 'aux', 'en'], 'à + le = au.'),
  A1('“Où est la gare ?” means…', 'Where is the station?', ['Who is the guard?', 'When is the train?', 'What is the price?'], 'où = where; gare = station.'),
  // A2
  A2('Hier, je ___ au cinéma.', 'suis allé', ['ai allé', 'vais', 'irai'], 'aller uses être in the passé composé.'),
  A2('Elle ___ lève à sept heures.', 'se', ['te', 'me', 'le'], 'Reflexive verb: se lever.'),
  A2('Demain, nous ___ partir à huit heures.', 'allons', ['allez', 'avons', 'sommes'], 'Futur proche: aller + infinitive.'),
  A2('Ce film est ___ que le livre.', 'meilleur', ['plus bon', 'mieux', 'plus meilleur'], 'bon → meilleur (comparative).'),
  A2('Il n’y a ___ à manger.', 'rien', ['personne', 'jamais', 'plus de'], 'ne… rien = nothing.'),
  A2('Le magasin ouvre à neuf heures et ferme à dix-huit heures. Le dimanche, il est fermé. — Quand le magasin est-il fermé ?', 'Le dimanche', ['À neuf heures', 'À dix-huit heures', 'Tous les jours'], 'Read for the specific information.'),
  // B1
  B1('Quand j’étais petit, nous ___ chez mes grands-parents tous les étés.', 'allions', ['sommes allés', 'irons', 'allons'], 'Habit in the past → imparfait.'),
  B1('Si j’avais plus de temps, je ___ plus de sport.', 'ferais', ['fais', 'ferai', 'ferait'], 'si + imparfait → conditionnel.'),
  B1('Il faut que tu ___ à l’heure.', 'sois', ['es', 'seras', 'soit'], 'il faut que + subjonctif.'),
  B1('Le livre ___ je t’ai parlé est excellent.', 'dont', ['que', 'où', 'qui'], 'parler de → dont.'),
  B1('Quand je suis arrivé, le film ___ déjà commencé.', 'avait', ['a', 'aura', 'avais'], 'Action earlier than another past action → plus-que-parfait.'),
  B1('« Malgré la pluie, le match a eu lieu. » Que s’est-il passé ?', 'Le match a eu lieu même s’il pleuvait.', ['Le match a été annulé à cause de la pluie.', 'Il n’a pas plu.', 'Le match a été reporté.'], 'malgré = despite.'),
  // B2
  B2('Bien qu’il ___ fatigué, il a continué à travailler.', 'soit', ['est', 'était', 'sera'], 'bien que + subjonctif.'),
  B2('Si tu m’avais prévenu, je ___ venu.', 'serais', ['suis', 'étais', 'serai'], 'si + plus-que-parfait → conditionnel passé.'),
  B2('Les mesures ___ le gouvernement a annoncées sont insuffisantes.', 'que', ['dont', 'qui', 'où'], 'Direct object of annoncer → que (and the participle agrees).'),
  B2('Il a réussi ___ son manque d’expérience.', 'malgré', ['grâce à', 'parce que', 'afin de'], 'malgré + noun = despite.'),
  B2('« Le projet, bien que prometteur, a été abandonné faute de financement. » Pourquoi a-t-il été abandonné ?', 'Il manquait d’argent.', ['Il n’était pas prometteur.', 'Le gouvernement l’a interdit.', 'Il était terminé.'], 'faute de = for lack of.'),
  B2('La loi ___ par le Parlement l’année dernière.', 'a été votée', ['a voté', 'avait voté', 'est voter'], 'Passive voice in the passé composé: a été + participle agreeing with loi.'),
]
