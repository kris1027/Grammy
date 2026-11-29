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

import { getLesson, type TopicId } from '@/features/lessons';

import {
  emptyProgress,
  isLearned as isLearnedIn,
  parseProgress,
  recordOpened as recordOpenedIn,
  serializeProgress,
  toggleLearned as toggleLearnedIn,
  type IsKnownTopic,
  type Progress,
} from './model/progress';
import { kvProgressStorage, type ProgressStorage } from './storage';

export type ProgressValue = {
  readonly lastTopicId: TopicId | undefined;
  readonly isLearned: (id: TopicId) => boolean;
  readonly toggleLearned: (id: TopicId) => void;
  readonly recordOpened: (id: TopicId) => void;
};

/** Only written lessons can be learned or be the last lesson. */
const isKnown: IsKnownTopic = (id): id is TopicId => getLesson(id).kind === 'ok';

const noop = () => undefined;

const valueOf = (
  progress: Progress,
  toggleLearned: (id: TopicId) => void,
  recordOpened: (id: TopicId) => void,
): ProgressValue => ({
  lastTopicId: progress.lastTopicId,
  isLearned: (id) => isLearnedIn(progress, id),
  toggleLearned,
  recordOpened,
});

// Without the provider a screen shows the first launch state instead of throwing.
const ProgressContext = createContext<ProgressValue>(valueOf(emptyProgress, noop, noop));

const readSafely = (storage: ProgressStorage): Progress => {
  try {
    return parseProgress(storage.read(), isKnown);
  } catch {
    return emptyProgress;
  }
};

export type ProgressProviderProps = {
  /** Default: the phone's key value store. Tests pass a fake. */
  readonly storage?: ProgressStorage;
  readonly children: ReactNode;
};

/** Holds the learned marks and the last lesson, read once at launch and saved on change. */
export function ProgressProvider({ storage = kvProgressStorage, children }: ProgressProviderProps) {
  // A lazy sync read, so the first frame already shows the saved state (AC-6).
  const [initial] = useState(() => {
    const read = readSafely(storage);
    return { progress: read, text: serializeProgress(read) };
  });
  const [progress, setProgress] = useState(initial.progress);
  // The last text saved (or read). Equal text is not written again, so launch writes
  // nothing and entries the parser dropped leave storage on the next real change (AC-7).
  const saved = useRef(initial.text);

  useEffect(() => {
    const text = serializeProgress(progress);
    if (text === saved.current) return;
    try {
      storage.write(text);
      saved.current = text;
    } catch (error) {
      // The change still shows this session (AC-8).
      console.warn('Grammy: could not save progress', error);
    }
  }, [progress, storage]);

  // Functional updates only, so these never change identity (AC-4).
  const toggleLearned = useCallback((id: TopicId) => {
    const now = new Date().toISOString();
    setProgress((current) => toggleLearnedIn(current, id, now));
  }, []);
  const recordOpened = useCallback((id: TopicId) => {
    setProgress((current) => recordOpenedIn(current, id));
  }, []);

  const value = useMemo(
    () => valueOf(progress, toggleLearned, recordOpened),
    [progress, toggleLearned, recordOpened],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export const useProgress = (): ProgressValue => useContext(ProgressContext);
