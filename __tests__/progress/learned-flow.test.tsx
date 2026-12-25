import { act, fireEvent, within } from '@testing-library/react-native';
import Storage from 'expo-sqlite/kv-store';
import { router } from 'expo-router';
import { renderRouter, screen } from 'expo-router/testing-library';
import { useColorScheme } from 'react-native';

import { PROGRESS_KEY } from '@/features/progress/storage';
import { themes } from '@/ui/theme';

import { appRoutes } from '../../test-fixtures/app-routes';
import { currentTab, currentTabNode, goToTab } from '../../test-fixtures/current-tab';

// All 12 tenses are written now; this file tests unwritten tenses, so it keeps the
// starter lesson set (feature 7).
jest.mock('@/features/lessons/views/queries', () =>
  jest.requireActual('../../test-fixtures/starter-lessons'),
);

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const open = (path: string) => renderRouter(appRoutes, { initialUrl: path });
const back = () =>
  act(async () => {
    router.back();
  });

const AT = '2026-11-29T18:04:11.000Z';
const saved = () => {
  const raw = Storage.getItemSync(PROGRESS_KEY);
  return raw === null ? null : (JSON.parse(raw) as Record<string, unknown>);
};
const seed = (value: unknown) => Storage.setItemSync(PROGRESS_KEY, JSON.stringify(value));

const markButton = () => currentTab().getByRole('button', { name: 'Oznacz jako nauczone' });
const learnedButton = () => currentTab().getByRole('button', { name: 'Nauczone' });

/** Labels of headings and buttons, in screen order, so position can be checked. */
const outline = () =>
  currentTabNode()
    .queryAll(
      (node) =>
        typeof node.type === 'string' &&
        (node.props.role === 'heading' || node.props.role === 'button'),
    )
    .map((node) => String(node.props.accessibilityLabel ?? node.props.children));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('mark a lesson, go home: tile, next lesson card, count and storage agree (covers: AC-1, AC-2, AC-3, AC-4, AC-5, AC-6)', async () => {
  await open('/');
  expect(currentTab().getByRole('heading', { name: 'Zacznij tutaj' })).toBeOnTheScreen();

  await fireEvent.press(currentTab().getByRole('link', { name: /^Otwórz lekcję: Present Simple/ }));
  const icon = within(markButton()).getByTestId('icon', { includeHiddenElements: true });
  expect(icon.props.name).toBe('circle');
  expect(icon.props.tintColor).toBe(themes.light.colors.onAccent);
  expect(markButton()).not.toBeSelected();

  await fireEvent.press(markButton());

  expect(learnedButton()).toBeSelected();
  expect(learnedButton().props.accessibilityHint).toBe('Stuknij, aby cofnąć');
  expect(saved()).toEqual({
    version: 1,
    learned: [{ topicId: 'present-simple', learnedAt: expect.any(String) }],
    lastTopicId: 'present-simple',
  });

  await back();

  expect(screen).toHavePathname('/');
  expect(currentTab().queryByRole('heading', { name: 'Zacznij tutaj' })).toBeNull();
  expect(currentTab().queryByRole('heading', { name: 'Kontynuuj' })).toBeNull();
  expect(currentTab().getByRole('heading', { name: 'Następna lekcja' })).toBeOnTheScreen();
  expect(
    currentTab().getByRole('link', { name: /^Następna lekcja: Present Continuous/ }),
  ).toBeOnTheScreen();
  // The next lesson card is never learned.
  expect(currentTab().queryAllByTestId('learned-mark')).toHaveLength(0);

  await goToTab('/tenses');
  expect(
    currentTab().getByRole('link', { name: 'Present Simple, czas teraźniejszy prosty, nauczone' }),
  ).toBeOnTheScreen();
  expect(currentTab().getByText('Nauczone: 1 z 4 gotowych lekcji')).toBeOnTheScreen();
  expect(currentTab().getAllByTestId('learned-mark')).toHaveLength(1);
});

