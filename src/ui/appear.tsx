import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { appearMotion } from './motion';
import { useOpeningMotion } from './page-motion';

/** Only this many items of a page move. The rest are simply there. */
export const MAX_APPEARING = 6;

export type AppearProps = {
  /** Its place among the page's items, from 0. */
  readonly index: number;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
};

/** A block that sits directly on a page and slides in once, when the page opens (AC-14). */
export function Appear({ index, style, children }: AppearProps) {
  const motion = useOpeningMotion();
  if (index >= MAX_APPEARING) return <View style={style}>{children}</View>;

  return (
    <Animated.View
      style={[
        style,
        motion !== 'off' && appearMotion(index),
        motion === 'waiting' && { animationPlayState: 'paused' },
      ]}
    >
      {children}
    </Animated.View>
  );
}
