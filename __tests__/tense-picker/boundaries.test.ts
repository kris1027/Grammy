import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

// Import rules from spec 0007 (Key invariants, covers: AC-9).

const ROOT = join(__dirname, '..', '..');
const SRC = join(ROOT, 'src');

const filesIn = (dir: string): readonly string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });

const importsIn = (dir: string) =>
  filesIn(join(SRC, dir)).flatMap((path) =>
    [...readFileSync(path, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].flatMap(
      (match) => (match[1] === undefined ? [] : [{ path: relative(ROOT, path), name: match[1] }]),
    ),
  );

test('the picker imports only lessons, progress, src/ui, React and its own files', () => {
  const offenders = importsIn('features/tense-picker').filter(
    ({ name }) =>
      !(
        name === '@/features/lessons' ||
        name === '@/features/progress' ||
        name.startsWith('@/ui/') ||
        name.startsWith('.') ||
        name === 'react' ||
        name === 'react-native'
      ),
  );
  expect(offenders).toEqual([]);
});

test('home imports nothing from the picker', () => {
  const offenders = importsIn('features/home').filter(({ name }) => name.includes('tense-picker'));
  expect(offenders).toEqual([]);
});
