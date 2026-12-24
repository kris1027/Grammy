import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { sizes } from '@/ui/theme';
import { joinLabel, withoutFinalPeriod } from '@/ui/spoken-text';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import type { TopicId } from '../content/catalog';
import { getLesson, getTopic } from './queries';

export const NOT_WRITTEN_CAPTION = 'Lekcja jeszcze niegotowa';
export const LEARNED_LABEL_PART = 'nauczone';

type SharedProps = {
  readonly topicId: TopicId;
  readonly variant: 'accent' | 'plain';
  /** Default false. Shows the topic summary under the subtitle. */
  readonly showSummary?: boolean;
  /**
   * Default false. Shows the level under the subtitle, and adds the level and the summary
   * to the label (spec 0009). Only the category page uses it.
   */
  readonly showLevel?: boolean;
  /** Replaces the label built from the title, subtitle and written state. */
  readonly accessibilityLabel?: string;
  /** Default false. Adds the learned check and `, nauczone` to the label (spec 0006). */
  readonly learned?: boolean;
  readonly onPress: () => void;
};

type RowProps = {
  /** Default `row`: text beside a chevron. */
  readonly layout?: 'row';
  /**
   * A small heading over the title, inside the card. VoiceOver reads it as a level 2 heading
   * of its own, then the link; a tap anywhere on the card opens the topic (spec 0010, AC-15).
   */
  readonly eyebrow?: string;
};

type TileProps = {
  /**
   * Drops the chevron and fills its cell's height, so two tiles in a grid row match
   * (spec 0005). A tile has no eyebrow.
   */
  readonly layout: 'tile';
  readonly eyebrow?: undefined;
};

export type TopicCardProps = SharedProps & (RowProps | TileProps);

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    pressed: { opacity: 0.6 },
    fill: { flexGrow: 1 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
    tileText: { gap: spacing.xs },
    level: { alignSelf: 'flex-start' },
    titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs },
    title: { flex: 1 },
  }),
);

/** A pressable card for one topic. An unwritten topic is muted and says so in words. */
export function TopicCard({
  topicId,
  variant,
  layout = 'row',
  eyebrow,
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
    joinLabel([
      topic.title,
      topic.subtitle,
      showLevel && topic.level !== undefined ? `poziom ${topic.level}` : undefined,
      written ? undefined : NOT_WRITTEN_CAPTION.toLowerCase(),
      showLevel ? withoutFinalPeriod(topic.summary) : undefined,
    ]);
  const label = learned ? `${baseLabel}, ${LEARNED_LABEL_PART}` : baseLabel;

  const text = (
    <View style={tile ? styles.tileText : styles.text}>
      <View style={styles.titleRow}>
        <View style={styles.title}>
          <Heading level={3} tone={written ? undefined : 'inkMuted'}>
            {topic.title}
          </Heading>
        </View>
        {learned && (
          <View testID="learned-mark">
            <Icon name="checkmark.circle.fill" color="success" size={sizes.check} />
          </View>
        )}
      </View>
      {topic.subtitle !== undefined && <AppText variant="subhead">{topic.subtitle}</AppText>}
      {showLevel && topic.level !== undefined && (
        <View style={styles.level}>
          <Chip surface="card" size="caption">
            {topic.level}
          </Chip>
        </View>
      )}
      {showSummary && <AppText variant="subhead">{topic.summary}</AppText>}
      {!written && <AppText variant="caption">{NOT_WRITTEN_CAPTION}</AppText>}
    </View>
  );

  const body = tile ? (
    text
  ) : (
    <View style={styles.row}>
      {text}
      <Icon name="chevron.right" color="inkMuted" />
    </View>
  );

  if (eyebrow !== undefined) {
    return (
      <Pressable
        accessible={false}
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Card variant={variant}>
          <Heading level={2} look="eyebrow">
            {eyebrow}
          </Heading>
          <View accessible role="link" accessibilityLabel={label} onAccessibilityTap={onPress}>
            {body}
          </View>
        </Card>
      </Pressable>
    );
  }

  return (
    <Pressable
      role="link"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [tile && styles.fill, pressed && styles.pressed]}
    >
      <Card variant={variant} fill={tile}>
        {body}
      </Card>
    </Pressable>
  );
}
