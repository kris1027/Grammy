import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

const ReduceMotionContext = createContext(false);

export type ReduceMotionProviderProps = { readonly children: ReactNode };

/** Mounted once in the root layout, so it hears every change while the app runs. */
export function ReduceMotionProvider({ children }: ReduceMotionProviderProps) {
  // The value at launch, so the first frame is already right.
  const atLaunch = useReducedMotion();
  const [reduceMotion, setReduceMotion] = useState(atLaunch);

  useEffect(() => {
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  return (
    <ReduceMotionContext.Provider value={reduceMotion}>{children}</ReduceMotionContext.Provider>
  );
}

/** True when the iPhone asks for less motion. Then nothing in the app moves (spec 0012, AC-16). */
export const useReduceMotion = (): boolean => useContext(ReduceMotionContext);
