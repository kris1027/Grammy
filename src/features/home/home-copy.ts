import type { TopicId } from '@/features/lessons';

// Polish text on the start page (specs 0005 and 0012). AI draft: you check it.

export const GREETING = 'Cześć!';
export const FIRST_LAUNCH_LINE = 'Zaczynamy?';
export const RETURN_LINE = 'Uczymy się dalej?';

export const START_HEADING = 'Zacznij tutaj';
export const START_CARD_LABEL_PREFIX = 'Otwórz lekcję: ';
export const CONTINUE_HEADING = 'Kontynuuj';
export const CONTINUE_CARD_LABEL_PREFIX = 'Kontynuuj lekcję: ';
export const NEXT_HEADING = 'Następna lekcja';
export const NEXT_CARD_LABEL_PREFIX = 'Następna lekcja: ';

/** The first launch card. Once you open a written lesson, `Kontynuuj` or `Następna lekcja` takes its place (spec 0006). */
export const START_TOPIC_ID: TopicId = 'present-simple';

/** In place of the lesson card once no lesson is left to offer. */
export const ALL_LEARNED = 'Wszystkie lekcje nauczone!';

/** Which Polish plural a number takes: 1, then 2 to 4 (but not 12 to 14), then the rest. */
const plural = (n: number, one: string, few: string, many: string): string => {
  if (n === 1) return one;
  const last = n % 10;
  const teen = n % 100 >= 12 && n % 100 <= 14;
  return last >= 2 && last <= 4 && !teen ? few : many;
};

export const streakText = (days: number): string => `${days} ${days === 1 ? 'dzień' : 'dni'}`;
export const streakLabel = (days: number, reached: boolean): string =>
  `Seria: ${streakText(days)}. ${
    reached ? 'Dzisiejszy cel osiągnięty.' : 'Dzisiejszy cel jeszcze przed tobą.'
  }`;

export const GOAL_TITLE = 'Cel na dziś: min. 15 minut';
export const GOAL_REACHED_TITLE = 'Cel na dziś osiągnięty!';
export const GOAL_REACHED_LINE = 'Świetna robota. Do zobaczenia jutro!';
export const minutesLeftLine = (left: number): string =>
  `Jeszcze ${left} ${plural(left, 'minuta', 'minuty', 'minut')} nauki w aplikacji`;
export const ringText = (minutes: number, goal: number): string => `${minutes}/${goal}`;
export const ringLabel = (minutes: number, goal: number): string => `${minutes} z ${goal} minut`;

export const sectionsText = (read: number, all: number): string => `${read} z ${all}`;
export const sectionsLabel = (read: number, all: number): string =>
  `przeczytane ${sectionsText(read, all)} części`;

export const QUESTIONS_HEADING = 'Szybkie pytania';
/** What VoiceOver says for the empty gap in a sentence. */
export const GAP_LABEL = 'luka';
export const RIGHT_LABEL = 'poprawna odpowiedź';
export const WRONG_LABEL = 'błędna odpowiedź';

export const CHOOSE_LINE = 'Wybierz poprawną formę.';
export const ALL_RIGHT_LINE = 'Brawo! Wszystkie odpowiedzi poprawne.';
export const scoreLine = (right: number, all: number): string => `Wynik: ${right} z ${all}.`;
export const rightLine = (right: number, all: number): string =>
  `Świetnie! ${scoreLine(right, all)}`;
