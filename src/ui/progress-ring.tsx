import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Circle, Svg } from 'react-native-svg';

import { AppText } from './app-text';
import { ringMotion } from './motion';
import { useOpeningMotion } from './page-motion';
import { sizes, typeScale } from './theme';
import { useTheme } from './use-theme';

export type ProgressRingProps = {
  /** From 0 to 1. */
  readonly value: number;
  /** Short text in the middle, such as `8/15`. */
  readonly text: string;
  /** What VoiceOver says for the whole ring. */
  readonly label: string;
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const CENTER = sizes.ring / 2;
const RADIUS = (sizes.ring - sizes.ringStroke) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const styles = StyleSheet.create({
  text: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  number: { fontWeight: typeScale.strong.fontWeight },
});

/** Progress as a ring that starts at the top. Grows with Dynamic Type up to 2 times. */
export function ProgressRing({ value, text, label }: ProgressRingProps) {
  const { colors } = useTheme();
  const { fontScale } = useWindowDimensions();
  const motion = useOpeningMotion();
  const [openingValue] = useState(value);
  const [changedBefore, setChangedBefore] = useState(false);
  // The opening move holds its last value, so it must not outlive a change.
  const changed = changedBefore || value !== openingValue;
  if (changed && !changedBefore) setChangedBefore(true);
  const still = changed || motion === 'off';
  const offset = CIRCUMFERENCE * (1 - value);
  const side = sizes.ring * Math.min(fontScale, sizes.maxGraphicScale);
  const circle = { cx: CENTER, cy: CENTER, r: RADIUS, strokeWidth: sizes.ringStroke, fill: 'none' };

  return (
    <View accessible role="img" accessibilityLabel={label} style={{ width: side, height: side }}>
      <Svg width={side} height={side} viewBox={`0 0 ${sizes.ring} ${sizes.ring}`}>
        <Circle {...circle} stroke={colors.accentTrack} />
        {/* A round end draws a dot even for nothing, so an empty ring has no arc. */}
        {value > 0 && (
          <AnimatedCircle
            // A new arc after a change, because the old one keeps the value it held.
            key={changed ? 'changed' : 'opening'}
            {...circle}
            testID="ring-arc"
            stroke={colors.accentStroke}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${CENTER} ${CENTER})`}
            animatedProps={
              still
                ? undefined
                : {
                    ...ringMotion(CIRCUMFERENCE, offset),
                    animationPlayState: motion === 'waiting' ? 'paused' : 'running',
                  }
            }
          />
        )}
      </Svg>
      <View style={styles.text}>
        <AppText
          variant="caption"
          tone="ink"
          maxFontSizeMultiplier={sizes.maxGraphicScale}
          style={styles.number}
        >
          {text}
        </AppText>
      </View>
    </View>
  );
}
