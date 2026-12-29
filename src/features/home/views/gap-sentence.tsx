import { StyleSheet, Text } from 'react-native';

import type { QuickQuestion } from '@/features/lessons';
import { AppText } from '@/ui/app-text';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { GAP_LABEL } from '../home-copy';

/** Spaces that do not break, so the underline draws one line about as long as an answer. */
const EMPTY_GAP = '\u00a0'.repeat(18);

export type GapSentenceProps = {
  readonly question: QuickQuestion;
  readonly filled: boolean;
};

const themed = createThemedStyles(({ colors }) =>
  StyleSheet.create({
    gap: { color: colors.accentText, textDecorationLine: 'underline' },
  }),
);

/** `before` + gap + `after`, with a space around the gap except before a sign or at the start. */
const spaces = ({ before, after }: QuickQuestion) => ({
  left: before === '' ? '' : ' ',
  right: /^[.,!?]/.test(after) ? '' : ' ',
});

/** An English sentence with an underlined gap, which the right answer fills. */
export function GapSentence({ question, filled }: GapSentenceProps) {
  const styles = useThemedStyles(themed);
  const { before, after, answer } = question;
  const { left, right } = spaces(question);

  return (
    <AppText
      variant="strong"
      accessibilityLanguage="en-US"
      accessibilityLabel={`${before}${left}${filled ? answer : GAP_LABEL}${right}${after}`}
    >
      {`${before}${left}`}
      <Text style={styles.gap}>{filled ? answer : EMPTY_GAP}</Text>
      {`${right}${after}`}
    </AppText>
  );
}
