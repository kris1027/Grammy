import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { getLesson, getQuestions, isQuestionId, type TopicId } from '@/features/lessons';

import {
  addPick,
  addSeconds,
  dayOf,
  goalStatus,
  streakDays,
  todayOn,
  type Answer,
  type Day,
  type GoalStatus,
  type Picks,
} from './model/daily';
import {
  emptyProgress,
  isLearned as isLearnedIn,
  parseProgress,
  recordOpened as recordOpenedIn,
  recordSectionsRead as recordSectionsReadIn,
  serializeProgress,
  toggleLearned as toggleLearnedIn,
  type IsKnownTopic,
  type Progress,
} from './model/progress';
import { todaysQuestions, type TodaysQuestions } from './model/todays-questions';
import { kvProgressStorage, type ProgressStorage } from './storage';
import { useStudyTime } from './use-study-time';

export type ProgressValue = {
  readonly lastTopicId: TopicId | undefined;
  readonly isLearned: (id: TopicId) => boolean;
  /** The highest section reached, 0 when none. May be more than the lesson has today. */
  readonly sectionsRead: (id: TopicId) => number;
  readonly toggleLearned: (id: TopicId) => void;
  readonly recordOpened: (id: TopicId) => void;
  readonly recordSectionsRead: (id: TopicId, count: number) => void;
};

export type DailyValue = {
  readonly day: Day;
  readonly streakDays: number;
  readonly goal: GoalStatus;
  readonly questions: TodaysQuestions | undefined;
  readonly picks: Picks;
  /** Ignored for a question that is not one of today's, and once it is answered right. */
  readonly pick: (questionId: string, option: string) => void;
};

/** What is saved, and the day it is shown for. */
type State = { readonly progress: Progress; readonly day: Day };

/** Only written lessons can be learned or be the last lesson. */
const isKnown: IsKnownTopic = (id): id is TopicId => getLesson(id).kind === 'ok';

const noop = () => undefined;

type Lasting = Pick<Progress, 'learned' | 'lastTopicId' | 'sectionsRead'>;
type LastingActions = Pick<ProgressValue, 'toggleLearned' | 'recordOpened' | 'recordSectionsRead'>;

const progressValueOf = (
  { learned, lastTopicId, sectionsRead }: Lasting,
  actions: LastingActions,
): ProgressValue => ({
  lastTopicId,
  isLearned: (id) => isLearnedIn({ version: 1, learned }, id),
  sectionsRead: (id) => sectionsRead?.[id] ?? 0,
  ...actions,
});

type DailyInput = Pick<Progress, 'learned' | 'streak' | 'today'> & { readonly day: Day };

const dailyValueOf = (
  { learned, streak, today, day }: DailyInput,
  pick: DailyValue['pick'],
): DailyValue => {
  const { seconds, picks } = todayOn({ today }, day);
  return {
    day,
    streakDays: streakDays(streak, day),
    goal: goalStatus(seconds),
    questions: todaysQuestions(learned, day, getQuestions),
    picks,
    pick,
  };
};

const withPick = (progress: Progress, day: Day, answer: Answer): Progress => {
  const { questionId, option } = answer;
  const question = todaysQuestions(progress.learned, day, getQuestions)?.questions.find(
    (item) => item.id === questionId,
  );
  const closed = question?.answer === todayOn(progress, day).picks[questionId];
  if (question === undefined || closed || !question.options.includes(option)) return progress;
  return addPick(progress, day, answer);
};

// Without the provider a screen shows the first launch state instead of throwing.
const ProgressContext = createContext<ProgressValue>(
  progressValueOf(emptyProgress, {
    toggleLearned: noop,
    recordOpened: noop,
    recordSectionsRead: noop,
  }),
);
const DailyContext = createContext<DailyValue>(
  dailyValueOf({ learned: [], day: dayOf(new Date()) }, noop),
);

type ReadResult = { readonly progress: Progress; readonly failed: boolean };

const readSafely = (storage: ProgressStorage): ReadResult => {
  try {
    return { progress: parseProgress(storage.read(), isKnown, isQuestionId), failed: false };
  } catch (error) {
    console.warn('Grammy: could not read progress, so nothing is saved until a restart', error);
    return { progress: emptyProgress, failed: true };
  }
};

export type ProgressProviderProps = {
  /** Default: the phone's key value store. Tests pass a fake. */
  readonly storage?: ProgressStorage;
  readonly children: ReactNode;
};

/**
 * Holds the one saved record, read once at launch and saved on change. It has two contexts,
 * because a tick of study time every 15 seconds must not redraw every lesson row (spec 0012).
 */
export function ProgressProvider({ storage = kvProgressStorage, children }: ProgressProviderProps) {
  // A lazy sync read, so the first frame already shows the saved state (AC-6).
  const [initial] = useState(() => {
    const { progress: read, failed } = readSafely(storage);
    const state: State = { progress: read, day: dayOf(new Date()) };
    return { state, text: serializeProgress(read), failed };
  });
  const [{ progress, day }, setState] = useState(initial.state);
  // The last text saved (or read). Equal text is not written again, so launch writes
  // nothing and entries the parser dropped leave storage on the next real change (AC-7).
  const saved = useRef(initial.text);

  useEffect(() => {
    // A read that failed may have left good marks on the phone. The first tick of study time
    // must not write over them, so this session only shows its changes (spec 0012, AC-17).
    if (initial.failed) return;
    const text = serializeProgress(progress);
    if (text === saved.current) return;
    try {
      storage.write(text);
      saved.current = text;
    } catch (error) {
      // The change still shows this session (AC-8).
      console.warn('Grammy: could not save progress', error);
    }
  }, [progress, storage, initial]);

  // Functional updates only, so the actions never change identity (AC-4). Each one also moves
  // the page to the current day (spec 0012, AC-7).
  const update = useCallback((change: (progress: Progress, day: Day) => Progress) => {
    const now = dayOf(new Date());
    setState((current) => {
      const next = change(current.progress, now);
      return next === current.progress && now === current.day
        ? current
        : { progress: next, day: now };
    });
  }, []);

  const actions = useMemo<LastingActions>(
    () => ({
      toggleLearned: (id) => {
        const at = new Date().toISOString();
        update((current) => toggleLearnedIn(current, id, at));
      },
      recordOpened: (id) => update((current) => recordOpenedIn(current, id)),
      recordSectionsRead: (id, count) =>
        update((current) => recordSectionsReadIn(current, id, count)),
    }),
    [update],
  );
  const pick = useCallback(
    (questionId: string, option: string) =>
      update((current, today) => withPick(current, today, { questionId, option })),
    [update],
  );
  const addStudyTime = useCallback(
    (seconds: number) => update((current, today) => addSeconds(current, today, seconds)),
    [update],
  );
  useStudyTime(addStudyTime);

  const { learned, lastTopicId, sectionsRead, streak, today } = progress;
  const value = useMemo(
    () => progressValueOf({ learned, lastTopicId, sectionsRead }, actions),
    [learned, lastTopicId, sectionsRead, actions],
  );
  const daily = useMemo(
    () => dailyValueOf({ learned, streak, today, day }, pick),
    [learned, streak, today, day, pick],
  );

  return (
    <ProgressContext.Provider value={value}>
      <DailyContext.Provider value={daily}>{children}</DailyContext.Provider>
    </ProgressContext.Provider>
  );
}

/** Learned marks, the last lesson and sections read. Does not change as time passes. */
export const useProgress = (): ProgressValue => useContext(ProgressContext);

/** The streak, today's goal and today's questions. Changes at least every 15 seconds. */
export const useDaily = (): DailyValue => useContext(DailyContext);
