import type { TopicId, TopicStatus } from '@/features/lessons';

export type CategoryCounts = {
  readonly written: number;
  /** Written topics only, so it never goes above `written`. */
  readonly learned: number;
};

/** False while a category has no written lesson: its card is muted and has no count. */
export const hasWrittenLessons = ({ written }: CategoryCounts): boolean => written > 0;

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
