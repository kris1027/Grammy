import { Pressable, StyleSheet, View } from 'react-native';

import type { Category, TopicId, TopicStatus } from '@/features/lessons';
import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { IconRow } from '@/ui/icon-row';

import { categoryCountLine } from '../category-count-line';
import { categoryCounts, hasWrittenLessons } from '../model/category-counts';
import { levelRange } from '../model/level-range';
import { categoryCardLabel } from './category-card-label';
import { CATEGORY_ICONS, type CardCategoryId } from './category-icons';

export type CategoryCardProps = {
  readonly category: Category<CardCategoryId>;
  readonly topics: readonly TopicStatus<TopicId>[];
  readonly isLearned: (id: TopicId) => boolean;
  readonly onPress: () => void;
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.6 },
  range: { alignSelf: 'flex-start' },
});

/** A pressable card for one category. With no written lesson it is muted and says so in words. */
export function CategoryCard({ category, topics, isLearned, onPress }: CategoryCardProps) {
  const counts = categoryCounts(topics, isLearned);
  const range = levelRange(topics);
  const ready = hasWrittenLessons(counts);
  return (
    <Pressable
      role="link"
      accessibilityLabel={categoryCardLabel(category, range, counts)}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card>
        <IconRow
          icon={CATEGORY_ICONS[category.id]}
          iconVariant={ready ? 'accent' : 'muted'}
          trailing={<Icon name="chevron.right" color="inkMuted" />}
        >
          <Heading level={3} tone={ready ? undefined : 'inkMuted'}>
            {category.title}
          </Heading>
          {range !== undefined && (
            <View style={styles.range}>
              <Chip surface="card" size="caption">
                {range}
              </Chip>
            </View>
          )}
          <AppText variant="subhead">{category.summary}</AppText>
          <AppText variant="caption">{categoryCountLine(counts)}</AppText>
        </IconRow>
      </Card>
    </Pressable>
  );
}
