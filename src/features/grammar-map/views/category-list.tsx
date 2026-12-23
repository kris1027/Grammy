import { StyleSheet, View } from 'react-native';

import { listCategories, listTopics, type Category, type CategoryId } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { Heading } from '@/ui/heading';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { OTHER_TOPICS_HEADING } from '../grammar-map-copy';
import { openCategory } from '../open-category';
import { CategoryCard } from './category-card';
import type { CardCategoryId } from './category-icons';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    section: { gap: spacing.md },
    cards: { gap: spacing.md },
  }),
);

const hasCard = (category: Category<CategoryId>): category is Category<CardCategoryId> =>
  category.id !== 'tenses';

/** `Inne tematy` on home: one card per category outside the tense map, in catalog order. */
export function CategoryList() {
  const styles = useThemedStyles(themed);
  const { isLearned } = useProgress();
  const cards = listCategories()
    .filter(hasCard)
    .map((category) => ({ category, topics: listTopics(category.id) }))
    .filter(({ topics }) => topics.length > 0);

  if (cards.length === 0) return null;

  return (
    <View style={styles.section}>
      <Heading level={2}>{OTHER_TOPICS_HEADING}</Heading>
      <View style={styles.cards}>
        {cards.map(({ category, topics }) => (
          <CategoryCard
            key={category.id}
            category={category}
            topics={topics}
            isLearned={isLearned}
            onPress={() => openCategory(category.id)}
          />
        ))}
      </View>
    </View>
  );
}
