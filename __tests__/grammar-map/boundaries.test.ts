import { importsIn, isInside } from '../../test-fixtures/source-imports';

// Import rules from spec 0009 (covers: AC-3).

const GRAMMAR_MAP = 'src/features/grammar-map';
const ALLOWED: readonly string[] = [
  'src/features/lessons',
  'src/features/progress',
  'react',
  'react-native',
  'expo-router',
];

test('the grammar map imports only the lessons and progress doors, src/ui and its own files', () => {
  const imports = importsIn(GRAMMAR_MAP);
  expect(imports.length).toBeGreaterThan(0);
  const offenders = imports.filter(
    ({ target }) =>
      !ALLOWED.includes(target) && !isInside('src/ui', target) && !isInside(GRAMMAR_MAP, target),
  );
  expect(offenders).toEqual([]);
});

test('lessons and progress never import the grammar map', () => {
  const offenders = ['src/features/lessons', 'src/features/progress']
    .flatMap(importsIn)
    .filter(({ target }) => target === GRAMMAR_MAP || isInside(GRAMMAR_MAP, target));
  expect(offenders).toEqual([]);
});

test('other features reach the grammar map only through its door', () => {
  const offenders = importsIn('src')
    .filter(({ file }) => !isInside(GRAMMAR_MAP, file))
    .filter(({ target }) => isInside(GRAMMAR_MAP, target));
  expect(offenders).toEqual([]);
});
