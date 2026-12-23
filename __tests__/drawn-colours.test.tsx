import { fireEvent } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { renderRouter, screen } from 'expo-router/testing-library';
import { StyleSheet, useColorScheme } from 'react-native';

import RootLayout from '@/app/_layout';
import CategoryRoute from '@/app/category/[id]';
import TensePickerRoute from '@/app/choose-tense';
import HomeScreen from '@/app/index';
import LessonRoute from '@/app/lesson/[id]';
import { PROGRESS_KEY } from '@/features/progress/storage';
import { CONTRAST_PAIRS, themes, type ColorScheme, type ContrastKind } from '@/ui/theme';

import { sourcesIn } from '../test-fixtures/source-imports';

// theme.test.ts proves that every pair in CONTRAST_PAIRS is readable. This file proves that
// the real screens draw only those pairs, so a new colour combination cannot skip the check.

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const routes = {
  _layout: RootLayout,
  index: HomeScreen,
  'category/[id]': CategoryRoute,
  'choose-tense': TensePickerRoute,
  'lesson/[id]': LessonRoute,
};

type Node = ReturnType<typeof screen.container.queryAll>[number];
type Drawn = {
  readonly what: string;
  readonly kind: ContrastKind;
  readonly fg: string;
  readonly bg: string;
};

const STATUS_LABELS = ['Błędnie', 'Poprawnie'];

const ancestry = (node: Node | null): readonly Node[] =>
  node === null ? [] : [node, ...ancestry(node.parent)];

/** The nearest value of a style, from the node itself up to the root. */
const inherited = (node: Node, key: 'color' | 'backgroundColor'): string => {
  const found = ancestry(node)
    .map(({ props }) => (StyleSheet.flatten(props.style) ?? {})[key] as string | undefined)
    .find((value) => value !== undefined);
  return found ?? `no ${key}`;
};

const words = (node: Node): string =>
  node.children.filter((child) => typeof child === 'string').join('');

/** Every text and icon on screen, with the colour behind it. */
const drawn = (): readonly Drawn[] =>
  screen.container
    .queryAll(() => true)
    .flatMap((node): readonly Drawn[] => {
      const bg = inherited(node, 'backgroundColor');
      if (node.props.testID === 'icon') {
        return [{ what: String(node.props.name), kind: 'graphic', fg: node.props.tintColor, bg }];
      }
      const what = words(node);
      if (node.type !== 'Text' || what.trim() === '') return [];
      const kind = STATUS_LABELS.includes(what) ? 'status' : 'text';
      return [{ what, kind, fg: inherited(node, 'color'), bg }];
    });

const listedIn = (scheme: ColorScheme): ReadonlySet<string> => {
  const { colors } = themes[scheme];
  return new Set(CONTRAST_PAIRS.map(({ kind, fg, bg }) => `${kind} ${colors[fg]} ${colors[bg]}`));
};

const unlisted = (scheme: ColorScheme) =>
  drawn().filter(({ kind, fg, bg }) => !listedIn(scheme).has(`${kind} ${fg} ${bg}`));

const open = async (scheme: ColorScheme, path: string) => {
  jest.mocked(useColorScheme).mockReturnValue(scheme);
  Storage.setItemSync(
    PROGRESS_KEY,
    JSON.stringify({
      version: 1,
      learned: ['present-simple', 'choosing-a-tense'].map((topicId) => ({
        topicId,
        learnedAt: '2026-11-29T18:04:11.000Z',
      })),
      lastTopicId: 'past-simple',
    }),
  );
  await renderRouter(routes, { initialUrl: path });
};

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

describe.each(['light', 'dark'] as const)('%s mode', (scheme) => {
  // Each page names something only it draws, so an empty page cannot pass.
  test.each([
    ['/', 'Mapa czasów'],
    ['/lesson/present-perfect', 'Błędnie'],
    ['/lesson/choosing-a-tense', 'Nauczone'],
    ['/lesson/articles', 'Poziom A1'],
    ['/lesson/nope', 'Nie znaleziono lekcji'],
    ['/category/tense-guide', 'Wybór czasu i porównania'],
  ])(
    '%s draws only colour pairs with a checked contrast (covers: AC-2)',
    async (path, landmark) => {
      await open(scheme, path);

      expect(drawn().map(({ what }) => what)).toContain(landmark);
      expect(unlisted(scheme)).toEqual([]);
    },
  );

  test('the picker with both answers draws only checked colour pairs (covers: AC-2, AC-17)', async () => {
    await open(scheme, '/choose-tense');
    await fireEvent.press(screen.getByRole('radio', { name: /^Teraźniejszość/ }));
    await fireEvent.press(screen.getByRole('radio', { name: /^Fakt/ }));

    expect(drawn().map(({ what }) => what)).toContain('Present Simple');
    expect(unlisted(scheme)).toEqual([]);
  });

  test('a category page has nothing orange on it (covers: AC-19)', async () => {
    await open(scheme, '/category/tense-guide');

    const { accent, accentSoft, accentText } = themes[scheme].colors;
    const colours = drawn().flatMap(({ fg, bg }) => [fg, bg]);
    expect(colours).not.toHaveLength(0);
    [accent, accentSoft, accentText].forEach((orange) => expect(colours).not.toContain(orange));
  });
});

test('only the parts named in the orange rule use orange (covers: AC-19)', () => {
  // If this fails, read "The orange rule" in docs/design.md before you change the list.
  const orange = /\baccent(?:Text|Soft)?\b/;
  const withoutComments = (text: string) =>
    text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

  expect(
    sourcesIn('src')
      .filter(({ text }) => orange.test(withoutComments(text)))
      .map(({ path }) => path)
      .sort(),
  ).toEqual([
    'src/app/_layout.tsx', // the header back button
    'src/features/grammar-map/views/category-card.tsx', // its icon tile
    'src/features/home/home-screen.tsx', // the start card
    'src/features/home/views/tense-map.tsx', // the time frame icons
    'src/features/lessons/views/inline-text.tsx', // links and highlights
    'src/features/lessons/views/topic-card.tsx', // the start and result cards
    'src/features/progress/views/learned-button.tsx', // not learned yet
    'src/features/tense-picker/views/choice-card.tsx', // the chosen answer
    'src/features/tense-picker/views/picker-result.tsx', // the result card
    'src/ui/app-text.tsx', // the text tones
    'src/ui/card.tsx', // the accent card
    'src/ui/heading.tsx', // the eyebrow
    'src/ui/icon-tile.tsx',
    'src/ui/section-number.tsx',
    'src/ui/text-link.tsx',
    'src/ui/theme.ts',
    'src/ui/tip-card.tsx',
  ]);
});
