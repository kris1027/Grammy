import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { GOAL_SECONDS, type GoalStatus } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { ProgressRing } from '@/ui/progress-ring';
import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import {
  GOAL_REACHED_LINE,
  GOAL_REACHED_TITLE,
  GOAL_TITLE,
  minutesLeftLine,
  ringLabel,
  ringText,
} from '../home-copy';

const GOAL_MINUTES = GOAL_SECONDS / 60;

export type GoalCardProps = { readonly goal: GoalStatus };

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
    text: { flex: 1, gap: spacing.xs },
    stacked: { gap: spacing.md },
    stackedText: { gap: spacing.xs },
  }),
);

/** Today's minutes in a ring, and what is left. At large text the ring sits above the text. */
export function GoalCard({ goal: { minutes, minutesLeft, reached } }: GoalCardProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const stacked = fontScale >= sizes.rowStackFontScale;

  return (
    <Card>
      <View style={stacked ? styles.stacked : styles.row}>
        <ProgressRing
          value={minutes / GOAL_MINUTES}
          text={ringText(minutes, GOAL_MINUTES)}
          label={ringLabel(minutes, GOAL_MINUTES)}
        />
        <View style={stacked ? styles.stackedText : styles.text}>
          <AppText variant="headline">{reached ? GOAL_REACHED_TITLE : GOAL_TITLE}</AppText>
          <AppText variant="subhead">
            {reached ? GOAL_REACHED_LINE : minutesLeftLine(minutesLeft)}
          </AppText>
        </View>
      </View>
    </Card>
  );
}
