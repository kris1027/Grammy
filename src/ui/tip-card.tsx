import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from './icon';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export const TIP_LABEL = 'Wskazówka';

export type TipCardProps = {
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ colors, radius, spacing }) =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
      backgroundColor: colors.accentSoft,
      borderRadius: radius.md,
      padding: spacing.lg,
    },
    content: { flex: 1 },
  }),
);

/**
 * A tip on soft orange with a light bulb read as `Wskazówka`. Not grouped into one screen
 * reader element, so VoiceOver can still reach each link inside it.
 */
export function TipCard({ children }: TipCardProps) {
  const styles = useThemedStyles(themed);

  return (
    <View testID="tip-card" style={styles.card}>
      <Icon name="lightbulb.fill" color="accentText" label={TIP_LABEL} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}
