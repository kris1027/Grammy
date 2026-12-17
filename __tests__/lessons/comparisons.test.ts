import {
  getLesson,
  listTopics,
  parseInline,
  plainText,
  type Block,
  TopicId,
} from '@/features/lessons';
import { spacing } from '@/ui/theme';
import { columnMinWidths, tableNeedsScroll } from '@/ui/sketch-table';

// The comparison template from spec 0008. The pairs share the `tense-guide` category with
// the guide lesson (spec 0009), so a new pair is listed here and in PAIR_SIDES.

const PAIRS = [
  'present-simple-vs-continuous',
  'will-vs-going-to',
  'present-perfect-vs-past-simple',
] as const satisfies readonly TopicId[];

/** The `[<A>, <B>]` names of each pair, used in section titles and table headers (AC-3). */
const PAIR_SIDES: Readonly<Partial<Record<TopicId, readonly [string, string]>>> = {
  'present-simple-vs-continuous': ['Present Simple', 'Present Continuous'],
  'present-perfect-vs-past-simple': ['Present Perfect', 'Past Simple'],
  'will-vs-going-to': ['will', 'going to'],
};

/** Each pair's `related` (AC-11). */
const PAIR_RELATED: Readonly<Partial<Record<TopicId, readonly TopicId[]>>> = {
  'present-simple-vs-continuous': ['present-simple', 'present-continuous'],
  'present-perfect-vs-past-simple': ['present-perfect', 'past-simple'],
  'will-vs-going-to': ['future-simple', 'present-continuous'],
};

/** The tense lessons that link to each pair from their `X czy Y?` section (AC-11). */
const TENSE_LINKS: readonly (readonly [TopicId, TopicId])[] = [
  ['present-simple', 'present-simple-vs-continuous'],
  ['present-continuous', 'present-simple-vs-continuous'],
  ['present-perfect', 'present-perfect-vs-past-simple'],
  ['past-simple', 'present-perfect-vs-past-simple'],
  ['future-simple', 'will-vs-going-to'],
];

/** The guide lesson spots that link to each pair (AC-11). */
const GUIDE_LINKS: readonly (readonly [string, TopicId])[] = [
  ['Yesterday I have seen him.', 'present-perfect-vs-past-simple'],
  ['I am knowing him for years.', 'present-simple-vs-continuous'],
  ["I'm going to visit Gran", 'will-vs-going-to'],
];

const GOING_TO_FORMULA = {
  type: 'formula',
  label: 'Budowa',
  parts: ['am / is / are', '+ going to', '+ forma podstawowa'],
};

const MAX_CELL = 40;
/** The narrowest iPhone (375 points) minus the `Screen` side padding (spec 0008). */
const PHONE_WIDTH = 375 - 2 * spacing.lg;

const lessonOf = (id: TopicId) => {
  const found = getLesson(id);
  if (found.kind !== 'ok') throw new Error(`${id} is not written`);
  return found.lesson;
};

const linksIn = (text: string): readonly string[] =>
  parseInline(text).flatMap((span) => (span.kind === 'link' ? [span.topicId] : []));

const tablesOf = (blocks: readonly Block[]) =>
  blocks.flatMap((block) => (block.type === 'table' ? [block] : []));

const pairTopics = listTopics('tense-guide').filter((topic) => topic.id !== 'choosing-a-tense');

test('the guide category holds the three pairs in order, with no tense slot (covers: AC-1, spec 0009 AC-1)', () => {
  expect(pairTopics.map((t) => [t.id, t.title, t.isWritten])).toEqual([
    ['present-simple-vs-continuous', 'Present Simple czy Continuous?', true],
    ['will-vs-going-to', 'will czy going to?', true],
    ['present-perfect-vs-past-simple', 'Present Perfect czy Past Simple?', true],
  ]);
  pairTopics.forEach((topic) => {
    expect(topic.tense).toBeUndefined();
    expect(topic.subtitle).toBeUndefined();
    expect(topic.summary.trim()).not.toBe('');
  });
});

