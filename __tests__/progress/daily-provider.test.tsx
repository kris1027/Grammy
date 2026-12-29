import { act, renderHook } from '@testing-library/react-native';
import { AppState } from 'react-native';

import type { TopicId } from '@/features/lessons';
import { ProgressProvider, useDaily, useProgress, type ProgressStorage } from '@/features/progress';

// Study time, the day and today's questions while the app runs (spec 0012), over a fake storage.

const NOON = new Date(2026, 11, 25, 12, 0, 0);
const DAY = '2026-12-25';
const NEXT_DAY = '2026-12-26';
const AT = '2026-12-01T00:00:00.000Z';

const learned = (...ids: readonly TopicId[]) => ids.map((topicId) => ({ topicId, learnedAt: AT }));

const memoryStorage = (saved?: Record<string, unknown>) => {
  let value = saved === undefined ? null : JSON.stringify({ version: 1, learned: [], ...saved });
  const storage: ProgressStorage = {
    read: () => value,
    write: (next) => {
      value = next;
    },
  };
  return { storage, saved: () => JSON.parse(value ?? 'null') };
};

const start = (storage: ProgressStorage) =>
  renderHook(() => ({ daily: useDaily(), progress: useProgress() }), {
    wrapper: ({ children }) => <ProgressProvider storage={storage}>{children}</ProgressProvider>,
  });

const pass = (seconds: number) => act(async () => jest.advanceTimersByTime(seconds * 1000));

/** Lets a test move the app between states, the way iOS does. */
const listenToAppState = () => {
  const listeners = new Set<(state: string) => void>();
  jest.spyOn(AppState, 'addEventListener').mockImplementation(((
    _: string,
    listener: (state: string) => void,
  ) => {
    listeners.add(listener);
    return { remove: () => listeners.delete(listener) };
  }) as never);
  return (state: 'active' | 'inactive' | 'background') =>
    act(async () => listeners.forEach((listener) => listener(state)));
};

