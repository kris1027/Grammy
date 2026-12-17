import {
  getTenseGrid,
  listCategories,
  listTopics,
  TENSE_ASPECTS,
  TENSE_TIMES,
} from '@/features/lessons';
import { createQueries } from '@/features/lessons/model/catalog-queries';
import type { Category, Lesson, Topic } from '@/features/lessons/model/types';

describe('real catalog', () => {
  test('holds 16 categories in a fixed order (covers: AC-2, spec 0009 AC-1)', () => {
    expect(listCategories().map((c) => [c.id, c.title])).toEqual([
      ['tenses', 'Czasy'],
      ['tense-guide', 'Wybór czasu i porównania'],
      ['sentences-and-questions', 'Zdania i pytania'],
      ['nouns-and-articles', 'Rzeczowniki i przedimki'],
      ['quantifiers', 'Określenia ilości'],
      ['pronouns', 'Zaimki'],
      ['adjectives-and-adverbs', 'Przymiotniki i przysłówki'],
      ['prepositions', 'Przyimki'],
      ['verb-forms', 'Formy czasownika'],
      ['modal-verbs', 'Czasowniki modalne'],
      ['words-and-spelling', 'Słowa i pisownia'],
      ['conditionals', 'Tryby warunkowe i życzenia'],
      ['passive', 'Strona bierna'],
      ['reported-speech', 'Mowa zależna'],
      ['clauses', 'Zdania złożone'],
      ['advanced-grammar', 'Gramatyka zaawansowana'],
    ]);
  });

  // The agreed topic list (spec 0009). Saved progress and routes use the ids of written
  // lessons, so renaming or removing one must be a deliberate change to this list.
  test.each<[string, readonly string[]]>([
    [
      'tenses',
      [
        'present-simple',
        'present-continuous',
        'present-perfect',
        'present-perfect-continuous',
        'past-simple',
        'past-continuous',
        'past-perfect',
        'past-perfect-continuous',
        'future-simple',
        'future-continuous',
        'future-perfect',
        'future-perfect-continuous',
      ],
    ],
    [
      'tense-guide',
      [
        'choosing-a-tense | A2 | Jak wybrać czas?',
        'present-simple-vs-continuous | A2 | Present Simple czy Continuous?',
        'will-vs-going-to | A2 | will czy going to?',
        'present-perfect-vs-past-simple | B1 | Present Perfect czy Past Simple?',
      ],
    ],
    [
      'sentences-and-questions',
      [
        'word-order | A1 | Word Order',
        'there-is-there-are | A1 | there is, there are',
        'questions | A1 | Questions',
        'negatives | A1 | Negatives',
        'question-tags | B1 | Question Tags',
        'indirect-questions | B1 | Indirect Questions',
      ],
    ],
    [
      'nouns-and-articles',
      [
        'plural-nouns | A1 | Plural Nouns',
        'countable-and-uncountable | A1 | Countable and Uncountable Nouns',
        'articles | A1 | Przedimki a / an / the',
        "possessive-s-and-of | A2 | 's and of",
      ],
    ],
    [
      'quantifiers',
      [
        'some-and-any | A1 | some, any, no',
        'much-many-few-little | A2 | much, many, few, little',
        'all-every-each-both | B1 | all, every, each, both',
      ],
    ],
    [
      'pronouns',
      [
        'personal-and-possessive-pronouns | A1 | I, me, my, mine',
        'this-that-these-those | A1 | this, that, these, those',
        'something-anything-nothing | A2 | something, anything, nothing',
        'reflexive-pronouns | B1 | myself, each other',
      ],
    ],
    [
      'adjectives-and-adverbs',
      [
        'adjectives | A1 | Adjectives',
        'comparatives-and-superlatives | A2 | Comparatives and Superlatives',
        'adverbs | A2 | Adverbs',
        'adverb-position | A2 | Adverb Position',
        'too-enough-so-such | B1 | too, enough, so, such',
      ],
    ],
    [
      'prepositions',
      [
        'prepositions-of-time | A1 | Prepositions of Time',
        'prepositions-of-place-and-movement | A1 | Prepositions of Place and Movement',
        'dependent-prepositions | B1 | Dependent Prepositions',
      ],
    ],
    [
      'verb-forms',
      [
        'be-and-have-got | A1 | be, have got',
        'imperatives | A1 | Imperatives',
        'be-going-to | A2 | be going to',
        'irregular-verbs | A2 | Irregular Verbs',
        'gerunds-and-infinitives | A2 | Gerunds and Infinitives',
        'used-to | B1 | used to',
        'stative-verbs | B1 | Stative Verbs',
        'phrasal-verbs | B1 | Phrasal Verbs',
      ],
    ],
    [
      'modal-verbs',
      [
        'can-could-be-able-to | A1 | can, could, be able to',
        'requests-offers-permission | A2 | can I, could you, would you',
        'must-and-have-to | A2 | must, have to',
        'should-and-had-better | A2 | should, had better',
        "may-might-must-cant | B1 | may, might, must, can't",
        'modals-in-the-past | B2 | should have, must have',
      ],
    ],
    [
      'words-and-spelling',
      [
        'numbers-dates-and-time | A1 | Numbers, Dates and Time',
        'punctuation-and-capitals | A2 | Punctuation and Capitals',
        'word-formation | B2 | Word Formation',
      ],
    ],
    [
      'conditionals',
      [
        'zero-conditional | A2 | Zero Conditional',
        'first-conditional | A2 | First Conditional',
        'second-conditional | B1 | Second Conditional',
        'third-conditional | B2 | Third Conditional',
        'wish-and-if-only | B2 | I wish, if only',
        'mixed-conditionals | C1 | Mixed Conditionals',
      ],
    ],
    [
      'passive',
      [
        'passive-voice | B1 | Passive Voice',
        'passive-tenses-and-modals | B2 | Passive: Tenses and Modals',
        'have-something-done | B2 | have something done',
      ],
    ],
    [
      'reported-speech',
      [
        'reported-statements | B1 | Reported Statements',
        'reported-questions-and-requests | B1 | Reported Questions and Requests',
      ],
    ],
    [
      'clauses',
      [
        'linking-words | A1 | and, but, because, so',
        'time-clauses | A2 | when, while, before, after',
        'relative-clauses | A2 | Relative Clauses',
        'contrast-reason-and-purpose | B2 | although, because of, so that',
      ],
    ],
    [
      'advanced-grammar',
      [
        "its-time-and-id-rather | B2 | it's time, I'd rather",
        'emphasis-and-ellipsis | B2 | Emphasis and Ellipsis',
        'inversion | C1 | Inversion',
        'cleft-sentences | C1 | Cleft Sentences',
        'participle-clauses | C1 | Participle Clauses',
        'subjunctive | C1 | Subjunctive',
      ],
    ],
  ])(
    '%s holds the agreed topics, levels and titles in order (covers: AC-2, spec 0009 AC-1, AC-2)',
    (id, expected) => {
      const line = (t: ReturnType<typeof listTopics>[number]) =>
        t.level === undefined ? t.id : `${t.id} | ${t.level} | ${t.title}`;
      expect(listTopics(id).map(line)).toEqual(expected);
    },
  );

  test('there are 79 topics, each with its own id, and only tenses lack a level (covers: spec 0009 AC-1, AC-2)', () => {
    const all = listCategories().flatMap((c) => listTopics(c.id));
    expect(all).toHaveLength(79);
    expect(new Set(all.map((t) => t.id)).size).toBe(79);
    all.forEach((t) => expect(t.level === undefined).toBe(t.categoryId === 'tenses'));
  });

  test('every new topic has a Polish subtitle (covers: spec 0009 AC-1)', () => {
    const without = listCategories()
      .flatMap((c) => listTopics(c.id))
      .filter((t) => t.subtitle === undefined);
    expect(without.map((t) => t.id)).toEqual([
      'choosing-a-tense',
      'present-simple-vs-continuous',
      'will-vs-going-to',
      'present-perfect-vs-past-simple',
      'articles',
    ]);
  });

  test('every topic has a title and a Polish summary (covers: AC-2)', () => {
    const all = listCategories().flatMap((c) => listTopics(c.id));
    all.forEach((topic) => {
      expect(topic.title.trim()).not.toBe('');
      expect(topic.summary.trim()).not.toBe('');
    });
  });

  test('every tense topic has a slot and the grid has 12 different topics (covers: AC-2)', () => {
    const tenses = listTopics('tenses');
    expect(tenses).toHaveLength(12);
    tenses.forEach((topic) => expect(topic.tense).toBeDefined());

    const grid = getTenseGrid();
    const cells = TENSE_TIMES.flatMap((time) => TENSE_ASPECTS.map((aspect) => grid[time][aspect]));
    expect(cells).toHaveLength(12);
    cells.forEach((cell) => expect(cell).toBeDefined());
    expect(new Set(cells.map((cell) => cell?.id)).size).toBe(12);
    expect(grid.present.simple?.id).toBe('present-simple');
    expect(grid.future.perfectContinuous?.id).toBe('future-perfect-continuous');
  });

  test('marks every tense as written (covers: AC-2, feature 9)', () => {
    const grid = getTenseGrid();
    const cells = TENSE_TIMES.flatMap((time) => TENSE_ASPECTS.map((aspect) => grid[time][aspect]));
    expect(cells.map((cell) => cell?.isWritten)).toEqual(Array(12).fill(true));
  });
});

