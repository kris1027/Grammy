import { importsIn, isInside, type SourceImport } from '../../test-fixtures/source-imports';

// Import rules from spec 0011 (*Key invariants*, covers: AC-20).

const FEATURES = ['src/features/search', 'src/features/tense-map'] as const;
const ALLOWED: readonly string[] = [
  'src/features/lessons',
  'src/features/progress',
  'react',
  'react-native',
  'expo-router',
];
/** Search needs the type of the native field's commands, and nothing that runs. */
const isSearchFieldType = ({ file, target, isTypeOnly }: SourceImport): boolean =>
  isTypeOnly && target === 'react-native-screens' && isInside('src/features/search', file);

test.each(FEATURES)('%s imports only the allowed doors, src/ui and its own files', (feature) => {
  const imports = importsIn(feature);
  expect(imports.length).toBeGreaterThan(0);
  expect(
    imports.filter(
      (found) =>
        !ALLOWED.includes(found.target) &&
        !isSearchFieldType(found) &&
        !isInside('src/ui', found.target) &&
        !isInside(feature, found.target),
    ),
  ).toEqual([]);
});

test.each(FEATURES)('only src/app imports %s, and only through its door', (feature) => {
  const users = importsIn('src').filter(
    ({ file, target }) =>
      !isInside(feature, file) && (target === feature || isInside(feature, target)),
  );
  expect(users.length).toBeGreaterThan(0);
  users.forEach(({ file, target }) => {
    expect(isInside('src/app', file)).toBe(true);
    expect(target).toBe(feature);
  });
});
