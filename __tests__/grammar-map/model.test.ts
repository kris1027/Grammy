import type { TopicId, TopicStatus } from '@/features/lessons';
import { categoryCounts } from '@/features/grammar-map/model/category-counts';

test('categoryCounts counts written topics only, learned ones included (covers: AC-4)', () => {
  const topic = (id: TopicId, isWritten: boolean): TopicStatus<TopicId> => ({
    id,
    categoryId: 'c',
    title: id,
    summary: 'S',
    isWritten,
  });
  const topics = [
    topic('articles', true),
    topic('choosing-a-tense', true),
    topic('will-vs-going-to', false),
  ];
  const learned: readonly TopicId[] = ['articles', 'will-vs-going-to'];

  expect(categoryCounts(topics, (id) => learned.includes(id))).toEqual({ written: 2, learned: 1 });
});
