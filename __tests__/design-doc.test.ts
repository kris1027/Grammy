import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { MIN_CONTRAST, radius, sizes, spacing, themes, typeScale } from '@/ui/theme';

// docs/design.md repeats the token values by hand. New screens are built from that file, so
// it must say the same as src/ui/theme.ts (spec 0010, covers: AC-20).

const doc = readFileSync(join(__dirname, '..', 'docs', 'design.md'), 'utf8');

/** The part of the file under one heading, up to the next heading. */
const under = (heading: string): string => {
  const [, after] = doc.split(`${heading}\n`);
  if (after === undefined) throw new Error(`docs/design.md has no "${heading}"`);
  return after.split(/^#/m)[0] ?? '';
};

/** Table rows whose first cell is a `token`, as plain cells without backticks. */
const tokenRows = (heading: string): readonly (readonly string[])[] =>
  under(heading)
    .split('\n')
    .filter((line) => line.startsWith('| `'))
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim().replaceAll('`', '')),
    );

/** Every `name 12` pair in a text. */
const values = (text: string): Readonly<Record<string, number>> =>
  Object.fromEntries(
    [...text.matchAll(/`(\w+) ([\d.]+)`/g)].map(([, name, value]) => [name, Number(value)]),
  );

test('the colour table matches both schemes', () => {
  expect(tokenRows('### Colours').map(([key, , light, dark]) => [key, light, dark])).toEqual(
    Object.entries(themes.light.colors).map(([key, light]) => [
      key,
      light,
      themes.dark.colors[key as keyof typeof themes.dark.colors],
    ]),
  );
});

test('the contrast minimums match', () => {
  expect(tokenRows('### The contrast rule').map(([kind, min]) => [kind, min])).toEqual(
    Object.entries(MIN_CONTRAST).map(([kind, min]) => [kind, `${min}:1`]),
  );
});

test('spacing, radius and sizes match', () => {
  const [spacingLine, radiusLine] = under('### Spacing, radius, border')
    .split('\n')
    .filter((line) => /^- (Spacing|Radius):/.test(line));
  expect(values(spacingLine ?? '')).toEqual(spacing);
  expect(values(radiusLine ?? '')).toEqual(radius);
  expect(values(under('### Sizes'))).toEqual(sizes);
});

test('the type scale matches', () => {
  const weights: Readonly<Record<string, string | undefined>> = {
    bold: '700',
    semibold: '600',
    medium: '500',
    regular: undefined,
  };
  const documented = tokenRows('### Type scale').map(([token = '', weight = '', size = '']) => {
    const [fontSize, lineHeight] = size.split(' / ').map(Number);
    return [token, { fontSize, lineHeight, fontWeight: weights[weight] }];
  });

  expect(Object.fromEntries(documented)).toEqual(typeScale);
  expect(documented).toHaveLength(Object.keys(typeScale).length);
});
