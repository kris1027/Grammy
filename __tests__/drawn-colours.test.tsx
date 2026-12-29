import { fireEvent } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { renderRouter } from 'expo-router/testing-library';
import { processColor, StyleSheet, useColorScheme } from 'react-native';

import { getQuestions } from '@/features/lessons';
import { dayOf } from '@/features/progress/model/daily';
import { todaysQuestions } from '@/features/progress/model/todays-questions';
import { PROGRESS_KEY } from '@/features/progress/storage';
import { CONTRAST_PAIRS, themes, type ColorScheme, type ContrastKind } from '@/ui/theme';

import { sourcesIn } from '../test-fixtures/source-imports';
import { appRoutes } from '../test-fixtures/app-routes';
import { currentPageNode, currentTab, currentTabNode } from '../test-fixtures/current-tab';

// theme.test.ts proves that every pair in CONTRAST_PAIRS is readable. This file proves that
// the real screens draw only those pairs, so a new colour combination cannot skip the check.

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

type Node = ReturnType<typeof currentTabNode>;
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
    .find((value) => value !== undefined && value !== 'transparent');
  return found ?? `no ${key}`;
};

const words = (node: Node): string =>
  node.children.filter((child) => typeof child === 'string').join('');

/** The theme colour of an SVG brush. SVG hands the native view a processed number. */
const brushColour = (brush: unknown): string | undefined => {
  const value = (brush as { readonly payload?: unknown } | null | undefined)?.payload;
  if (value === undefined) return undefined;
  const all = [...Object.values(themes.light.colors), ...Object.values(themes.dark.colors)];
  return all.find((colour) => processColor(colour) === value) ?? `unknown ${String(value)}`;
};

/** Behind a shape and with nothing to read in them, so they have no contrast pair. */
const DECORATIVE: readonly string[] = [themes.light.colors, themes.dark.colors].flatMap(
  ({ accentTrack, divider }) => [accentTrack, divider],
);

const SHAPE = /^RNSVG(Path|Circle|Line|Rect)$/;

