// The daily goal and the streak (spec 0012). Pure functions: the caller passes the time in.

export const GOAL_SECONDS = 900;
/** One tick never counts more, so a changed clock or a paused app cannot add hours. */
export const MAX_TICK_SECONDS = 30;

const DAY_MS = 86_400_000;

/** A calendar day, `YYYY-MM-DD`. */
export type Day = `${number}-${number}-${number}`;

export type Streak = {
  /** Days in a row that reached the goal, 1 or more. */
  readonly count: number;
  readonly lastGoalDay: Day;
};

/** Question id to the option you chose last. */
export type Picks = Readonly<Record<string, string>>;

export type Today = {
  readonly day: Day;
  readonly seconds: number;
  readonly picks: Picks;
};

export type Daily = {
  readonly streak?: Streak;
  readonly today?: Today;
};

const pad = (value: number, length: number): string => String(value).padStart(length, '0');

/** The calendar day on the phone's clock, never the UTC one. */
export const dayOf = (date: Date): Day =>
  [pad(date.getFullYear(), 4), pad(date.getMonth() + 1, 2), pad(date.getDate(), 2)].join(
    '-',
  ) as Day;

const utcOf = (day: string): number => {
  const [year = NaN, month = NaN, date = NaN] = day.split('-').map(Number);
  return Date.UTC(year, month - 1, date);
};

const dayFromUtc = (time: number): Day => new Date(time).toISOString().slice(0, 10) as Day;

/** A `YYYY-MM-DD` that exists in the calendar, so not `2026-02-30`. */
export const isDay = (value: unknown): value is Day =>
  typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  Number.isFinite(utcOf(value)) &&
  dayFromUtc(utcOf(value)) === value;

/** Counts calendar days, so it grows by one at each local midnight. */
export const dayNumber = (day: Day): number => utcOf(day) / DAY_MS;

/** By calendar date. UTC days are all 24 hours, so a clock change does not matter. */
export const dayBefore = (day: Day): Day => dayFromUtc(utcOf(day) - DAY_MS);

/** What is saved for `day`. Another day's record reads as nothing done yet. */
export const todayOn = ({ today }: Daily, day: Day): Today =>
  today?.day === day ? today : { day, seconds: 0, picks: {} };

const withGoalReached = (streak: Streak | undefined, day: Day): Streak => {
  // Today counts once, and a day in the future means the clock was moved back.
  if (streak !== undefined && streak.lastGoalDay >= day) return streak;
  const inARow = streak?.lastGoalDay === dayBefore(day);
  return { count: inARow ? streak.count + 1 : 1, lastGoalDay: day };
};

/** Seconds between two times, kept inside what one tick may add. */
export const tickSeconds = (fromMs: number, toMs: number): number =>
  Math.min(MAX_TICK_SECONDS, Math.max(0, (toMs - fromMs) / 1000));

/** Adds study time to `day`, and the day to the streak once it reaches the goal. */
export const addSeconds = <T extends Daily>(daily: T, day: Day, seconds: number): T => {
  if (seconds <= 0) return daily;
  const before = todayOn(daily, day);
  // Whole milliseconds, so many small sums do not drift.
  const today = { ...before, seconds: Math.round((before.seconds + seconds) * 1000) / 1000 };
  return today.seconds < GOAL_SECONDS
    ? { ...daily, today }
    : { ...daily, today, streak: withGoalReached(daily.streak, day) };
};

/** One answer to one question. */
export type Answer = {
  readonly questionId: string;
  readonly option: string;
};

export const addPick = <T extends Daily>(daily: T, day: Day, { questionId, option }: Answer): T => {
  const before = todayOn(daily, day);
  return { ...daily, today: { ...before, picks: { ...before.picks, [questionId]: option } } };
};

export type GoalStatus = {
  /** Whole minutes, at most the goal. */
  readonly minutes: number;
  /** Rounded up, so it says 1 until the goal is really reached. */
  readonly minutesLeft: number;
  readonly reached: boolean;
};

export const goalStatus = (seconds: number): GoalStatus => ({
  minutes: Math.floor(Math.min(seconds, GOAL_SECONDS) / 60),
  minutesLeft: Math.ceil(Math.max(0, GOAL_SECONDS - seconds) / 60),
  reached: seconds >= GOAL_SECONDS,
});

/** 0 as soon as a whole day was missed. */
export const streakDays = (streak: Streak | undefined, day: Day): number =>
  streak !== undefined && streak.lastGoalDay >= dayBefore(day) ? streak.count : 0;
