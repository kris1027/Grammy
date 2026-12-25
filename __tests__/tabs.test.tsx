import { act, fireEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import { renderRouter, screen } from 'expo-router/testing-library';
import { useColorScheme } from 'react-native';

import { redirectSystemPath } from '@/app/+native-intent';
import { BACK_HOME } from '@/features/lessons/screens/not-found-page';
import { getCategory, openFirstPage } from '@/features/lessons';
import { themes } from '@/ui/theme';

import { appRoutes } from '../test-fixtures/app-routes';
import { currentPage, currentTab, goToTab, openPages } from '../test-fixtures/current-tab';

// The tab bar and how pages move between tabs (spec 0011). iOS draws the bar itself, so its
// look, shrinking and page insets are checked on the iPhone.

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const open = (path: string) => renderRouter(appRoutes, { initialUrl: path });
const go = (move: () => void) =>
  act(async () => {
    move();
  });
/** Lets the last step of `openFirstPage`, which waits a frame, run. */
const nextFrame = () =>
  act(async () => {
    jest.advanceTimersByTime(20);
  });
const press = (name: string | RegExp) =>
  fireEvent.press(currentPage().getAllByRole('link', { name })[0]!);
/** The logo has no text, only a label. */
const headline = () => {
  const props = currentPage().getAllByRole('heading')[0]?.props;
  return props?.accessibilityLabel ?? props?.children;
};

const segments = () => (screen as unknown as { getSegments(): readonly string[] }).getSegments();

const nodesOf = (type: string) => screen.container.queryAll((node) => node.type === type);

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('four tabs in order, the last one the system search tab (covers: AC-1)', async () => {
  await open('/');

  expect(nodesOf('RNSTabsHostIOS')[0]?.props.tabBarMinimizeBehavior).toBe('onScrollDown');
  const tabs = nodesOf('RNSTabsScreenIOS').map(({ props }) => props);
  expect(tabs.map(({ title, iconResourceName }) => [title, iconResourceName])).toEqual([
    ['Start', 'house'],
    ['Czasy', 'arrow.left.and.right.circle'],
    ['Tematy', 'square.grid.2x2'],
    ['Szukaj', undefined],
  ]);
  expect(tabs.map(({ systemItem }) => systemItem)).toEqual([
    undefined,
    undefined,
    undefined,
    'search',
  ]);
  expect(tabs[3]?.automaticallyActivatesSearch).toBe(true);
});

test.each(['light', 'dark'] as const)(
  'the selected tab is orange and the others muted in %s (covers: AC-6)',
  async (mode) => {
    jest.mocked(useColorScheme).mockReturnValue(mode);
    await open('/');

    const { accentText, inkMuted } = themes[mode].colors;
    nodesOf('RNSTabsScreenIOS').forEach(({ props }) =>
      expect(props).toMatchObject({
        iconColor: inkMuted,
        labelStyle: { color: inkMuted },
        selectedIconColor: accentText,
        selectedLabelStyle: { color: accentText },
      }),
    );
  },
);

test.each([
  ['/', 'Otwórz lekcję: Present Simple', 'Grammy, gramatyka angielska'],
  ['/tenses', /^Past Simple/, 'Mapa czasów'],
  ['/topics', /^Wybór czasu/, 'Tematy'],
  ['/search', 'Present Simple', undefined],
] as const)(
  'from %s pages open in the same tab, and Back returns to its first page (covers: AC-2)',
  async (path, link, title) => {
    await open(path);
    const [tab] = segments();

    await press(link);
    await go(() => router.push('/lesson/articles'));
    expect(headline()).toBe('a, an, the');
    expect(segments()[0]).toBe(tab);
    expect(openPages()).toHaveLength(3);

    await go(() => router.back());
    await go(() => router.back());
    expect(screen).toHavePathname(path);
    expect(openPages()).toHaveLength(1);
    if (title !== undefined) expect(headline()).toBe(title);
  },
);

test('each tab keeps its own pages while you visit another (covers: AC-2)', async () => {
  await open('/topics');
  await press(/^Zaimki/);
  await goToTab('/tenses');
  await press(/^Past Simple/);

  await go(() => router.navigate('/(topics)/category/pronouns'));

  expect(headline()).toBe('Zaimki');
  expect(openPages()).toHaveLength(2);
});

/** What Expo Router does with the link that started the app. `renderRouter` skips this step. */
const openFromLink = (path: string) => open(String(redirectSystemPath({ path, initial: true })));

test.each([
  ['grammy:///lesson/articles', 'a, an, the'],
  ['grammy://lesson/articles', 'a, an, the'],
  ['grammy:///category/nouns-and-articles', getCategory('nouns-and-articles')?.title],
  ['grammy:///lesson/nope', 'Nie znaleziono lekcji'],
])(
  'the link %s that starts the app opens in Start with the start page behind it (covers: AC-8)',
  async (link, title) => {
    await openFromLink(link);

    expect(segments()[0]).toBe('(start)');
    expect(headline()).toBe(title);
    expect(openPages()).toHaveLength(2);

    await go(() => router.back());
    expect(headline()).toBe('Grammy, gramatyka angielska');
  },
);

test('other links and links to a running app are left as they are (covers: AC-8)', () => {
  const other = ['grammy:///', '/', 'grammy:///tenses', 'grammy:///search'];
  expect(other.map((path) => redirectSystemPath({ path, initial: true }))).toEqual(other);

  const lesson = 'grammy:///lesson/articles';
  expect(redirectSystemPath({ path: lesson, initial: false })).toBe(lesson);
});

test('a link from outside opens in the current tab when the app is running (covers: AC-8)', async () => {
  await open('/topics');
  await go(() => router.push('/lesson/articles'));

  expect(segments()[0]).toBe('(topics)');
});

test.each(['/', '/tenses', '/topics', '/search'] as const)(
  'the not found link goes to the first page of Start from %s, and closes the page (covers: AC-8)',
  async (path) => {
    await open('/');
    await press('Otwórz lekcję: Present Simple');
    await goToTab(path);
    await go(() => router.push('/lesson/nope' as never));
    await press(BACK_HOME);
    await nextFrame();

    expect(screen).toHavePathname('/');
    expect(headline()).toBe('Grammy, gramatyka angielska');
    expect(openPages()).toHaveLength(1);

    await goToTab(path);
    expect(currentTab().queryByRole('link', { name: BACK_HOME })).toBeNull();
    expect(openPages()).toHaveLength(1);
  },
);

test('the topics link lands on one first page, even with a lesson open there (covers: AC-14)', async () => {
  await open('/topics');
  await press(/^Zaimki/);
  await press(/^I, me, my, mine/);
  await goToTab('/search');
  await go(() => openFirstPage('/topics'));
  await nextFrame();

  expect(screen).toHavePathname('/topics');
  expect(headline()).toBe('Tematy');
  expect(openPages()).toHaveLength(1);
});
