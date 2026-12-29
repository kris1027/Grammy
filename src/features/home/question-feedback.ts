import type { QuickQuestion } from '@/features/lessons';
import type { Picks } from '@/features/progress';

import { ALL_RIGHT_LINE, CHOOSE_LINE, rightLine, scoreLine } from './home-copy';

export type FeedbackInput = {
  readonly questions: readonly QuickQuestion[];
  readonly picks: Picks;
  /** The question you answered last since the page opened. */
  readonly lastId: string | undefined;
};

/** The option you chose, or undefined when it is no longer one of the question's options. */
export const pickedOption = (question: QuickQuestion, picks: Picks): string | undefined =>
  question.options.find((option) => option === picks[question.id]);

/** The line under the questions: the first rule that fits (spec 0012, Questions). */
export const questionFeedback = ({ questions, picks, lastId }: FeedbackInput): string => {
  const isRight = (question: QuickQuestion) => pickedOption(question, picks) === question.answer;
  const right = questions.filter(isRight).length;
  if (right === questions.length) return ALL_RIGHT_LINE;

  const last = questions.find(({ id }) => id === lastId);
  if (last !== undefined) return isRight(last) ? rightLine(right, questions.length) : last.hint;

  const answered = questions.some((question) => pickedOption(question, picks) !== undefined);
  return answered ? scoreLine(right, questions.length) : CHOOSE_LINE;
};
