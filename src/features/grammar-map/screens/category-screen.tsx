import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { getCategory, listTopics, NotFoundPage, openTopic, TopicCard } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Appear } from '@/ui/appear';
import { Heading } from '@/ui/heading';
import { Screen, UNDER_HEADER_EDGES } from '@/ui/screen';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { categoryCountLine } from '../category-count-line';
import { CATEGORY_NOT_FOUND } from '../grammar-map-copy';
import { categoryCounts } from '../model/category-counts';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.lg, paddingTop: spacing.lg },
    top: { gap: spacing.sm },
    cards: { gap: spacing.md },
  }),
);

/**
 * One route for every category: its summary, count and topics in catalog order, or a not
 * found page. Never throws, whatever the route param is.
 */
export function CategoryScreen() {
  const styles = useThemedStyles(themed);
  const { id } = useLocalSearchParams();
  const { isLearned } = useProgress();
  const category = getCategory(id);

  if (category === undefined) return <NotFoundPage title={CATEGORY_NOT_FOUND} />;

  const topics = listTopics(category.id);

  return (
    <Screen edges={UNDER_HEADER_EDGES}>
      <View style={styles.page}>
        <Appear index={0} style={styles.top}>
          <Heading level={1}>{category.title}</Heading>
          <AppText>{category.summary}</AppText>
          <AppText variant="caption">
            {categoryCountLine(categoryCounts(topics, isLearned))}
          </AppText>
        </Appear>
        <View style={styles.cards}>
          {topics.map((topic, index) => (
            <Appear key={topic.id} index={index + 1}>
              <TopicCard
                topicId={topic.id}
                variant="plain"
                showSummary
                showLevel
                learned={isLearned(topic.id)}
                onPress={() => openTopic(topic.id)}
              />
            </Appear>
          ))}
        </View>
      </View>
    </Screen>
  );
}
