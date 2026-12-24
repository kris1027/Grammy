// Polish text on the search page (spec 0011). AI draft: you check it.

export const SEARCH_TITLE = 'Szukaj';
export const SEARCH_PLACEHOLDER = 'Szukaj lekcji';
export const BROWSE_TOPICS = 'Przeglądaj tematy';
export const NO_RESULTS_SPOKEN = 'Brak wyników';

export const noResultsLine = (typed: string): string => `Brak wyników dla „${typed}”.`;
export const resultsSpoken = (count: number): string => `Wyniki: ${count}`;

/** Why a lesson was found, when it was one of its hidden words. */
export const matchedLine = (word: string): string => `pasuje: ${word}`;
export const spokenLevel = (level: string): string => `poziom ${level}`;
