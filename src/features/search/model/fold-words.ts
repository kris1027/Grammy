/**
 * A text as plain search words: lower case, no Polish accents, no apostrophes, split on
 * everything that is not a letter or a digit. So `Don’t` is `dont` and `Główny` is `glowny`.
 */
export const foldWords = (text: string): readonly string[] =>
  text
    .toLowerCase()
    .replaceAll('ł', 'l') // the one Polish letter NFD does not take apart
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/['’‘]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((word) => word !== '');
