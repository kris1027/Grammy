import { getLesson, listDraftLessons, parseInline, type Block } from '@/features/lessons';
import { categories, topics } from '@/features/lessons/content/catalog';
import { lessonsById } from '@/features/lessons/content/lessons';
import { collectLessonStrings } from '@/features/lessons/model/collect-strings';
import { validateContent } from '@/features/lessons/model/validate-content';

// The content test: runs every rule against the real, shipped content.

const ALL_BLOCK_TYPES: readonly Block['type'][] = [
  'text',
  'table',
  'examples',
  'tip',
  'formula',
  'mistake',
  'list',
];

test('the real content has no problems (covers: AC-1, AC-5)', () => {
  expect(validateContent(categories, topics, lessonsById)).toEqual([]);
});

test('Present Simple and Articles are both written (covers: AC-1)', () => {
  expect(getLesson('present-simple').kind).toBe('ok');
  expect(getLesson('articles').kind).toBe('ok');
});

test('the two sample lessons use all 7 block types, a link and a related entry (covers: AC-1)', () => {
  const samples = (['present-simple', 'articles'] as const).map((id) => {
    const found = getLesson(id);
    if (found.kind !== 'ok') throw new Error(`${id} is not written`);
    return [id, found.lesson] as const;
  });

  const blockTypes = new Set(
    samples.flatMap(([, lesson]) => lesson.sections.flatMap((s) => s.blocks.map((b) => b.type))),
  );
  expect([...blockTypes].sort()).toEqual([...ALL_BLOCK_TYPES].sort());

  const links = samples.flatMap(([id, lesson]) =>
    collectLessonStrings(id, lesson).flatMap(({ text }) =>
      parseInline(text).filter((span) => span.kind === 'link'),
    ),
  );
  expect(links.length).toBeGreaterThan(0);

  expect(samples.some(([, lesson]) => (lesson.related ?? []).length > 0)).toBe(true);
});

// Feature 9 lessons start as drafts; you flip each to 'checked' after reading it.
const REMAINING_TENSE_IDS = [
  'present-perfect',
  'present-perfect-continuous',
  'past-continuous',
  'past-perfect',
  'past-perfect-continuous',
  'future-continuous',
  'future-perfect',
  'future-perfect-continuous',
] as const;

// Spec 0008 comparison lessons start as drafts until you check them (AC-15).
const COMPARISON_IDS = [
  'present-simple-vs-continuous',
  'present-perfect-vs-past-simple',
  'will-vs-going-to',
] as const;

// Lessons on the light template (spec 0009) start as drafts until you check them.
const TEMPLATE_CATEGORY_IDS: ReadonlySet<string> = new Set(
  categories.map((c) => c.id).filter((id) => id !== 'tenses' && id !== 'tense-guide'),
);

test('the four starter tense lessons are checked; drafts are only feature 9 lessons, the guide, comparisons or template lessons (covers: AC-12)', () => {
  const drafts = listDraftLessons();
  expect(drafts.map((t) => t.id)).not.toContain('present-simple');
  drafts
    .filter((t) => !TEMPLATE_CATEGORY_IDS.has(t.categoryId))
    .forEach(({ id }) =>
      expect<readonly string[]>([
        ...REMAINING_TENSE_IDS,
        ...COMPARISON_IDS,
        'choosing-a-tense',
      ]).toContain(id),
    );
});

// Features 13, 14 and 15: every lesson they wrote has been checked, so none may slip back to draft.
const CHECKED_LESSONS_BY_FEATURE = {
  13: [
    'be-and-have-got',
    'imperatives',
    'be-going-to',
    'irregular-verbs',
    'gerunds-and-infinitives',
    'used-to',
    'stative-verbs',
    'phrasal-verbs',
    'can-could-be-able-to',
    'requests-offers-permission',
    'must-and-have-to',
    'should-and-had-better',
    'may-might-must-cant',
    'modals-in-the-past',
  ],
  14: [
    'zero-conditional',
    'first-conditional',
    'second-conditional',
    'third-conditional',
    'wish-and-if-only',
    'mixed-conditionals',
    'passive-voice',
    'passive-tenses-and-modals',
    'have-something-done',
    'reported-statements',
    'reported-questions-and-requests',
  ],
  15: [
    'plural-nouns',
    'countable-and-uncountable',
    'articles',
    'possessive-s-and-of',
    'some-and-any',
    'much-many-few-little',
    'all-every-each-both',
  ],
  16: [
    'personal-and-possessive-pronouns',
    'this-that-these-those',
    'something-anything-nothing',
    'reflexive-pronouns',
    'adjectives',
    'comparatives-and-superlatives',
    'adverbs',
    'adverb-position',
    'too-enough-so-such',
    'prepositions-of-time',
    'prepositions-of-place-and-movement',
    'dependent-prepositions',
  ],
  17: [
    'word-order',
    'there-is-there-are',
    'questions',
    'negatives',
    'question-tags',
    'indirect-questions',
    'linking-words',
    'time-clauses',
    'relative-clauses',
    'contrast-reason-and-purpose',
  ],
  18: [
    'its-time-and-id-rather',
    'emphasis-and-ellipsis',
    'inversion',
    'cleft-sentences',
    'participle-clauses',
    'subjunctive',
  ],
  19: ['numbers-dates-and-time', 'punctuation-and-capitals', 'word-formation'],
} as const;

