import { foldWords } from './fold-words';
import { KEYWORD_RANK, type SearchEntry, type SearchPhrase } from './search-index';

export type SearchResult = Pick<SearchEntry, 'topic' | 'category'> & {
  /** The keyword that matched, as written. Only when a keyword was the best match. */
  readonly reason?: string;
};

export type SearchOutcome =
  /** Nothing to look for yet, so the page lists every lesson. */
  | { readonly kind: 'browse' }
  | { readonly kind: 'results'; readonly items: readonly SearchResult[] };

type WordMatch = {
  readonly typed: string;
  /** Position in `FIELDS` of the best field with a match. */
  readonly rank: number;
  /** The typed word is a whole word there, not only the start of one. */
  readonly whole: boolean;
};

const startsAny = (words: readonly string[], typed: string): boolean =>
  words.some((word) => word.startsWith(typed));

const matchWord = (entry: SearchEntry, typed: string): WordMatch | undefined => {
  const rank = entry.fields.findIndex((words) => startsAny(words, typed));
  return rank === -1
    ? undefined
    : { typed, rank, whole: entry.fields[rank]?.includes(typed) === true };
};

/** The phrase that explains the most typed words, the first one on a tie. */
const reasonFor = (
  phrases: readonly SearchPhrase[],
  typedWords: readonly string[],
): string | undefined => {
  const hits = phrases.map(
    ({ words }) => typedWords.filter((typed) => startsAny(words, typed)).length,
  );
  const most = Math.max(0, ...hits);
  return most === 0 ? undefined : phrases[hits.indexOf(most)]?.text;
};

/**
 * Finds lessons where every typed word starts a word somewhere in the entry. A lesson ranks by
 * its worst typed word, then whole word matches come first, then catalog order decides.
 */
export const searchLessons = (index: readonly SearchEntry[], query: string): SearchOutcome => {
  const typedWords = foldWords(query);
  if (typedWords.length === 0) return { kind: 'browse' };

  const found = index.flatMap((entry) => {
    const matches = typedWords.flatMap((typed) => matchWord(entry, typed) ?? []);
    if (matches.length < typedWords.length) return [];
    return [
      {
        rank: Math.max(...matches.map((match) => match.rank)),
        partly: matches.every((match) => match.whole) ? 0 : 1,
        item: {
          topic: entry.topic,
          category: entry.category,
          reason: reasonFor(
            entry.phrases,
            matches.filter(({ rank }) => rank === KEYWORD_RANK).map(({ typed }) => typed),
          ),
        },
      },
    ];
  });

  return {
    kind: 'results',
    // Sorting is stable, so equal lessons keep their catalog order.
    items: [...found]
      .sort((a, b) => a.rank - b.rank || a.partly - b.partly)
      .map(({ item }) => item),
  };
};
