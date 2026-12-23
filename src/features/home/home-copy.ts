import type { TopicId } from '@/features/lessons';

// Polish text on the home screen (spec 0005). AI draft: you check it (AC-11).

export const HOME_TITLE = 'Gramatyka angielska';
export const START_HEADING = 'Zacznij tutaj';
export const START_CARD_LABEL_PREFIX = 'Otwórz lekcję: ';
export const INTRO =
  'Angielski ma **12 czasów**. Każdy mówi, **kiedy** coś się dzieje i **jak** na to patrzysz.';
/** Under the intro. Opens the guide lesson, `GUIDE_TOPIC_ID` in lessons. */
export const INTRO_LINK = 'Jak to działa?';
/** What VoiceOver reads for `INTRO_LINK`, the same as on the tense picker. */
export const INTRO_LINK_LABEL = 'Otwórz lekcję: Jak wybrać czas?';
export const MAP_HEADING = 'Mapa czasów';

export const CONTINUE_HEADING = 'Kontynuuj';
export const CONTINUE_CARD_LABEL_PREFIX = 'Kontynuuj lekcję: ';
export const NEXT_HEADING = 'Następna lekcja';
export const NEXT_CARD_LABEL_PREFIX = 'Następna lekcja: ';

/** The first launch card. Once you open a written lesson, `Kontynuuj` or `Następna lekcja` takes its place (spec 0006). */
export const START_TOPIC_ID: TopicId = 'present-simple';

/** The card under the intro that opens the tense picker (spec 0007). AI draft: you check it. */
export const GUIDE_CARD_TITLE = 'Nie wiesz, który czas wybrać?';
export const GUIDE_CARD_LINE = 'Odpowiedz na dwa pytania.';
export const GUIDE_CARD_LABEL = 'Otwórz przewodnik: jak wybrać czas';
