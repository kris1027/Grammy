import { StyleSheet, View } from 'react-native';

import { getTopic, openTopic, TopicCard } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Screen } from '@/ui/screen';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import {
  ALL_LEARNED,
  CONTINUE_CARD_LABEL_PREFIX,
  CONTINUE_HEADING,
  NEXT_CARD_LABEL_PREFIX,
  NEXT_HEADING,
  START_CARD_LABEL_PREFIX,
  START_HEADING,
} from './home-copy';
import { startBlockFor, writtenTopicOrder, type StartBlock } from './start-block';
import { Logo } from './views/logo';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.lg, paddingTop: spacing.lg },
    message: { alignItems: 'center' },
  }),
);

const START_COPY = {
  start: { heading: START_HEADING, labelPrefix: START_CARD_LABEL_PREFIX },
  continue: { heading: CONTINUE_HEADING, labelPrefix: CONTINUE_CARD_LABEL_PREFIX },
  next: { heading: NEXT_HEADING, labelPrefix: NEXT_CARD_LABEL_PREFIX },
} as const;

const startCardFor = (block: StartBlock) => {
  if (block.kind === 'none' || block.kind === 'all-learned') return undefined;
  const topic = getTopic(block.id);
  const { heading, labelPrefix } = START_COPY[block.kind];
  return topic && { id: topic.id, heading, label: `${labelPrefix}${topic.title}` };
};

/** The first page of the `Start` tab: the logo and the start card (spec 0011, AC-3). */
export function HomeScreen() {
  const styles = useThemedStyles(themed);
  const { lastTopicId, isLearned } = useProgress();
  const block = startBlockFor({ order: writtenTopicOrder(), lastTopicId, isLearned });
  const start = startCardFor(block);

  return (
    <Screen>
      <View style={styles.page}>
        <Logo />
        {start !== undefined && (
          <TopicCard
            topicId={start.id}
            variant="accent"
            eyebrow={start.heading}
            accessibilityLabel={start.label}
            learned={isLearned(start.id)}
            onPress={() => openTopic(start.id)}
          />
        )}
        {block.kind === 'all-learned' && (
          <View style={styles.message}>
            <AppText>{ALL_LEARNED}</AppText>
          </View>
        )}
      </View>
    </Screen>
  );
}
