import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import type { Category, TopicId, TopicStatus } from '@/features/lessons';
import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { IconTile } from '@/ui/icon-tile';
import { sizes } from '@/ui/theme';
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
    stacked: { gap: spacing.md },
    stackedTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    stackedText: { gap: spacing.xs },
  }),
);

/**
 * A pressable card for one category. With no written lesson it is muted and says so in words.
 * At large text the icon tile and chevron move above the text, so long words get the full width.
 */
export function CategoryCard({ category, topics, isLearned, onPress }: CategoryCardProps) {
  const styles = useThemedStyles(themed);
  const counts = categoryCounts(topics, isLearned);
  const range = levelRange(topics);
  const ready = hasWrittenLessons(counts);
  const { fontScale } = useWindowDimensions();
  const stacked = fontScale >= sizes.rowStackFontScale;

  const tile = <IconTile name={CATEGORY_ICONS[category.id]} variant={ready ? 'accent' : 'muted'} />;
  const chevron = <Icon name="chevron.right" color="inkMuted" />;
  const text = (
    <View style={stacked ? styles.stackedText : styles.text}>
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
    </View>
  );

  return (
    <Pressable
      role="link"
      accessibilityLabel={categoryCardLabel(category, range, counts)}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card>
        {stacked ? (
          <View style={styles.stacked}>
            <View style={styles.stackedTop}>
              {tile}
              {chevron}
            </View>
            {text}
          </View>
        ) : (
          <View style={styles.row}>
            {tile}
            {text}
            {chevron}
          </View>
        )}
      </Card>
    </Pressable>
  );
}
