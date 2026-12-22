import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { createThemedStyles, useThemedStyles } from './themed-styles';

export type SketchCardProps = {
  /** `accent` fills with the soft marker colour; it only holds ink, muted or accentText text. */
  readonly variant?: 'plain' | 'accent';
  /** Default false. Grows the card to fill its parent, so cards in a row match heights. */
  readonly fill?: boolean;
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
  }),
);

/** A rounded card with no outline and no shadow. */
export function SketchCard({ variant = 'plain', fill = false, children }: SketchCardProps) {
  const styles = useThemedStyles(themed);

  return (
    <View style={[styles.card, variant === 'accent' && styles.accent, fill && styles.fill]}>
      {children}
    </View>
  );
}
