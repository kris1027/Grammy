import { useTheme } from 'expo-router';
import { renderRouter, screen } from 'expo-router/testing-library';
import { fireEvent } from '@testing-library/react-native';
import { Text, useColorScheme } from 'react-native';

import RootLayout from '@/app/_layout';
import TensePickerRoute from '@/app/choose-tense';
import HomeScreen from '@/app/index';
import LessonRoute from '@/app/lesson/[id]';
import { themes } from '@/ui/theme';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockColorScheme = jest.mocked(useColorScheme);

// Stands in for any screen, to show which navigation theme screens receive.
function ThemeProbe() {
  return <Text>{useTheme().dark ? 'dark navigation' : 'light navigation'}</Text>;
}

/** Prints the navigation colours a screen receives. */
function NavigationColours() {
  return <Text testID="navigation-colours">{JSON.stringify(useTheme().colors)}</Text>;
}

beforeEach(() => {
  mockColorScheme.mockReturnValue('light');
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('opens on the home screen', async () => {
  await renderRouter({ _layout: RootLayout, index: HomeScreen });

  expect(screen).toHavePathname('/');
  expect(screen.getByRole('heading', { name: 'Gramatyka angielska' })).toBeOnTheScreen();
});

test('hides the navigation header above the home screen', async () => {
  await renderRouter({ _layout: RootLayout, index: HomeScreen });

  // The iPhone draws the header itself, so there is no header text to query.
  // This reads the setting handed to the native view (a react-native-screens
  // internal name, so check it first if an upgrade breaks this test).
  const headers = screen.container.queryAll((node) => node.type === 'RNSScreenStackHeaderConfig');
  expect(headers).not.toHaveLength(0);
  headers.forEach((header) => expect(header.props.hidden).toBe(true));
});

test.each([
  ['light', 'light navigation'],
  ['dark', 'dark navigation'],
  [null, 'light navigation'],
] as const)(
  'gives screens the matching navigation theme for the %s setting (covers: AC-3)',
  async (mode, expected) => {
    mockColorScheme.mockReturnValue(mode);

    await renderRouter({ _layout: RootLayout, index: ThemeProbe });

    expect(screen.getByText(expected)).toBeOnTheScreen();
  },
);

test.each(['light', 'dark'] as const)(
  'the %s navigation theme takes its colours from our tokens (spec 0010, covers: AC-6)',
  async (mode) => {
    mockColorScheme.mockReturnValue(mode);
    const { colors } = themes[mode];

    await renderRouter({ _layout: RootLayout, index: NavigationColours });

    expect(JSON.parse(String(screen.getByTestId('navigation-colours').props.children))).toEqual({
      primary: colors.accentText,
      background: colors.page,
      card: colors.page,
      text: colors.ink,
      border: colors.divider,
      notification: colors.accent,
    });
  },
);

test('the header is dark in dark mode, with no shadow line (spec 0010, covers: AC-6)', async () => {
  mockColorScheme.mockReturnValue('dark');
  await renderRouter(
    { _layout: RootLayout, index: HomeScreen, 'lesson/[id]': LessonRoute },
    { initialUrl: '/lesson/present-simple' },
  );

  const header = screen.container
    .queryAll((node) => node.type === 'RNSScreenStackHeaderConfig')
    .find((node) => node.props.hidden !== true);
  expect(header?.props).toMatchObject({
    backgroundColor: themes.dark.colors.page,
    color: themes.dark.colors.accentText,
    titleColor: themes.dark.colors.ink,
    hideShadow: true,
  });
});

test('a lesson opened from home sits under a themed header (covers: AC-8)', async () => {
  await renderRouter({ _layout: RootLayout, index: HomeScreen, 'lesson/[id]': LessonRoute });

  await fireEvent.press(screen.getByRole('link', { name: 'Otwórz lekcję: Present Simple' }));

  expect(screen).toHavePathname('/lesson/present-simple');

  const header = screen.container
    .queryAll((node) => node.type === 'RNSScreenStackHeaderConfig')
    .find((node) => node.props.hidden !== true);
  expect(header?.props.titleFontFamily).not.toBe('PatrickHand-Regular');
  expect(header?.props).toMatchObject({
    title: '',
    backTitle: 'Wstecz',
    backgroundColor: themes.light.colors.page,
    color: themes.light.colors.accentText,
    titleColor: themes.light.colors.ink,
    titleFontSize: 17,
    titleFontWeight: '600',
  });
});

test('the guide card opens the picker under a native `Jak wybrać czas?` header (spec 0007, covers: AC-1)', async () => {
  await renderRouter({ _layout: RootLayout, index: HomeScreen, 'choose-tense': TensePickerRoute });

  await fireEvent.press(screen.getByRole('link', { name: 'Otwórz przewodnik: jak wybrać czas' }));

  expect(screen).toHavePathname('/choose-tense');
  const header = screen.container
    .queryAll((node) => node.type === 'RNSScreenStackHeaderConfig')
    .find((node) => node.props.hidden !== true);
  expect(header?.props).toMatchObject({ title: 'Jak wybrać czas?', backTitle: 'Wstecz' });
  expect(screen.getByRole('heading', { name: '1. Kiedy to się dzieje?' })).toBeOnTheScreen();
});