const CHECKED_LESSONS = Object.entries(CHECKED_LESSONS_BY_FEATURE).flatMap(([feature, ids]) =>
  ids.map((id) => ({ feature, id })),
);

test.each(CHECKED_LESSONS)('feature $feature lesson $id is written and checked', ({ id }) => {
  const found = getLesson(id);
  if (found.kind !== 'ok') throw new Error(`${id} is not written`);
  expect(found.lesson.review).toBe('checked');
});

// Spec 0009 *Full word lists*: captioned 2 column tables, at most 25 rows each.
const MAX_WORD_LIST_ROWS = 25;
const WORD_LISTS = [
  { id: 'irregular-verbs', minRows: 140 },
  { id: 'phrasal-verbs', minRows: 100 },
] as const;

describe.each(WORD_LISTS)('word list lesson $id', ({ id, minRows }) => {
  const found = getLesson(id);
  if (found.kind !== 'ok') throw new Error(`${id} is not written`);
  const listTables = found.lesson.sections
    .flatMap((section) => section.blocks)
    .flatMap((block) => (block.type === 'table' && block.caption !== undefined ? [block] : []));

  test('keeps every captioned table at 2 columns and at most 25 rows', () => {
    listTables.forEach((table) => {
      expect(table.header).toHaveLength(2);
      expect(table.rows.length).toBeLessThanOrEqual(MAX_WORD_LIST_ROWS);
      table.rows.forEach((row) => expect(row).toHaveLength(2));
    });
  });

  test('holds the full list', () => {
    const total = listTables.reduce((sum, table) => sum + table.rows.length, 0);
    expect(total).toBeGreaterThanOrEqual(minRows);
  });
});

const PRESENT_SIMPLE_SECTIONS = [
  'Kiedy używamy',
  'Budowa',
  'Pisownia -s / -es / -ies',
  'Przeczenia',
  'Pytania i krótkie odpowiedzi',
  'Słowa sygnałowe',
  'Typowe błędy',
  'Present Simple czy Continuous?',
];

test('Present Simple follows the 8 section template (spec 0004, covers: AC-7)', () => {
  const found = getLesson('present-simple');
  if (found.kind !== 'ok') throw new Error('Present Simple is not written');

  expect(found.lesson.sections.map((section) => section.title)).toEqual(PRESENT_SIMPLE_SECTIONS);
  expect(found.lesson.related).toEqual([
    'present-continuous',
    'past-simple',
    'present-simple-vs-continuous',
  ]);
});

test('Typowe błędy has at least 4 mistakes (spec 0004, covers: AC-7)', () => {
  const found = getLesson('present-simple');
  if (found.kind !== 'ok') throw new Error('Present Simple is not written');

  const mistakes = found.lesson.sections
    .find((section) => section.title === 'Typowe błędy')
    ?.blocks.filter((block) => block.type === 'mistake');
  expect(mistakes?.length).toBeGreaterThanOrEqual(4);
});

// Feature 7: the starter tense lessons follow the same 8 section template (spec 0004).
const STARTER_LESSONS = [
  {
    id: 'present-continuous',
    third: 'Pisownia -ing',
    last: 'Present Continuous czy Simple?',
    related: ['present-simple', 'past-continuous', 'present-simple-vs-continuous'],
  },
  {
    id: 'past-simple',
    third: 'Pisownia -ed i formy nieregularne',
    last: 'Past Simple czy Present Perfect?',
    related: ['present-perfect', 'past-continuous', 'present-perfect-vs-past-simple'],
  },
  {
    id: 'future-simple',
    third: "Formy skrócone 'll i won't",
    last: 'Future Simple czy going to?',
    related: ['present-continuous', 'future-continuous', 'will-vs-going-to'],
  },
] as const;

