import type { QuickQuestion, TopicId } from '@/features/lessons';

import type { LearnedMark } from './progress';
import { dayNumber, type Day } from './daily';

export const QUESTIONS_PER_DAY = 3;

/** The questions of one day, and the lesson they come from. */
export type TodaysQuestions = {
  readonly topicId: TopicId;
  readonly questions: readonly QuickQuestion[];
};

/**
 * Three questions from the most recently learned lesson that has any, in turn through its set
 * (spec 0012, AC-8, AC-9). Undefined when no learned lesson has questions.
 */
export const todaysQuestions = (
  learned: readonly LearnedMark[],
  day: Day,
  questionsOf: (id: TopicId) => readonly QuickQuestion[],
): TodaysQuestions | undefined => {
  const topicId = learned.findLast((mark) => questionsOf(mark.topicId).length > 0)?.topicId;
  if (topicId === undefined) return undefined;
  const set = questionsOf(topicId);
  const start = (dayNumber(day) * QUESTIONS_PER_DAY) % set.length;
  return { topicId, questions: set.slice(start, start + QUESTIONS_PER_DAY) };
};
