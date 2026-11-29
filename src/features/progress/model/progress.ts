import type { TopicId } from '@/features/lessons';

// The saved progress model (spec 0006). Pure data and functions: no React, no storage.

export type LearnedMark = {
  readonly topicId: TopicId;
  /** ISO 8601, from `toISOString()`. */
  readonly learnedAt: string;
};

export type Progress = {
  readonly version: 1;
  /** In the order you marked them; at most one mark per topic. */
  readonly learned: readonly LearnedMark[];
  readonly lastTopicId?: TopicId;
};

export type IsKnownTopic = (id: string) => id is TopicId;

export const emptyProgress: Progress = { version: 1, learned: [] };

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const parseJson = (raw: string): unknown => {
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
};

const parseMarks = (value: unknown, isKnown: IsKnownTopic): readonly LearnedMark[] => {
  if (!Array.isArray(value)) return [];
  return value.reduce<readonly LearnedMark[]>((marks, item: unknown) => {
    if (!isRecord(item)) return marks;
    const { topicId, learnedAt } = item;
    if (typeof topicId !== 'string' || typeof learnedAt !== 'string') return marks;
    if (!isKnown(topicId)) return marks;
    // A duplicate id keeps the first mark (AC-7).
    if (marks.some((mark) => mark.topicId === topicId)) return marks;
    return [...marks, { topicId, learnedAt }];
  }, []);
};

/**
 * Reads the saved text. Never throws: a missing value, bad JSON, another version or
 * wrong types read as empty, and ids `isKnown` rejects are dropped (AC-7).
 */
export const parseProgress = (raw: string | null, isKnown: IsKnownTopic): Progress => {
  if (raw === null) return emptyProgress;
  const data = parseJson(raw);
  if (!isRecord(data) || data.version !== 1) return emptyProgress;

  const learned = parseMarks(data.learned, isKnown);
  const { lastTopicId } = data;
  return typeof lastTopicId === 'string' && isKnown(lastTopicId)
    ? { version: 1, learned, lastTopicId }
    : { version: 1, learned };
};

/** The version 1 JSON text. `lastTopicId` is left out when there is none. */
export const serializeProgress = (progress: Progress): string =>
  JSON.stringify({
    version: 1,
    learned: progress.learned.map(({ topicId, learnedAt }) => ({ topicId, learnedAt })),
    ...(progress.lastTopicId === undefined ? {} : { lastTopicId: progress.lastTopicId }),
  });

export const isLearned = (progress: Progress, id: TopicId): boolean =>
  progress.learned.some((mark) => mark.topicId === id);

/** Marks a lesson learned at `now` (appended), or removes its mark completely. */
export const toggleLearned = (progress: Progress, id: TopicId, now: string): Progress =>
  isLearned(progress, id)
    ? { ...progress, learned: progress.learned.filter((mark) => mark.topicId !== id) }
    : { ...progress, learned: [...progress.learned, { topicId: id, learnedAt: now }] };

/** Makes `id` the last lesson. Returns the same object when it already is. */
export const recordOpened = (progress: Progress, id: TopicId): Progress =>
  progress.lastTopicId === id ? progress : { ...progress, lastTopicId: id };
