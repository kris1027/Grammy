import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { SketchCard } from '@/ui/sketch-card';
import { withoutFinalPeriod } from '@/ui/spoken-text';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import type { TopicId } from '../content/catalog';
import { getLesson, getTopic } from './queries';

export const NOT_WRITTEN_CAPTION = 'Lekcja jeszcze niegotowa';
export const LEARNED_CAPTION = 'Nauczone';
const LEARNED_LABEL_PART = 'nauczone';

export type TopicCardProps = {
  readonly topicId: TopicId;
  readonly variant: 'accent' | 'plain';
  /**
   * Default `row`: text beside a chevron. `tile` drops the chevron and fills its cell's
   * height, so two tiles in a grid row match (spec 0005).
   */
  readonly layout?: 'row' | 'tile';
  /** Default false. Shows the topic summary under the subtitle. */
  readonly showSummary?: boolean;
  /**
   * Default false. Shows the level under the subtitle, and adds the level and the summary
   * to the label (spec 0009). Only the category page uses it.
   */
  readonly showLevel?: boolean;
  /** Replaces the label built from the title, subtitle and written state. */
  readonly accessibilityLabel?: string;
  /** Default false. Adds the `Nauczone` mark and `, nauczone` to the label (spec 0006). */
  readonly learned?: boolean;
  readonly onPress: () => void;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    pressed: { opacity: 0.6 },
    fill: { flexGrow: 1 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
    tileText: { gap: spacing.xs },
    level: { alignSelf: 'flex-start' },
    learned: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    learnedText: { flexShrink: 1 },
  }),
);

/** A pressable card for one topic. An unwritten topic is muted and says so in words. */
export function TopicCard({
  topicId,
  variant,
  layout = 'row',
  showSummary = false,
  showLevel = false,
  accessibilityLabel,
  learned = false,
  onPress,
}: TopicCardProps) {
  const styles = useThemedStyles(themed);
  const topic = getTopic(topicId);
  if (topic === undefined) return null;

  const written = getLesson(topicId).kind === 'ok';
  const tile = layout === 'tile';
  const baseLabel =
    accessibilityLabel ??
    [
      topic.title,
      topic.subtitle,
      showLevel && topic.level !== undefined ? `poziom ${topic.level}` : undefined,
      written ? undefined : NOT_WRITTEN_CAPTION.toLowerCase(),
      showLevel ? withoutFinalPeriod(topic.summary) : undefined,
    ]
      .filter((part) => part !== undefined)
      .join(', ');
  const label = learned ? `${baseLabel}, ${LEARNED_LABEL_PART}` : baseLabel;

  const text = (
    <View style={tile ? styles.tileText : styles.text}>
      <Heading level={3} tone={written ? undefined : 'inkMuted'}>
        {topic.title}
      </Heading>
      {topic.subtitle !== undefined && <AppText variant="muted">{topic.subtitle}</AppText>}
      {showLevel && topic.level !== undefined && (
        <View style={styles.level}>
          <Chip>{topic.level}</Chip>
        </View>
      )}
      {showSummary && <AppText>{topic.summary}</AppText>}
      {!written && <AppText variant="caption">{NOT_WRITTEN_CAPTION}</AppText>}
      {learned && (
        <View style={styles.learned} testID="learned-mark">
          <Icon name="checkmark.circle.fill" color="success" />
          <AppText variant="caption" tone="success" style={styles.learnedText}>
            {LEARNED_CAPTION}
          </AppText>
        </View>
      )}
    </View>
  );

  return (
    <Pressable
      role="link"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [tile && styles.fill, pressed && styles.pressed]}
    >
      <SketchCard variant={variant} fill={tile}>
        {tile ? (
          text
        ) : (
          <View style={styles.row}>
            {text}
            <Icon name="chevron.right" color={written ? 'accentText' : 'inkMuted'} />
          </View>
        )}
      </SketchCard>
    </Pressable>
  );
}
