import type { TopicId } from '@/features/lessons';

// Polish text on the home screen (spec 0005). AI draft: you check it (AC-11).

/** What VoiceOver reads for the logo, the page's only heading of its own. */
export const LOGO_LABEL = 'Grammy, gramatyka angielska';
export const START_HEADING = 'Zacznij tutaj';
export const START_CARD_LABEL_PREFIX = 'Otwórz lekcję: ';

export const CONTINUE_HEADING = 'Kontynuuj';
export const CONTINUE_CARD_LABEL_PREFIX = 'Kontynuuj lekcję: ';
export const NEXT_HEADING = 'Następna lekcja';
export const NEXT_CARD_LABEL_PREFIX = 'Następna lekcja: ';

/** The first launch card. Once you open a written lesson, `Kontynuuj` or `Następna lekcja` takes its place (spec 0006). */
export const START_TOPIC_ID: TopicId = 'present-simple';

/** Under the logo once no lesson is left to offer. */
export const ALL_LEARNED = 'Wszystkie lekcje nauczone!';
