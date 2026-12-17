import { getLesson, getLessonExample } from '@/features/lessons';
import { createQueries } from '@/features/lessons/model/catalog-queries';
import type { Lesson, Topic } from '@/features/lessons/model/types';

// getLessonExample (spec 0007, covers: AC-3, AC-10).

test('a real tense gives the first example of its first section', () => {
  const found = getLesson('past-continuous');
  if (found.kind !== 'ok') throw new Error('past-continuous is not written');
  const block = found.lesson.sections[0]?.blocks.find((b) => b.type === 'examples');
  expect(block?.type).toBe('examples');
  expect(getLessonExample('past-continuous')).toEqual(
    block?.type === 'examples' ? block.items[0] : 'missing',
  );
  expect(getLessonExample('past-continuous')?.en).toBe('At eight o’clock I was having breakfast.');
});

test.each(['nope', '__proto__', 'constructor', 42, undefined])(
  'an unknown id %p gives undefined',
  (id) => {
    expect(getLessonExample(id)).toBeUndefined();
  },
);

describe('over fixtures', () => {
  const topics: readonly Topic[] = [
    { id: 'written', categoryId: 'c', title: 'W', summary: 'S' },
    { id: 'no-examples', categoryId: 'c', title: 'N', summary: 'S' },
    { id: 'later', categoryId: 'c', title: 'L', summary: 'S' },
    { id: 'not-written', categoryId: 'c', title: 'X', summary: 'S' },
  ];
  const example = { en: 'One.', pl: 'Jeden.' };
  const lesson = (sections: Lesson['sections']): Lesson => ({ review: 'draft', sections });
  const queries = createQueries([{ id: 'c', title: 'C', summary: 'S' }], topics, {
    written: lesson([
      {
        title: 'A',
        blocks: [
          { type: 'text', text: 'x' },
          { type: 'examples', items: [example, { en: 'Two.', pl: 'Dwa.' }] },
          { type: 'examples', items: [{ en: 'Three.', pl: 'Trzy.' }] },
        ],
      },
    ]),
    'no-examples': lesson([{ title: 'A', blocks: [{ type: 'text', text: 'x' }] }]),
    later: lesson([
      { title: 'A', blocks: [{ type: 'text', text: 'x' }] },
      { title: 'B', blocks: [{ type: 'examples', items: [example] }] },
    ]),
  });

  test('takes the first item of the first examples block', () => {
    expect(queries.getLessonExample('written')).toBe(example);
  });

  test.each(['no-examples', 'later', 'not-written'])('%s gives undefined', (id) => {
    expect(queries.getLessonExample(id)).toBeUndefined();
  });
});
