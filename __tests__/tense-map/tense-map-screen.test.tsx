import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useColorScheme, useWindowDimensions } from 'react-native';

import TensesRoute from '@/app/(tenses)/tenses';
import { getTenseGrid, TENSE_ASPECTS, TENSE_TIMES } from '@/features/lessons';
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
// The map reads the catalog through the lessons door, so this mock reaches only the map.
jest.mock('@/features/lessons', () => {
  const actual = jest.requireActual('@/features/lessons');
  return {
    ...actual,
    getTenseGrid: jest.fn(actual.getTenseGrid),
  };
});

const actual = jest.requireActual<typeof import('@/features/lessons')>('@/features/lessons');
const mockPush = jest.mocked(router.push);

const setFontScale = (fontScale: number) =>
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

/** Every tense in grid order: present simple, present continuous, ... future perfect continuous. */
const GRID_TITLES = TENSE_TIMES.flatMap((time) =>
  TENSE_ASPECTS.map((aspect) => actual.getTenseGrid()[time][aspect]?.title),
);

const tileLabels = () =>
  screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel));

const headings = () => screen.getAllByRole('heading').map((node) => String(node.props.children));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  setFontScale(1);
  mockPush.mockClear();
  jest.mocked(getTenseGrid).mockImplementation(actual.getTenseGrid);
});

test('shows the page title, the count and the three time frames in order (covers: spec 0011 AC-4)', async () => {
  await render(<TensesRoute />);

  const order = headings();
  expect(order[0]).toBe('Mapa czasów');
  expect(screen.getByRole('heading', { name: 'Mapa czasów' })).toHaveStyle({ fontSize: 34 });
  expect(order.filter((text) => /^(Teraź|Przesz|Przysz)/.test(text))).toEqual([
    'Teraźniejszość',
    'Przeszłość',
    'Przyszłość',
  ]);
});

test('time frame icons are orange and tiles are plain cards (spec 0010, covers: AC-15, AC-19)', async () => {
  await render(<TensesRoute />);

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

test('the map shows all 12 tenses once, in grid order, as tiles (covers: AC-4, AC-5)', async () => {
  await render(<TensesRoute />);

  const titles = tileLabels().map((label) => label.split(', ')[0]);
  expect(titles).toEqual(GRID_TITLES);
  expect(new Set(titles).size).toBe(12);

  // Tiles have no chevron, so the only icons are the three time frames.
  expect(
    screen.getAllByTestId('icon', { includeHiddenElements: true }).map((node) => node.props.name),
  ).toEqual(['smallcircle.filled.circle', 'arrow.left.circle', 'arrow.right.circle']);
});

test('a tile fills its cell and opens its lesson (covers: AC-5)', async () => {
  await render(<TensesRoute />);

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
  await render(<TensesRoute />);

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
  await render(<TensesRoute />);

  const rows = screen.getAllByTestId('tense-row');
  expect(rows).toHaveLength(6);
  rows.forEach((row) => expect(within(row).getAllByRole('link')).toHaveLength(2));
});

test.each([sizes.gridMaxFontScale, 1.35, 3.1])(
  'one tile per row at font scale %s (covers: AC-6)',
  async (scale) => {
    setFontScale(scale);
    await render(<TensesRoute />);

    const rows = screen.getAllByTestId('tense-row');
    expect(rows).toHaveLength(12);
    rows.forEach((row) => expect(within(row).getAllByRole('link')).toHaveLength(1));
    expect(tileLabels().map((label) => label.split(', ')[0])).toEqual(GRID_TITLES);
  },
);

describe.each([1, 1.35])('missing data at font scale %s (covers: AC-2, AC-9)', (scale) => {
  beforeEach(() => {
    setFontScale(scale);
    jest.mocked(getTenseGrid).mockImplementation(() => {
      const grid = actual.getTenseGrid();
      return { ...grid, past: { ...grid.past, perfect: undefined } };
    });
  });

  test('keeps 11 tiles without throwing', async () => {
    await render(<TensesRoute />);

    expect(tileLabels()).toHaveLength(11);
    expect(screen.getAllByTestId('tense-row')).toHaveLength(scale === 1 ? 6 : 11);
  });
});

describe('learned count line (spec 0006, covers: AC-3)', () => {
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
    await render(<TensesRoute />);

    const line = screen.getByText('Nauczone: 0 z 4 gotowych lekcji');
    expect(line).toHaveStyle({ color: themes.light.colors.inkMuted });
    expect(line.props.role).toBeUndefined();
    const map = screen.getByRole('heading', { name: 'Mapa czasów' });
    expect(map.parent).toBe(line.parent);
  });

  test('one written tense uses the singular form', async () => {
    jest.mocked(getTenseGrid).mockImplementation(gridWith(['present-simple']));
    await render(<TensesRoute />);

    expect(screen.getByText('Nauczone: 0 z 1 gotowej lekcji')).toBeOnTheScreen();
  });

  test('no written tense leaves the line out', async () => {
    jest.mocked(getTenseGrid).mockImplementation(gridWith([]));
    await render(<TensesRoute />);

    expect(screen.queryByText(/^Nauczone: /)).toBeNull();
  });
});
