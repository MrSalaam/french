import type { LessonContentSeed, QuestionSeed } from './types'
import { DEEP } from './deep'
import { generatedQuestions } from './questions'
import { accents, alphabet, silent, vowels } from './a11/sounds'
import { etre, greet, introduce, nationalities, pronouns } from './a11/greetings'
import { daysMonths, numbers100, numbers20, time } from './a11/numbers'
import { articles, avoir, family, gender, review } from './a11/people'
import { foodVocab, orderLesson, partitive, vouloirPrendre } from './a12/food'
import { clothesColours, demonstratives, prices, quantities } from './a12/shopping'
import { aller, directions, directionsListening, places } from './a12/directions'
import { erVerbs, futurProche, irVerbs, irregular, routineVocab } from './a12/routine'
import { adjectives, cestIlYA, likes, negation, questions, review12 } from './a12/describing'
import { ASSESSMENTS as ASSESSMENTS_A11 } from './a11/assessments'
import { ASSESSMENTS_A12 } from './a12/assessments'
import { ASSESSMENTS_A12B } from './a12/assessments2'
import { booking, airportStation, touristInfo, travelEmail } from './a21/travel'
import { pcAvoir, pcEtre, pcNegAdv, pastTime, writeWeekend } from './a21/past'
import { bodySymptoms, doctorPharmacy, reflexive, healthReading } from './a21/health'
import { homeVocab, rentalAds, describeHome, landlordEmail } from './a21/housing'
import { cod, coi, yEn, pronounPosition, review21 } from './a21/pronouns'
import { ASSESSMENTS_A21 } from './a21/assessments'
import { imparfaitForm, pcVsImparfait, memoriesBiography, anecdoteReading, writeAnecdote } from './a22/imparfait'
import { futurSimple, plansPredictions, conditionalIntro, forecastListening } from './a22/future'
import { workVocab, education, jobAdReading, application, interview } from './a22/work'
import { comparatives, opinions, adverbsMent, cultureLeisure, environmentTech } from './a22/comparing'
import { relatives, causeConsequence, servicesListening, complaint, review22 } from './a22/services'
import { ASSESSMENTS_A22 } from './a22/assessments'
import { plusQueParfait, pastAgreement, narrativeSequence, newsStoryReading, writeNarrative } from './b1/narration'
import { subjunctiveForm, subjunctiveUses, opinionNuance, prosCons, listeningDebate } from './b1/opinions'
import { formalRegister, formalLetter, workplaceListening, workplaceReading, hypotheses } from './b1/work'
import { passive, reportedSpeech, mediaNews, articleReading, socialIssues } from './b1/society'
import { relativesDont, pronounsAdvanced, connectors, adviceRelationships, writeArgument, review1 } from './b1/advice'
import { ASSESSMENTS_B1 } from './b1/assessments'
import { EXTRA_ASSESSMENT, animals, eindreVerbs, qTags } from './gaps'
import { ASSESSMENT_A12_NOUNS, bigNumbers, genderEndings, ordinalsFractions, plurals, reVerbs } from './a12/nouns'
import { ASSESSMENT_A21_STRUCTURES, causative, exclamations, irregularMore, pronominalMore, recentPast } from './a21/structures'
import { ASSESSMENT_A21_QUESTIONS, qForms, qIndirect, qListening, qWords } from './a21/questions'
import { ASSESSMENT_A22_PREPOSITIONS, prepPlace, prepReading, prepTime, prepVerbs } from './a22/prepositions'
import { appointments, invitations, repeatHelp, weather } from './a12/functions'
import { devoirFalloir, imperative, moreVerbs1, spellingVerbs, tonicPronouns } from './a12/verbs2'
import { jobs, leisure, objectsMeasures, peopleRelations, transportTravel } from './a12/lexicon'
import { connectorsAdverbs, forms, friendlyEmail, postcardMessage, signsNotices } from './a12/readwrite'

