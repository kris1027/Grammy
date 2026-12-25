import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import type { ReactNode, RefObject } from 'react';
import { AccessibilityInfo, useColorScheme } from 'react-native';

import TensePickerRoute from '@/app/(tenses)/choose-tense';
import { getLessonExample, getTenseGrid, getTopic } from '@/features/lessons';
import { ProgressProvider } from '@/features/progress';
import { ANNOUNCE_DELAY_MS } from '@/features/tense-picker/pick-tense';
import {
  RESULT_EMPTY,
  RESULT_INCOMPLETE,
  TIME_QUESTION,
  VIEW_QUESTION,
} from '@/features/tense-picker/picker-copy';
import { spacing, themes } from '@/ui/theme';

// The tense picker screen (spec 0007).

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  router: { push: jest.fn() },
}));
// The picker reads the catalog through the lessons door, so these mocks reach only it.
jest.mock('@/features/lessons', () => {
  const actual = jest.requireActual('@/features/lessons');
  return {
    ...actual,
    getTenseGrid: jest.fn(actual.getTenseGrid),
    getTopic: jest.fn(actual.getTopic),
    getLessonExample: jest.fn(actual.getLessonExample),
  };
});
// The real ScrollView has no scrollTo in Jest, so Screen hands the picker a stand in.
const mockScrollTo = jest.fn();
jest.mock('@/ui/screen', () => ({
  Screen: ({
    children,
    scrollRef,
  }: {
    readonly children: ReactNode;
    readonly scrollRef?: RefObject<unknown>;
  }) => {
    if (scrollRef !== undefined) scrollRef.current = { scrollTo: mockScrollTo };
    return children;
  },
}));

const actual = jest.requireActual<typeof import('@/features/lessons')>('@/features/lessons');
const mockPush = jest.mocked(router.push);
const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
const reduceMotion = jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled');

const PROGRESS_KEY = 'grammy.progress';
const kvStore = () =>
  jest.requireMock<{
    default: { setItemSync: (key: string, value: string) => void };
  }>('expo-sqlite/kv-store').default;

const show = () =>
  render(
    <ProgressProvider>
      <TensePickerRoute />
    </ProgressProvider>,
  );

const radioGroups = () => screen.container.queryAll((node) => node.props.role === 'radiogroup');
const radio = (name: RegExp) => screen.getByRole('radio', { name });
const tap = (name: RegExp) => fireEvent.press(radio(name));
const result = () => screen.getByTestId('picker-result');
const layoutResult = (y: number) =>
  fireEvent(result(), 'layout', { nativeEvent: { layout: { x: 0, y, width: 300, height: 200 } } });
/** Lets the Reduce Motion promise settle. */
const flush = () => act(async () => {});

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  mockPush.mockClear();
  mockScrollTo.mockClear();
  announce.mockClear().mockImplementation(() => undefined);
  reduceMotion.mockReset().mockResolvedValue(false);
  jest.mocked(getTenseGrid).mockImplementation(actual.getTenseGrid);
  jest.mocked(getTopic).mockImplementation(actual.getTopic);
  jest.mocked(getLessonExample).mockImplementation(actual.getLessonExample);
});

afterEach(() => {
  jest.useRealTimers();
});

test('shows both questions as radio groups, in order, with nothing selected (covers: AC-2, AC-11)', async () => {
  await show();

  // A group is not an accessibility element itself (that would hide its radios from
  // VoiceOver), so RNTL's role query skips it; read the role from the props instead.
  const groups = radioGroups();
  expect(groups.map((g) => g.props.accessibilityLabel)).toEqual([TIME_QUESTION, VIEW_QUESTION]);
  expect(screen.getByRole('heading', { name: TIME_QUESTION })).toBeOnTheScreen();
  expect(screen.getByRole('heading', { name: VIEW_QUESTION })).toBeOnTheScreen();

  const [time, view] = groups;
  expect(
    within(time!)
      .getAllByRole('radio')
      .map((r) => String(r.props.accessibilityLabel).split(',')[0]),
  ).toEqual(['Teraźniejszość', 'Przeszłość', 'Przyszłość']);
  expect(
    within(view!)
      .getAllByRole('radio')
      .map((r) => String(r.props.accessibilityLabel).split(',')[0]),
  ).toEqual(['Fakt', 'W trakcie', 'Już zrobione', 'Trwa aż do momentu']);

  const radios = screen.getAllByRole('radio');
  expect(radios).toHaveLength(7);
  radios.forEach((r) => expect(r).not.toBeChecked());
  expect(screen.getByText(RESULT_INCOMPLETE)).toBeOnTheScreen();
});

