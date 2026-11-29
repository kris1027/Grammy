import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { getTopic, InlineText, plainText, TopicCard, type TopicId } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { Heading } from '@/ui/heading';
import { Screen } from '@/ui/screen';
import { SpeechBubble } from '@/ui/speech-bubble';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import {
  CONTINUE_CARD_LABEL_PREFIX,
  CONTINUE_HEADING,
  HOME_TITLE,
  INTRO,
  NEXT_CARD_LABEL_PREFIX,
  NEXT_HEADING,
  START_CARD_LABEL_PREFIX,
  START_HEADING,
} from './home-copy';
import { startBlockFor, writtenTopicOrder } from './start-block';
import { GuideCard } from './views/guide-card';
import { OtherTopics } from './views/other-topics';
import { TenseMap } from './views/tense-map';

export const openTopic = (id: TopicId) => router.push({ pathname: '/lesson/[id]', params: { id } });

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.xl, paddingTop: spacing.lg },
    start: { gap: spacing.md },
  }),
);

const START_COPY = {
  start: { heading: START_HEADING, labelPrefix: START_CARD_LABEL_PREFIX },
  continue: { heading: CONTINUE_HEADING, labelPrefix: CONTINUE_CARD_LABEL_PREFIX },
  next: { heading: NEXT_HEADING, labelPrefix: NEXT_CARD_LABEL_PREFIX },
} as const;

/** The front door: title, start card, intro, the tense map and other topics (spec 0005). */
export function HomeScreen() {
  const styles = useThemedStyles(themed);
  const { lastTopicId, isLearned } = useProgress();
  const block = startBlockFor({ order: writtenTopicOrder(), lastTopicId, isLearned });
  const topic = block.kind === 'none' ? undefined : getTopic(block.id);
  const start =
    block.kind === 'none' || topic === undefined
      ? undefined
      : {
          id: topic.id,
          heading: START_COPY[block.kind].heading,
          label: `${START_COPY[block.kind].labelPrefix}${topic.title}`,
        };

  return (
    <Screen>
      <View style={styles.page}>
        <Heading level={1}>{HOME_TITLE}</Heading>
        {start !== undefined && (
          <View style={styles.start}>
            <Heading level={2}>{start.heading}</Heading>
            <TopicCard
              topicId={start.id}
              variant="accent"
              showSummary
              accessibilityLabel={start.label}
              learned={isLearned(start.id)}
              onPress={() => openTopic(start.id)}
            />
          </View>
        )}
        <SpeechBubble icon="map" accessibilityText={plainText(INTRO)}>
          <InlineText text={INTRO} />
        </SpeechBubble>
        <GuideCard onPress={() => router.push('/choose-tense')} />
        <TenseMap onOpenTopic={openTopic} isLearned={isLearned} />
        <OtherTopics onOpenTopic={openTopic} isLearned={isLearned} />
      </View>
    </Screen>
  );
}
