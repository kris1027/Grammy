import {
  getLesson,
  listCategories,
  listTopics,
  TOPIC_KEYWORDS,
  type CategoryId,
  type TopicId,
} from '@/features/lessons';
import { foldWords } from '@/features/search/model/fold-words';
import { buildSearchIndex, type SearchSource } from '@/features/search/model/search-index';
import { searchLessons } from '@/features/search/model/search-lessons';

// The search rules of spec 0011, first on small made up lessons, then on the real catalog.

const real: SearchSource = {
  categories: listCategories(),
  topicsOf: listTopics,
  lessonOf: getLesson,
  keywords: TOPIC_KEYWORDS,
};
const realIndex = buildSearchIndex(real);

const items = (index: typeof realIndex, query: string) => {
  const outcome = searchLessons(index, query);
  if (outcome.kind !== 'results') throw new Error(`"${query}" found nothing to look for`);
  return outcome.items;
};
const ids = (query: string) => items(realIndex, query).map(({ topic }) => topic.id);
const reasonOf = (query: string, id: TopicId) =>
  items(realIndex, query).find(({ topic }) => topic.id === id)?.reason;

test.each([
  ['PRZEDIMKI', ['przedimki']],
  ['Łódź, żółć', ['lodz', 'zolc']],
  ["don't don’t don‘t", ['dont', 'dont', 'dont']],
  ["'s and of", ['s', 'and', 'of']],
  ['going-to? 2nd', ['going', 'to', '2nd']],
  [" ' … ", []],
  ['', []],
])('foldWords(%j) is %j (covers: AC-10)', (text, words) => {
  expect(foldWords(text)).toEqual(words);
});

describe('on made up lessons', () => {
  const topic = (id: TopicId, title: string, subtitle: string, summary: string) => ({
    id,
    categoryId: 'pronouns',
    title,
    subtitle,
    summary,
    isWritten: true,
  });
  const index = buildSearchIndex({
    categories: [{ id: 'pronouns', title: 'Kategoria', summary: 'nieszukane' }],
    topicsOf: () => [
      topic('articles', 'jeden', 'x', 'kot'),
      topic('questions', 'dwa', 'x', 'x'),
      topic('negatives', 'trzy', 'kot', 'x'),
      topic('adverbs', 'kotek', 'x', 'x'),
      topic('adjectives', 'kot', 'x', 'x'),
      topic('inversion', 'kot kategoria', 'x', 'x'),
    ],
    lessonOf: () => ({ kind: 'unknown' }),
    keywords: { questions: ['mój kot', 'pies i kot', 'pies'] },
  });
  const found = (query: string) => items(index, query).map(({ topic: { id } }) => id);

  test('ranks title, subtitle, keyword, summary, whole words first, then catalog order (covers: AC-12)', () => {
    expect(found('kot')).toEqual([
      'adjectives',
      'inversion',
      'adverbs',
      'negatives',
      'questions',
      'articles',
    ]);
  });

  test('a partly typed word matches the start of a word, never its middle (covers: AC-10)', () => {
    expect(found('kate')).toHaveLength(6);
    expect(found('kate')[0]).toBe('inversion');
    expect(found('ategoria')).toEqual([]);
  });

  test('every typed word must match, in any order, and the worst one ranks (covers: AC-11, AC-12)', () => {
    expect(found('kategoria kot')).toEqual(found('kot kategoria'));
    // Both words are in the title of one lesson; the rest reach the category for one.
    expect(found('kot kategoria')[0]).toBe('inversion');
    expect(found('kot nieznane')).toEqual([]);
  });

  test('the category summary is not searched (covers: AC-10)', () => {
    expect(found('nieszukane')).toEqual([]);
  });

  test('the reason is the keyword that explains the most words, as written (covers: AC-13)', () => {
    const reason = (query: string) =>
      items(index, query).find(({ topic: { id } }) => id === 'questions')?.reason;
    expect(reason('kot')).toBe('mój kot');
    expect(reason('kot pies')).toBe('pies i kot');
    expect(reason('dwa')).toBeUndefined();
    expect(reason('dwa kot')).toBe('mój kot');
  });
});

