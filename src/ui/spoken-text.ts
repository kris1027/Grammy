/** Drops one final full stop, so a sentence can sit inside a comma joined label. A final `…` stays. */
export const withoutFinalPeriod = (text: string): string => text.replace(/\.$/, '');

/** Joins the parts of a spoken label with commas, leaving out the ones that do not apply. */
export const joinLabel = (parts: readonly (string | undefined)[]): string =>
  parts.filter((part) => part !== undefined).join(', ');
