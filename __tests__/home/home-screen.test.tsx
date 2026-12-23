import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useColorScheme, useWindowDimensions } from 'react-native';

import HomeScreen from '@/app/index';
import { GUIDE_CARD_LABEL, START_CARD_LABEL_PREFIX } from '@/features/home/home-copy';
import {
  getTenseGrid,
  getTopic,
  listCategories,
  TENSE_ASPECTS,
  TENSE_TIMES,
} from '@/features/lessons';
import { sizes, themes } from '@/ui/theme';

// All 12 tenses are written now; this file tests unwritten tenses, so it keeps the
// starter lesson set (feature 7).
jest.mock('@/features/lessons/views/queries', () =>
  jest.requireActual('../../test-fixtures/starter-lessons'),
);

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  router: { push: jest.fn() },
}));
// Home reads the catalog through the lessons door, so these mocks reach only home.
jest.mock('@/features/lessons', () => {
  const actual = jest.requireActual('@/features/lessons');
  return {
    ...actual,
    getTenseGrid: jest.fn(actual.getTenseGrid),
    getTopic: jest.fn(actual.getTopic),
    listCategories: jest.fn(actual.listCategories),
  };
});

const actual = jest.requireActual<typeof import('@/features/lessons')>('@/features/lessons');
const mockPush = jest.mocked(router.push);

const setFontScale = (fontScale: number) =>
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

const START_LABEL = `${START_CARD_LABEL_PREFIX}Present Simple`;

/** Every tense in grid order: present simple, present continuous, ... future perfect continuous. */
const GRID_TITLES = TENSE_TIMES.flatMap((time) =>
  TENSE_ASPECTS.map((aspect) => actual.getTenseGrid()[time][aspect]?.title),
);

const tileLabels = () =>
  screen
    .getAllByRole('link')
    .map((node) => String(node.props.accessibilityLabel))
    .filter(
      (label) =>
        label !== START_LABEL && label !== GUIDE_CARD_LABEL && !label.startsWith('Rzeczowniki'),
    );

const headings = () => screen.getAllByRole('heading').map((node) => String(node.props.children));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  setFontScale(1);
  mockPush.mockClear();
  jest.mocked(getTenseGrid).mockImplementation(actual.getTenseGrid);
  jest.mocked(getTopic).mockImplementation(actual.getTopic);
  jest.mocked(listCategories).mockImplementation(actual.listCategories);
});

test('stacks title, start block, intro, map and other topics in order (covers: AC-1, AC-4, AC-10)', async () => {
  await render(<HomeScreen />);

  const order = headings().filter((text) =>
    [
      'Gramatyka angielska',
      'Zacznij tutaj',
      'Mapa czasów',
      'Teraźniejszość',
      'Przeszłość',
      'Przyszłość',
      'Inne tematy',
      'Rzeczowniki i przedimki',
    ].includes(text),
  );
  expect(order).toEqual([
    'Gramatyka angielska',
    'Zacznij tutaj',
    'Mapa czasów',
    'Teraźniejszość',
    'Przeszłość',
    'Przyszłość',
    'Inne tematy',
    'Rzeczowniki i przedimki',
  ]);
  expect(screen.getByRole('heading', { name: 'Gramatyka angielska' }).props.children).toBe(
    'Gramatyka angielska',
  );
});

test('the guide card sits between the intro and the map and opens the picker (spec 0007, covers: AC-1)', async () => {
  await render(<HomeScreen />);

  const links = screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel));
  expect(links.indexOf(GUIDE_CARD_LABEL)).toBe(links.indexOf(START_LABEL) + 1);

  const card = screen.getByRole('link', { name: GUIDE_CARD_LABEL });
  expect(within(card).getByText('Nie wiesz, który czas wybrać?')).toBeTruthy();
  expect(within(card).getByText('Odpowiedz na dwa pytania.')).toBeTruthy();
  const intro = screen.getByText(/^Angielski ma/);
  const map = screen.getByRole('heading', { name: 'Mapa czasów' });
  const all = screen.container.queryAll(() => true);
  expect(all.indexOf(intro)).toBeLessThan(all.indexOf(card));
  expect(all.indexOf(card)).toBeLessThan(all.indexOf(map));

  await fireEvent.press(card);
  expect(mockPush).toHaveBeenCalledWith('/choose-tense');
});

test('the start card shows no summary and opens Present Simple (covers: AC-2)', async () => {
  await render(<HomeScreen />);

  const card = screen.getByRole('link', { name: START_LABEL });
  expect(within(card).getByText('czas teraźniejszy prosty')).toBeTruthy();
  expect(screen.queryByText(actual.getTopic('present-simple')?.summary ?? '')).toBeNull();

  await fireEvent.press(card);
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'present-simple' },
  });
});