test('each answer shows its hint, and view answers their aspect name and example (covers: AC-2, AC-11)', async () => {
  await show();

  expect(within(radio(/^Przeszłość/)).getByText('wczoraj, rok temu, wcześniej')).toBeTruthy();
  const card = radio(/^W trakcie/);
  expect(within(card).getByText('Continuous')).toBeTruthy();
  expect(within(card).getByText('She is drinking coffee now.').props.accessibilityLanguage).toBe(
    'en-US',
  );
  expect(within(card).getByText('Ona teraz pije kawę.')).toBeTruthy();
});

test('Past + In progress shows Past Continuous with its first example and opens it (covers: AC-2, AC-3)', async () => {
  await show();

  await tap(/^Przeszłość/);
  expect(screen.getByText(RESULT_INCOMPLETE)).toBeOnTheScreen();
  await tap(/^W trakcie/);

  expect(radio(/^Przeszłość/)).toBeChecked();
  expect(radio(/^W trakcie/)).toBeChecked();
  expect(radio(/^Teraźniejszość/)).not.toBeChecked();
  expect(screen.queryByText(RESULT_INCOMPLETE)).toBeNull();

  const card = within(result()).getByRole('link', { name: /^Past Continuous/ });
  expect(within(card).getByText(actual.getTopic('past-continuous')?.summary ?? '')).toBeTruthy();
  expect(within(result()).getByText('At eight o’clock I was having breakfast.')).toBeTruthy();

  await fireEvent.press(card);
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'past-continuous' },
  });
});

test('answers work in any order, and a change swaps the result (covers: AC-2, AC-4)', async () => {
  await show();

  await tap(/^Już zrobione/);
  await tap(/^Przyszłość/);
  expect(within(result()).getByRole('link', { name: /^Future Perfect,/ })).toBeTruthy();

  await tap(/^Teraźniejszość/);
  expect(within(result()).getByRole('link', { name: /^Present Perfect,/ })).toBeTruthy();
  expect(radio(/^Przyszłość/)).not.toBeChecked();

  // Tapping a selected answer keeps it selected.
  await tap(/^Teraźniejszość/);
  expect(radio(/^Teraźniejszość/)).toBeChecked();
});

test('the result card shows the learned mark when the tense is learned (covers: AC-3)', async () => {
  kvStore().setItemSync(
    PROGRESS_KEY,
    JSON.stringify({
      version: 1,
      learned: [{ topicId: 'past-simple', learnedAt: '2026-11-29T10:00:00.000Z' }],
    }),
  );
  await show();

  await tap(/^Przeszłość/);
  await tap(/^Fakt/);
  const card = within(result()).getByRole('link', { name: /^Past Simple, .*nauczone$/ });
  expect(within(card).getByTestId('learned-mark')).toBeTruthy();
});

test('an empty grid slot shows the empty line (covers: AC-10)', async () => {
  jest.mocked(getTenseGrid).mockImplementation(() => {
    const grid = actual.getTenseGrid();
    return { ...grid, past: { ...grid.past, perfect: undefined } };
  });
  await show();

  await tap(/^Przeszłość/);
  await tap(/^Już zrobione/);
  expect(within(result()).getByText(RESULT_EMPTY)).toBeTruthy();
  expect(within(result()).queryByRole('link')).toBeNull();
});

test('a lesson with no example shows the card alone (covers: AC-10)', async () => {
  jest.mocked(getLessonExample).mockReturnValue(undefined);
  await show();

  await tap(/^Teraźniejszość/);
  await tap(/^Fakt/);
  expect(within(result()).getByRole('link', { name: /^Present Simple/ })).toBeTruthy();
  expect(within(result()).queryByText(/I work/)).toBeNull();
});

test('`Jak to działa?` opens the guide lesson (covers: AC-6)', async () => {
  await show();

  await fireEvent.press(screen.getByRole('link', { name: 'Otwórz lekcję: Jak wybrać czas?' }));
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'choosing-a-tense' },
  });
});

test('a missing guide topic hides `Jak to działa?` (covers: AC-10)', async () => {
  jest
    .mocked(getTopic)
    .mockImplementation((id) => (id === 'choosing-a-tense' ? undefined : actual.getTopic(id)));
  await show();

  expect(screen.queryByText('Jak to działa?')).toBeNull();
});

test('leaving and coming back starts with nothing selected (covers: AC-9)', async () => {
  const first = await show();
  await tap(/^Przeszłość/);
  await tap(/^Fakt/);
  await first.unmount();

  await show();
  screen.getAllByRole('radio').forEach((r) => expect(r).not.toBeChecked());
});