describe.each(PAIRS)('comparison %s', (id) => {
  const sides = PAIR_SIDES[id];
  if (sides === undefined) throw new Error(`add ${id} to PAIR_SIDES`);
  const [a, b] = sides;
  const lesson = lessonOf(id);
  const section = (title: string) => {
    const found = lesson.sections.find((s) => s.title === title);
    if (found === undefined) throw new Error(`${id} has no section ${title}`);
    return found.blocks;
  };

  test('has the 5 sections in order (covers: AC-3)', () => {
    expect(lesson.sections.map((s) => s.title)).toEqual([
      'Najważniejsza różnica',
      `${a}: kiedy?`,
      `${b}: kiedy?`,
      'Pułapki',
      'Słowa sygnałowe',
    ]);
  });

  test('opens with at most 2 sentences, then a 2 column table of 2 to 4 rows (covers: AC-4)', () => {
    const [first, second] = section('Najważniejsza różnica');
    if (first?.type !== 'text' || second?.type !== 'table') throw new Error('wrong blocks');
    expect(plainText(first.text).match(/[.!?](\s|$)/g)?.length).toBeLessThanOrEqual(2);
    expect(second.header).toEqual([a, b]);
    expect(second.rows.length).toBeGreaterThanOrEqual(2);
    expect(second.rows.length).toBeLessThanOrEqual(4);
    second.rows.forEach((row) => expect(row).toHaveLength(2));
  });

  test.each([a, b])(
    '`%s: kiedy?` holds a list, 3 to 5 noted examples, then tips (covers: AC-5)',
    (side) => {
      const blocks = section(`${side}: kiedy?`);
      const rest = side === 'going to' ? blocks.slice(1) : blocks;
      if (side === 'going to') expect(blocks[0]).toEqual(GOING_TO_FORMULA);

      expect(rest.map((block) => block.type)[0]).toBe('list');
      expect(rest[1]?.type).toBe('examples');
      const tips = rest.slice(2);
      expect(tips.length).toBeGreaterThan(0);
      tips.forEach((block) => expect(block.type).toBe('tip'));

      const examples = rest[1];
      if (examples?.type !== 'examples') throw new Error('no examples');
      expect(examples.items.length).toBeGreaterThanOrEqual(3);
      expect(examples.items.length).toBeLessThanOrEqual(5);
      examples.items.forEach((item) => expect(item.note?.trim()).toBeTruthy());
    },
  );

  test('`Pułapki` holds 2 to 4 mistakes with a note (covers: AC-7)', () => {
    const blocks = section('Pułapki');
    expect(blocks.length).toBeGreaterThanOrEqual(2);
    expect(blocks.length).toBeLessThanOrEqual(4);
    blocks.forEach((block) => {
      expect(block.type).toBe('mistake');
      if (block.type === 'mistake') expect(block.note?.trim()).toBeTruthy();
    });
  });

  test('`Pułapki` adds new mistakes, not ones from the guide (covers: AC-7)', () => {
    const guideWrong = lessonOf('choosing-a-tense').sections.flatMap((s) =>
      s.blocks.flatMap((block) => (block.type === 'mistake' ? [block.wrong] : [])),
    );
    section('Pułapki').forEach((block) => {
      if (block.type === 'mistake') expect(guideWrong).not.toContain(block.wrong);
    });
  });

  test('`Słowa sygnałowe` has a 2 column table headed by the pair (covers: AC-8)', () => {
    const [table] = tablesOf(section('Słowa sygnałowe'));
    expect(table?.header).toEqual([a, b]);
    table?.rows.forEach((row) => expect(row).toHaveLength(2));
  });

  test('every table cell is short (covers: AC-4, AC-8, AC-10)', () => {
    tablesOf(lesson.sections.flatMap((s) => s.blocks)).forEach((table) =>
      [...(table.header ?? []), ...table.rows.flat()].forEach((cell) =>
        expect(plainText(cell).length).toBeLessThanOrEqual(MAX_CELL),
      ),
    );
  });

  test('every table fits a 375 point iPhone at the default text size (covers: AC-10)', () => {
    tablesOf(lesson.sections.flatMap((s) => s.blocks)).forEach((table) => {
      const header = (table.header ?? []).map(plainText);
      const rows = table.rows.map((row) => row.map(plainText));
      const columns = Math.max(header.length, ...rows.map((row) => row.length));
      const widths = columnMinWidths([header, ...rows], columns, 1);
      expect(tableNeedsScroll(widths, PHONE_WIDTH)).toBe(false);
    });
  });

  test('lists its two lessons as related (covers: AC-11)', () => {
    expect(lesson.related).toEqual(PAIR_RELATED[id]);
  });
});

test('the going to side ends with the Present Continuous tip, after the evidence tip (covers: AC-6, AC-9)', () => {
  const blocks =
    lessonOf('will-vs-going-to').sections.find((s) => s.title === 'going to: kiedy?')?.blocks ?? [];
  const last = blocks.at(-1);
  if (last?.type !== 'tip') throw new Error('the section does not end with a tip');
  expect(linksIn(last.text)).toEqual(['present-continuous']);
  expect(blocks.filter((block) => block.type === 'tip')).toHaveLength(2);
});

test.each(TENSE_LINKS)(
  '%s links to %s from its last section and related (covers: AC-11)',
  (tense, pair) => {
    const lesson = lessonOf(tense);
    const last = lesson.sections.at(-1)?.blocks.at(-1);
    expect(last).toEqual({ type: 'text', text: `Więcej przykładów i pułapek: [[${pair}]]` });
    expect(lesson.related?.at(-1)).toBe(pair);
  },
);

test.each(GUIDE_LINKS)('the guide links `%s` to %s (covers: AC-11)', (spot, pair) => {
  const texts = lessonOf('choosing-a-tense').sections.flatMap((s) =>
    s.blocks.flatMap((block) => {
      if (block.type === 'mistake') return block.wrong === spot ? [block.note ?? ''] : [];
      if (block.type === 'tip') return block.text.includes(spot) ? [block.text] : [];
      return [];
    }),
  );
  expect(texts).toHaveLength(1);
  expect(texts[0]?.endsWith(` Porównanie: [[${pair}]]`)).toBe(true);
});
