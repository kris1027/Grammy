import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import Storage from 'expo-sqlite/kv-store';
import { AppState, useColorScheme, useWindowDimensions } from 'react-native';

import darkLogo from '../../assets/images/splash-icon-dark.png';
import lightLogo from '../../assets/images/splash-icon.png';
import HomeScreen from '@/app/(start)/index';
import { getQuestions, getTimeline, getTopic, type QuickQuestion } from '@/features/lessons';
import { ProgressProvider } from '@/features/progress';
import { dayOf } from '@/features/progress/model/daily';
import { todaysQuestions } from '@/features/progress/model/todays-questions';
import { PROGRESS_KEY } from '@/features/progress/storage';
import { sizes, themes } from '@/ui/theme';

// The `Start` tab's first page (spec 0012), on the starter lesson set (feature 7).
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

const setFontScale = (fontScale: number) =>
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

const NOW = new Date(2026, 11, 25, 12, 0, 0);
const DAY = dayOf(NOW);
const LEARNED = [{ topicId: 'past-simple' as const, learnedAt: '2026-12-01T00:00:00.000Z' }];

const open = async (saved?: Record<string, unknown>) => {
  if (saved !== undefined) {
    Storage.setItemSync(PROGRESS_KEY, JSON.stringify({ version: 1, learned: [], ...saved }));
  }
  await render(
    <ProgressProvider>
      <HomeScreen />
    </ProgressProvider>,
  );
};
const saved = () => JSON.parse(Storage.getItemSync(PROGRESS_KEY) ?? 'null');

const headings = () => screen.getAllByRole('heading').map(({ props }) => String(props.children));

beforeEach(() => {
  jest.useFakeTimers({ now: NOW });
  // The React Native mock has no real state here.
  Object.assign(AppState, { currentState: 'active' });
  jest.mocked(useColorScheme).mockReturnValue('light');
  setFontScale(1);
  jest.mocked(router.push).mockClear();
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('the header (covers: AC-1)', () => {
  test('greets you on the first launch, with no questions yet (covers: AC-8)', async () => {
    await open();

    expect(headings()).toEqual(['Cześć!', 'Zacznij tutaj', 'Present Simple']);
    expect(screen.getByText('Zaczynamy?')).toBeOnTheScreen();
    expect(
      screen.getByLabelText('Seria: 0 dni. Dzisiejszy cel jeszcze przed tobą.'),
    ).toBeOnTheScreen();
    expect(screen.queryByText('Szybkie pytania')).toBeNull();
  });

  test('later asks if you learn on, and shows the streak', async () => {
    await open({
      lastTopicId: 'past-simple',
      streak: { count: 4, lastGoalDay: DAY },
      today: { day: DAY, seconds: 900, picks: {} },
    });

    expect(screen.getByText('Uczymy się dalej?')).toBeOnTheScreen();
    expect(screen.getByText('4 dni')).toBeOnTheScreen();
    expect(screen.getByLabelText('Seria: 4 dni. Dzisiejszy cel osiągnięty.')).toBeOnTheScreen();
  });

  test.each([
    ['light', lightLogo, 1],
    ['dark', darkLogo, 3.1],
  ] as const)(
    'the %s logo is decorative and never grows (covers: AC-18)',
    async (mode, source, fontScale) => {
      jest.mocked(useColorScheme).mockReturnValue(mode);
      setFontScale(fontScale);
      await open();

      expect(screen.queryByTestId('logo')).toBeNull();
      const logo = screen.getByTestId('logo', { includeHiddenElements: true });
      expect(logo.props.source).toEqual(source);
      expect(logo).toHaveStyle({ width: sizes.logo, height: sizes.logo });
    },
  );
});

describe('the lesson card (covers: AC-2)', () => {
  test('is soft orange, says it all in one link, and opens the lesson', async () => {
    await open();

    const spoken = getTimeline('present-simple')?.spoken;
    const link = screen.getByRole('link', {
      name: `Otwórz lekcję: Present Simple, ${String(spoken)}`,
    });
    expect(within(link).getByText('czas teraźniejszy prosty')).toBeOnTheScreen();
    expect(screen.queryByText(getTopic('present-simple')?.summary ?? '')).toBeNull();
    expect(link.parent).toHaveStyle({ backgroundColor: themes.light.colors.accentSoft });

    await fireEvent.press(link);
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/lesson/[id]',
      params: { id: 'present-simple' },
    });
  });

  test('shows how far you read, never more than the lesson has (covers: AC-3)', async () => {
    await open({ lastTopicId: 'past-simple', sectionsRead: { 'past-simple': 3 } });
    expect(screen.getByText('Kontynuuj')).toBeOnTheScreen();
    expect(screen.getByText(/^3 z \d+$/)).toBeOnTheScreen();
    expect(screen.getByRole('link').props.accessibilityLabel).toMatch(
      /^Kontynuuj lekcję: Past Simple, przeczytane 3 z \d+ części, Oś czasu: /,
    );
  });

  test('a count from a longer, older lesson stops at the end', async () => {
    await open({ lastTopicId: 'past-simple', sectionsRead: { 'past-simple': 99 } });
    const [, read, all] = /^(\d+) z (\d+)$/.exec(
      String(screen.getByText(/^\d+ z \d+$/).props.children),
    ) as RegExpExecArray;
    expect(read).toBe(all);
  });

  test('with nothing read there is no bar, and a lesson outside the tenses has no timeline', async () => {
    await open({ lastTopicId: 'articles' });
    expect(screen.queryByText(/^\d+ z \d+$/)).toBeNull();
    expect(screen.getByRole('link').props.accessibilityLabel).not.toMatch(/Oś czasu/);
  });
});

