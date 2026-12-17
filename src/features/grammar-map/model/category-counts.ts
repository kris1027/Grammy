import type { TopicId, TopicStatus } from '@/features/lessons';

export type CategoryCounts = {
  readonly written: number;
  /** Written topics only, so it never goes above `written`. */
  readonly learned: number;
};

/** Worked out on every render, never stored. */
export const categoryCounts = (
  topics: readonly TopicStatus<TopicId>[],
  isLearned: (id: TopicId) => boolean,
): CategoryCounts => {
  const written = topics.filter((topic) => topic.isWritten);
  return {
    written: written.length,
    learned: written.filter((topic) => isLearned(topic.id)).length,
  };
};
