import { sourcesIn } from '../test-fixtures/source-imports';

// Spec 0010, Key invariants. These scans fail on a look that belongs only in
// src/ui/theme.ts, or that the calm redesign removed for good.

const matchesIn = (dirs: readonly string[], pattern: RegExp, allowed: readonly string[] = []) =>
  dirs
    .flatMap(sourcesIn)
    .filter(({ path }) => !allowed.includes(path))
    .flatMap(({ path, text }) => (text.match(pattern) ?? []).map((found) => `${path}: ${found}`));

test('no hex colour literal in src/ outside theme.ts (covers: AC-1)', () => {
  expect(matchesIn(['src'], /#[0-9a-fA-F]{3,8}\b/g, ['src/ui/theme.ts'])).toEqual([]);
});

test('no font family in src/: every text uses the system font (covers: AC-3)', () => {
  expect(matchesIn(['src'], /fontFamily/g)).toEqual([]);
});

test('the card shadow is the only one, and no border but the hairline (covers: AC-5, spec 0012 AC-12)', () => {
  expect(matchesIn(['src'], /shadowOffset|shadowColor/g)).toEqual([]);
  expect(matchesIn(['src'], /boxShadow/g, ['src/ui/theme.ts', 'src/ui/card.tsx'])).toEqual([]);
  expect(matchesIn(['src'], /border\w*Width: (?!border\.hairline\b).*/g)).toEqual([]);
});

test('font sizes and weights come only from the type scale (covers: AC-23)', () => {
  expect(
    matchesIn(['src'], /font(?:Size|Weight): (?!typeScale\.|number\b).*/g, ['src/ui/theme.ts']),
  ).toEqual([]);
});

test('the sketch part names are gone from the code and the tests (covers: AC-5)', () => {
  // Built from pieces, so this file does not find itself.
  const names = [
    ['Sketch', 'Card'],
    ['Sketch', 'Table'],
    ['Speech', 'Bubble'],
    ['Number', 'Badge'],
  ].map((pieces) => pieces.join(''));

  expect(matchesIn(['src', '__tests__'], new RegExp(names.join('|'), 'g'))).toEqual([]);
});