describe('scroll and announce (covers: AC-5)', () => {
  test('scrolls once when the result appears, whether layout comes first or not', async () => {
    await show();
    await layoutResult(600);
    await tap(/^Przeszłość/);
    await flush();
    expect(mockScrollTo).not.toHaveBeenCalled();

    await tap(/^W trakcie/);
    await flush();
    expect(mockScrollTo).toHaveBeenCalledTimes(1);
    expect(mockScrollTo).toHaveBeenCalledWith({
      y: 600 + spacing.lg - spacing.md,
      animated: true,
    });

    // The result grows, so onLayout fires again: no second scroll for the same tense.
    await layoutResult(600);
    await flush();
    expect(mockScrollTo).toHaveBeenCalledTimes(1);
  });

  test('waits for the layout when the effect runs first', async () => {
    await show();
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);
    await flush();
    expect(mockScrollTo).not.toHaveBeenCalled();

    await layoutResult(400);
    await flush();
    expect(mockScrollTo).toHaveBeenCalledTimes(1);
  });

  test('a new tense scrolls again', async () => {
    await show();
    await layoutResult(600);
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);
    await tap(/^Przyszłość/);
    await flush();
    expect(mockScrollTo).toHaveBeenCalledTimes(2);
  });

  test('no animation when Reduce Motion is on', async () => {
    reduceMotion.mockResolvedValue(true);
    await show();
    await layoutResult(10);
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);
    await flush();
    expect(mockScrollTo).toHaveBeenCalledWith({ y: 10 + spacing.lg - spacing.md, animated: false });
  });

  test('a failed Reduce Motion read still scrolls, with animation', async () => {
    reduceMotion.mockRejectedValue(new Error('nope'));
    await show();
    await layoutResult(0);
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);
    await flush();
    expect(mockScrollTo).toHaveBeenCalledWith({ y: spacing.lg - spacing.md, animated: true });
  });

  test('announces the tense after the delay, and again when it changes', async () => {
    jest.useFakeTimers();
    await show();
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);

    expect(announce).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTime(ANNOUNCE_DELAY_MS));
    expect(announce).toHaveBeenLastCalledWith('Pasuje: Past Continuous');

    await tap(/^Teraźniejszość/);
    await act(() => jest.advanceTimersByTime(ANNOUNCE_DELAY_MS));
    expect(announce).toHaveBeenLastCalledWith('Pasuje: Present Continuous');
    expect(announce).toHaveBeenCalledTimes(2);
  });

  test('a quick change drops the old announcement', async () => {
    jest.useFakeTimers();
    await show();
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);
    await tap(/^Przyszłość/);
    await act(() => jest.advanceTimersByTime(ANNOUNCE_DELAY_MS));
    expect(announce).toHaveBeenCalledTimes(1);
    expect(announce).toHaveBeenCalledWith('Pasuje: Future Continuous');
  });
});

test.each(['light', 'dark'] as const)(
  'a selected card uses the accent card and a check in %s mode (covers: AC-11)',
  async (mode) => {
    jest.mocked(useColorScheme).mockReturnValue(mode);
    await show();
    await tap(/^Przeszłość/);

    const selected = radio(/^Przeszłość/);
    const card = selected.children[0];
    expect(card).toHaveStyle({ backgroundColor: themes[mode].colors.accentSoft });
    expect(
      within(selected)
        .getAllByTestId('icon', { includeHiddenElements: true })
        .map((i) => i.props.name),
    ).toEqual(['checkmark.circle.fill']);
    expect(
      within(radio(/^Teraźniejszość/)).queryAllByTestId('icon', { includeHiddenElements: true }),
    ).toHaveLength(0);
    expect(screen.getByRole('heading', { name: TIME_QUESTION })).toHaveStyle({
      color: themes[mode].colors.ink,
    });
  },
);

test('an open answer is a plain card, with each line in its own text style (spec 0010, covers: AC-17)', async () => {
  await show();

  const { colors } = themes.light;
  const answer = radio(/^W trakcie/);
  expect(answer.children[0]).toHaveStyle({ backgroundColor: colors.card });
  expect(within(answer).getByText('W trakcie')).toHaveStyle({ fontSize: 17, fontWeight: '600' });
  expect(within(answer).getByText('Continuous')).toHaveStyle({ fontSize: 13 });
  expect(within(answer).getByText('She is drinking coffee now.')).toHaveStyle({
    fontSize: 17,
    fontWeight: '500',
  });
  expect(within(answer).getByText('Ona teraz pije kawę.')).toHaveStyle({ fontSize: 15 });
});

test.each(['light', 'dark'] as const)(
  'the check and the result card are orange, the example under it is plain, in %s (spec 0010, covers: AC-17)',
  async (mode) => {
    jest.mocked(useColorScheme).mockReturnValue(mode);
    const { colors } = themes[mode];
    await show();
    await tap(/^Przeszłość/);
    await tap(/^W trakcie/);

    expect(
      within(radio(/^W trakcie/)).getByTestId('icon', { includeHiddenElements: true }),
    ).toHaveProp('tintColor', colors.accentText);
    const card = within(result()).getByRole('link', { name: /^Past Continuous/ });
    expect(card.children[0]).toHaveStyle({ backgroundColor: colors.accentSoft });
    expect(within(result()).getByTestId('example-row').parent).toHaveStyle({
      backgroundColor: colors.card,
    });
  },
);
