// Polish text on the category cards and the category page (spec 0009). AI drafted,
// checked by the author (AC-15).

export const OTHER_TOPICS_HEADING = 'Inne tematy';
export const CATEGORY_NOT_READY = 'Lekcje jeszcze niegotowe';
export const CATEGORY_NOT_FOUND = 'Nie znaleziono kategorii';

export const levelsFromTo = (lowest: string, highest: string): string => `${lowest} do ${highest}`;

/** The level as VoiceOver reads it inside a card label. */
export const spokenLevel = (range: string): string => `poziom ${range}`;
