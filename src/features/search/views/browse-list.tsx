import { StyleSheet, View } from 'react-native';

import { listTopicGroups, type TopicId } from '@/features/lessons';
import { Appear } from '@/ui/appear';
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

  return (
    <View style={styles.groups}>
      {listTopicGroups().map(({ category, topics }, index) => (
        <Appear key={category.id} index={index} style={styles.group}>
          <Heading level={3}>{category.title}</Heading>
          <ListCard>
            {topics.map((topic) => (
              <LessonRow key={topic.id} topic={topic} learned={isLearned(topic.id)} />
            ))}
          </ListCard>
        </Appear>
      ))}
    </View>
  );
}
