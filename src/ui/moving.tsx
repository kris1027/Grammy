import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { loopMotions, onceMotions, type LoopMotion, type OnceMotion } from './motion';
import { useOpeningMotion, usePageMotion } from './page-motion';
import { useReduceMotion } from './reduce-motion';

type SharedProps = {
  readonly style?: StyleProp<ViewStyle>;
  readonly children?: ReactNode;
};

/** Plays a move from `src/ui/motion.ts` when the page opens. */
export function OpeningMotion({
  name,
  style,
  children,
}: SharedProps & { readonly name: OnceMotion }) {
  const motion = useOpeningMotion();
  return (
    <Animated.View
      style={[
        style,
        motion !== 'off' && onceMotions[name],
        motion === 'waiting' && { animationPlayState: 'paused' },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Plays a move as soon as it gets a name, for something you just did. */
export function ReactionMotion({
  name,
  style,
  children,
}: SharedProps & { readonly name: OnceMotion | undefined }) {
  const reduceMotion = useReduceMotion();
  return (
    <Animated.View style={[style, name !== undefined && !reduceMotion && onceMotions[name]]}>
      {children}
    </Animated.View>
  );
}

/** Repeats a move while you see the page: without end, or for less than 5 seconds if `short`. */
export function LoopingMotion({
  name,
  short,
  style,
  children,
}: SharedProps & { readonly name: LoopMotion; readonly short: boolean }) {
  const reduceMotion = useReduceMotion();
  const { visible } = usePageMotion();
  const { css, shortRepeats } = loopMotions[name];
  return (
    <Animated.View
      style={[
        style,
        !reduceMotion && [
          css,
          {
            animationIterationCount: short ? shortRepeats : 'infinite',
            animationPlayState: visible ? 'running' : 'paused',
          },
        ],
      ]}
    >
      {children}
    </Animated.View>
  );
}
