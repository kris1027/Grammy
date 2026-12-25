import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { sizes } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type CardProps = {
  /** `accent` fills with soft orange, only for the places docs/design.md lists. */
  readonly variant?: 'plain' | 'accent';
  /** Default false. Grows the card to fill its parent, so cards in a row match heights. */
  readonly fill?: boolean;
  /** Default false. No padding or gap, for rows whose dividers reach the card's edges. */
  readonly flush?: boolean;
  /** Default false. A low, round card in one row, as tall as anything you can press. */
  readonly pill?: boolean;
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ colors, radius, shadow, spacing }) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      boxShadow: shadow.card,
      padding: spacing.lg,
      gap: spacing.md,
    },
    accent: { backgroundColor: colors.accentSoft },
    fill: { flexGrow: 1 },
    flush: { padding: 0, gap: 0 },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      minHeight: sizes.minTouch,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: sizes.minTouch / 2,
    },
  }),
);

/** A rounded card. The fill and, in light mode, a soft shadow set it apart from the page. */
export function Card({
  variant = 'plain',
  fill = false,
  flush = false,
  pill = false,
  children,
}: CardProps) {
  const styles = useThemedStyles(themed);

  return (
    <View
      style={[
        styles.card,
        variant === 'accent' && styles.accent,
        fill && styles.fill,
        flush && styles.flush,
        pill && styles.pill,
      ]}
    >
      {children}
    </View>
  );
}
