import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/ui/icon';
import { SketchCard } from '@/ui/sketch-card';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

export type ChoiceCardProps = {
  readonly selected: boolean;
  /** Polish, plain text: what VoiceOver reads for this answer. */
  readonly label: string;
  readonly onPress: () => void;
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    pressed: { opacity: 0.6 },
    row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
  }),
);

/**
 * One answer, a radio button on a sketch card. A selected card turns accent and shows a
 * check, so the choice never depends on colour alone. Tapping it again keeps it selected.
 */
export function ChoiceCard({ selected, label, onPress, children }: ChoiceCardProps) {
  const styles = useThemedStyles(themed);

  return (
    <Pressable
      role="radio"
      aria-checked={selected}
      accessibilityState={{ checked: selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <SketchCard variant={selected ? 'accent' : 'plain'}>
        <View style={styles.row}>
          <View style={styles.text}>{children}</View>
          {selected && <Icon name="checkmark.circle.fill" color="accentText" />}
        </View>
      </SketchCard>
    </Pressable>
  );
}
