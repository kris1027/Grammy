// The catalog queries as they were after feature 7: only the four starter tenses and
// Articles are written, and the only categories are `Czasy` and `Rzeczowniki i przedimki`,
// with Articles as the only topic outside the tenses. Both are allow lists, so catalog
// entries added later never change these tests.
// Since feature 9 all 12 tenses are written, so tests that need
// unwritten tenses (muted tiles, counts, the next lesson card) mock
// '@/features/lessons/views/queries' with this module:
//
//   jest.mock('@/features/lessons/views/queries', () =>
//     jest.requireActual('../../test-fixtures/starter-lessons'),
//   );

import {
  categories as allCategories,
  topics as allTopics,
} from '@/features/lessons/content/catalog';
import { lessonsById } from '@/features/lessons/content/lessons';
import { createQueries } from '@/features/lessons/model/catalog-queries';
import type { LessonsById, Topic } from '@/features/lessons/model/types';
import type { CategoryId, TopicId } from '@/features/lessons';

const STARTER_IDS: readonly TopicId[] = [
  'present-simple',
  'present-continuous',
  'past-simple',
  'future-simple',
  'articles',
];

const CATEGORY_IDS: readonly CategoryId[] = ['tenses', 'nouns-and-articles'];
const categories = allCategories.filter((category) => CATEGORY_IDS.includes(category.id));
const topics: readonly Topic<TopicId>[] = allTopics.filter(
  (topic) => topic.categoryId === 'tenses' || topic.id === 'articles',
);

const starterLessons: LessonsById<TopicId> = Object.fromEntries(
  STARTER_IDS.flatMap((id) => {
    const lesson = lessonsById[id];
    return lesson === undefined ? [] : [[id, lesson]];
  }),
);

export const {
  listCategories,
  getCategory,
  listTopics,
  listTopicGroups,
  getTopic,
  getLesson,
  getTenseGrid,
  listDraftLessons,
  getLessonExample,
} = createQueries(categories, topics, starterLessons);
