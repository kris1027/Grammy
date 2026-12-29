import { getQuestions, type TopicId } from '@/features/lessons';
import {
  addPick,
  addSeconds,
  dayBefore,
  dayNumber,
  dayOf,
  type Day,
  goalStatus,
  isDay,
  streakDays,
  tickSeconds,
  todayOn,
  type Daily,
} from '@/features/progress/model/daily';
import {
  parseProgress,
  recordSectionsRead,
  serializeProgress,
  type Progress,
} from '@/features/progress/model/progress';
import { todaysQuestions } from '@/features/progress/model/todays-questions';

const DAY = '2026-12-25';
const reached = (daily: Daily, day: Day) => addSeconds(daily, day, 900);

describe('days (covers: AC-7)', () => {
  test('a day is the local calendar day, also just before and after midnight', () => {
    expect(dayOf(new Date(2026, 11, 25, 23, 59, 59))).toBe('2026-12-25');
    expect(dayOf(new Date(2026, 11, 26, 0, 0, 0))).toBe('2026-12-26');
  });

  test.each<[Day, Day]>([
    ['2026-03-29', '2026-03-28'], // the clock goes forward in Poland
    ['2026-10-26', '2026-10-25'], // the day after it goes back
    ['2027-01-01', '2026-12-31'],
    ['2028-03-01', '2028-02-29'],
  ])('the day before %s is %s, and they are one number apart', (day, before) => {
    expect(dayBefore(day)).toBe(before);
    expect(dayNumber(day) - dayNumber(before)).toBe(1);
  });

  test('only a date that exists is a day', () => {
    expect(isDay('2026-12-25')).toBe(true);
    ['2026-02-30', '2026-13-01', '2026-1-1', 'dziś', '', 20261225, null].forEach((value) =>
      expect(isDay(value)).toBe(false),
    );
  });
});

describe('time and the goal (covers: AC-4, AC-5)', () => {
  test('one tick adds 0 to 30 seconds, whatever the clock does', () => {
    expect(tickSeconds(1000, 16_000)).toBe(15);
    expect(tickSeconds(0, 3_600_000)).toBe(30);
    expect(tickSeconds(16_000, 1000)).toBe(0);
  });

  test.each([
    [0, 0, 15, false],
    [59, 0, 15, false],
    [480, 8, 7, false],
    [899, 14, 1, false],
    [900, 15, 0, true],
    [5000, 15, 0, true],
  ])('%s seconds is %s minutes with %s left', (seconds, minutes, minutesLeft, isReached) => {
    expect(goalStatus(seconds)).toEqual({ minutes, minutesLeft, reached: isReached });
  });

  test('another day reads as nothing done yet', () => {
    const daily = addPick(addSeconds({}, DAY, 100), DAY, { questionId: 'q', option: 'a' });
    expect(todayOn(daily, DAY)).toEqual({ day: DAY, seconds: 100, picks: { q: 'a' } });
    expect(todayOn(daily, '2026-12-26')).toEqual({ day: '2026-12-26', seconds: 0, picks: {} });
  });
});

describe('the streak (covers: AC-6, AC-7)', () => {
  test('grows once a day, when the goal is reached', () => {
    const almost: Daily = addSeconds({}, DAY, 899);
    expect(almost.streak).toBeUndefined();
    const first = addSeconds(almost, DAY, 1);
    expect(first.streak).toEqual({ count: 1, lastGoalDay: DAY });
    expect(addSeconds(first, DAY, 900).streak).toEqual({ count: 1, lastGoalDay: DAY });
    expect(reached(first, '2026-12-26').streak).toEqual({ count: 2, lastGoalDay: '2026-12-26' });
  });

  test('stays through the next day and is 0 after a missed one', () => {
    const { streak } = reached({}, DAY);
    expect(streakDays(streak, DAY)).toBe(1);
    expect(streakDays(streak, '2026-12-26')).toBe(1);
    expect(streakDays(streak, '2026-12-27')).toBe(0);
    expect(streakDays(undefined, DAY)).toBe(0);
    expect(reached({ streak }, '2026-12-27').streak?.count).toBe(1);
  });

  test('moving the clock back adds no day and removes none', () => {
    const daily = reached(reached({}, '2026-12-24'), DAY);
    const back = reached(daily, '2026-12-20');
    expect(back.streak).toEqual({ count: 2, lastGoalDay: DAY });
    expect(streakDays(back.streak, '2026-12-20')).toBe(2);
    expect(reached(back, DAY).streak).toEqual({ count: 2, lastGoalDay: DAY });
  });
});