// Feature 9: the remaining eight tenses follow the same template. Section 3 holds that
// tense's form rules, so its title differs per lesson.
const REMAINING_LESSONS = [
  {
    id: 'present-perfect',
    third: 'Trzecia forma czasownika',
    last: 'Present Perfect czy Past Simple?',
    related: ['past-simple', 'present-perfect-continuous', 'present-perfect-vs-past-simple'],
  },
  {
    id: 'present-perfect-continuous',
    third: 'Formy skrócone i pisownia -ing',
    last: 'Present Perfect Continuous czy Present Perfect?',
    related: ['present-perfect', 'present-continuous'],
  },
  {
    id: 'past-continuous',
    third: 'Pisownia -ing i czasowniki stanu',
    last: 'Past Continuous czy Past Simple?',
    related: ['past-simple', 'present-continuous'],
  },
  {
    id: 'past-perfect',
    third: "Trzecia forma i skrót 'd",
    last: 'Past Perfect czy Past Simple?',
    related: ['past-simple', 'past-perfect-continuous'],
  },
  {
    id: 'past-perfect-continuous',
    third: "Skrót 'd i czasowniki stanu",
    last: 'Past Perfect Continuous czy Past Perfect?',
    related: ['past-perfect', 'present-perfect-continuous'],
  },
  {
    id: 'future-continuous',
    third: "Formy skrócone 'll be i won't be",
    last: 'Future Continuous czy Future Simple?',
    related: ['future-simple', 'future-perfect'],
  },
  {
    id: 'future-perfect',
    third: "Trzecia forma i skrót 'll have",
    last: 'Future Perfect czy Future Continuous?',
    related: ['future-continuous', 'future-perfect-continuous'],
  },
  {
    id: 'future-perfect-continuous',
    third: 'Formy skrócone i czasowniki stanu',
    last: 'Future Perfect Continuous czy Future Perfect?',
    related: ['future-perfect', 'present-perfect-continuous'],
  },
] as const;

describe.each(REMAINING_LESSONS)('remaining tense lesson $id', ({ id, third, last, related }) => {
  const found = getLesson(id);
  if (found.kind !== 'ok') throw new Error(`${id} is not written`);
  const { lesson } = found;

  test('follows the 8 section template in order', () => {
    expect(lesson.sections.map((section) => section.title)).toEqual([
      'Kiedy używamy',
      'Budowa',
      third,
      'Przeczenia',
      'Pytania i krótkie odpowiedzi',
      'Słowa sygnałowe',
      'Typowe błędy',
      last,
    ]);
    expect(lesson.related).toEqual(related);
  });

  test('Typowe błędy has at least 4 mistakes', () => {
    const mistakes = lesson.sections
      .find((section) => section.title === 'Typowe błędy')
      ?.blocks.filter((block) => block.type === 'mistake');
    expect(mistakes?.length).toBeGreaterThanOrEqual(4);
  });

  test('the last section links to the tense it compares with', () => {
    const lastSection = lesson.sections.at(-1);
    const links = (lastSection?.blocks ?? []).flatMap((block) =>
      block.type === 'tip' || block.type === 'text'
        ? parseInline(block.text).filter((span) => span.kind === 'link')
        : [],
    );
    expect(links.length).toBeGreaterThan(0);
  });
});

describe.each(STARTER_LESSONS)('starter lesson $id', ({ id, third, last, related }) => {
  const found = getLesson(id);
  if (found.kind !== 'ok') throw new Error(`${id} is not written`);
  const { lesson } = found;

  test('follows the 8 section template in order', () => {
    expect(lesson.sections.map((section) => section.title)).toEqual([
      'Kiedy używamy',
      'Budowa',
      third,
      'Przeczenia',
      'Pytania i krótkie odpowiedzi',
      'Słowa sygnałowe',
      'Typowe błędy',
      last,
    ]);
    expect(lesson.related).toEqual(related);
  });

  test('Typowe błędy has at least 4 mistakes', () => {
    const mistakes = lesson.sections
      .find((section) => section.title === 'Typowe błędy')
      ?.blocks.filter((block) => block.type === 'mistake');
    expect(mistakes?.length).toBeGreaterThanOrEqual(4);
  });

  test('is checked', () => {
    expect(lesson.review).toBe('checked');
  });
});
