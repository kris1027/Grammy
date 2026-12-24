import { importsIn, isInside } from '../../test-fixtures/source-imports';

// Import rules from spec 0011 (*Key invariants*, covers: AC-20).

const FEATURES = ['src/features/search', 'src/features/tense-map'] as const;
const ALLOWED: readonly string[] = [
  'src/features/lessons',
  'src/features/progress',
  'react',
  'react-native',
  'expo-router',
];
/** Search needs the type of the native field's commands. */
const TYPE_ONLY = 'react-native-screens';

test.each(FEATURES)('%s imports only the allowed doors, src/ui and its own files', (feature) => {
  const imports = importsIn(feature);
  expect(imports.length).toBeGreaterThan(0);
  expect(
    imports.filter(
      ({ target }) =>
        !ALLOWED.includes(target) &&
        target !== TYPE_ONLY &&
        !isInside('src/ui', target) &&
        !isInside(feature, target),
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