describe('todaysQuestions (covers: AC-8, AC-9)', () => {
  const learned = (...ids: readonly TopicId[]) =>
    ids.map((topicId) => ({ topicId, learnedAt: '2026-12-01T00:00:00.000Z' }));

  test('come from the lesson learned last that has questions', () => {
    const topicOf = (...ids: readonly TopicId[]) =>
      todaysQuestions(learned(...ids), DAY, getQuestions)?.topicId;
    expect(topicOf()).toBeUndefined();
    expect(topicOf('articles')).toBeUndefined();
    expect(topicOf('past-simple', 'past-continuous', 'articles')).toBe('past-continuous');
  });

  test('two days in a row show the whole set of six', () => {
    const idsOn = (day: Day) =>
      todaysQuestions(learned('past-simple'), day, getQuestions)?.questions.map(({ id }) => id) ??
      [];
    expect(idsOn(DAY)).toHaveLength(3);
    expect(new Set([...idsOn(DAY), ...idsOn('2026-12-26')]).size).toBe(6);
    expect(idsOn('2026-12-27')).toEqual(idsOn(DAY));
  });
});

describe('the saved record (covers: AC-17)', () => {
  const isKnown = (id: string): id is TopicId => ['past-simple', 'articles'].includes(id);
  const parse = (value: unknown) =>
    parseProgress(JSON.stringify(value), isKnown, (id) => id === 'past-simple-1');
  const old = {
    version: 1,
    learned: [{ topicId: 'articles', learnedAt: 'x' }],
    lastTopicId: 'past-simple',
  } as const;
  const daily = {
    sectionsRead: { 'past-simple': 3 },
    streak: { count: 4, lastGoalDay: DAY },
    today: { day: DAY, seconds: 480.5, picks: { 'past-simple-1': 'saw' } },
  };

  test('a record from the older version keeps everything it had', () => {
    expect(parse(old)).toEqual(old);
  });

  test('the new fields round trip, still as version 1', () => {
    const full = parse({ ...old, ...daily });
    expect(full).toEqual({ ...old, ...daily });
    expect(parse(JSON.parse(serializeProgress(full)))).toEqual(full);
  });

  test.each([
    ['streak', { count: 0, lastGoalDay: DAY }],
    ['streak', { count: 2.5, lastGoalDay: DAY }],
    ['streak', { count: 2, lastGoalDay: '2026-02-30' }],
    ['streak', 'x'],
    ['today', { day: 'x', seconds: 1, picks: {} }],
    ['today', { day: DAY, seconds: -1, picks: {} }],
    ['today', { day: DAY, seconds: null, picks: {} }],
    ['sectionsRead', [1]],
    ['sectionsRead', { 'past-simple': 0, nope: 3 }],
  ] as const)('a bad %s (%j) is dropped and costs nothing else', (key, bad) => {
    const expected: Record<string, unknown> = { ...old, ...daily };
    delete expected[key];
    expect(parse({ ...old, ...daily, [key]: bad })).toEqual(expected);
  });

  test('unknown ids are dropped one by one', () => {
    expect(
      parse({
        ...old,
        sectionsRead: { 'past-simple': 2, nope: 3, articles: 1.5 },
        today: { day: DAY, seconds: 5, picks: { nope: 'a', 'past-simple-1': 7 } },
      }),
    ).toEqual({
      ...old,
      sectionsRead: { 'past-simple': 2 },
      today: { day: DAY, seconds: 5, picks: {} },
    });
  });

  test('sections read never go down (covers: AC-3)', () => {
    const start: Progress = old;
    const three = recordSectionsRead(start, 'past-simple', 3);
    expect(three.sectionsRead).toEqual({ 'past-simple': 3 });
    expect(recordSectionsRead(three, 'past-simple', 2)).toBe(three);
  });
});
