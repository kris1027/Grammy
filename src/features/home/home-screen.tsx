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
  START_CARD_LABEL_PREFIX,
  START_HEADING,
  START_TOPIC_ID,
} from './home-copy';
import { OtherTopics } from './views/other-topics';
import { TenseMap } from './views/tense-map';

export const openTopic = (id: TopicId) => router.push({ pathname: '/lesson/[id]', params: { id } });

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.xl, paddingTop: spacing.lg },
    start: { gap: spacing.md },
  }),
);

type StartBlock = {
  readonly id: TopicId;
  readonly heading: string;
  readonly label: string;
};

/** `Kontynuuj` for a valid last lesson, else the first launch `Zacznij tutaj` card. */
const startBlockFor = (lastTopicId: TopicId | undefined): StartBlock | undefined => {
  const last = lastTopicId === undefined ? undefined : getTopic(lastTopicId);
  if (last !== undefined) {
    return {
      id: last.id,
      heading: CONTINUE_HEADING,
      label: `${CONTINUE_CARD_LABEL_PREFIX}${last.title}`,
    };
  }
  const start = getTopic(START_TOPIC_ID);
  return start === undefined
    ? undefined
    : { id: start.id, heading: START_HEADING, label: `${START_CARD_LABEL_PREFIX}${start.title}` };
};

/** The front door: title, start card, intro, the tense map and other topics (spec 0005). */
export function HomeScreen() {
  const styles = useThemedStyles(themed);
  const { lastTopicId, isLearned } = useProgress();
  const start = startBlockFor(lastTopicId);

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
        <TenseMap onOpenTopic={openTopic} isLearned={isLearned} />
        <OtherTopics onOpenTopic={openTopic} isLearned={isLearned} />
      </View>
    </Screen>
  );
}
