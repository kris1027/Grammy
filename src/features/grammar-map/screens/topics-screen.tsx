import { StyleSheet, View } from 'react-native';

import { listCategories, listTopics, type Category, type CategoryId } from '@/features/lessons';
import { useProgress } from '@/features/progress';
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

const hasRow = (category: Category<CategoryId>): category is Category<RowCategoryId> =>
  category.id !== 'tenses';

/** The first page of the `Tematy` tab: every category outside the tenses (spec 0011, AC-5). */
export function TopicsScreen() {
  const styles = useThemedStyles(themed);
  const { isLearned } = useProgress();
  const rows = listCategories()
    .filter(hasRow)
    .map((category) => ({ category, topics: listTopics(category.id) }))
    .filter(({ topics }) => topics.length > 0)
    .map(({ category, topics }) => ({ category, counts: categoryCounts(topics, isLearned) }));

  return (
    <Screen>
      <View style={styles.page}>
        <Heading level={1}>{TOPICS_TITLE}</Heading>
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
      </View>
    </Screen>
  );
}