beforeEach(() => {
  jest.useFakeTimers({ now: NOON });
  Object.assign(AppState, { currentState: 'active' });
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('study time (covers: AC-4)', () => {
  test('is saved every 15 seconds, so a killed app loses no more than that', async () => {
    const { storage, saved } = memoryStorage();
    await start(storage);

    await pass(15);
    expect(saved().today).toEqual({ day: DAY, seconds: 15, picks: {} });
    await pass(14);
    expect(saved().today.seconds).toBe(15);
    await pass(1);
    expect(saved().today.seconds).toBe(30);
  });

  test('goes on from the saved seconds after a restart', async () => {
    const memory = memoryStorage();
    const first = await start(memory.storage);
    await pass(30);
    await first.unmount();

    await start(memory.storage);
    await pass(15);
    expect(memory.saved().today.seconds).toBe(45);
  });

  test('stops as soon as the app is inactive, and counts the same time only once', async () => {
    const become = listenToAppState();
    const { storage, saved } = memoryStorage();
    await start(storage);

    await pass(20);
    await become('inactive');
    await become('background');
    expect(saved().today.seconds).toBe(20);

    await pass(600);
    await become('active');
    await become('active');
    await pass(15);
    expect(saved().today.seconds).toBe(35);
  });

  test('does not count while the app starts in the background', async () => {
    Object.assign(AppState, { currentState: 'background' });
    const { storage, saved } = memoryStorage();
    await start(storage);
    await pass(60);
    expect(saved()).toBeNull();
  });

  test('a tick after a failed read leaves the saved record alone (covers: AC-17)', async () => {
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const write = jest.fn();
    const { result } = await start({
      read: () => {
        throw new Error('disk gone');
      },
      write,
    });
    await pass(60);
    expect(result.current.daily.goal.minutes).toBe(1);
    expect(write).not.toHaveBeenCalled();
  });

  test('a tick changes the daily value only, so lesson rows do not redraw', async () => {
    const { storage } = memoryStorage({ learned: learned('past-simple') });
    const { result } = await start(storage);
    const before = result.current;

    await pass(60);
    expect(result.current.daily.goal.minutes).toBe(1);
    expect(result.current.progress).toBe(before.progress);
  });
});

describe('the day (covers: AC-6, AC-7)', () => {
  test('moves on within 15 seconds of midnight, with the streak kept', async () => {
    jest.setSystemTime(new Date(2026, 11, 25, 23, 59, 50));
    const { storage, saved } = memoryStorage({
      streak: { count: 3, lastGoalDay: DAY },
      today: { day: DAY, seconds: 950, picks: {} },
    });
    const { result } = await start(storage);
    expect(result.current.daily).toMatchObject({ day: DAY, goal: { reached: true } });

    await pass(15);
    expect(result.current.daily).toMatchObject({
      day: NEXT_DAY,
      streakDays: 3,
      goal: { minutes: 0, reached: false },
    });
    // The tick over midnight belongs to the day it ends in.
    expect(saved().today).toEqual({ day: NEXT_DAY, seconds: 15, picks: {} });
  });

  test('a missed day shows 0 until today reaches the goal, then 1', async () => {
    const { storage, saved } = memoryStorage({
      streak: { count: 9, lastGoalDay: '2026-12-23' },
      today: { day: DAY, seconds: 880, picks: {} },
    });
    const { result } = await start(storage);
    expect(result.current.daily.streakDays).toBe(0);

    await pass(30);
    expect(result.current.daily.streakDays).toBe(1);
    expect(saved().streak).toEqual({ count: 1, lastGoalDay: DAY });
  });

  test('moving the clock back while the app runs takes no time and no day away', async () => {
    const { storage, saved } = memoryStorage({
      streak: { count: 4, lastGoalDay: DAY },
      today: { day: DAY, seconds: 900, picks: {} },
    });
    const { result } = await start(storage);

    jest.setSystemTime(new Date(2026, 11, 25, 9, 0, 0));
    await pass(15);
    expect(saved().today.seconds).toBeGreaterThanOrEqual(900);

    jest.setSystemTime(new Date(2026, 11, 22, 9, 0, 0));
    await pass(30);
    expect(result.current.daily).toMatchObject({ day: '2026-12-22', streakDays: 4 });
    expect(saved().streak).toEqual({ count: 4, lastGoalDay: DAY });
  });
});

describe("today's questions (covers: AC-8, AC-9, AC-10)", () => {
  const questionsOf = (daily: ReturnType<typeof useDaily>) => {
    const [first, second] = daily.questions?.questions ?? [];
    if (first === undefined || second === undefined) throw new Error('no questions today');
    return [first, second] as const;
  };
  const wrongFor = (question: { options: readonly string[]; answer: string }) =>
    question.options.find((option) => option !== question.answer) as string;

  test('follow every learned mark at once, and fall back when it is removed', async () => {
    const { result } = await start(memoryStorage().storage);
    const topic = () => result.current.daily.questions?.topicId;
    const toggle = (id: TopicId) => act(async () => result.current.progress.toggleLearned(id));

    expect(topic()).toBeUndefined();
    await toggle('past-simple');
    expect(topic()).toBe('past-simple');
    await toggle('future-perfect');
    expect(topic()).toBe('future-perfect');
    await toggle('articles');
    expect(topic()).toBe('future-perfect');
    await toggle('future-perfect');
    expect(topic()).toBe('past-simple');
    await toggle('past-simple');
    expect(topic()).toBeUndefined();
  });

  test('answers survive a restart on the same day and are gone on the next', async () => {
    const memory = memoryStorage({ learned: learned('past-simple') });
    const first = await start(memory.storage);
    const [question] = questionsOf(first.result.current.daily);
    await act(async () => first.result.current.daily.pick(question.id, question.answer));
    await first.unmount();

    const sameDay = await start(memory.storage);
    expect(sameDay.result.current.daily.picks).toEqual({ [question.id]: question.answer });
    await sameDay.unmount();

    jest.setSystemTime(new Date(2026, 11, 26, 8, 0, 0));
    const nextDay = await start(memory.storage);
    expect(nextDay.result.current.daily.picks).toEqual({});
    expect(questionsOf(nextDay.result.current.daily)[0].id).not.toBe(question.id);
  });

  test('a wrong answer can change, a right one is closed', async () => {
    const { storage, saved } = memoryStorage({ learned: learned('past-simple') });
    const { result } = await start(storage);
    const [question] = questionsOf(result.current.daily);
    const pick = (option: string) =>
      act(async () => result.current.daily.pick(question.id, option));

    await pick(wrongFor(question));
    expect(saved().today.picks).toEqual({ [question.id]: wrongFor(question) });
    await pick(question.answer);
    await pick(wrongFor(question));
    expect(saved().today.picks).toEqual({ [question.id]: question.answer });
  });

  test('a pick for an unknown question or with an unknown option is ignored', async () => {
    const { storage } = memoryStorage({ learned: learned('past-simple') });
    const { result } = await start(storage);
    const [question] = questionsOf(result.current.daily);

    await act(async () => {
      result.current.daily.pick('nope-1', question.answer);
      result.current.daily.pick('past-continuous-1', 'was watching');
      result.current.daily.pick(question.id, 'not an option');
    });
    expect(result.current.daily.picks).toEqual({});
  });

  test("a tap on yesterday's question just after midnight moves the day and saves no answer", async () => {
    jest.setSystemTime(new Date(2026, 11, 25, 23, 59, 58));
    const { storage } = memoryStorage({ learned: learned('past-simple') });
    const { result } = await start(storage);
    const [question] = questionsOf(result.current.daily);

    jest.setSystemTime(new Date(2026, 11, 26, 0, 0, 1));
    await act(async () => result.current.daily.pick(question.id, question.answer));
    expect(result.current.daily).toMatchObject({ day: NEXT_DAY, picks: {} });
  });
});

test('sections read keep the highest number, also after a restart (covers: AC-3)', async () => {
  const memory = memoryStorage();
  const first = await start(memory.storage);
  const record = (count: number) =>
    act(async () => first.result.current.progress.recordSectionsRead('past-simple', count));
  await record(5);
  await record(2);
  await first.unmount();

  const { result } = await start(memory.storage);
  expect(result.current.progress.sectionsRead('past-simple')).toBe(5);
  expect(result.current.progress.sectionsRead('articles')).toBe(0);
});
