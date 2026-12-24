import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useColorScheme, useWindowDimensions } from 'react-native';

import HomeScreen from '@/app/(start)/index';
import { GUIDE_CARD_LABEL, START_CARD_LABEL_PREFIX } from '@/features/home/home-copy';
import { getTopic } from '@/features/lessons';
import { sizes, themes } from '@/ui/theme';

// The `Start` tab's first page (spec 0011, AC-3), on the starter lesson set (feature 7).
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
    getTopic: jest.fn(actual.getTopic),
  };
});

const actual = jest.requireActual<typeof import('@/features/lessons')>('@/features/lessons');
const mockPush = jest.mocked(router.push);

const setFontScale = (fontScale: number) =>
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

const START_LABEL = `${START_CARD_LABEL_PREFIX}Present Simple`;

const headings = () => screen.getAllByRole('heading').map((node) => String(node.props.children));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  setFontScale(1);
  mockPush.mockClear();
  jest.mocked(getTopic).mockImplementation(actual.getTopic);
});

test('stacks title, start block, intro and the guide card, and nothing else (covers: spec 0011 AC-3)', async () => {
  await render(<HomeScreen />);

  expect(headings()).toEqual(['Gramatyka angielska', 'Zacznij tutaj', 'Present Simple']);
  // The starter catalog has no guide lesson, so its link is left out.
  expect(screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel))).toEqual([
    START_LABEL,
    GUIDE_CARD_LABEL,
  ]);
});

test('the guide card sits after the intro and opens the picker (spec 0007, covers: AC-1)', async () => {
  await render(<HomeScreen />);

  const card = screen.getByRole('link', { name: GUIDE_CARD_LABEL });
  expect(within(card).getByText('Nie wiesz, który czas wybrać?')).toBeTruthy();
  expect(within(card).getByText('Odpowiedz na dwa pytania.')).toBeTruthy();
  const all = screen.container.queryAll(() => true);
  expect(all.indexOf(screen.getByText(/^Angielski ma/))).toBeLessThan(all.indexOf(card));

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

test('with no start topic the start block is gone (covers: AC-2, AC-9)', async () => {
  jest
    .mocked(getTopic)
    .mockImplementation((id) => (id === 'present-simple' ? undefined : actual.getTopic(id)));
  await render(<HomeScreen />);

  expect(headings()).toEqual(['Gramatyka angielska']);
  expect(screen.queryByRole('link', { name: START_LABEL })).toBeNull();
});

test.each(['light', 'dark'] as const)('uses the %s theme colours (covers: AC-10)', async (mode) => {
  jest.mocked(useColorScheme).mockReturnValue(mode);
  await render(<HomeScreen />);

  expect(screen.root).toHaveStyle({ backgroundColor: themes[mode].colors.page });
  expect(screen.getByRole('heading', { name: 'Gramatyka angielska' })).toHaveStyle({
    color: themes[mode].colors.ink,
  });
});