describe('the goal (covers: AC-4, AC-5, AC-6)', () => {
  test('grows while the app is open and turns into a streak day', async () => {
    await open({ today: { day: DAY, seconds: 870, picks: {} } });
    expect(screen.getByLabelText('14 z 15 minut')).toBeOnTheScreen();
    expect(screen.getByText('Jeszcze 1 minuta nauki w aplikacji')).toBeOnTheScreen();

    await act(async () => jest.advanceTimersByTime(30_000));
    expect(screen.getByLabelText('15 z 15 minut')).toBeOnTheScreen();
    expect(screen.getByText('Cel na dziś osiągnięty!')).toBeOnTheScreen();
    expect(screen.getByText('1 dzień')).toBeOnTheScreen();
    expect(saved().streak).toEqual({ count: 1, lastGoalDay: DAY });
  });

  test.each([
    [0, 'Jeszcze 15 minut nauki w aplikacji'],
    [600, 'Jeszcze 5 minut nauki w aplikacji'],
    [700, 'Jeszcze 4 minuty nauki w aplikacji'],
  ])('after %s seconds it says %s', async (seconds, line) => {
    await open({ today: { day: DAY, seconds, picks: {} } });
    expect(screen.getByText(line)).toBeOnTheScreen();
  });

  test('time stops while the app is away, and midnight starts a new day (covers: AC-7)', async () => {
    const listeners: ((state: 'active' | 'background') => void)[] = [];
    jest.spyOn(AppState, 'addEventListener').mockImplementation((_, listener) => {
      listeners.push(listener as (typeof listeners)[number]);
      return { remove: jest.fn() } as unknown as ReturnType<typeof AppState.addEventListener>;
    });
    const become = (state: 'active' | 'background') =>
      act(async () => listeners.forEach((listener) => listener(state)));

    await open({ streak: { count: 2, lastGoalDay: DAY } });
    await act(async () => jest.advanceTimersByTime(20_000));
    await become('background');
    expect(saved().today.seconds).toBe(20);

    await act(async () => jest.advanceTimersByTime(12 * 3_600_000));
    expect(saved().today.seconds).toBe(20);

    await become('active');
    expect(screen.getByLabelText('0 z 15 minut')).toBeOnTheScreen();
    expect(
      screen.getByLabelText('Seria: 2 dni. Dzisiejszy cel jeszcze przed tobą.'),
    ).toBeOnTheScreen();
  });
});

describe('quick questions (covers: AC-9, AC-10)', () => {
  const questions = todaysQuestions(LEARNED, DAY, getQuestions)?.questions ?? [];
  const [first, second, third] = questions as readonly [
    QuickQuestion,
    QuickQuestion,
    QuickQuestion,
  ];
  const wrongFor = ({ options, answer }: QuickQuestion) =>
    options.find((option) => option !== answer) as string;
  const optionsOf = (question: QuickQuestion) =>
    screen
      .getAllByRole('button')
      .slice(questions.indexOf(question) * 3)
      .slice(0, 3);
  const press = async (question: QuickQuestion, option: string) => {
    const button = optionsOf(question)[question.options.indexOf(option)];
    if (button === undefined) throw new Error(`no button for ${option}`);
    await fireEvent.press(button);
  };

  test('a wrong answer gives its hint and can be tried again', async () => {
    await open({ learned: LEARNED });
    expect(screen.getAllByRole('button')).toHaveLength(9);
    expect(screen.getByText('Wybierz poprawną formę.')).toBeOnTheScreen();

    const wrong = wrongFor(first);
    await press(first, wrong);
    expect(screen.getByText(first.hint)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: `${wrong}, błędna odpowiedź` })).toBeSelected();

    await press(first, first.answer);
    expect(screen.getByText('Świetnie! Wynik: 1 z 3.')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: /błędna odpowiedź$/ })).toBeNull();
    optionsOf(first).forEach((button) => expect(button).toBeDisabled());
    optionsOf(second).forEach((button) => expect(button).toBeEnabled());
  });

  test('all three right says so, fills the gaps and is saved', async () => {
    await open({ learned: LEARNED });
    for (const question of questions) await press(question, question.answer);

    expect(screen.getByText('Brawo! Wszystkie odpowiedzi poprawne.')).toBeOnTheScreen();
    expect(screen.queryByLabelText(/luka/)).toBeNull();
    expect(saved().today.picks).toEqual(
      Object.fromEntries(questions.map(({ id, answer }) => [id, answer])),
    );
  });

  test('answers from earlier today are there again, with the score', async () => {
    const picks = { [first.id]: first.answer, [third.id]: wrongFor(third) };
    await open({ learned: LEARNED, today: { day: DAY, seconds: 0, picks } });

    expect(screen.getByText('Wynik: 1 z 3.')).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: `${first.answer}, poprawna odpowiedź` }),
    ).toBeDisabled();
  });
});
