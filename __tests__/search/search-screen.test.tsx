import { act, fireEvent } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { router } from 'expo-router';
import { renderRouter, screen } from 'expo-router/testing-library';
import { AccessibilityInfo, useColorScheme, type ScrollViewInstance } from 'react-native';

import { listCategories, listTopics } from '@/features/lessons';
import { PROGRESS_KEY } from '@/features/progress/storage';
import { SEARCH_ANNOUNCE_DELAY_MS } from '@/features/search/screens/search-screen';
import type { ScreenProps } from '@/ui/screen';
import { sizes, themes } from '@/ui/theme';

import { appRoutes } from '../../test-fixtures/app-routes';
import { currentPage, currentPageNode, goToTab, openPages } from '../../test-fixtures/current-tab';

// The `Szukaj` tab under the real tabs and the real catalog (spec 0011).

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

// The real ScrollView has no scrollTo in Jest, so the search page gets a stand in.
const mockScrollTo = jest.fn();
jest.mock('@/ui/screen', () => {
  const real = jest.requireActual<typeof import('@/ui/screen')>('@/ui/screen');
  return {
    ...real,
    Screen: ({ scrollRef, ...props }: ScreenProps) => {
      if (scrollRef !== undefined) {
        scrollRef.current = { scrollTo: mockScrollTo } as unknown as ScrollViewInstance;
      }
      return <real.Screen {...props} />;
    },
  };
});

const announce = jest
  .spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions')
  .mockImplementation(() => {});

// The native calls of the field, in the build of the library that Jest loads.
const { Commands } = jest.requireActual<
  typeof import('react-native-screens/src/fabric/SearchBarNativeComponent')
>('react-native-screens/lib/commonjs/fabric/SearchBarNativeComponent');
const setText = jest.spyOn(Commands, 'setText').mockImplementation(() => {});
const textsPutBack = () => setText.mock.calls.map(([, text]) => text);

const field = () => {
  const [bar] = screen.container.queryAll((node) => node.type === 'RNSSearchBar');
  if (bar === undefined) throw new Error('no search field');
  return bar;
};
const type = (text: string) => fireEvent(field(), 'changeText', { nativeEvent: { text } });
const wait = (ms: number) =>
  act(async () => {
    jest.advanceTimersByTime(ms);
  });
const labels = () =>
  currentPage()
    .queryAllByRole('link')
    .map((node) => String(node.props.accessibilityLabel));
const headings = () =>
  currentPage()
    .queryAllByRole('heading')
    .map((node) => String(node.props.children));

const open = () => renderRouter(appRoutes, { initialUrl: '/search' });

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  announce.mockClear();
  mockScrollTo.mockClear();
  setText.mockClear();
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('before typing it lists every lesson under its category (covers: AC-9, AC-17)', async () => {
  Storage.setItemSync(
    PROGRESS_KEY,
    JSON.stringify({
      version: 1,
      learned: [{ topicId: 'articles', learnedAt: '2026-11-29T18:04:11.000Z' }],
    }),
  );
  await open();

  expect(headings()).toEqual(listCategories().map(({ title }) => title));
  expect(labels()).toEqual(
    listCategories()
      .flatMap(({ id }) => listTopics(id))
      .map(({ id, title }) => (id === 'articles' ? `${title}, nauczone` : title)),
  );
  expect(labels()).toHaveLength(79);
  expect(currentPage().getAllByTestId('learned-mark')).toHaveLength(1);
});

test('the field is set up as the spec says (covers: AC-6, AC-9, AC-10)', async () => {
  await open();

  expect(field().props).toMatchObject({
    placeholder: 'Szukaj lekcji',
    autoCapitalize: 'none',
    hideWhenScrolling: false,
    tintColor: themes.light.colors.accentText,
    textColor: themes.light.colors.ink,
    hideNavigationBar: 'false',
  });
  // A see through header would let the first heading slide under it.
  const headers = currentPageNode().queryAll((node) => node.type === 'RNSScreenStackHeaderConfig');
  expect(headers.map((node) => node.props.translucent)).toEqual([false]);
  const [list] = currentPageNode().queryAll((node) => node.type === 'RCTScrollView');
  expect(list?.props).toMatchObject({
    keyboardDismissMode: 'on-drag',
    keyboardShouldPersistTaps: 'handled',
    automaticallyAdjustKeyboardInsets: true,
  });
});

test('typing shows results with their place and reason (covers: AC-10, AC-13, AC-17)', async () => {
  await open();
  await type('bought');

  expect(headings()).toEqual([]);
  expect(labels()[0]).toBe('Irregular Verbs, Formy czasownika, poziom A2, pasuje: bought');
  expect(currentPage().getByText('Formy czasownika · A2')).toBeOnTheScreen();
  expect(currentPage().getByText('pasuje: bought')).toBeOnTheScreen();
  expect(currentPage().getAllByRole('link')[0]).toHaveStyle({ minHeight: sizes.minTouch });

  await type('past perfect');
  expect(labels()[0]).toBe('Past Perfect, Czasy');
  expect(currentPage().getAllByText('Czasy').length).toBeGreaterThan(0);
});

