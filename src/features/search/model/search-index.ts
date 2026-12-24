import {
  plainText,
  type Category,
  type CategoryId,
  type LessonLookup,
  type TopicId,
  type TopicStatus,
} from '@/features/lessons';

import { foldWords } from './fold-words';

/** A keyword or a table word as written, with its search words. */
export type SearchPhrase = {
  readonly text: string;
  readonly words: readonly string[];
};

export type SearchEntry = {
  readonly topic: TopicStatus<TopicId>;
  readonly category: Category<CategoryId>;
  readonly phrases: readonly SearchPhrase[];
  /** The search words of each field, best field first, in the order of `FIELDS`. */
  readonly fields: readonly (readonly string[])[];
};

/** Best first: a lesson found by its title comes before one found by its summary. */
export const FIELDS = ['title', 'subtitle', 'keywords', 'category', 'summary'] as const;
export const KEYWORD_RANK = FIELDS.indexOf('keywords');

export type SearchSource = {
  /** In catalog order, which is also the order of equal results. */
  readonly categories: readonly Category<CategoryId>[];
  readonly topicsOf: (id: CategoryId) => readonly TopicStatus<TopicId>[];
  readonly lessonOf: (id: TopicId) => LessonLookup<TopicId>;
  readonly keywords: Readonly<Partial<Record<TopicId, readonly string[]>>>;
};

/** The two full word lists. Their tables are searched too, and no other lesson text is. */
const WORD_LIST_IDS: readonly TopicId[] = ['irregular-verbs', 'phrasal-verbs'];

const phrasesInCell = (cell: string): readonly string[] =>
  plainText(cell)
    .replace(/\([^)]*\)/g, ' ')
    .split(/[,;/]/)
    .map((phrase) => phrase.replace(/\s+/g, ' ').trim())
    .filter((phrase) => phrase !== '');

/** Every word of the captioned tables, both columns, so `go, went, gone` gives three. */
const tableWords = (id: TopicId, lookup: LessonLookup<TopicId>): readonly string[] =>
  lookup.kind === 'ok' && WORD_LIST_IDS.includes(id)
    ? lookup.lesson.sections
        .flatMap((section) => section.blocks)
        .flatMap((block) =>
          block.type === 'table' && block.caption !== undefined ? block.rows.flat() : [],
        )
        .flatMap(phrasesInCell)
    : [];

/** One entry per topic of the catalog. A new lesson shows up in search by itself. */
export const buildSearchIndex = ({
  categories,
  topicsOf,
  lessonOf,
  keywords,
}: SearchSource): readonly SearchEntry[] =>
  categories.flatMap((category) =>
    topicsOf(category.id).map((topic) => {
      const phrases = [
        ...(keywords[topic.id] ?? []),
        ...tableWords(topic.id, lessonOf(topic.id)),
      ].map((text) => ({ text, words: foldWords(text) }));
      const words = {
        title: foldWords(topic.title),
        subtitle: foldWords(topic.subtitle ?? ''),
        keywords: phrases.flatMap((phrase) => phrase.words),
        category: foldWords(category.title),
        summary: foldWords(topic.summary),
      };
      return { topic, category, phrases, fields: FIELDS.map((field) => words[field]) };
    }),
  );
