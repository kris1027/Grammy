import { StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { LearnedMark } from '@/ui/learned-mark';
import { PressableScale } from '@/ui/pressable-scale';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import type { TopicId } from '../content/catalog';
import { getLesson, getTopic } from './queries';
import { NOT_WRITTEN_CAPTION, spokenLevel, topicLabel, withLearned } from './topic-label';

export type TopicCardProps = {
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
  /**
   * Default `row`: text beside a chevron. `tile` drops the chevron and fills its cell's height,
   * so two tiles in a grid row match (spec 0005).
   */
  readonly layout?: 'row' | 'tile';
  readonly onPress: () => void;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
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
  const label =
    accessibilityLabel === undefined
      ? topicLabel({
          title: topic.title,
          facts: [
            topic.subtitle,
            showLevel && topic.level !== undefined ? spokenLevel(topic.level) : undefined,
          ],
          isWritten: written,
          summary: showLevel ? topic.summary : undefined,
          learned,
        })
      : withLearned(accessibilityLabel, learned);

  const text = (
    <View style={tile ? styles.tileText : styles.text}>
      <View style={styles.titleRow}>
        <View style={styles.title}>
          <Heading level={3} tone={written ? undefined : 'inkMuted'}>
            {topic.title}
          </Heading>
        </View>
        {learned && <LearnedMark />}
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

  return (
    <PressableScale
      role="link"
      accessibilityLabel={label}
      onPress={onPress}
      style={tile && styles.fill}
    >
      <Card variant={variant} fill={tile}>
        {body}
      </Card>
    </PressableScale>
  );
}
