// Polish text inside progress (spec 0006). AI draft: you check it (AC-11).

export const MARK_LEARNED = 'Oznacz jako nauczone';
export const LEARNED = 'Nauczone';
export const UNMARK_HINT = 'Stuknij, aby cofnąć';

/** `n` learned out of `m` written lessons: the tense map (spec 0006) and categories (spec 0009). */
export const learnedCountLine = (n: number, m: number): string =>
  `Nauczone: ${n} z ${m} ${m === 1 ? 'gotowej lekcji' : 'gotowych lekcji'}`;
