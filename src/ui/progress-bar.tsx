import { StyleSheet, View } from 'react-native';

import { OpeningMotion } from './moving';
import { sizes } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type ProgressBarProps = {
  /** From 0 to 1. */
  readonly value: number;
};

const themed = createThemedStyles(({ colors }) =>
  StyleSheet.create({
    track: {
      flex: 1,
      height: sizes.bar,
      borderRadius: sizes.bar / 2,
      backgroundColor: colors.accentTrack,
      overflow: 'hidden',
    },
    filled: {
      height: sizes.bar,
      borderRadius: sizes.bar / 2,
      backgroundColor: colors.accentStroke,
      transformOrigin: 'left',
    },
  }),
);

/** How far you got, as a bar. Decorative: say the numbers in text or in a label. */
export function ProgressBar({ value }: ProgressBarProps) {
  const styles = useThemedStyles(themed);
  return (
    <View testID="progress-bar" style={styles.track}>
      <OpeningMotion name="fill" style={[styles.filled, { width: `${value * 100}%` }]} />
    </View>
  );
}
