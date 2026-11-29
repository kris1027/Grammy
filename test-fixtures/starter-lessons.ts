// The catalog queries as they were after feature 7: only the four starter tenses and
// Articles are written, and without the `Wybór czasu` category from feature 10.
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
import type { TopicId } from '@/features/lessons';

const STARTER_IDS: readonly TopicId[] = [
  'present-simple',
  'present-continuous',
  'past-simple',
  'future-simple',
  'articles',
];

const GUIDE_CATEGORY_ID = 'tense-guide';
const categories = allCategories.filter((category) => category.id !== GUIDE_CATEGORY_ID);
const topics: readonly Topic<TopicId>[] = allTopics.filter(
  (topic) => topic.categoryId !== GUIDE_CATEGORY_ID,
);

const starterLessons: LessonsById<TopicId> = Object.fromEntries(
  STARTER_IDS.flatMap((id) => {
    const lesson = lessonsById[id];
    return lesson === undefined ? [] : [[id, lesson]];
  }),
);

export const {
  listCategories,
  listTopics,
  getTopic,
  getLesson,
  getTenseGrid,
  listDraftLessons,
  getLessonExample,
} = createQueries(categories, topics, starterLessons);
