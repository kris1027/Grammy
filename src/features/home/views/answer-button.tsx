import { StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Icon } from '@/ui/icon';
import { ReactionMotion } from '@/ui/moving';
import { PressableScale } from '@/ui/pressable-scale';
import { joinLabel } from '@/ui/spoken-text';
import { sizes, spacing, typeScale } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { RIGHT_LABEL, WRONG_LABEL } from '../home-copy';

export type AnswerButtonProps = {
  readonly option: string;
  readonly state: 'open' | 'right' | 'wrong';
  /** Picked just now, so it bounces or shakes. A saved answer stays still. */
  readonly justPicked: boolean;
  readonly disabled: boolean;
  readonly onPress: () => void;
};

const LOOKS = {
  open: { label: undefined, motion: undefined },
  right: { label: RIGHT_LABEL, motion: 'bounce' },
  wrong: { label: WRONG_LABEL, motion: 'shake' },
} as const;

const themed = createThemedStyles(({ colors, radius }) =>
  StyleSheet.create({
    // Buttons share a line when they fit, and take a whole line each when they do not.
    cell: { flexGrow: 1, maxWidth: '100%' },
    button: {
      minHeight: sizes.minTouch,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.md,
    },
    open: { backgroundColor: colors.fill },
    right: { backgroundColor: colors.successSoft },
    wrong: { backgroundColor: colors.errorSoft },
    text: { fontWeight: typeScale.strong.fontWeight, textAlign: 'center' },
    // Over the corner, so the button keeps its size when you pick it.
    mark: { position: 'absolute', top: -spacing.xs, right: -spacing.xs },
  }),
);

/** One option. Colour never tells the result alone: a mark and the label say it too. */
export function AnswerButton({ option, state, justPicked, disabled, onPress }: AnswerButtonProps) {
  const styles = useThemedStyles(themed);
  const { label, motion } = LOOKS[state];

  return (
    <ReactionMotion name={justPicked ? motion : undefined} style={styles.cell}>
      <PressableScale
        role="button"
        accessibilityLabel={joinLabel([option, label])}
        accessibilityState={{ selected: state !== 'open', disabled }}
        disabled={disabled}
        onPress={onPress}
        style={[styles.button, styles[state]]}
      >
        <AppText variant="callout" style={styles.text}>
          {option}
        </AppText>
        {state !== 'open' && (
          <View style={styles.mark}>
            <Icon
              name={state === 'right' ? 'checkmark.circle.fill' : 'xmark.circle.fill'}
              color={state === 'right' ? 'success' : 'error'}
              size={sizes.check}
            />
          </View>
        )}
      </PressableScale>
    </ReactionMotion>
  );
}
