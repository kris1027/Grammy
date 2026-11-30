/** The sign drawn before a formula part: `+` joins, `=` gives the result. */
export type FormulaSign = '+' | '=';

export type FormulaPart = {
  /** The sign drawn before this part; the first part has none. */
  readonly sign: FormulaSign | null;
  /** The part's text with any leading sign removed. */
  readonly text: string;
};

const LEADING_SIGN = /^([+=])\s+/;

/**
 * Splits formula parts into sign and text. A part may start with `+ ` or `= `
 * to choose its own sign (`'= czas'`); otherwise the sign is `+`. The sign is
 * never drawn twice, so `'+ going to'` shows as `+ going to`, not `+ + going to`.
 */
export const formulaParts = (parts: readonly string[]): readonly FormulaPart[] =>
  parts.map((part, index) => {
    const match = LEADING_SIGN.exec(part);
    const text = match === null ? part : part.slice(match[0].length);
    if (index === 0) return { sign: null, text: part };
    return { sign: match?.[1] === '=' ? '=' : '+', text };
  });

/** How a screen reader says each sign. */
export const signWord: Readonly<Record<FormulaSign, string>> = {
  '+': 'plus',
  '=': 'równa się',
};
