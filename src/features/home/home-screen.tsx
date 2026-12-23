import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { CategoryList } from '@/features/grammar-map';
import { getTopic, GUIDE_TOPIC_ID, InlineText, TopicCard, type TopicId } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { Heading } from '@/ui/heading';
import { Screen } from '@/ui/screen';
import { TextLink } from '@/ui/text-link';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import {
  CONTINUE_CARD_LABEL_PREFIX,
  CONTINUE_HEADING,
  HOME_TITLE,
  INTRO,
  INTRO_LINK,
  INTRO_LINK_LABEL,
  NEXT_CARD_LABEL_PREFIX,
  NEXT_HEADING,
  START_CARD_LABEL_PREFIX,
  START_HEADING,
} from './home-copy';
import { startBlockFor, writtenTopicOrder } from './start-block';
import { GuideCard } from './views/guide-card';
import { TenseMap } from './views/tense-map';

export const openTopic = (id: TopicId) => router.push({ pathname: '/lesson/[id]', params: { id } });

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.xxl, paddingTop: spacing.lg },
    block: { gap: spacing.lg },
  }),
);

const START_COPY = {
  start: { heading: START_HEADING, labelPrefix: START_CARD_LABEL_PREFIX },
  continue: { heading: CONTINUE_HEADING, labelPrefix: CONTINUE_CARD_LABEL_PREFIX },
  next: { heading: NEXT_HEADING, labelPrefix: NEXT_CARD_LABEL_PREFIX },
} as const;

/** The front door: title, start card, intro, the tense map (spec 0005) and the category cards (spec 0009). */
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
        <View style={styles.block}>
          <Heading level={1}>{HOME_TITLE}</Heading>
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
        </View>
        <View style={styles.block}>
          <View>
            <InlineText text={INTRO} />
            {getTopic(GUIDE_TOPIC_ID) !== undefined && (
              <TextLink
                accessibilityLabel={INTRO_LINK_LABEL}
                onPress={() => openTopic(GUIDE_TOPIC_ID)}
              >
                {INTRO_LINK}
              </TextLink>
            )}
          </View>
          <GuideCard onPress={() => router.push('/choose-tense')} />
        </View>
        <TenseMap onOpenTopic={openTopic} isLearned={isLearned} />
        <CategoryList />
      </View>
    </Screen>
  );
}
