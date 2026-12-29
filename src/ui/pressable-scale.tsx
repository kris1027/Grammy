import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { PRESSED_SCALE, pressTransition } from './motion';
import { useReduceMotion } from './reduce-motion';

export type PressableScaleProps = Omit<PressableProps, 'style'> & {
  readonly style?: StyleProp<ViewStyle>;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const styles = StyleSheet.create({
  idle: { transform: [{ scale: 1 }] },
  pressed: { transform: [{ scale: PRESSED_SCALE }] },
  // Nothing may move, but a press still has to show.
  pressedStill: { opacity: 0.6 },
});

/** Anything you press, except a link inside a sentence. It shrinks a little while pressed. */
export function PressableScale({ style, onPressIn, onPressOut, ...rest }: PressableScaleProps) {
  const reduceMotion = useReduceMotion();
  const [pressed, setPressed] = useState(false);

  const pressIn = (event: GestureResponderEvent) => {
    setPressed(true);
    onPressIn?.(event);
  };
  const pressOut = (event: GestureResponderEvent) => {
    setPressed(false);
    onPressOut?.(event);
  };

  return (
    <AnimatedPressable
      {...rest}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={[
        style,
        reduceMotion
          ? pressed && styles.pressedStill
          : [pressed ? styles.pressed : styles.idle, pressTransition],
      ]}
    />
  );
}