/** Lesson slug → teaching blocks and practice questions. Lessons without an entry have metadata only. */
const CORE_CONTENT: Record<string, LessonContentSeed> = {
  'a11-alphabet': alphabet,
  'a11-accents': accents,
  'a11-vowels': vowels,
  'a11-silent': silent,
  'a11-greet': greet,
  'a11-pronouns': pronouns,
  'a11-etre': etre,
  'a11-nationalities': nationalities,
  'a11-introduce': introduce,
  'a11-numbers-0-20': numbers20,
  'a11-numbers-21-100': numbers100,
  'a11-days-months': daysMonths,
  'a11-time': time,
  'a11-gender': gender,
  'a11-articles': articles,
  'a11-avoir': avoir,
  'a11-family': family,
  'a11-review': review,

  'a12-food-vocab': foodVocab,
  'a12-partitive': partitive,
  'a12-vouloir-prendre': vouloirPrendre,
  'a12-order': orderLesson,
  'a12-prices': prices,
  'a12-demonstratives': demonstratives,
  'a12-clothes-colours': clothesColours,
  'a12-quantities': quantities,
  'a12-places': places,
  'a12-aller': aller,
  'a12-directions': directions,
  'a12-directions-listening': directionsListening,
  'a12-er-verbs': erVerbs,
  'a12-routine-vocab': routineVocab,
  'a12-ir-verbs': irVerbs,
  'a12-irregular': irregular,
  'a12-futur-proche': futurProche,
  'a12-adjectives': adjectives,
  'a12-negation': negation,
  'a12-questions': questions,
  'a12-cest-ilya': cestIlYA,
  'a12-likes': likes,
  'a12-review': review12,

  'a12-repeat-help': repeatHelp,
  'a12-appointments': appointments,
  'a12-invitations': invitations,
  'a12-weather': weather,
  'a12-imperative': imperative,
  'a12-tonic-pronouns': tonicPronouns,
  'a12-devoir-falloir': devoirFalloir,
  'a12-more-verbs-1': moreVerbs1,
  'a12-spelling-verbs': spellingVerbs,
  'a12-jobs': jobs,
  'a12-leisure': leisure,
  'a12-transport-travel': transportTravel,
  'a12-objects-measures': objectsMeasures,
  'a12-people-relations': peopleRelations,
  'a12-signs-notices': signsNotices,
  'a12-forms': forms,
  'a12-postcard-message': postcardMessage,
  'a12-friendly-email': friendlyEmail,
  'a12-connectors-adverbs': connectorsAdverbs,

  'a21-pc-avoir': pcAvoir,
  'a21-pc-etre': pcEtre,
  'a21-pc-neg-adv': pcNegAdv,
  'a21-past-time': pastTime,
  'a21-write-weekend': writeWeekend,
  'a21-booking': booking,
  'a21-airport-station': airportStation,
  'a21-tourist-info': touristInfo,
  'a21-travel-email': travelEmail,
  'a21-body-symptoms': bodySymptoms,
  'a21-doctor-pharmacy': doctorPharmacy,
  'a21-reflexive': reflexive,
  'a21-health-reading': healthReading,
  'a21-home-vocab': homeVocab,
  'a21-rental-ads': rentalAds,
  'a21-describe-home': describeHome,
  'a21-landlord-email': landlordEmail,
  'a21-cod': cod,
  'a21-coi': coi,
  'a21-y-en': yEn,
  'a21-pronoun-position': pronounPosition,
  'a21-review': review21,
  'a21-q-forms': qForms,
  'a21-q-words': qWords,
  'a21-q-indirect': qIndirect,
  'a21-q-listening': qListening,
  'a21-q-tags': qTags,
  'a12-animals': animals,
  'a21-eindre-verbs': eindreVerbs,
  'a21-recent-past': recentPast,
  'a21-causative': causative,
  'a21-pronominal-more': pronominalMore,
  'a21-irregular-more': irregularMore,
  'a21-exclamations': exclamations,
  'a12-gender-endings': genderEndings,
  'a12-plurals': plurals,
  'a12-numbers-big': bigNumbers,
  'a12-ordinals-fractions': ordinalsFractions,
  'a12-re-verbs': reVerbs,

  'a22-imparfait-form': imparfaitForm,
  'a22-pc-vs-imparfait': pcVsImparfait,
  'a22-memories-biography': memoriesBiography,
  'a22-anecdote-reading': anecdoteReading,
  'a22-write-anecdote': writeAnecdote,
  'a22-futur-simple': futurSimple,
  'a22-plans-predictions': plansPredictions,
  'a22-conditional-intro': conditionalIntro,
  'a22-forecast-listening': forecastListening,
  'a22-work-vocab': workVocab,
  'a22-education': education,
  'a22-job-ad-reading': jobAdReading,
  'a22-application': application,
  'a22-interview': interview,
  'a22-comparatives': comparatives,
  'a22-opinions': opinions,
  'a22-adverbs-ment': adverbsMent,
  'a22-culture-leisure': cultureLeisure,
  'a22-environment-tech': environmentTech,
  'a22-relatives': relatives,
  'a22-cause-consequence': causeConsequence,
  'a22-services-listening': servicesListening,
  'a22-complaint': complaint,
  'a22-review': review22,
  'a22-prep-place': prepPlace,
  'a22-prep-time': prepTime,
  'a22-prep-verbs': prepVerbs,
  'a22-prep-reading': prepReading,

  'b1-plus-que-parfait': plusQueParfait,
  'b1-past-agreement': pastAgreement,
  'b1-narrative-sequence': narrativeSequence,
  'b1-news-story-reading': newsStoryReading,
  'b1-write-narrative': writeNarrative,
  'b1-subjunctive-form': subjunctiveForm,
  'b1-subjunctive-uses': subjunctiveUses,
  'b1-opinion-nuance': opinionNuance,
  'b1-pros-cons': prosCons,
  'b1-listening-debate': listeningDebate,
  'b1-formal-register': formalRegister,
  'b1-formal-letter': formalLetter,
  'b1-workplace-listening': workplaceListening,
  'b1-workplace-reading': workplaceReading,
  'b1-hypotheses': hypotheses,
  'b1-passive': passive,
  'b1-reported-speech': reportedSpeech,
  'b1-media-news': mediaNews,
  'b1-article-reading': articleReading,
  'b1-social-issues': socialIssues,
  'b1-relatives-dont': relativesDont,
  'b1-pronouns-advanced': pronounsAdvanced,
  'b1-connectors': connectors,
  'b1-advice-relationships': adviceRelationships,
  'b1-write-argument': writeArgument,
  'b1-review': review1,
}

