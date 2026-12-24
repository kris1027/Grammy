import { StyleSheet, View } from 'react-native';

import { listCategories, listTopics, type TopicId } from '@/features/lessons';
import { Heading } from '@/ui/heading';
import { ListCard } from '@/ui/list-card';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { LessonRow } from './lesson-row';

export type BrowseListProps = {
  readonly isLearned: (id: TopicId) => boolean;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    groups: { gap: spacing.xl },
    group: { gap: spacing.sm },
  }),
);

/** Every lesson of the catalog under its category, before you type anything (AC-9). */
export function BrowseList({ isLearned }: BrowseListProps) {
  const styles = useThemedStyles(themed);
  const groups = listCategories()
    .map((category) => ({ category, topics: listTopics(category.id) }))
    .filter(({ topics }) => topics.length > 0);

  return (
    <View style={styles.groups}>
      {groups.map(({ category, topics }) => (
        <View key={category.id} style={styles.group}>
          <Heading level={3}>{category.title}</Heading>
          <ListCard>
            {topics.map((topic) => (
              <LessonRow key={topic.id} topic={topic} learned={isLearned(topic.id)} />
            ))}
          </ListCard>
        </View>
      ))}
    </View>
  );
}
