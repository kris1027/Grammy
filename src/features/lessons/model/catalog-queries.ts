import {
  TENSE_ASPECTS,
  TENSE_TIMES,
  type Category,
  type Example,
  type Lesson,
  type LessonLookup,
  type LessonsById,
  type TenseAspect,
  type TenseGrid,
  type TenseTime,
  type Topic,
  type TopicGroup,
  type TopicStatus,
} from './types';

export type CatalogQueries<Id extends string = string, CategoryId extends string = string> = {
  readonly listCategories: () => readonly Category<CategoryId>[];
  /** Undefined for anything that is not a category id, whatever its type. */
  readonly getCategory: (id: unknown) => Category<CategoryId> | undefined;
  readonly listTopics: (categoryId: string) => readonly TopicStatus<Id>[];
  /** Every category that has topics, each with them. */
  readonly listTopicGroups: () => readonly TopicGroup<Id, CategoryId>[];
  readonly getTopic: (id: unknown) => Topic<Id> | undefined;
  readonly getLesson: (id: unknown) => LessonLookup<Id>;
  readonly getTenseGrid: () => TenseGrid<Id>;
  readonly listDraftLessons: () => readonly Topic<Id>[];
  /** The first item of the first `examples` block in the first section, if there is one. */
  readonly getLessonExample: (id: unknown) => Example | undefined;
};

/** Looks items up by id. When two share an id, the first one wins. */
const byId = <T extends { readonly id: string }>(items: readonly T[]): ReadonlyMap<string, T> =>
  new Map([...items].reverse().map((item) => [item.id, item]));

/**
 * Builds every catalog lookup from plain data, so tests can pass fixtures.
 * Lookups go through a Map, so ids like "constructor" or "__proto__" find nothing.
 */
export const createQueries = <Id extends string, CategoryId extends string>(
  categories: readonly Category<CategoryId>[],
  topics: readonly Topic<Id>[],
  lessonsById: LessonsById<NoInfer<Id>>,
): CatalogQueries<Id, CategoryId> => {
  const categoryById = byId(categories);
  const topicById = byId(topics);
  const lessonByTopicId = new Map<string, Lesson<Id>>(
    Object.entries<Lesson<Id> | undefined>(lessonsById).flatMap(([id, lesson]) =>
      lesson === undefined ? [] : [[id, lesson] as const],
    ),
  );

  const withStatus = (topic: Topic<Id>): TopicStatus<Id> => ({
    ...topic,
    isWritten: lessonByTopicId.has(topic.id),
  });

  const getTopic = (id: unknown): Topic<Id> | undefined =>
    typeof id === 'string' ? topicById.get(id) : undefined;

  const getLesson = (id: unknown): LessonLookup<Id> => {
    const topic = getTopic(id);
    if (topic === undefined) return { kind: 'unknown' };

    const lesson = lessonByTopicId.get(topic.id);
    return lesson === undefined ? { kind: 'not-written', topic } : { kind: 'ok', topic, lesson };
  };

  const listTopics = (categoryId: string): readonly TopicStatus<Id>[] =>
    topics.filter((topic) => topic.categoryId === categoryId).map(withStatus);

  const listTopicGroups = (): readonly TopicGroup<Id, CategoryId>[] =>
    categories
      .map((category) => ({ category, topics: listTopics(category.id) }))
      .filter((group) => group.topics.length > 0);

  const cellTopic = (time: TenseTime, aspect: TenseAspect): TopicStatus<Id> | undefined => {
    const topic = topics.find((t) => t.tense?.time === time && t.tense.aspect === aspect);
    return topic === undefined ? undefined : withStatus(topic);
  };

  const getTenseGrid = (): TenseGrid<Id> =>
    Object.fromEntries(
      TENSE_TIMES.map((time) => [
        time,
        Object.fromEntries(TENSE_ASPECTS.map((aspect) => [aspect, cellTopic(time, aspect)])),
      ]),
    ) as TenseGrid<Id>;

  const getLessonExample = (id: unknown): Example | undefined => {
    const lookup = getLesson(id);
    if (lookup.kind !== 'ok') return undefined;
    const block = lookup.lesson.sections[0]?.blocks.find((b) => b.type === 'examples');
    return block?.type === 'examples' ? block.items[0] : undefined;
  };

  return {
    listCategories: () => categories,
    getCategory: (id) => (typeof id === 'string' ? categoryById.get(id) : undefined),
    listTopics,
    listTopicGroups,
    getTopic,
    getLesson,
    getTenseGrid,
    listDraftLessons: () =>
      topics.filter((topic) => lessonByTopicId.get(topic.id)?.review === 'draft'),
    getLessonExample,
  };
};
