import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Icon } from '@/ui/icon';
import { SketchCard } from '@/ui/sketch-card';
import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { LEARNED, MARK_LEARNED, UNMARK_HINT } from '../progress-copy';

export type LearnedButtonProps = {
  readonly learned: boolean;
  readonly onToggle: () => void;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    button: { minHeight: sizes.minTouch },
    pressed: { opacity: 0.6 },
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
    text: { flexShrink: 1 },
  }),
);

/** The end of lesson toggle (spec 0006, AC-1). One tap marks, one tap undoes. */
export function LearnedButton({ learned, onToggle }: LearnedButtonProps) {
  const styles = useThemedStyles(themed);
  const text = learned ? LEARNED : MARK_LEARNED;

  return (
    <Pressable
      role="button"
      accessibilityLabel={text}
      accessibilityHint={learned ? UNMARK_HINT : undefined}
      accessibilityState={{ selected: learned }}
      onPress={onToggle}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <SketchCard>
        <View style={styles.row}>
          <Icon
            name={learned ? 'checkmark.circle.fill' : 'circle'}
            color={learned ? 'success' : 'inkMuted'}
          />
          <AppText variant="strong" style={styles.text}>
            {text}
          </AppText>
        </View>
      </SketchCard>
    </Pressable>
  );
}