/** The short core lessons plus, where written, the extended explanation blocks. */
export const LESSON_CONTENT: Record<string, LessonContentSeed> = Object.fromEntries(
  Object.entries(CORE_CONTENT).map(([slug, c]) => [slug, { ...c, blocks: DEEP[slug] ? [...c.blocks, ...DEEP[slug]] : c.blocks, questions: [...c.questions, ...generatedQuestions(slug, c.questions)] }]),
)
export const DEEP_SLUGS = Object.keys(DEEP)

const withExtra = (a: { count: number; questions: QuestionSeed[] }, slug: keyof typeof EXTRA_ASSESSMENT) => ({ ...a, questions: [...a.questions, ...EXTRA_ASSESSMENT[slug]] })

/** Module slug → assessment questions (all stages). */
export const ASSESSMENTS: Record<string, { count: number; questions: QuestionSeed[] }> = { ...ASSESSMENTS_A11, ...ASSESSMENTS_A12, ...ASSESSMENTS_A12B, ...ASSESSMENTS_A21, ...ASSESSMENTS_A22, ...ASSESSMENTS_B1, 'a21-questions': withExtra(ASSESSMENT_A21_QUESTIONS, 'a21-questions'), 'a21-verb-structures': withExtra(ASSESSMENT_A21_STRUCTURES, 'a21-verb-structures'), 'a12-nouns-numbers': withExtra(ASSESSMENT_A12_NOUNS, 'a12-nouns-numbers'), 'a22-prepositions': ASSESSMENT_A22_PREPOSITIONS }
export { PLACEMENT } from './placement'
