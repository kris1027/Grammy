import { getLesson, getTopic, listCategories, listTopics, type TopicId } from '@/features/lessons';

import { START_TOPIC_ID } from './home-copy';

/** Which start block home shows (spec 0006, AC-5). Derived every render, never stored. */
export type StartBlock =
  | { readonly kind: 'start' | 'continue' | 'next'; readonly id: TopicId }
  | { readonly kind: 'all-learned' }
  /** No lesson to offer because the catalog misses it. */
  | { readonly kind: 'none' };

export type StartBlockInput = {
  /** Written lessons in catalog order, from `writtenTopicOrder()`. */
  readonly order: readonly TopicId[];
  readonly lastTopicId: TopicId | undefined;
  readonly isLearned: (id: TopicId) => boolean;
};

/** Every written lesson in catalog order: each category's topics in turn, tenses first. */
export const writtenTopicOrder = (): readonly TopicId[] =>
  listCategories()
    .flatMap((category) => listTopics(category.id))
    .map((topic) => topic.id)
    .filter((id) => getLesson(id).kind === 'ok');

/** The first lesson after `anchor` that is not learned, wrapping around once. */
const nextAfter = (
  order: readonly TopicId[],
  anchor: TopicId,
  isLearned: (id: TopicId) => boolean,
): StartBlock => {
  const from = order.indexOf(anchor) + 1; // an anchor not in `order` starts at 0
  const rotated = [...order.slice(from), ...order.slice(0, from)];
  const next = rotated.find((id) => !isLearned(id));
  if (next !== undefined) return { kind: 'next', id: next };
  return { kind: order.length === 0 ? 'none' : 'all-learned' };
};

/** First launch, continue, next lesson, all learned or nothing, in the order AC-5 lists them. */
export const startBlockFor = ({ order, lastTopicId, isLearned }: StartBlockInput): StartBlock => {
  const last = lastTopicId !== undefined && order.includes(lastTopicId) ? lastTopicId : undefined;
  if (last === undefined) {
    if (getTopic(START_TOPIC_ID) === undefined) return { kind: 'none' };
    return isLearned(START_TOPIC_ID)
      ? nextAfter(order, START_TOPIC_ID, isLearned)
      : { kind: 'start', id: START_TOPIC_ID };
  }
  return isLearned(last) ? nextAfter(order, last, isLearned) : { kind: 'continue', id: last };
};
