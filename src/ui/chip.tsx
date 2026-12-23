import type { ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from './app-text';
import { radius, spacing, typeScale } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type ChipProps = {
  /** What the chip sits on, so its fill always differs from what is behind it. */
  readonly surface: 'page' | 'card';
  /** The text style of a string child. */
  readonly size: 'callout' | 'caption';
  /** A string, or your own text element for markup. */
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ colors, spacing }) =>
  StyleSheet.create({
    chip: {
      flexShrink: 1,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    page: { backgroundColor: colors.card },
    card: { backgroundColor: colors.fill },
  }),
);

/** A pill with no outline. */
export function Chip({ surface, size, children }: ChipProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  // Half of a one line chip: a full pill on one line, while a chip that wraps at large text
  // sizes keeps the same corners instead of turning into an oval that cuts its text.
  const oneLine = typeScale[size].lineHeight * fontScale + 2 * spacing.xs;
  const borderRadius = Math.min(radius.pill, oneLine / 2);

  return (
    <View style={[styles.chip, styles[surface], { borderRadius }]}>
      {typeof children === 'string' ? <AppText variant={size}>{children}</AppText> : children}
    </View>
  );
}