test('the text stays when you come back from a lesson or another tab (covers: AC-15)', async () => {
  await open();
  await type('bought');
  await fireEvent.press(currentPage().getByRole('link', { name: /^Irregular Verbs/ }));
  expect(screen).toHavePathname('/lesson/irregular-verbs');

  // iOS may empty the field while the lesson is on top. That is not you clearing it.
  await type('');
  await act(async () => router.back());
  expect(labels()[0]).toMatch(/^Irregular Verbs/);

  await goToTab('/tenses');
  await type('');
  await goToTab('/search');
  expect(labels()[0]).toMatch(/^Irregular Verbs/);
});

// A write takes a moment to reach the field, so one sent while you type wipes newer letters.
test('the field is written to only when you come back, never while you type (covers: AC-10, AC-15)', async () => {
  await open();
  for (const text of ['p', 'pr', 'prz', 'prze']) await type(text);
  expect(textsPutBack()).toEqual([]);

  await goToTab('/tenses');
  await goToTab('/search');
  expect(textsPutBack()).toEqual(['prze']);

  await fireEvent(field(), 'cancelButtonPress', { nativeEvent: {} });
  await goToTab('/tenses');
  await goToTab('/search');
  expect(textsPutBack()).toEqual(['prze']);
});

test.each([
  ['clear', async () => type('')],
  ['cancel', async () => fireEvent(field(), 'cancelButtonPress', { nativeEvent: {} })],
  ['only spaces', async () => type('  ')],
])('%s brings the full list back (covers: AC-9, AC-15)', async (_name, empty) => {
  await open();
  await type('bought');
  await empty();

  expect(labels()).toHaveLength(79);
});

test('with no result it says so and leads to the first page of Tematy (covers: AC-14)', async () => {
  await open();
  await goToTab('/topics');
  await fireEvent.press(currentPage().getByRole('link', { name: /^Zaimki/ }));
  await goToTab('/search');
  await type(' xyz ');

  expect(currentPage().getByText('Brak wyników dla „xyz”.')).toBeOnTheScreen();
  await fireEvent.press(currentPage().getByRole('link', { name: 'Przeglądaj tematy' }));
  await wait(20);

  expect(screen).toHavePathname('/topics');
  expect(openPages()).toHaveLength(1);
});

test('VoiceOver hears the number once, half a second after the last letter (covers: AC-17)', async () => {
  await open();
  await type('przed');
  await wait(SEARCH_ANNOUNCE_DELAY_MS - 1);
  await type('przedimki');
  await wait(SEARCH_ANNOUNCE_DELAY_MS - 1);
  expect(announce).not.toHaveBeenCalled();

  await wait(1);
  expect(announce.mock.calls).toEqual([[`Wyniki: ${labels().length}`, { queue: true }]]);

  await type('xyz');
  await wait(SEARCH_ANNOUNCE_DELAY_MS);
  expect(announce).toHaveBeenLastCalledWith('Brak wyników', { queue: true });

  await type('');
  await wait(SEARCH_ANNOUNCE_DELAY_MS);
  expect(announce).toHaveBeenCalledTimes(2);
});

test('nothing about search is saved (covers: AC-15, AC-20)', async () => {
  const save = jest.spyOn(Storage, 'setItemSync');
  await open();
  await type('bought');

  expect(save).not.toHaveBeenCalled();
  save.mockRestore();
});

test('new words start at the top of the list, the same words leave it alone (covers: AC-10)', async () => {
  await open();
  mockScrollTo.mockClear();

  await type('przed');
  expect(mockScrollTo.mock.calls).toEqual([[{ y: 0, animated: false }]]);

  // A space at the end or a capital searches for the same words.
  await type('przed ');
  await type('Przed ');
  expect(mockScrollTo).toHaveBeenCalledTimes(1);

  await type('');
  expect(mockScrollTo).toHaveBeenCalledTimes(2);
});

test('VoiceOver says nothing about results once you left the tab (covers: AC-17)', async () => {
  await open();
  await type('przedimki');
  await goToTab('/tenses');
  await wait(SEARCH_ANNOUNCE_DELAY_MS);

  expect(announce).not.toHaveBeenCalled();
});

test('a lesson learned from a result is marked there, in the full list and on the other tabs (covers: AC-3, AC-4, AC-5, AC-9, AC-13, AC-17)', async () => {
  await open();
  await type('past perfect');
  await fireEvent.press(currentPage().getByRole('link', { name: 'Past Perfect, Czasy' }));
  await fireEvent.press(currentPage().getByRole('button', { name: 'Oznacz jako nauczone' }));
  await act(async () => router.back());

  expect(labels()[0]).toBe('Past Perfect, Czasy, nauczone');
  expect(currentPage().getAllByTestId('learned-mark')).toHaveLength(1);

  await type('');
  expect(labels()).toContain('Past Perfect, nauczone');
  expect(currentPage().getAllByTestId('learned-mark')).toHaveLength(1);

  await type('przedimki');
  await fireEvent.press(currentPage().getByRole('link', { name: /^a, an, the/ }));
  await fireEvent.press(currentPage().getByRole('button', { name: 'Oznacz jako nauczone' }));

  await goToTab('/tenses');
  expect(currentPage().getByText('Nauczone: 1 z 12 gotowych lekcji')).toBeOnTheScreen();
  expect(currentPage().getAllByTestId('learned-mark')).toHaveLength(1);
  await goToTab('/topics');
  expect(
    currentPage().getByRole('link', { name: /^Rzeczowniki i przedimki, Nauczone: 1 z/ }),
  ).toBeOnTheScreen();
  await goToTab('/');
  expect(currentPage().getByRole('heading', { name: 'Następna lekcja' })).toBeOnTheScreen();
});
