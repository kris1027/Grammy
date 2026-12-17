/** Drops one final full stop, so a sentence can sit inside a comma joined label. A final `…` stays. */
export const withoutFinalPeriod = (text: string): string => text.replace(/\.$/, '');
