import type { LessonsById } from '../../model/types';
import type { TopicId } from '../catalog';
import { adjectives } from './adjectives';
import { adverbPosition } from './adverb-position';
import { adverbs } from './adverbs';
import { allEveryEachBoth } from './all-every-each-both';
import { articles } from './articles';
import { beAndHaveGot } from './be-and-have-got';
import { beGoingTo } from './be-going-to';
import { canCouldBeAbleTo } from './can-could-be-able-to';
import { choosingATense } from './choosing-a-tense';
import { cleftSentences } from './cleft-sentences';
import { comparativesAndSuperlatives } from './comparatives-and-superlatives';
import { contrastReasonAndPurpose } from './contrast-reason-and-purpose';
import { countableAndUncountable } from './countable-and-uncountable';
import { dependentPrepositions } from './dependent-prepositions';
import { emphasisAndEllipsis } from './emphasis-and-ellipsis';
import { firstConditional } from './first-conditional';
import { futureContinuous } from './future-continuous';
import { futurePerfect } from './future-perfect';
import { futurePerfectContinuous } from './future-perfect-continuous';
import { futureSimple } from './future-simple';
import { gerundsAndInfinitives } from './gerunds-and-infinitives';
import { haveSomethingDone } from './have-something-done';
import { imperatives } from './imperatives';
import { indirectQuestions } from './indirect-questions';
import { inversion } from './inversion';
import { irregularVerbs } from './irregular-verbs';
import { itsTimeAndIdRather } from './its-time-and-id-rather';
import { linkingWords } from './linking-words';
import { mayMightMustCant } from './may-might-must-cant';
import { mixedConditionals } from './mixed-conditionals';
import { modalsInThePast } from './modals-in-the-past';
import { muchManyFewLittle } from './much-many-few-little';
import { mustAndHaveTo } from './must-and-have-to';
import { negatives } from './negatives';
import { numbersDatesAndTime } from './numbers-dates-and-time';
import { participleClauses } from './participle-clauses';
import { passiveTensesAndModals } from './passive-tenses-and-modals';
import { passiveVoice } from './passive-voice';
import { pastContinuous } from './past-continuous';
import { pastPerfect } from './past-perfect';
import { pastPerfectContinuous } from './past-perfect-continuous';
import { pastSimple } from './past-simple';
import { personalAndPossessivePronouns } from './personal-and-possessive-pronouns';
import { phrasalVerbs } from './phrasal-verbs';
import { pluralNouns } from './plural-nouns';
import { possessiveSAndOf } from './possessive-s-and-of';
import { prepositionsOfPlaceAndMovement } from './prepositions-of-place-and-movement';
import { prepositionsOfTime } from './prepositions-of-time';
import { presentContinuous } from './present-continuous';
import { presentPerfect } from './present-perfect';
import { presentPerfectContinuous } from './present-perfect-continuous';
import { presentPerfectVsPastSimple } from './present-perfect-vs-past-simple';
import { presentSimple } from './present-simple';
import { presentSimpleVsContinuous } from './present-simple-vs-continuous';
import { punctuationAndCapitals } from './punctuation-and-capitals';
import { questionTags } from './question-tags';
import { questions } from './questions';
import { reflexivePronouns } from './reflexive-pronouns';
import { relativeClauses } from './relative-clauses';
import { reportedQuestionsAndRequests } from './reported-questions-and-requests';
import { reportedStatements } from './reported-statements';
import { requestsOffersPermission } from './requests-offers-permission';
import { secondConditional } from './second-conditional';
import { shouldAndHadBetter } from './should-and-had-better';
import { someAndAny } from './some-and-any';
import { somethingAnythingNothing } from './something-anything-nothing';
import { stativeVerbs } from './stative-verbs';
import { subjunctive } from './subjunctive';
import { thereIsThereAre } from './there-is-there-are';
import { thirdConditional } from './third-conditional';
import { thisThatTheseThose } from './this-that-these-those';
import { timeClauses } from './time-clauses';
import { tooEnoughSoSuch } from './too-enough-so-such';
import { usedTo } from './used-to';
import { willVsGoingTo } from './will-vs-going-to';
import { wishAndIfOnly } from './wish-and-if-only';
import { wordFormation } from './word-formation';
import { wordOrder } from './word-order';
import { zeroConditional } from './zero-conditional';