test('the start card is soft orange, with a card title and a chevron (spec 0010, covers: AC-15)', async () => {
  await render(<HomeScreen />);

  const { colors } = themes.light;
  const card = screen.getByRole('link', { name: START_LABEL });
  expect(card.parent).toHaveStyle({ backgroundColor: colors.accentSoft });
  expect(within(card).getByText('Present Simple')).toHaveStyle({ fontSize: 17, fontWeight: '600' });
  expect(within(card).getByText('czas teraźniejszy prosty')).toHaveStyle({ fontSize: 15 });
  expect(
    within(card)
      .getAllByTestId('icon', { includeHiddenElements: true })
      .map(({ props }) => [props.name, props.tintColor]),
  ).toEqual([['chevron.right', colors.inkMuted]]);
});

test.each([
  [1.4, 'row'],
  [sizes.rowStackFontScale, 'stack'],
  [3.1, 'stack'],
] as const)(
  'at font scale %s the guide card is a plain %s with its icon tile (spec 0010, covers: AC-4, AC-15)',
  async (scale, layout) => {
    setFontScale(scale);
    await render(<HomeScreen />);

    const card = screen.getByRole('link', { name: GUIDE_CARD_LABEL });
    const title = within(card).getByText('Nie wiesz, który czas wybrać?');
    expect(title).toHaveStyle({ fontSize: 17, fontWeight: '600' });
    expect(within(card).getByText('Odpowiedz na dwa pytania.')).toHaveStyle({ fontSize: 15 });
    expect(card.children[0]).toHaveStyle({ backgroundColor: themes.light.colors.card });

    const body = within(card).getByTestId('icon-tile').parent;
    expect(body).toContainElement(title);
    if (layout === 'row') expect(body).toHaveStyle({ flexDirection: 'row' });
    else expect(body).not.toHaveStyle({ flexDirection: 'row' });
  },
);

test('time frame icons are orange and tiles are plain cards (spec 0010, covers: AC-15, AC-19)', async () => {
  await render(<HomeScreen />);

  const { colors } = themes.light;
  const tintOf = (name: string) =>
    screen
      .getAllByTestId('icon', { includeHiddenElements: true })
      .find(({ props }) => props.name === name)?.props.tintColor;
  ['smallcircle.filled.circle', 'arrow.left.circle', 'arrow.right.circle'].forEach((name) =>
    expect(tintOf(name)).toBe(colors.accentText),
  );
  const tile = screen.getByRole('link', { name: 'Past Simple, czas przeszły prosty' });
  expect(tile.children[0]).toHaveStyle({ backgroundColor: colors.card });
});

test('the intro is plain text on the page, with bold words and no asterisks (spec 0010, covers: AC-15)', async () => {
  await render(<HomeScreen />);

  expect(
    screen.getByText(
      'Angielski ma 12 czasów. Każdy mówi, kiedy coś się dzieje i jak na to patrzysz.',
    ),
  ).toHaveStyle({ fontSize: 17 });
  expect(screen.getByText('12 czasów')).toHaveStyle({ fontWeight: '600' });
  // The starter catalog has no guide lesson, so the link to it is left out.
  expect(screen.queryByText('Jak to działa?')).toBeNull();
});

test('the map shows all 12 tenses once, in grid order, as tiles (covers: AC-4, AC-5)', async () => {
  await render(<HomeScreen />);

  const titles = tileLabels().map((label) => label.split(', ')[0]);
  expect(titles).toEqual(GRID_TITLES);
  expect(new Set(titles).size).toBe(12);

  // Tiles have no chevron; the other icons are the guide card and the three time frames.
  const icons = screen
    .getAllByTestId('icon', { includeHiddenElements: true })
    .map((node) => node.props.name);
  expect(icons.filter((name) => name === 'chevron.right')).toHaveLength(2);
  expect(icons).toEqual(
    expect.arrayContaining([
      'signpost.right',
      'smallcircle.filled.circle',
      'arrow.left.circle',
      'arrow.right.circle',
    ]),
  );
});

test('a tile fills its cell and opens its lesson (covers: AC-5)', async () => {
  await render(<HomeScreen />);

  const tile = screen.getByRole('link', {
    name: 'Past Simple, czas przeszły prosty',
  });
  expect(tile).toHaveStyle({ flexGrow: 1 });

  await fireEvent.press(tile);
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'past-simple' },
  });
});

test('an unwritten tile is muted, captioned, labelled and still opens (covers: AC-5)', async () => {
  await render(<HomeScreen />);

  const tile = screen.getByRole('link', {
    name: 'Present Perfect, czas teraźniejszy dokonany, lekcja jeszcze niegotowa',
  });
  expect(within(tile).getByText('Lekcja jeszcze niegotowa')).toBeTruthy();
  expect(within(tile).getByText('Present Perfect')).toHaveStyle({
    color: themes.light.colors.inkMuted,
  });

  await fireEvent.press(tile);
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'present-perfect' },
  });
});

