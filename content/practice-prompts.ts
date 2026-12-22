/**
 * Prompts for writing and speaking practice, in the style of the TCF Canada tasks (original wording, not past papers).
 * Levels are CEFR bands the task is pitched at, so a student can pick one near their own.
 */
export interface PracticePrompt {
  id: string
  level: 'A2' | 'B1' | 'B2'
  title: string
  /** What the student is asked to do, in English so the task is clear at any level. */
  task: string
  /** Writing: the word range. Speaking: the target length in seconds. */
  min: number
  max: number
  tips: string[]
}

export const WRITING_PROMPTS: PracticePrompt[] = [
  { id: 'w-a2-message', level: 'A2', title: 'A message to a friend', task: 'A friend has invited you to dinner on Saturday, but you cannot come. Write a short message in French: thank them, say why you cannot come, and suggest another day.', min: 40, max: 80, tips: ['Start with Salut or Cher / Chère', 'Use je ne peux pas… because…', 'End with À bientôt'] },
  { id: 'w-a2-weekend', level: 'A2', title: 'Last weekend', task: 'Write about what you did last weekend: where you went, who you were with, and what you liked best. Use the past tense.', min: 50, max: 100, tips: ['Passé composé for what happened', 'Imparfait for the weather and how you felt', 'Link ideas with puis, ensuite, après'] },
  { id: 'w-a2-flat', level: 'A2', title: 'Ask about a flat', task: 'You saw an advertisement for a flat to rent. Write an email to the landlord: introduce yourself, ask three questions (price, date, what is included) and ask to visit.', min: 50, max: 100, tips: ['Use vous', 'Je voudrais… Pourriez-vous… ?', 'Finish politely: Cordialement'] },
  { id: 'w-a2-describe', level: 'A2', title: 'Your neighbourhood', task: 'Describe the area where you live: what there is, what you like and dislike, and how you get to work or school.', min: 50, max: 100, tips: ['Il y a… près de… à côté de…', 'J’aime… mais je n’aime pas…', 'Say how you travel: en autobus, à pied'] },
  { id: 'w-b1-complaint', level: 'B1', title: 'A complaint', task: 'You bought a phone online and it arrived damaged. Write a formal email to the company: explain the problem, say what happened and when, and ask for a replacement or a refund.', min: 90, max: 150, tips: ['Formal greeting and closing', 'Give dates and the order number', 'Je vous serais reconnaissant(e) de…'] },
  { id: 'w-b1-opinion', level: 'B1', title: 'Working from home', task: 'Some people think working from home is better than working in an office. Give your opinion in a short text, with two arguments and an example.', min: 100, max: 160, tips: ['À mon avis…, Je pense que…', 'D’abord…, En outre…, Cependant…', 'Finish with a conclusion'] },
  { id: 'w-b1-story', level: 'B1', title: 'A memorable day', task: 'Tell the story of a day you will always remember. Say what happened, how you felt, and what you learned.', min: 100, max: 160, tips: ['Imparfait for the scene, passé composé for events', 'Use soudain, alors, finalement', 'Add feelings: j’étais content(e)'] },
  { id: 'w-b1-job', level: 'B1', title: 'Apply for a job', task: 'Write a short application email for a job you saw advertised. Say who you are, what experience you have and why you want the job.', min: 100, max: 160, tips: ['Je me permets de vous adresser ma candidature', 'Describe your experience with the passé composé', 'Ask for an interview'] },
  { id: 'w-b2-debate', level: 'B2', title: 'A balanced argument', task: 'Should cities ban cars from their centres? Write a text that presents advantages and disadvantages, then gives and justifies your own position.', min: 150, max: 250, tips: ['Plan: introduction, for, against, your view, conclusion', 'Use concessions: bien que, même si, certes… mais', 'Use the subjunctive where needed'] },
  { id: 'w-b2-letter', level: 'B2', title: 'A letter to the editor', task: 'A local newspaper published an article about immigration with which you partly disagree. Write a letter to the editor that responds to it, with nuance and examples.', min: 150, max: 250, tips: ['State what you agree with first', 'Hypotheses: si + imparfait, conditionnel', 'Formal register throughout'] },
]

export const SPEAKING_PROMPTS: PracticePrompt[] = [
  { id: 's-a2-intro', level: 'A2', title: 'Introduce yourself', task: 'Say who you are: your name, where you are from, where you live, your work or studies, and what you like to do in your free time.', min: 30, max: 60, tips: ['Je m’appelle…, Je viens de…, J’habite à…', 'Speak slowly and clearly', 'Say at least six sentences'] },
  { id: 's-a2-day', level: 'A2', title: 'A normal day', task: 'Describe a normal weekday: when you get up, what you do, when you eat and when you go to bed.', min: 30, max: 60, tips: ['Je me lève à…, Je prends…', 'Use d’abord, ensuite, puis, enfin', 'Say the time for each part of the day'] },
  { id: 's-a2-shop', level: 'A2', title: 'In a shop', task: 'Imagine you are in a clothes shop. Say what you are looking for, ask the price and the size, and say whether you will buy it.', min: 30, max: 60, tips: ['Je cherche…, Combien ça coûte ?', 'Je voudrais l’essayer', 'Say why you will or will not buy it'] },
  { id: 's-b1-opinion', level: 'B1', title: 'Your opinion on social media', task: 'Do social networks bring people closer or push them apart? Give your opinion with two reasons and an example from your own life.', min: 45, max: 90, tips: ['À mon avis…, Je trouve que…', 'D’un côté… de l’autre…', 'Finish with a conclusion'] },
  { id: 's-b1-story', level: 'B1', title: 'A trip you remember', task: 'Tell the story of a trip you took: where you went, what you did, what went well or badly, and what you remember most.', min: 45, max: 90, tips: ['Passé composé and imparfait together', 'Use soudain, pendant que, finalement', 'Say how you felt'] },
  { id: 's-b1-advice', level: 'B1', title: 'Advice for a newcomer', task: 'A friend is about to move to Canada. Give them advice about housing, work and the weather.', min: 45, max: 90, tips: ['Tu devrais…, Il faut que…', 'Il vaut mieux…, N’oublie pas de…', 'Give a reason for each piece of advice'] },
  { id: 's-b2-argue', level: 'B2', title: 'Defend a position', task: 'Should every student learn a second language at school? Argue for or against, answer a likely objection, and conclude.', min: 60, max: 120, tips: ['State your position clearly in the first sentence', 'Certes…, mais…, bien que…', 'Use examples and a clear conclusion'] },
  { id: 's-b2-plan', level: 'B2', title: 'Present a plan', task: 'You want to open a small business in your new city. Present your plan: what it is, who it is for, the difficulties, and how you will solve them.', min: 60, max: 120, tips: ['Futur and conditionnel', 'Hypotheses with si', 'Link your ideas with connectors'] },
]