test('a keyword beats the category, and the category beats the summary (covers: AC-12)', () => {
  const at = (id: TopicId, categoryId: CategoryId, summary: string) => ({
    id,
    categoryId,
    title: 'x',
    summary,
    isWritten: true,
  });
  // The catalog order is the opposite of the right order, so only the rank can sort them.
  const index = buildSearchIndex({
    categories: [
      { id: 'pronouns', title: 'Inne', summary: 'x' },
      { id: 'sentences-and-questions', title: 'Kot', summary: 'x' },
    ],
    topicsOf: (id) =>
      id === 'pronouns'
        ? [at('articles', id, 'kot')]
        : [at('questions', id, 'x'), at('negatives', id, 'x')],
    lessonOf: () => ({ kind: 'unknown' }),
    keywords: { negatives: ['kot'] },
  });

  expect(items(index, 'kot').map(({ topic, reason }) => [topic.id, reason])).toEqual([
    ['negatives', 'kot'],
    ['questions', undefined],
    ['articles', undefined],
  ]);
});

test('a word list with no lesson is still found, only without its table words (covers: AC-10)', () => {
  const index = buildSearchIndex({ ...real, lessonOf: () => ({ kind: 'unknown' }) });

  expect(index).toHaveLength(realIndex.length);
  expect(items(index, 'irregular verbs')[0]?.topic.id).toBe('irregular-verbs');
  expect(items(index, 'bought').map(({ topic }) => topic.id)).not.toContain('irregular-verbs');
});

test.each(['(', '[a', 'a*', '\\', '.*+?^$', '😀', '„went”', 'went '.repeat(500)])(
  'odd text never throws: %j (covers: AC-10)',
  (query) => {
    expect(() => searchLessons(realIndex, query)).not.toThrow();
  },
);

test('quotes and brackets around a word change nothing (covers: AC-10)', () => {
  expect(ids('„went”')).toEqual(ids('went'));
  expect(ids('(went)')).toEqual(ids('went'));
});

test.each(['', '   ', "'", '…'])('%j is not a search yet (covers: AC-9)', (query) => {
  expect(searchLessons(realIndex, query)).toEqual({ kind: 'browse' });
});

test.each([
  ['past perfect', 'past-perfect'],
  ['a', 'articles'],
  ['przedimki', 'articles'],
  ['PRZEDIMKI', 'articles'],
  ['bought', 'irregular-verbs'],
] as const)('the first result for %s is %s (covers: AC-12)', (query, id) => {
  expect(ids(query)[0]).toBe(id);
});

test.each([
  ['went', 'irregular-verbs', 'went'],
  ['bought', 'irregular-verbs', 'bought'],
  ['kupow', 'irregular-verbs', 'kupować'],
  ['look after', 'phrasal-verbs', 'look after'],
  ['gdyby', 'third-conditional', 'gdyby'],
  ['don’t', 'negatives', "don't"],
  ['dont', 'negatives', "don't"],
] as const)('%s finds %s because of %s (covers: AC-10, AC-13)', (query, id, reason) => {
  expect(ids(query)).toContain(id);
  expect(reasonOf(query, id)).toBe(reason);
});

test('text in brackets and tables without a caption are not searched (covers: AC-10)', () => {
  // `rzucać (pracę, palenie)` and the table that explains the three forms.
  expect(ids('palenie')).toEqual([]);
  expect(ids('modalnych')).not.toContain('irregular-verbs');
});

test('other lesson text is not searched, and there is no typo correction (covers: AC-10)', () => {
  // An example sentence of `phrasal-verbs`.
  expect(ids('telewizor')).toEqual([]);
  expect(ids('perfcet')).toEqual([]);
});

test('every lesson is found by its own title (covers: AC-10, AC-16)', () => {
  realIndex.forEach(({ topic }) => expect(ids(topic.title)).toContain(topic.id));
  expect(realIndex).toHaveLength(79);
});
