import { renderHook } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';

import { contrastRatio } from '@/ui/contrast';
import * as theme from '@/ui/theme';
import { schemeOf, useTheme } from '@/ui/use-theme';

const { border, CONTRAST_PAIRS, MIN_CONTRAST, sizes, TEXT_COLOR_KEYS, themes, typeScale } = theme;

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockColorScheme = jest.mocked(useColorScheme);

const SCHEMES = ['light', 'dark'] as const;

describe('tokens (covers: AC-1)', () => {
  test('light and dark have exactly the same colour keys', () => {
    expect(Object.keys(themes.dark.colors).sort()).toEqual(Object.keys(themes.light.colors).sort());
  });

  test('every colour is a #RRGGBB value', () => {
    SCHEMES.forEach((scheme) =>
      Object.values(themes[scheme].colors).forEach((value) =>
        expect(value).toMatch(/^#[0-9A-F]{6}$/),
      ),
    );
  });

  test('both schemes share one set of spacing, sizes and type scale', () => {
    expect(themes.dark.spacing).toBe(themes.light.spacing);
    expect(themes.dark.sizes).toBe(themes.light.sizes);
    expect(themes.dark.typeScale).toBe(themes.light.typeScale);
  });

  // The table in spec 0010, Colour tokens, as [key, light, dark].
  const TOKENS = [
    ['page', '#F2F2F7', '#000000'],
    ['card', '#FFFFFF', '#1C1C1E'],
    ['fill', '#F2F2F7', '#2C2C2E'],
    ['divider', '#E3E3E8', '#38383A'],
    ['ink', '#1C1C1E', '#F2F2F7'],
    ['inkMuted', '#4A4A50', '#B8B8BE'],
    ['accent', '#F5A524', '#F0A83A'],
    ['onAccent', '#1C1C1E', '#000000'],
    ['accentText', '#7A3000', '#FFB25C'],
    ['accentSoft', '#FFEBD2', '#35250F'],
    ['accentStroke', '#A35600', '#F0A83A'],
    ['accentTrack', '#F1D9B4', '#5A4320'],
    ['successSoft', '#E2F2E5', '#12301A'],
    ['errorSoft', '#FBE3E1', '#3A1715'],
    ['error', '#C62828', '#FF8A80'],
    ['success', '#1E7B34', '#7BD88F'],
  ] as const;

  test('holds exactly the 13 colours of spec 0010 and the 3 of spec 0012 (covers: AC-12)', () => {
    expect(themes.light.colors).toEqual(Object.fromEntries(TOKENS.map(([k, light]) => [k, light])));
    expect(themes.dark.colors).toEqual(Object.fromEntries(TOKENS.map(([k, , dark]) => [k, dark])));
  });

  test('has no outline width, only a hairline, and one shadow in light mode (covers: spec 0012 AC-12)', () => {
    expect(Object.keys(border)).toEqual(['hairline']);
    expect(themes.light.shadow).toEqual({ card: '0 2px 10px rgba(60, 40, 20, 0.06)' });
    expect(themes.dark.shadow).toEqual({ card: undefined });
  });
});

// The table in spec 0010, Type scale, as [style, size, line height, weight].
test.each([
  ['largeTitle', 34, 41, '700'],
  ['title', 22, 28, '700'],
  ['headline', 17, 22, '600'],
  ['body', 17, 24, undefined],
  ['strong', 17, 24, '600'],
  ['example', 17, 24, '500'],
  ['callout', 16, 21, undefined],
  ['subhead', 15, 20, undefined],
  ['caption', 13, 18, undefined],
] as const)('%s is %s points on a %s point line (covers: AC-4)', (style, size, line, weight) => {
  expect(typeScale[style]).toEqual({ fontSize: size, lineHeight: line, fontWeight: weight });
});

test('titles stop growing at 1.5 times and graphics at 2 times (covers: AC-4)', () => {
  expect(sizes).toMatchObject({ maxTitleScale: 1.5, maxGraphicScale: 2, minTouch: 44 });
});

describe('useTheme (covers: AC-1)', () => {
  test.each([
    ['dark', 'dark'],
    ['light', 'light'],
    [null, 'light'],
    ['unspecified', 'light'],
  ] as const)('the %s setting gives the %s theme', async (setting, expected) => {
    mockColorScheme.mockReturnValue(setting as ReturnType<typeof useColorScheme>);

    const { result } = await renderHook(() => useTheme());

    expect(result.current).toBe(themes[expected]);
  });

  test('schemeOf treats anything but dark as light', () => {
    expect(schemeOf(undefined)).toBe('light');
    expect(schemeOf('dark')).toBe('dark');
  });
});

describe('contrast (covers: AC-2)', () => {
  test.each(SCHEMES.flatMap((scheme) => CONTRAST_PAIRS.map((pair) => [scheme, pair] as const)))(
    '%s: %o meets its minimum',
    (scheme, { fg, bg, kind }) => {
      const { colors } = themes[scheme];
      expect(contrastRatio(colors[fg], colors[bg])).toBeGreaterThanOrEqual(MIN_CONTRAST[kind]);
    },
  );

  test('every text colour key has at least one text or status pair', () => {
    TEXT_COLOR_KEYS.forEach((key) =>
      expect(CONTRAST_PAIRS.some((pair) => pair.fg === key && pair.kind !== 'graphic')).toBe(true),
    );
  });

  test('the minimums are 7 for text and 4.5 for status labels and graphics', () => {
    expect(MIN_CONTRAST).toEqual({ text: 7, status: 4.5, graphic: 4.5 });
  });

  test('only the two mistake labels may use the lower status minimum', () => {
    const status = CONTRAST_PAIRS.filter(({ kind }) => kind === 'status');
    expect(status.map(({ fg, bg }) => `${fg} on ${bg}`)).toEqual([
      'error on card',
      'success on card',
    ]);
  });

  test('a known bad pair fails (orange on the page is not text)', () => {
    const { colors } = themes.light;
    expect(contrastRatio(colors.accent, colors.page)).toBeLessThan(4.5);
  });

  test('matches the known WCAG values', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#777777')).toBeCloseTo(1, 5);
    expect(() => contrastRatio('red', '#FFFFFF')).toThrow();
  });
});
