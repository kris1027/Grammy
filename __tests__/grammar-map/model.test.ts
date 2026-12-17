import type { Level, TopicId, TopicStatus } from '@/features/lessons';
import { categoryCounts } from '@/features/grammar-map/model/category-counts';
import { levelRange } from '@/features/grammar-map/model/level-range';

const levels = (...list: readonly (Level | undefined)[]) => list.map((level) => ({ level }));

test.each([
  [levels('A1', 'A1'), 'A1'],
  [levels('A1', 'A2', 'B1'), 'A1 do B1'],
  [levels('C1', 'B2'), 'B2 do C1'],
  [levels(undefined, 'A2'), 'A2'],
  [levels(undefined), undefined],
  [[], undefined],
])('levelRange of %j is %s (covers: AC-4)', (topics, expected) => {
  expect(levelRange(topics)).toBe(expected);
});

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
