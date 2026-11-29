import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

export type ChoiceGroupProps = {
  /** The question text. iOS reads it as the group's name. */
  readonly label: string;
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    group: { gap: spacing.md },
  }),
);

/** A radio group: one answer at most. */
export function ChoiceGroup({ label, children }: ChoiceGroupProps) {
  const styles = useThemedStyles(themed);

  return (
    <View role="radiogroup" accessibilityLabel={label} style={styles.group}>
      {children}
    </View>
  );
}
