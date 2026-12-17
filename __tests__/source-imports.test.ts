import { isInside, resolveImport } from '../test-fixtures/source-imports';

const FILE = 'src/features/grammar-map/views/category-card.tsx';

test.each([
  ['../model/level-range', 'src/features/grammar-map/model/level-range'],
  ['./category-icons', 'src/features/grammar-map/views/category-icons'],
  ['../../lessons/model/types', 'src/features/lessons/model/types'],
  ['../../../app/_layout', 'src/app/_layout'],
  ['@/features/lessons', 'src/features/lessons'],
  ['@/ui/chip', 'src/ui/chip'],
  ['react-native', 'react-native'],
])('%s points at %s', (name, expected) => {
  expect(resolveImport(FILE, name)).toBe(expected);
});

test('a feature door is not inside the feature, its files are', () => {
  expect(isInside('src/features/lessons', 'src/features/lessons')).toBe(false);
  expect(isInside('src/features/lessons', 'src/features/lessons/model/types')).toBe(true);
  expect(isInside('src/features/lessons', 'src/features/lessons-old/types')).toBe(false);
});
