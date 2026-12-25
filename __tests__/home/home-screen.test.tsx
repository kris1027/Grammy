import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useColorScheme, useWindowDimensions } from 'react-native';

import darkLogo from '../../assets/images/splash-icon-dark.png';
import lightLogo from '../../assets/images/splash-icon.png';
import HomeScreen from '@/app/(start)/index';
import { ALL_LEARNED, LOGO_LABEL, START_CARD_LABEL_PREFIX } from '@/features/home/home-copy';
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

const headings = () =>
  screen
    .getAllByRole('heading')
    .map(({ props }) => String(props.accessibilityLabel ?? props.children));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  setFontScale(1);
  mockPush.mockClear();
  jest.mocked(getTopic).mockImplementation(actual.getTopic);
});

test('shows the logo and the start card, and nothing else (covers: spec 0011 AC-3)', async () => {
  await render(<HomeScreen />);

  expect(headings()).toEqual([LOGO_LABEL, 'Zacznij tutaj', 'Present Simple']);
  expect(screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel))).toEqual([
    START_LABEL,
  ]);
  expect(screen.queryByText(/^Angielski ma/)).toBeNull();
  expect(screen.queryByText(ALL_LEARNED)).toBeNull();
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

test('with no start topic the start block is gone (covers: AC-2, AC-9)', async () => {
  jest
    .mocked(getTopic)
    .mockImplementation((id) => (id === 'present-simple' ? undefined : actual.getTopic(id)));
  await render(<HomeScreen />);

  expect(headings()).toEqual([LOGO_LABEL]);
  expect(screen.queryByRole('link', { name: START_LABEL })).toBeNull();
  // Something is missing, so it must not claim that you learned it all.
  expect(screen.queryByText(ALL_LEARNED)).toBeNull();
});

test.each([
  ['light', lightLogo],
  ['dark', darkLogo],
] as const)('draws the %s logo and page (covers: spec 0011 AC-3)', async (mode, source) => {
  jest.mocked(useColorScheme).mockReturnValue(mode);
  await render(<HomeScreen />);

  expect(screen.root).toHaveStyle({ backgroundColor: themes[mode].colors.page });
  const logo = within(screen.getByRole('heading', { name: LOGO_LABEL })).getByTestId('logo');
  expect(logo.props.source).toEqual(source);
});

test('the logo keeps its size at the largest text (covers: spec 0011 AC-3)', async () => {
  setFontScale(3.1);
  await render(<HomeScreen />);

  expect(screen.getByTestId('logo')).toHaveStyle({ width: sizes.logo, height: sizes.logo });
});