test('the button sits after the last section and before Zobacz też (covers: AC-1)', async () => {
  await open('/lesson/present-simple');

  const order = outline();
  const button = order.indexOf('Oznacz jako nauczone');
  expect(button).toBeGreaterThan(order.indexOf('8. Present Simple czy Continuous?'));
  expect(button).toBeLessThan(order.indexOf('Zobacz też'));
  expect(markButton()).toHaveStyle({ minHeight: 44 });
});

test('a second tap unmarks everywhere and in storage, with no dialog (covers: AC-1, AC-2)', async () => {
  seed({ version: 1, learned: [{ topicId: 'present-simple', learnedAt: AT }] });
  await open('/tenses');
  await fireEvent.press(currentTab().getByRole('link', { name: /^Present Simple, .*, nauczone$/ }));

  await fireEvent.press(learnedButton());

  expect(markButton()).toBeOnTheScreen();
  expect(saved()).toMatchObject({ learned: [] });

  await back();

  expect(currentTab().queryAllByTestId('learned-mark')).toHaveLength(0);
  expect(currentTab().queryByText('Nauczone')).toBeNull();
  expect(currentTab().getByText('Nauczone: 0 z 4 gotowych lekcji')).toBeOnTheScreen();
});

test('after a restart the marks and Kontynuuj are there on the first render (covers: AC-5, AC-6)', async () => {
  seed({
    version: 1,
    learned: [
      { topicId: 'past-simple', learnedAt: AT },
      { topicId: 'articles', learnedAt: AT },
    ],
    lastTopicId: 'future-simple',
  });
  await open('/');

  expect(currentTab().queryByRole('heading', { name: 'Zacznij tutaj' })).toBeNull();
  expect(
    currentTab().getByRole('link', { name: /^Kontynuuj lekcję: Future Simple/ }),
  ).toBeOnTheScreen();

  await fireEvent.press(
    currentTab().getByRole('link', { name: /^Kontynuuj lekcję: Future Simple/ }),
  );

  expect(screen).toHavePathname('/lesson/future-simple');
  expect(currentTab().getByRole('heading', { name: 'Future Simple' })).toBeOnTheScreen();

  // Articles is learned but is not a tense, so the map does not count it (AC-3).
  await goToTab('/tenses');
  expect(currentTab().getByText('Nauczone: 1 z 4 gotowych lekcji')).toBeOnTheScreen();
  // Its row on the topics page counts it instead (spec 0009, AC-4).
  await goToTab('/topics');
  expect(
    currentTab().getByRole('link', { name: /^Rzeczowniki.*Nauczone: 1 z 1 gotowej lekcji/ }),
  ).toBeOnTheScreen();
});

test('a learned last lesson offers the next unlearned written one, skipping learned and unwritten (covers: AC-5)', async () => {
  seed({
    version: 1,
    learned: [
      { topicId: 'present-simple', learnedAt: AT },
      { topicId: 'present-continuous', learnedAt: AT },
    ],
    lastTopicId: 'present-continuous',
  });
  await open('/');

  expect(currentTab().getByRole('heading', { name: 'Następna lekcja' })).toBeOnTheScreen();
  await fireEvent.press(currentTab().getByRole('link', { name: /^Następna lekcja: Past Simple/ }));

  expect(screen).toHavePathname('/lesson/past-simple');
  expect(saved()).toMatchObject({ lastTopicId: 'past-simple' });

  await back();
  expect(
    currentTab().getByRole('link', { name: /^Kontynuuj lekcję: Past Simple/ }),
  ).toBeOnTheScreen();
});

test('from the last written lesson the next one wraps to the start (covers: AC-5)', async () => {
  seed({
    version: 1,
    learned: [
      { topicId: 'articles', learnedAt: AT },
      { topicId: 'present-simple', learnedAt: AT },
    ],
    lastTopicId: 'articles',
  });
  await open('/');

  expect(
    currentTab().getByRole('link', { name: /^Następna lekcja: Present Continuous/ }),
  ).toBeOnTheScreen();
});

