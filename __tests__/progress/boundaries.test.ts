import { importsIn, isInside, sourcesIn } from '../../test-fixtures/source-imports';

// Import rules from spec 0006 (covers: AC-9).

const PROGRESS = 'src/features/progress';
const HOME = 'src/features/home';

test('only the progress storage file imports expo-sqlite', () => {
  const users = importsIn('src')
    .filter(({ target }) => target.startsWith('expo-sqlite'))
    .map(({ file }) => file);

  expect([...new Set(users)]).toEqual(['src/features/progress/storage.ts']);
});

test('lessons never imports progress or home', () => {
  const offenders = importsIn('src/features/lessons').filter(({ target }) =>
    [PROGRESS, HOME].some((folder) => target === folder || isInside(folder, target)),
  );

  expect(offenders).toEqual([]);
});

test('other features reach progress only through its door', () => {
  const offenders = importsIn('src')
    .filter(({ file }) => !isInside(PROGRESS, file))
    .filter(({ target }) => isInside(PROGRESS, target));

  expect(offenders).toEqual([]);
});

test('the app makes no network requests', () => {
  const offenders = sourcesIn('src')
    .filter(({ text }) => /\bfetch\(|XMLHttpRequest|WebSocket/.test(text))
    .map(({ path }) => path);

  expect(offenders).toEqual([]);
});
