import {
  getLesson,
  getTenseGrid,
  parseInline,
  TENSE_ASPECTS,
  TENSE_TIME_LABELS,
  TENSE_TIMES,
} from '@/features/lessons';
import { VIEW_CHOICES } from '@/features/tense-picker/picker-copy';

// The guide lesson `Jak wybrać czas?` (spec 0007, covers: AC-7).

const lesson = (() => {
  const found = getLesson('choosing-a-tense');
  if (found.kind !== 'ok') throw new Error('choosing-a-tense is not written');
  return found.lesson;
})();

const section = (title: string) => {
  const found = lesson.sections.find((s) => s.title === title);
  if (found === undefined) throw new Error(`no section ${title}`);
  return found;
};

const allTensesTable = () => {
  const table = section('Wszystkie 12 czasów').blocks.find((b) => b.type === 'table');
  if (table?.type !== 'table') throw new Error('no table');
  return table;
};

const GRID = TENSE_TIMES.flatMap((time) => TENSE_ASPECTS.map((aspect) => ({ time, aspect })));

test('has the 6 sections in order', () => {
  expect(lesson.sections.map((s) => s.title)).toEqual([
    'Dwa pytania',
    'Pytanie 1: kiedy?',
    'Pytanie 2: jak na to patrzysz?',
    'Wszystkie 12 czasów',
    'Pułapki dla Polaków',
    'Słowa sygnałowe',
  ]);
});

test('starts as a draft until you check it (covers: AC-12)', () => {
  expect(lesson.review).toBe('draft');
});

test('`Wszystkie 12 czasów` links every tense, in grid order', () => {
  const linked = allTensesTable().rows.map((row) =>
    parseInline(row[0] ?? '').flatMap((span) => (span.kind === 'link' ? [span.topicId] : [])),
  );
  const grid = getTenseGrid();
  expect(linked).toEqual(GRID.map(({ time, aspect }) => [grid[time][aspect]?.id]));
});

test('`Kiedy` and `Jak` use the same names as the picker (no drift)', () => {
  expect(allTensesTable().rows.map((row) => [row[1], row[2]])).toEqual(
    GRID.map(({ time, aspect }) => [TENSE_TIME_LABELS[time], VIEW_CHOICES[aspect].name]),
  );
});

test('the guide has no tense slot, so the map keeps its 12 tenses (covers: AC-8)', () => {
  const found = getLesson('choosing-a-tense');
  expect(found.kind === 'ok' && found.topic.tense).toBeFalsy();
});
