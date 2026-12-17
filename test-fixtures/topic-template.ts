// The light lesson template from spec 0009 (*Lesson template*), for every lesson outside
// the `tenses` and `tense-guide` categories. Whether a topic needs a `Budowa` section is
// judged when the lesson is reviewed, not here.

import { plainText } from '@/features/lessons';
import type { Block, Lesson } from '@/features/lessons/model/types';
import { columnMinWidths, tableNeedsScroll } from '@/ui/sketch-table';
import { spacing } from '@/ui/theme';

export const FIRST_SECTION = 'Najważniejsze';
export const LAST_SECTION = 'Typowe błędy';
export const MAX_CELL = 40;
/** The narrowest iPhone (375 points) minus the `Screen` side padding (spec 0008). */
const PHONE_WIDTH = 375 - 2 * spacing.lg;
const MAX_KEY_SENTENCES = 3;
const MIN_MIDDLE = 2;
const MAX_MIDDLE = 5;
const MIN_MISTAKES = 2;

type Table = Extract<Block, { readonly type: 'table' }>;

/** Short forms whose full stop never ends a sentence. */
const ABBREVIATIONS = /(?<!\p{L})(np|tzn|tzw|m\.in)\./gu;
/** These can close a sentence, so their full stop is skipped only before a small letter. */
const CLOSING_ABBREVIATIONS = /(?<!\p{L})(itd|itp)\.(?=\s+\p{Ll})/gu;

const sentenceCount = (text: string): number =>
  plainText(text)
    .replace(ABBREVIATIONS, '')
    .replace(CLOSING_ABBREVIATIONS, '')
    .split(/[.!?…]+(?=\s|$)/)
    .filter((sentence) => sentence.trim() !== '').length;

/** True when the table needs no sideways scroll at the default text size. */
export const tableFitsPhone = (table: Table): boolean => {
  const header = (table.header ?? []).map(plainText);
  const rows = table.rows.map((row) => row.map(plainText));
  const columns = Math.max(header.length, ...rows.map((row) => row.length));
  return !tableNeedsScroll(columnMinWidths([header, ...rows], columns, 1), PHONE_WIDTH);
};

const checkFirst = (lesson: Lesson): readonly string[] => {
  const first = lesson.sections[0];
  if (first?.title !== FIRST_SECTION) return [`the first section is not ${FIRST_SECTION}`];
  const opening = first.blocks[0];
  return [
    ...(opening?.type !== 'text'
      ? [`${FIRST_SECTION} does not open with a text block`]
      : sentenceCount(opening.text) > MAX_KEY_SENTENCES
        ? [`the key point is longer than ${MAX_KEY_SENTENCES} sentences`]
        : []),
    ...(first.blocks.some((block) => block.type === 'examples')
      ? []
      : [`${FIRST_SECTION} has no examples`]),
  ];
};

const checkMiddle = (lesson: Lesson): readonly string[] => {
  const count = lesson.sections.length - 2;
  return count < MIN_MIDDLE || count > MAX_MIDDLE
    ? [`${Math.max(count, 0)} middle sections, expected ${MIN_MIDDLE} to ${MAX_MIDDLE}`]
    : [];
};

const checkLast = (lesson: Lesson): readonly string[] => {
  const last = lesson.sections.at(-1);
  if (last?.title !== LAST_SECTION) return [`the last section is not ${LAST_SECTION}`];
  const mistakes = last.blocks.filter((block) => block.type === 'mistake').length;
  return mistakes < MIN_MISTAKES
    ? [`${LAST_SECTION} has ${mistakes} mistakes, expected at least ${MIN_MISTAKES}`]
    : [];
};

const checkTables = (lesson: Lesson): readonly string[] =>
  lesson.sections.flatMap((section) =>
    section.blocks.flatMap((block) => {
      if (block.type !== 'table') return [];
      const long = [...(block.header ?? []), ...block.rows.flat()].filter(
        (cell) => plainText(cell).length > MAX_CELL,
      );
      return [
        ...long.map((cell) => `${section.title}: cell over ${MAX_CELL} characters: ${cell}`),
        ...(tableFitsPhone(block) ? [] : [`${section.title}: a table scrolls sideways`]),
      ];
    }),
  );

/** Every way the lesson breaks the template, or an empty list. */
export const findTemplateProblems = (lesson: Lesson): readonly string[] => [
  ...checkFirst(lesson),
  ...checkMiddle(lesson),
  ...checkLast(lesson),
  ...checkTables(lesson),
  ...((lesson.related ?? []).length === 0 ? ['no related topic'] : []),
];
