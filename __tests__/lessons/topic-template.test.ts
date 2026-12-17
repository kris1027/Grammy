import { getLesson, listCategories, listTopics, type TopicId } from '@/features/lessons';
import type { Block, Lesson, Section } from '@/features/lessons/model/types';

import { findTemplateProblems } from '../../test-fixtures/topic-template';

// The light lesson template from spec 0009 (covers: AC-13).

/** Written before the template. Feature 15 rewrites it and empties this list. */
const EXCEPTIONS: readonly TopicId[] = ['articles'];

/** These keep their own templates: specs 0004, 0007 and 0008. */
const OTHER_TEMPLATES: readonly string[] = ['tenses', 'tense-guide'];

const text = (value: string): Block => ({ type: 'text', text: value });
const examples: Block = {
  type: 'examples',
  items: [1, 2, 3].map((n) => ({ en: `One ${n}.`, pl: `Jeden ${n}.` })),
};
const mistake: Block = { type: 'mistake', wrong: 'I has.', right: 'I have.' };
const table = (...cells: readonly string[]): Block => ({ type: 'table', rows: [cells] });
const middle = (count: number): readonly Section[] =>
  Array.from({ length: count }, (_, i) => ({ title: `Sekcja ${i + 1}`, blocks: [text('Tekst.')] }));

const first: Section = { title: 'Najważniejsze', blocks: [text('Raz. Dwa. Trzy.'), examples] };
const last: Section = { title: 'Typowe błędy', blocks: [mistake, mistake] };

const lesson = (sections: readonly Section[], related: Lesson['related'] = ['x']): Lesson => ({
  review: 'draft',
  sections,
  related,
});

test.each<[string, Lesson]>([
  ['the shortest shape', lesson([first, ...middle(2), last])],
  ['the longest shape', lesson([first, ...middle(5), last])],
  [
    'abbreviations inside 3 sentences',
    lesson([
      { ...first, blocks: [text('Raz, np. **tak**. Dwa, tzn. nie. Trzy, m.in. to!'), examples] },
      ...middle(2),
      last,
    ]),
  ],
  [
    'itd. and itp. in the middle of a sentence',
    lesson([
      { ...first, blocks: [text('Jabłka itd. są policzalne. Woda itp. nie. Trzy.'), examples] },
      ...middle(2),
      last,
    ]),
  ],
  [
    'a cell of exactly 40 characters, not counting markup',
    lesson([
      first,
      ...middle(1),
      { title: 'Tabela', blocks: [table(`**${'ab '.repeat(13)}a**`, 'b')] },
      last,
    ]),
  ],
])('%s has no problems', (_name, good) => {
  expect(findTemplateProblems(good)).toEqual([]);
});

test.each<[string, Lesson, string]>([
  [
    'another first section',
    lesson([{ ...first, title: 'Wstęp' }, ...middle(2), last]),
    'the first section is not Najważniejsze',
  ],
  [
    'no opening text',
    lesson([{ ...first, blocks: [examples, text('Tekst.')] }, ...middle(2), last]),
    'Najważniejsze does not open with a text block',
  ],
  [
    'a long key point',
    lesson([{ ...first, blocks: [text('Raz. Dwa. Trzy. Cztery.'), examples] }, ...middle(2), last]),
    'the key point is longer than 3 sentences',
  ],
  [
    'no examples at the top',
    lesson([{ ...first, blocks: [text('Raz.')] }, ...middle(2), last]),
    'Najważniejsze has no examples',
  ],
  ['too few sections', lesson([first, ...middle(1), last]), '1 middle sections, expected 2 to 5'],
  ['too many sections', lesson([first, ...middle(6), last]), '6 middle sections, expected 2 to 5'],
  [
    'another last section',
    lesson([first, ...middle(2), { ...last, title: 'Pułapki' }]),
    'the last section is not Typowe błędy',
  ],
  [
    'one mistake',
    lesson([first, ...middle(2), { ...last, blocks: [mistake, text('Tekst.')] }]),
    'Typowe błędy has 1 mistakes, expected at least 2',
  ],
  [
    'a long cell',
    lesson([
      first,
      ...middle(1),
      { title: 'Tabela', blocks: [table(`${'ab '.repeat(13)}ab`)] },
      last,
    ]),
    `Tabela: cell over 40 characters: ${'ab '.repeat(13)}ab`,
  ],
  [
    'a fourth sentence after one that ends in itd.',
    lesson([
      { ...first, blocks: [text('Jabłka, gruszki itd. Dwa. Trzy. Cztery.'), examples] },
      ...middle(2),
      last,
    ]),
    'the key point is longer than 3 sentences',
  ],
  [
    'a wide table',
    lesson([
      first,
      ...middle(1),
      { title: 'Tabela', blocks: [table('uncomfortable', 'uncomfortable', 'uncomfortable')] },
      last,
    ]),
    'Tabela: a table scrolls sideways',
  ],
  ['no related topic', lesson([first, ...middle(2), last], []), 'no related topic'],
])('%s is the one problem reported', (_name, bad, message) => {
  expect(findTemplateProblems(bad)).toEqual([message]);
});

test('an empty lesson is reported, not thrown', () => {
  expect(findTemplateProblems({ review: 'draft', sections: [] }).length).toBeGreaterThan(0);
});

const writtenLessons = listCategories()
  .filter((category) => !OTHER_TEMPLATES.includes(category.id))
  .flatMap((category) => listTopics(category.id))
  .flatMap((topic) => {
    const found = getLesson(topic.id);
    return found.kind === 'ok' ? [{ id: topic.id, lesson: found.lesson }] : [];
  });

test('every written lesson outside the tenses and the guide follows the template', () => {
  const broken = writtenLessons
    .filter(({ id }) => !EXCEPTIONS.includes(id))
    .map(({ id, lesson: written }) => ({ id, problems: findTemplateProblems(written) }))
    .filter(({ problems }) => problems.length > 0);
  expect(broken).toEqual([]);
});

test('an exception is dropped once its lesson follows the template', () => {
  const stale = EXCEPTIONS.filter((id) => {
    const written = writtenLessons.find((entry) => entry.id === id);
    return written === undefined || findTemplateProblems(written.lesson).length === 0;
  });
  expect(stale).toEqual([]);
});