/** Every text, icon and drawn shape on screen, with the colour behind it. */
const drawn = (root = currentTabNode()): readonly Drawn[] =>
  root
    .queryAll(() => true)
    .flatMap((node): readonly Drawn[] => {
      const bg = inherited(node, 'backgroundColor');
      if (node.props.testID === 'icon') {
        return [{ what: String(node.props.name), kind: 'graphic', fg: node.props.tintColor, bg }];
      }
      if (SHAPE.test(String(node.type))) {
        // A line has no inside, but SVG still gives it a black fill.
        const { stroke, fill } = node.props;
        return (node.type === 'RNSVGLine' ? [stroke] : [stroke, fill])
          .map(brushColour)
          .filter((fg) => fg !== undefined && !DECORATIVE.includes(fg))
          .map((fg) => ({ what: String(node.type), kind: 'graphic', fg: fg ?? '', bg }));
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

const LEARNED = (['present-simple', 'choosing-a-tense'] as const).map((topicId) => ({
  topicId,
  learnedAt: '2026-11-29T18:04:11.000Z',
}));

/** Today's goal reached, one question right and one wrong, so the start page shows every state. */
const busyDay = () => {
  const day = dayOf(new Date());
  const [first, second] = todaysQuestions(LEARNED, day, getQuestions)?.questions ?? [];
  if (first === undefined || second === undefined) throw new Error('no questions today');
  const wrong = second.options.find((option) => option !== second.answer);
  return {
    sectionsRead: { 'past-simple': 3 },
    streak: { count: 4, lastGoalDay: day },
    today: { day, seconds: 900, picks: { [first.id]: first.answer, [second.id]: wrong } },
  };
};

const open = async (scheme: ColorScheme, path: string) => {
  jest.mocked(useColorScheme).mockReturnValue(scheme);
  Storage.setItemSync(
    PROGRESS_KEY,
    JSON.stringify({
      version: 1,
      learned: LEARNED,
      lastTopicId: 'past-simple',
      ...busyDay(),
    }),
  );
  await renderRouter(appRoutes, { initialUrl: path });
};

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

describe.each(['light', 'dark'] as const)('%s mode', (scheme) => {
  // Each page names something only it draws, so an empty page cannot pass.
  test.each([
    ['/', 'Kontynuuj'],
    ['/tenses', 'Mapa czasów'],
    ['/topics', 'Tematy'],
    ['/search', 'Rzeczowniki i przedimki'],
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
    await fireEvent.press(currentTab().getByRole('radio', { name: /^Teraźniejszość/ }));
    await fireEvent.press(currentTab().getByRole('radio', { name: /^Fakt/ }));

    expect(drawn().map(({ what }) => what)).toContain('Present Simple');
    expect(unlisted(scheme)).toEqual([]);
  });

  test('the start page draws its shapes, answers and an orange flame (covers: spec 0012 AC-18)', async () => {
    await open(scheme, '/');

    const { accentStroke, success, error, errorSoft, successSoft, card } = themes[scheme].colors;
    expect(drawn()).toEqual(
      expect.arrayContaining([
        { what: 'RNSVGPath', kind: 'graphic', fg: accentStroke, bg: card },
        { what: 'RNSVGCircle', kind: 'graphic', fg: accentStroke, bg: card },
        { what: 'checkmark.circle.fill', kind: 'graphic', fg: success, bg: successSoft },
        { what: 'xmark.circle.fill', kind: 'graphic', fg: error, bg: errorSoft },
      ]),
    );
  });

  test('a category page has nothing orange on it (covers: AC-19)', async () => {
    await open(scheme, '/category/tense-guide');

    const { accent, accentSoft, accentText } = themes[scheme].colors;
    const colours = drawn(currentPageNode()).flatMap(({ fg, bg }) => [fg, bg]);
    expect(colours).not.toHaveLength(0);
    [accent, accentSoft, accentText].forEach((orange) => expect(colours).not.toContain(orange));
  });
});

test('only the parts named in the orange rule use orange (covers: AC-19)', () => {
  // If this fails, read "The orange rule" in docs/design.md before you change the list.
  const orange = /\baccent(?:Text|Soft|Stroke|Track)?\b/;
  const withoutComments = (text: string) =>
    text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

  expect(
    sourcesIn('src')
      .filter(({ text }) => orange.test(withoutComments(text)))
      .map(({ path }) => path)
      .sort(),
  ).toEqual([
    'src/app/(start,tenses,topics,search)/_layout.tsx', // the header back button
    'src/app/_layout.tsx', // the selected tab
    'src/features/home/views/flame.tsx', // the streak, once the goal is reached
    'src/features/home/views/gap-sentence.tsx', // the gap of a quick question
    'src/features/home/views/lesson-card.tsx', // the lesson card
    'src/features/lessons/views/inline-text.tsx', // links and highlights
    'src/features/lessons/views/tense-timeline.tsx',
    'src/features/lessons/views/topic-card.tsx', // the result card
    'src/features/progress/views/learned-button.tsx', // not learned yet
    'src/features/search/screens/search-screen.tsx', // the cursor in the search field
    'src/features/tense-map/views/tense-map.tsx', // the time frame icons
    'src/features/tense-picker/views/choice-card.tsx', // the chosen answer
    'src/features/tense-picker/views/picker-result.tsx', // the result card
    'src/ui/app-text.tsx', // the text tones
    'src/ui/card.tsx', // the accent card
    'src/ui/heading.tsx', // the eyebrow
    'src/ui/icon-tile.tsx',
    'src/ui/list-row.tsx', // its icon tile
    'src/ui/progress-bar.tsx',
    'src/ui/progress-ring.tsx', // the goal ring
    'src/ui/section-number.tsx',
    'src/ui/text-link.tsx',
    'src/ui/theme.ts',
    'src/ui/tip-card.tsx',
  ]);
});
