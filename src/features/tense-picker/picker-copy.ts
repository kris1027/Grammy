import type { Example, TenseAspect, TenseTime } from '@/features/lessons';

// Polish text on the tense picker (spec 0007). AI draft: you check it with the
// spec 0004 Grammar checklist (AC-12).

export const PICKER_TITLE = 'Jak wybrać czas?';
export const PICKER_INTRO = 'Odpowiedz na dwa pytania o zdanie, które chcesz powiedzieć.';
export const HOW_IT_WORKS_LINK = 'Jak to działa?';
export const HOW_IT_WORKS_LABEL = 'Otwórz lekcję: Jak wybrać czas?';
export const TIME_QUESTION = '1. Kiedy to się dzieje?';
export const VIEW_QUESTION = '2. Jak na to patrzysz?';
export const RESULT_HEADING = 'Pasujący czas';
export const RESULT_INCOMPLETE = 'Odpowiedz na oba pytania, a pokażę pasujący czas.';
export const RESULT_EMPTY = 'Brak lekcji dla tej pary.';

/** What VoiceOver says when the result tense appears or changes (AC-5). */
export const resultAnnouncement = (title: string): string => `Pasuje: ${title}`;

/** The hint line under each time frame name. The name itself is `TENSE_TIME_LABELS`. */
export const TIME_HINTS: Readonly<Record<TenseTime, string>> = {
  present: 'teraz, zwykle, do dziś',
  past: 'wczoraj, rok temu, wcześniej',
  future: 'jutro, za rok, później',
};

export type ViewChoice = {
  /** Polish. */
  readonly name: string;
  /** The English aspect name, as on the tense map. */
  readonly aspectName: string;
  /** Polish. */
  readonly line: string;
  readonly example: Example;
};

/** The four ways to see an action. Examples stay in the present, all about one subject. */
export const VIEW_CHOICES: Readonly<Record<TenseAspect, ViewChoice>> = {
  simple: {
    name: 'Fakt',
    aspectName: 'Simple',
    line: 'Coś po prostu się dzieje: regularnie, zawsze albo raz.',
    example: { en: 'She drinks coffee every morning.', pl: 'Ona pije kawę każdego ranka.' },
  },
  continuous: {
    name: 'W trakcie',
    aspectName: 'Continuous',
    line: 'Coś trwa w danym momencie i jeszcze się nie skończyło.',
    example: { en: 'She is drinking coffee now.', pl: 'Ona teraz pije kawę.' },
  },
  perfect: {
    name: 'Już zrobione',
    aspectName: 'Perfect',
    line: 'Coś już się stało i liczy się skutek albo doświadczenie.',
    example: { en: 'She has already finished her coffee.', pl: 'Ona już skończyła kawę.' },
  },
  perfectContinuous: {
    name: 'Trwa aż do momentu',
    aspectName: 'Perfect Continuous',
    line: 'Coś trwa od jakiegoś czasu aż do danego momentu i liczy się, jak długo.',
    example: { en: 'She has been drinking coffee for an hour.', pl: 'Ona pije kawę od godziny.' },
  },
};