describe('queries over fixtures', () => {
  const categories: readonly Category[] = [
    { id: 'a', title: 'A', summary: 'S' },
    { id: 'b', title: 'B', summary: 'S' },
  ];
  const topics: readonly Topic[] = [
    {
      id: 'one',
      categoryId: 'a',
      title: 'One',
      summary: 'S',
      tense: { time: 'past', aspect: 'simple' },
    },
    { id: 'two', categoryId: 'b', title: 'Two', summary: 'S' },
    {
      id: 'three',
      categoryId: 'a',
      title: 'Three',
      summary: 'S',
      tense: { time: 'past', aspect: 'simple' },
    },
  ];
  const lesson: Lesson = {
    review: 'checked',
    sections: [{ title: 'T', blocks: [{ type: 'text', text: 'x' }] }],
  };
  const queries = createQueries(categories, topics, { three: lesson });

  test('listTopics keeps catalog order and adds isWritten', () => {
    expect(queries.listTopics('a').map((t) => [t.id, t.isWritten])).toEqual([
      ['one', false],
      ['three', true],
    ]);
  });

  test('getCategory finds a category and gives undefined for anything else (covers: spec 0009 AC-9)', () => {
    expect(queries.getCategory('b')).toBe(categories[1]);
    for (const id of ['nope', '', 'constructor', '__proto__', undefined, null, 1, ['a']]) {
      expect(queries.getCategory(id)).toBeUndefined();
    }
  });

  test('listTopics returns an empty list for an unknown category', () => {
    expect(queries.listTopics('nope')).toEqual([]);
  });

  test('getTenseGrid leaves empty cells undefined and lets the first topic win a shared cell', () => {
    const grid = queries.getTenseGrid();
    expect(grid.past.simple?.id).toBe('one');
    expect(grid.present.simple).toBeUndefined();
    expect(Object.keys(grid)).toEqual([...TENSE_TIMES]);
    expect(Object.keys(grid.past)).toEqual([...TENSE_ASPECTS]);
  });
});
