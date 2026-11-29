import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

// Import rules from spec 0006 (covers: AC-9).

const ROOT = join(__dirname, '..', '..');
const SRC = join(ROOT, 'src');

const filesIn = (dir: string): readonly string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });

const sources = filesIn(SRC).map((path) => ({
  path: relative(ROOT, path),
  text: readFileSync(path, 'utf8'),
}));

const importsOf = (text: string): readonly string[] =>
  [...text.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].flatMap((match) =>
    match[1] === undefined ? [] : [match[1]],
  );

test('only the progress storage file imports expo-sqlite', () => {
  const users = sources
    .filter(({ text }) => importsOf(text).some((name) => name.startsWith('expo-sqlite')))
    .map(({ path }) => path);

  expect(users).toEqual(['src/features/progress/storage.ts']);
});

test('lessons never imports progress or home', () => {
  const offenders = sources
    .filter(({ path }) => path.startsWith('src/features/lessons/'))
    .filter(({ text }) =>
      importsOf(text).some((name) =>
        /(^@\/features\/(progress|home))|(\.\.\/(progress|home))/.test(name),
      ),
    )
    .map(({ path }) => path);

  expect(offenders).toEqual([]);
});

test('other features reach progress only through its door', () => {
  const offenders = sources
    .filter(({ path }) => !path.startsWith('src/features/progress/'))
    .filter(({ text }) => importsOf(text).some((name) => name.startsWith('@/features/progress/')))
    .map(({ path }) => path);

  expect(offenders).toEqual([]);
});

test('the app makes no network requests', () => {
  const offenders = sources
    .filter(({ text }) => /\bfetch\(|XMLHttpRequest|WebSocket/.test(text))
    .map(({ path }) => path);

  expect(offenders).toEqual([]);
});
