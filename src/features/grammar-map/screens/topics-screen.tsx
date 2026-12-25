import { StyleSheet, View } from 'react-native';

import {
  listTopicGroups,
  type CategoryId,
  type TopicGroup,
  type TopicId,
} from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { Appear } from '@/ui/appear';
import { Heading } from '@/ui/heading';
import { ListCard } from '@/ui/list-card';
import { ListRow } from '@/ui/list-row';
import { Screen } from '@/ui/screen';
import { joinLabel } from '@/ui/spoken-text';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { categoryCountLine, spokenCountLine } from '../category-count-line';
import { TOPICS_TITLE } from '../grammar-map-copy';
import { categoryCounts, hasWrittenLessons } from '../model/category-counts';
import { openCategory } from '../open-category';
import { CATEGORY_ICONS, type RowCategoryId } from '../views/category-icons';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({ page: { gap: spacing.lg, paddingTop: spacing.lg } }),
);

const hasRow = (
  group: TopicGroup<TopicId, CategoryId>,
): group is TopicGroup<TopicId, RowCategoryId> => group.category.id !== 'tenses';

/** The first page of the `Tematy` tab: every category outside the tenses (spec 0011, AC-5). */
export function TopicsScreen() {
  const styles = useThemedStyles(themed);
  const { isLearned } = useProgress();
  const rows = listTopicGroups()
    .filter(hasRow)
    .map(({ category, topics }) => ({ category, counts: categoryCounts(topics, isLearned) }));

  return (
    <Screen>
      <View style={styles.page}>
        <Appear index={0}>
          <Heading level={1}>{TOPICS_TITLE}</Heading>
        </Appear>
        <Appear index={1}>
          <ListCard>
            {rows.map(({ category, counts }) => (
              <ListRow
                key={category.id}
                title={category.title}
                lines={[categoryCountLine(counts)]}
                icon={CATEGORY_ICONS[category.id]}
                muted={!hasWrittenLessons(counts)}
                accessibilityLabel={joinLabel([category.title, spokenCountLine(counts)])}
                onPress={() => openCategory(category.id)}
              />
            ))}
          </ListCard>
        </Appear>
      </View>
    </Screen>
  );
}