// To add a lesson: write its file in this folder, then import it and add one entry here.
// The key is the topic id from ../catalog.ts.

export const lessonsById: LessonsById<TopicId> = {
  'present-simple': presentSimple,
  'present-continuous': presentContinuous,
  'present-perfect': presentPerfect,
  'present-perfect-continuous': presentPerfectContinuous,
  'past-simple': pastSimple,
  'past-continuous': pastContinuous,
  'past-perfect': pastPerfect,
  'past-perfect-continuous': pastPerfectContinuous,
  'future-simple': futureSimple,
  'future-continuous': futureContinuous,
  'future-perfect': futurePerfect,
  'future-perfect-continuous': futurePerfectContinuous,
  'choosing-a-tense': choosingATense,
  'present-simple-vs-continuous': presentSimpleVsContinuous,
  'present-perfect-vs-past-simple': presentPerfectVsPastSimple,
  'will-vs-going-to': willVsGoingTo,
  'word-order': wordOrder,
  'there-is-there-are': thereIsThereAre,
  questions,
  negatives,
  'question-tags': questionTags,
  'indirect-questions': indirectQuestions,
  'plural-nouns': pluralNouns,
  'countable-and-uncountable': countableAndUncountable,
  articles,
  'possessive-s-and-of': possessiveSAndOf,
  'some-and-any': someAndAny,
  'much-many-few-little': muchManyFewLittle,
  'all-every-each-both': allEveryEachBoth,
  'personal-and-possessive-pronouns': personalAndPossessivePronouns,
  'this-that-these-those': thisThatTheseThose,
  'something-anything-nothing': somethingAnythingNothing,
  'reflexive-pronouns': reflexivePronouns,
  adjectives,
  'comparatives-and-superlatives': comparativesAndSuperlatives,
  adverbs,
  'adverb-position': adverbPosition,
  'too-enough-so-such': tooEnoughSoSuch,
  'prepositions-of-time': prepositionsOfTime,
  'prepositions-of-place-and-movement': prepositionsOfPlaceAndMovement,
  'dependent-prepositions': dependentPrepositions,
  'be-and-have-got': beAndHaveGot,
  imperatives,
  'be-going-to': beGoingTo,
  'gerunds-and-infinitives': gerundsAndInfinitives,
  'used-to': usedTo,
  'stative-verbs': stativeVerbs,
  'can-could-be-able-to': canCouldBeAbleTo,
  'requests-offers-permission': requestsOffersPermission,
  'must-and-have-to': mustAndHaveTo,
  'should-and-had-better': shouldAndHadBetter,
  'may-might-must-cant': mayMightMustCant,
  'modals-in-the-past': modalsInThePast,
  'irregular-verbs': irregularVerbs,
  'phrasal-verbs': phrasalVerbs,
  'zero-conditional': zeroConditional,
  'first-conditional': firstConditional,
  'second-conditional': secondConditional,
  'third-conditional': thirdConditional,
  'wish-and-if-only': wishAndIfOnly,
  'mixed-conditionals': mixedConditionals,
  'passive-voice': passiveVoice,
  'passive-tenses-and-modals': passiveTensesAndModals,
  'have-something-done': haveSomethingDone,
  'reported-statements': reportedStatements,
  'reported-questions-and-requests': reportedQuestionsAndRequests,
  'linking-words': linkingWords,
  'time-clauses': timeClauses,
  'relative-clauses': relativeClauses,
  'contrast-reason-and-purpose': contrastReasonAndPurpose,
  'numbers-dates-and-time': numbersDatesAndTime,
  'punctuation-and-capitals': punctuationAndCapitals,
  'word-formation': wordFormation,
  'its-time-and-id-rather': itsTimeAndIdRather,
  'emphasis-and-ellipsis': emphasisAndEllipsis,
  inversion,
  'cleft-sentences': cleftSentences,
  'participle-clauses': participleClauses,
  subjunctive,
};
