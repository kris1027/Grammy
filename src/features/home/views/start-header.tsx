import { StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Heading } from '@/ui/heading';
import { OpeningMotion } from '@/ui/moving';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';
import { useStackedRows } from '@/ui/use-stacked-rows';

import { FIRST_LAUNCH_LINE, GREETING, RETURN_LINE, streakLabel, streakText } from '../home-copy';
import { Flame } from './flame';
import { Logo } from './logo';

export type StartHeaderProps = {
  readonly firstLaunch: boolean;
  readonly streakDays: number;
  readonly goalReached: boolean;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1 },
    stacked: { gap: spacing.md },
    stackedTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    flame: { transformOrigin: '50% 90%' },
  }),
);

/** The logo, a greeting and the day streak. At large text the greeting moves under the other two. */
export function StartHeader({ firstLaunch, streakDays, goalReached }: StartHeaderProps) {
  const styles = useThemedStyles(themed);
  const stacked = useStackedRows();

  const logo = (
    <OpeningMotion name="pop">
      <Logo />
    </OpeningMotion>
  );
  const greeting = (
    <>
      <Heading level={1} look="title">
        {GREETING}
      </Heading>
      <AppText variant="subhead">{firstLaunch ? FIRST_LAUNCH_LINE : RETURN_LINE}</AppText>
    </>
  );
  const streak = (
    <View accessible accessibilityLabel={streakLabel(streakDays, goalReached)}>
      <Card pill>
        <OpeningMotion name="flame" style={styles.flame}>
          <Flame lit={goalReached} />
        </OpeningMotion>
        <AppText variant="strong">{streakText(streakDays)}</AppText>
      </Card>
    </View>
  );

  if (stacked) {
    return (
      <View style={styles.stacked}>
        <View style={styles.stackedTop}>
          {logo}
          {streak}
        </View>
        <View>{greeting}</View>
      </View>
    );
  }
  return (
    <View style={styles.header}>
      {logo}
      <View style={styles.text}>{greeting}</View>
      {streak}
    </View>
  );
}
