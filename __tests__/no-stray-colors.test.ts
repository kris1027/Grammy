import { sourcesIn } from '../test-fixtures/source-imports';

// Spec 0003: every colour comes from src/ui/theme.ts. This scan fails on a hex
// colour literal anywhere else in src/.

const ALLOWED = 'src/ui/theme.ts';
const HEX = /#[0-9a-fA-F]{3,8}\b/g;

test('no hex colour literal in src/ outside theme.ts (covers: AC-1)', () => {
  const found = sourcesIn('src')
    .filter(({ path }) => path !== ALLOWED)
    .flatMap(({ path, text }) => (text.match(HEX) ?? []).map((hex) => `${path}: ${hex}`));

  expect(found).toEqual([]);
});
