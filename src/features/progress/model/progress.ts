import type { TopicId } from '@/features/lessons';

import { isDay, type Daily, type Picks, type Streak, type Today } from './daily';

// The saved progress model (specs 0006 and 0012). Pure data and functions: no React, no storage.

export type LearnedMark = {
  readonly topicId: TopicId;
  /** ISO 8601, from `toISOString()`. */
  readonly learnedAt: string;
};

/** The highest section reached in each lesson, 1 or more. */
export type SectionsRead = Readonly<Partial<Record<TopicId, number>>>;

/**
 * Everything after `learned` is optional and still version 1, so an older build reads the marks
 * and ignores the rest (spec 0012, AC-17).
 */
export type Progress = Daily & {
  readonly version: 1;
  /** In the order you marked them; at most one mark per topic. */
  readonly learned: readonly LearnedMark[];
  readonly lastTopicId?: TopicId;
  readonly sectionsRead?: SectionsRead;
};

export type IsKnownTopic = (id: string) => id is TopicId;
export type IsKnownQuestion = (id: string) => boolean;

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

const isCount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1;

const parseSectionsRead = (value: unknown, isKnown: IsKnownTopic): SectionsRead | undefined => {
  if (!isRecord(value)) return undefined;
  const good = Object.entries(value).filter(([id, count]) => isKnown(id) && isCount(count));
  return good.length === 0 ? undefined : (Object.fromEntries(good) as SectionsRead);
};

const parseStreak = (value: unknown): Streak | undefined => {
  if (!isRecord(value)) return undefined;
  const { count, lastGoalDay } = value;
  return isCount(count) && isDay(lastGoalDay) ? { count, lastGoalDay } : undefined;
};

const parsePicks = (value: unknown, isKnownQuestion: IsKnownQuestion): Picks =>
  isRecord(value)
    ? Object.fromEntries(
        Object.entries(value).filter(
          (entry): entry is [string, string] =>
            isKnownQuestion(entry[0]) && typeof entry[1] === 'string',
        ),
      )
    : {};

const parseToday = (value: unknown, isKnownQuestion: IsKnownQuestion): Today | undefined => {
  if (!isRecord(value)) return undefined;
  const { day, seconds, picks } = value;
  if (!isDay(day)) return undefined;
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0) return undefined;
  return { day, seconds, picks: parsePicks(picks, isKnownQuestion) };
};

/** Leaves out keys with no value, so the saved text has none either. */
const compact = <T extends object>(value: T): T =>
  Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)) as T;

/**
 * Reads the saved text. Never throws: a missing value, bad JSON, another version or
 * wrong types read as empty, and ids that are not known are dropped (AC-7). Each field is
 * checked on its own, so one bad field never costs you the others (spec 0012, AC-17).
 */
export const parseProgress = (
  raw: string | null,
  isKnown: IsKnownTopic,
  isKnownQuestion: IsKnownQuestion,
): Progress => {
  if (raw === null) return emptyProgress;
  const data = parseJson(raw);
  if (!isRecord(data) || data.version !== 1) return emptyProgress;

  const { lastTopicId } = data;
  return compact<Progress>({
    version: 1,
    learned: parseMarks(data.learned, isKnown),
    lastTopicId: typeof lastTopicId === 'string' && isKnown(lastTopicId) ? lastTopicId : undefined,
    sectionsRead: parseSectionsRead(data.sectionsRead, isKnown),
    streak: parseStreak(data.streak),
    today: parseToday(data.today, isKnownQuestion),
  });
};

/** The version 1 JSON text, always in this key order. `JSON.stringify` leaves out missing fields. */
export const serializeProgress = (progress: Progress): string =>
  JSON.stringify({
    version: 1,
    learned: progress.learned.map(({ topicId, learnedAt }) => ({ topicId, learnedAt })),
    lastTopicId: progress.lastTopicId,
    sectionsRead: progress.sectionsRead,
    streak: progress.streak,
    today: progress.today,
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

/** Remembers the highest section reached. Never goes down, and returns the same object if so. */
export const recordSectionsRead = (progress: Progress, id: TopicId, count: number): Progress =>
  count <= (progress.sectionsRead?.[id] ?? 0)
    ? progress
    : { ...progress, sectionsRead: { ...progress.sectionsRead, [id]: count } };
