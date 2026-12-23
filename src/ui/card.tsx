import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { createThemedStyles, useThemedStyles } from './themed-styles';

export type CardProps = {
  /** `accent` fills with soft orange, only for the places docs/design.md lists. */
  readonly variant?: 'plain' | 'accent';
  /** Default false. Grows the card to fill its parent, so cards in a row match heights. */
  readonly fill?: boolean;
  /** Default false. No padding or gap, for rows whose dividers reach the card's edges. */
  readonly flush?: boolean;
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ colors, radius, spacing }) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: radius.md,
      padding: spacing.lg,
      gap: spacing.md,
    },
    accent: { backgroundColor: colors.accentSoft },
    fill: { flexGrow: 1 },
    flush: { padding: 0, gap: 0 },
  }),
);

/** A rounded card. The fill alone sets it apart from the page: no outline, no shadow. */
export function Card({ variant = 'plain', fill = false, flush = false, children }: CardProps) {
  const styles = useThemedStyles(themed);

  return (
    <View
      style={[
        styles.card,
        variant === 'accent' && styles.accent,
        fill && styles.fill,
        flush && styles.flush,
      ]}
    >
      {children}
    </View>
  );
}
