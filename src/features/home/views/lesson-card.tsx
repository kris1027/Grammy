import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { getLesson, getTimeline, openTopic, TenseTimeline, type TopicId } from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { OpeningMotion } from '@/ui/moving';
import { PressableScale } from '@/ui/pressable-scale';
import { ProgressBar } from '@/ui/progress-bar';
import { joinLabel } from '@/ui/spoken-text';
import { sizes, typeScale } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import {
  CONTINUE_CARD_LABEL_PREFIX,
  CONTINUE_HEADING,
  NEXT_CARD_LABEL_PREFIX,
  NEXT_HEADING,
  sectionsLabel,
  sectionsText,
  START_CARD_LABEL_PREFIX,
  START_HEADING,
} from '../home-copy';

const COPY = {
  start: { heading: START_HEADING, labelPrefix: START_CARD_LABEL_PREFIX },
  continue: { heading: CONTINUE_HEADING, labelPrefix: CONTINUE_CARD_LABEL_PREFIX },
  next: { heading: NEXT_HEADING, labelPrefix: NEXT_CARD_LABEL_PREFIX },
} as const;

export type LessonCardProps = {
  readonly kind: keyof typeof COPY;
  readonly topicId: TopicId;
};

const themed = createThemedStyles(({ colors, spacing }) =>
  StyleSheet.create({
    link: { gap: spacing.md },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
    stacked: { gap: spacing.md },
    stackedText: { gap: spacing.xs },
    arrow: {
      width: sizes.minTouch,
      height: sizes.minTouch,
      borderRadius: sizes.minTouch / 2,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-end',
      backgroundColor: colors.accent,
    },
    centred: { alignSelf: 'center' },
    count: { fontWeight: typeScale.strong.fontWeight },
  }),
);

/**
 * The lesson to open next, with its timeline and how far you read (spec 0012, AC-2). VoiceOver
 * reads the small heading, then the rest as one link. A tap anywhere on the card opens it.
 */
export function LessonCard({ kind, topicId }: LessonCardProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const { isLearned, sectionsRead } = useProgress();
  const lookup = getLesson(topicId);
  if (lookup.kind !== 'ok') return null;

  const { topic, lesson } = lookup;
  const { heading, labelPrefix } = COPY[kind];
  const timeline = getTimeline(topicId);
  const all = lesson.sections.length;
  const read = Math.min(sectionsRead(topicId), all);
  const stacked = fontScale >= sizes.rowStackFontScale;
  const open = () => openTopic(topicId);

  return (
    <PressableScale accessible={false} onPress={open}>
      <Card variant="accent">
        <Heading level={2} look="eyebrow">
          {heading}
        </Heading>
        <View
          accessible
          role="link"
          accessibilityLabel={joinLabel([
            `${labelPrefix}${topic.title}`,
            read > 0 ? sectionsLabel(read, all) : undefined,
            isLearned(topicId) ? 'nauczone' : undefined,
            timeline?.spoken,
          ])}
          onAccessibilityTap={open}
          style={styles.link}
        >
          <View style={stacked ? styles.stacked : styles.row}>
            <View style={stacked ? styles.stackedText : styles.text}>
              <Heading level={3} look="title">
                {topic.title}
              </Heading>
              {topic.subtitle !== undefined && (
                <AppText variant="subhead">{topic.subtitle}</AppText>
              )}
            </View>
            <OpeningMotion name="nudge" style={[styles.arrow, !stacked && styles.centred]}>
              <Icon name="chevron.right" color="onAccent" />
            </OpeningMotion>
          </View>
          {timeline !== undefined && <TenseTimeline timeline={timeline} motion="endless" />}
          {read > 0 && (
            <View style={styles.row}>
              <ProgressBar value={read / all} />
              <AppText variant="caption" tone="accentText" style={styles.count}>
                {sectionsText(read, all)}
              </AppText>
            </View>
          )}
        </View>
      </Card>
    </PressableScale>
  );
}
