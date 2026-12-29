import { useEffect } from 'react';
import { AppState } from 'react-native';

import { tickSeconds } from './model/daily';

export const TICK_MS = 15_000;

/**
 * Counts the time the app is active on screen (spec 0012, AC-4). Calls `onTick` with the seconds
 * since the last call: every 15 seconds, and once more when you leave. The first call, with 0,
 * comes as soon as the app is active, so a page left open overnight moves to the new day.
 */
export const useStudyTime = (onTick: (seconds: number) => void): void => {
  useEffect(() => {
    let last = 0;
    let timer: ReturnType<typeof setInterval> | undefined;

    const tick = () => {
      const now = Date.now();
      onTick(tickSeconds(last, now));
      last = now;
    };
    const start = () => {
      if (timer !== undefined) return;
      last = Date.now();
      tick();
      timer = setInterval(tick, TICK_MS);
    };
    const stop = () => {
      if (timer === undefined) return;
      clearInterval(timer);
      timer = undefined;
      tick();
    };

    if (AppState.currentState === 'active') start();
    const subscription = AppState.addEventListener('change', (state) =>
      state === 'active' ? start() : stop(),
    );
    return () => {
      subscription.remove();
      clearInterval(timer);
    };
  }, [onTick]);
};