test('with every written lesson learned the start block becomes a short message (covers: AC-5, spec 0011 AC-3)', async () => {
  seed({
    version: 1,
    learned: [
      'present-simple',
      'present-continuous',
      'past-simple',
      'future-simple',
      'articles',
    ].map((topicId) => ({ topicId, learnedAt: AT })),
    lastTopicId: 'future-simple',
  });
  await open('/');

  // The questions stay, so what follows the greeting is their block.
  const order = outline();
  expect(order.slice(0, 2)).toEqual(['Cześć!', 'Szybkie pytania']);
  expect(currentTab().getByText('Wszystkie lekcje nauczone!')).toBeOnTheScreen();
  for (const name of ['Zacznij tutaj', 'Kontynuuj', 'Następna lekcja']) {
    expect(currentTab().queryByRole('heading', { name })).toBeNull();
  }
  await goToTab('/tenses');
  expect(currentTab().getByText('Nauczone: 4 z 4 gotowych lekcji')).toBeOnTheScreen();
});

test('unmarking the last lesson brings Kontynuuj back at once (covers: AC-5)', async () => {
  seed({
    version: 1,
    learned: [{ topicId: 'past-simple', learnedAt: AT }],
    lastTopicId: 'past-simple',
  });
  await open('/');
  expect(
    currentTab().getByRole('link', { name: /^Następna lekcja: Future Simple/ }),
  ).toBeOnTheScreen();

  await goToTab('/tenses');
  await fireEvent.press(currentTab().getByRole('link', { name: /^Past Simple, .*, nauczone$/ }));
  await fireEvent.press(learnedButton());
  await back();
  await goToTab('/');

  expect(currentTab().queryByRole('heading', { name: 'Następna lekcja' })).toBeNull();
  expect(
    currentTab().getByRole('link', { name: /^Kontynuuj lekcję: Past Simple/ }),
  ).toBeOnTheScreen();
});

test('a broken saved value starts fresh (covers: AC-5, AC-7)', async () => {
  Storage.setItemSync(PROGRESS_KEY, 'not json');
  await open('/');

  expect(currentTab().getByRole('heading', { name: 'Zacznij tutaj' })).toBeOnTheScreen();
  await goToTab('/tenses');
  expect(currentTab().getByText('Nauczone: 0 z 4 gotowych lekcji')).toBeOnTheScreen();
});

test.each(['/lesson/present-perfect', '/lesson/nope'])(
  '%s shows no button and keeps the last lesson (covers: AC-1, AC-4)',
  async (path) => {
    seed({ version: 1, learned: [], lastTopicId: 'past-simple' });
    await open(path);

    expect(currentTab().queryByRole('button', { name: 'Oznacz jako nauczone' })).toBeNull();
    expect(currentTab().queryByRole('button', { name: 'Nauczone' })).toBeNull();
    expect(saved()).toEqual({ version: 1, learned: [], lastTopicId: 'past-simple' });
  },
);

test('going back to a lesson underneath does not change the last lesson (covers: AC-4)', async () => {
  await open('/');
  await fireEvent.press(currentTab().getByRole('link', { name: /^Otwórz lekcję: Present Simple/ }));
  await fireEvent.press(
    currentTab().getByRole('link', { name: 'Past Simple, czas przeszły prosty' }),
  );
  expect(saved()).toMatchObject({ lastTopicId: 'past-simple' });

  await back();
  expect(screen).toHavePathname('/lesson/present-simple');
  expect(saved()).toMatchObject({ lastTopicId: 'past-simple' });

  await back();
  expect(
    currentTab().getByRole('link', { name: /^Kontynuuj lekcję: Past Simple/ }),
  ).toBeOnTheScreen();
});

test('an inline link makes that lesson the last one (covers: AC-4)', async () => {
  await open('/lesson/present-simple');

  await fireEvent.press(currentTab().getByRole('link', { name: 'Present Continuous' }));

  expect(saved()).toMatchObject({ lastTopicId: 'present-continuous' });
});

