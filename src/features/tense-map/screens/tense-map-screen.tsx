import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { openTopic } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { Screen } from '@/ui/screen';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { TenseMap } from '../views/tense-map';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({ page: { paddingTop: spacing.lg } }),
);

/** The first page of the `Czasy` tab: the intro, the 12 tenses on one map and the picker card (spec 0011, AC-4). */
export function TenseMapScreen() {
  const styles = useThemedStyles(themed);
  const { isLearned } = useProgress();

  return (
    <Screen>
      <View style={styles.page}>
        <TenseMap
          onOpenTopic={openTopic}
          onOpenPicker={() => router.push('/choose-tense')}
          isLearned={isLearned}
        />
      </View>
    </Screen>
  );
}
