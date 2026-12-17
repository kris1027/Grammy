import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

// Import rules from spec 0009 (covers: AC-3).

const ROOT = join(__dirname, '..', '..');

const filesIn = (dir: string): readonly string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });

const importsIn = (folder: string) =>
  filesIn(join(ROOT, folder)).flatMap((path) =>
    [...readFileSync(path, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map(
      (match) => ({ file: relative(ROOT, path), name: match[1] ?? '' }),
    ),
  );

const ALLOWED =
  /^(@\/features\/(lessons|progress)|@\/ui\/[a-z-]+|react|react-native|expo-router|\.\.?\/(?!.*features).+)$/;

test('the grammar map imports only the lessons and progress doors, src/ui and its own files', () => {
  const imports = importsIn('src/features/grammar-map');
  expect(imports.length).toBeGreaterThan(0);
  expect(imports.filter(({ name }) => !ALLOWED.test(name))).toEqual([]);
});

test('lessons and progress never import the grammar map', () => {
  const offenders = ['src/features/lessons', 'src/features/progress']
    .flatMap(importsIn)
    .filter(({ name }) => name.includes('grammar-map'));
  expect(offenders).toEqual([]);
});

test('other features reach the grammar map only through its door', () => {
  const offenders = importsIn('src')
    .filter(({ file }) => !file.startsWith('src/features/grammar-map/'))
    .filter(({ name }) => name.startsWith('@/features/grammar-map/'));
  expect(offenders).toEqual([]);
});