test.each([1, 1.12])('two tiles per row at font scale %s (covers: AC-6)', async (scale) => {
  setFontScale(scale);
  await render(<HomeScreen />);

  const rows = screen.getAllByTestId('tense-row');
  expect(rows).toHaveLength(6);
  rows.forEach((row) => expect(within(row).getAllByRole('link')).toHaveLength(2));
});

test.each([sizes.gridMaxFontScale, 1.35, 3.1])(
  'one tile per row at font scale %s (covers: AC-6)',
  async (scale) => {
    setFontScale(scale);
    await render(<HomeScreen />);

    const rows = screen.getAllByTestId('tense-row');
    expect(rows).toHaveLength(12);
    rows.forEach((row) => expect(within(row).getAllByRole('link')).toHaveLength(1));
    expect(tileLabels().map((label) => label.split(', ')[0])).toEqual(GRID_TITLES);
  },
);

test('other topics shows a category card, which opens its page (covers: AC-7, spec 0009 AC-3, AC-6)', async () => {
  await render(<HomeScreen />);

  expect(screen.queryByRole('link', { name: /^a, an, the, przedimki/ })).toBeNull();
  await fireEvent.press(screen.getByRole('link', { name: /^Rzeczowniki i przedimki/ }));
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/category/[id]',
    params: { id: 'nouns-and-articles' },
  });
});

test('with only the tenses category, the other topics section is gone (covers: AC-7)', async () => {
  jest
    .mocked(listCategories)
    .mockImplementation(() => actual.listCategories().filter((c) => c.id === 'tenses'));
  await render(<HomeScreen />);

  expect(screen.queryByRole('heading', { name: 'Inne tematy' })).toBeNull();
  expect(screen.queryByRole('link', { name: /^Rzeczowniki/ })).toBeNull();
});

describe.each([1, 1.35])('missing data at font scale %s (covers: AC-2, AC-9)', (scale) => {
  beforeEach(() => {
    setFontScale(scale);
    jest.mocked(getTenseGrid).mockImplementation(() => {
      const grid = actual.getTenseGrid();
      return { ...grid, past: { ...grid.past, perfect: undefined } };
    });
    jest
      .mocked(getTopic)
      .mockImplementation((id) => (id === 'present-simple' ? undefined : actual.getTopic(id)));
  });

  test('keeps 11 tiles and drops the start block without throwing', async () => {
    await render(<HomeScreen />);

    expect(tileLabels()).toHaveLength(11);
    expect(screen.queryByRole('heading', { name: 'Zacznij tutaj' })).toBeNull();
    expect(screen.queryByRole('link', { name: START_LABEL })).toBeNull();
    expect(screen.getAllByTestId('tense-row')).toHaveLength(scale === 1 ? 6 : 11);
  });
});

test.each(['light', 'dark'] as const)('uses the %s theme colours (covers: AC-10)', async (mode) => {
  jest.mocked(useColorScheme).mockReturnValue(mode);
  await render(<HomeScreen />);

  expect(screen.root).toHaveStyle({ backgroundColor: themes[mode].colors.page });
  expect(screen.getByRole('heading', { name: 'Mapa czasów' })).toHaveStyle({
    color: themes[mode].colors.ink,
  });
});

describe('learned count line (spec 0006, covers: AC-3)', () => {
  // Category cards have their own count line (spec 0009), so only the map is on screen here.
  beforeEach(() => {
    jest
      .mocked(listCategories)
      .mockImplementation(() => actual.listCategories().filter((c) => c.id === 'tenses'));
  });

  /** The real grid with only the ids in `written` counted as written. */
  const gridWith = (written: readonly string[]) => () => {
    const grid = actual.getTenseGrid();
    const slot = (topic: (typeof grid.present)['simple']) =>
      topic === undefined ? undefined : { ...topic, isWritten: written.includes(topic.id) };
    return Object.fromEntries(
      TENSE_TIMES.map((time) => [
        time,
        Object.fromEntries(TENSE_ASPECTS.map((aspect) => [aspect, slot(grid[time][aspect])])),
      ]),
    ) as ReturnType<typeof actual.getTenseGrid>;
  };

  test('counts the four written tenses, nothing learned, right under the heading', async () => {
    await render(<HomeScreen />);

    const line = screen.getByText('Nauczone: 0 z 4 gotowych lekcji');
    expect(line).toHaveStyle({ color: themes.light.colors.inkMuted });
    expect(line.props.role).toBeUndefined();
    const map = screen.getByRole('heading', { name: 'Mapa czasów' });
    expect(map.parent).toBe(line.parent);
  });

  test('one written tense uses the singular form', async () => {
    jest.mocked(getTenseGrid).mockImplementation(gridWith(['present-simple']));
    await render(<HomeScreen />);

    expect(screen.getByText('Nauczone: 0 z 1 gotowej lekcji')).toBeOnTheScreen();
  });

  test('no written tense leaves the line out', async () => {
    jest.mocked(getTenseGrid).mockImplementation(gridWith([]));
    await render(<HomeScreen />);

    expect(screen.queryByText(/^Nauczone: /)).toBeNull();
  });
});
