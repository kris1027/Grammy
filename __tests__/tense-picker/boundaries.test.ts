import { importsIn, isInside } from '../../test-fixtures/source-imports';

// Import rules from spec 0007 (Key invariants, covers: AC-9).

const PICKER = 'src/features/tense-picker';
const ALLOWED: readonly string[] = [
  'src/features/lessons',
  'src/features/progress',
  'react',
  'react-native',
];

test('the picker imports only lessons, progress, src/ui, React and its own files', () => {
  const imports = importsIn(PICKER);
  expect(imports.length).toBeGreaterThan(0);
  const offenders = imports.filter(
    ({ target }) =>
      !ALLOWED.includes(target) && !isInside('src/ui', target) && !isInside(PICKER, target),
  );
  expect(offenders).toEqual([]);
});

test('home imports nothing from the picker', () => {
  const offenders = importsIn('src/features/home').filter(
    ({ target }) => target === PICKER || isInside(PICKER, target),
  );
  expect(offenders).toEqual([]);
});
