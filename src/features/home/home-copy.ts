import type { TopicId } from '@/features/lessons';

// Polish text on the home screen (spec 0005). AI draft: you check it (AC-11).

export const HOME_TITLE = 'Gramatyka angielska';
export const START_HEADING = 'Zacznij tutaj';
export const START_CARD_LABEL_PREFIX = 'Otwórz lekcję: ';
export const INTRO =
  'Angielski ma **12 czasów**. Każdy łączy dwie rzeczy: **kiedy** coś się dzieje (teraźniejszość, przeszłość albo przyszłość) i **jak** na to patrzysz: jako fakt (Simple), jako coś w trakcie (Continuous), jako coś już zrobionego (Perfect) albo jako coś, co trwa aż do jakiegoś momentu (Perfect Continuous). Na mapie poniżej każdy blok to jeden okres, a jego cztery kafelki zawsze stoją w tej samej kolejności.';
export const MAP_HEADING = 'Mapa czasów';
export const OTHER_TOPICS_HEADING = 'Inne tematy';

export const CONTINUE_HEADING = 'Kontynuuj';
export const CONTINUE_CARD_LABEL_PREFIX = 'Kontynuuj lekcję: ';
export const NEXT_HEADING = 'Następna lekcja';
export const NEXT_CARD_LABEL_PREFIX = 'Następna lekcja: ';

/** The count line under `Mapa czasów` (spec 0006, AC-3). */
export const learnedCountLine = (n: number, m: number): string =>
  `Nauczone: ${n} z ${m} ${m === 1 ? 'gotowej lekcji' : 'gotowych lekcji'}`;

/** The first launch card. Once you open a written lesson, `Kontynuuj` or `Następna lekcja` takes its place (spec 0006). */
export const START_TOPIC_ID: TopicId = 'present-simple';

/** The card under the intro that opens the tense picker (spec 0007). AI draft: you check it. */
export const GUIDE_CARD_TITLE = 'Nie wiesz, który czas wybrać?';
export const GUIDE_CARD_LINE = 'Odpowiedz na dwa pytania.';
export const GUIDE_CARD_LABEL = 'Otwórz przewodnik: jak wybrać czas';
