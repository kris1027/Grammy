import { Pressable, StyleSheet, View } from 'react-native';

import type { Category, TopicId, TopicStatus } from '@/features/lessons';
import { AppText } from '@/ui/app-text';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { SketchCard } from '@/ui/sketch-card';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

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

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    pressed: { opacity: 0.6 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    range: { alignSelf: 'flex-start' },
    text: { flex: 1, gap: spacing.xs },
  }),
);

/** A pressable card for one category. With no written lesson it is muted and says so in words. */
export function CategoryCard({ category, topics, isLearned, onPress }: CategoryCardProps) {
  const styles = useThemedStyles(themed);
  const counts = categoryCounts(topics, isLearned);
  const range = levelRange(topics);
  const ready = hasWrittenLessons(counts);
  const iconColor = ready ? 'accentText' : 'inkMuted';

  return (
    <Pressable
      role="link"
      accessibilityLabel={categoryCardLabel(category, range, counts)}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <SketchCard>
        <View style={styles.row}>
          <Icon name={CATEGORY_ICONS[category.id]} color={iconColor} />
          <View style={styles.text}>
            <Heading level={3} tone={ready ? undefined : 'inkMuted'}>
              {category.title}
            </Heading>
            {range !== undefined && (
              <View style={styles.range}>
                <Chip>{range}</Chip>
              </View>
            )}
            <AppText>{category.summary}</AppText>
            <AppText variant="caption">{categoryCountLine(counts)}</AppText>
          </View>
          <Icon name="chevron.right" color={iconColor} />
        </View>
      </SketchCard>
    </Pressable>
  );
}
