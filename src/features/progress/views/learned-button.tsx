import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Icon } from '@/ui/icon';
import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { LEARNED, MARK_LEARNED, UNMARK_HINT } from '../progress-copy';

export type LearnedButtonProps = {
  readonly learned: boolean;
  readonly onToggle: () => void;
};

const themed = createThemedStyles(({ colors, radius, spacing }) =>
  StyleSheet.create({
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      minHeight: sizes.minTouch,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radius.md,
      backgroundColor: colors.accent,
    },
    learned: { backgroundColor: colors.successSoft },
    pressed: { opacity: 0.6 },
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
      style={({ pressed }) => [styles.button, learned && styles.learned, pressed && styles.pressed]}
    >
      <Icon
        name={learned ? 'checkmark.circle.fill' : 'circle'}
        color={learned ? 'success' : 'onAccent'}
      />
      <AppText variant="strong" tone={learned ? 'ink' : 'onAccent'} style={styles.text}>
        {text}
      </AppText>
    </Pressable>
  );
}
