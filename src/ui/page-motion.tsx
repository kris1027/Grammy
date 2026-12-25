import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { useReduceMotion } from './reduce-motion';

export type PageMotion = {
  /** You see this page now: it is on top of the open tab and the app is active. */
  readonly visible: boolean;
  /** You have seen this page at least once. */
  readonly opened: boolean;
};

const PageMotionContext = createContext<PageMotion>({ visible: true, opened: false });

const isLeft = (state: string): boolean => state === 'inactive' || state === 'background';

const useAppIsActive = (): boolean => {
  const [active, setActive] = useState(() => !isLeft(String(AppState.currentState)));
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => setActive(!isLeft(state)));
    return () => subscription.remove();
  }, []);
  return active;
};

export type PageMotionProviderProps = {
  /** Whether this page is the one on top of the open tab. */
  readonly focused: boolean;
  readonly children: ReactNode;
};

/** Tells the moving parts of one page when to start and when to wait (spec 0012, AC-14). */
export function PageMotionProvider({ focused, children }: PageMotionProviderProps) {
  const active = useAppIsActive();
  const [opened, setOpened] = useState(false);

  // After the first frame with focus, so what is there by then moves and what comes later does not.
  useEffect(() => {
    if (!focused) return undefined;
    const frame = requestAnimationFrame(() => setOpened(true));
    return () => cancelAnimationFrame(frame);
  }, [focused]);

  const value = useMemo(() => ({ visible: focused && active, opened }), [focused, active, opened]);
  return <PageMotionContext.Provider value={value}>{children}</PageMotionContext.Provider>;
}

export const usePageMotion = (): PageMotion => useContext(PageMotionContext);

/**
 * For a move that plays once when the page opens. `waiting` holds it at its start until then.
 * `off` means it never plays: the part came after the page opened, or Reduce Motion was on.
 */
export const useOpeningMotion = (): 'playing' | 'waiting' | 'off' => {
  const reduceMotion = useReduceMotion();
  const { visible, opened } = usePageMotion();
  const [plays, setPlays] = useState(!opened && !reduceMotion);
  // Turning Reduce Motion off again must not play it late.
  if (plays && reduceMotion) setPlays(false);

  if (!plays || reduceMotion) return 'off';
  return visible || opened ? 'playing' : 'waiting';
};