test('a learned topic shows its mark on a Zobacz też card (covers: AC-2)', async () => {
  seed({ version: 1, learned: [{ topicId: 'past-simple', learnedAt: AT }] });
  await open('/lesson/present-simple');

  expect(
    currentTab().getByRole('link', { name: 'Past Simple, czas przeszły prosty, nauczone' }),
  ).toBeOnTheScreen();
  expect(
    currentTab().getByRole('link', { name: 'Present Continuous, czas teraźniejszy ciągły' }),
  ).toBeOnTheScreen();
});

test('marking in a lesson updates its Zobacz też cards in the lesson underneath (covers: AC-2)', async () => {
  await open('/lesson/present-simple');
  await fireEvent.press(
    currentTab().getByRole('link', { name: 'Past Simple, czas przeszły prosty' }),
  );
  await fireEvent.press(markButton());

  await back();

  expect(
    currentTab().getByRole('link', { name: 'Past Simple, czas przeszły prosty, nauczone' }),
  ).toBeOnTheScreen();
});

test('a save that throws keeps the mark on screen and only warns (covers: AC-8)', async () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  const setItem = jest.spyOn(Storage, 'setItemSync').mockImplementation(() => {
    throw new Error('disk full');
  });
  await open('/lesson/present-simple');

  await fireEvent.press(markButton());

  expect(learnedButton()).toBeOnTheScreen();
  expect(warn).toHaveBeenCalledWith('Grammy: could not save progress', expect.any(Error));
  setItem.mockRestore();
  warn.mockRestore();
});

test.each(['light', 'dark'] as const)(
  'the learned check uses success in %s (covers: AC-1, AC-10)',
  async (mode) => {
    const { colors } = themes[mode];
    jest.mocked(useColorScheme).mockReturnValue(mode);
    seed({ version: 1, learned: [{ topicId: 'present-simple', learnedAt: AT }] });
    await open('/lesson/present-simple');

    const check = within(learnedButton()).getByTestId('icon', { includeHiddenElements: true });
    expect(check.props.name).toBe('checkmark.circle.fill');
    expect(check.props.tintColor).toBe(colors.success);
    expect(learnedButton()).toHaveStyle({ backgroundColor: colors.successSoft, borderRadius: 14 });
    expect(currentTab().getByText('Nauczone')).toHaveStyle({
      color: colors.ink,
      fontWeight: '600',
    });

    // Undone, it is orange again (spec 0010, covers: AC-18).
    await fireEvent.press(learnedButton());
    expect(markButton()).toHaveStyle({ backgroundColor: colors.accent, borderRadius: 14 });
    expect(currentTab().getByText('Oznacz jako nauczone')).toHaveStyle({ color: colors.onAccent });
  },
);

test('marking a lesson opened from a category updates the page and the topics row (covers: spec 0009 AC-10)', async () => {
  await open('/topics');
  await fireEvent.press(currentTab().getByRole('link', { name: /^Rzeczowniki i przedimki/ }));
  expect(screen).toHavePathname('/category/nouns-and-articles');
  expect(currentTab().getByText('Nauczone: 0 z 1 gotowej lekcji')).toBeOnTheScreen();

  await fireEvent.press(currentTab().getByRole('link', { name: /^a, an, the, przedimki/ }));
  expect(screen).toHavePathname('/lesson/articles');
  await fireEvent.press(markButton());

  await back();
  expect(screen).toHavePathname('/category/nouns-and-articles');
  expect(currentTab().getByText('Nauczone: 1 z 1 gotowej lekcji')).toBeOnTheScreen();
  expect(
    currentTab().getByRole('link', { name: /^a, an, the, przedimki.*, nauczone$/ }),
  ).toBeOnTheScreen();

  await back();
  expect(screen).toHavePathname('/topics');
  expect(
    currentTab().getByRole('link', { name: /^Rzeczowniki.*Nauczone: 1 z 1 gotowej lekcji/ }),
  ).toBeOnTheScreen();
  expect(saved()).toEqual({
    version: 1,
    learned: [{ topicId: 'articles', learnedAt: expect.any(String) }],
    lastTopicId: 'articles',
  });
});
