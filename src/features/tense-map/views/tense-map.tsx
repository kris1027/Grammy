import { StyleSheet, useWindowDimensions, View } from 'react-native';

import {
  getTenseGrid,
  getTopic,
  GUIDE_TOPIC_ID,
  InlineText,
  TENSE_ASPECTS,
  TENSE_TIME_LABELS,
  TENSE_TIMES,
  TopicCard,
  type TenseAspect,
  type TenseTime,
  type TopicId,
  type TopicStatus,
} from '@/features/lessons';
import { learnedCountLine } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Appear } from '@/ui/appear';
import { Heading } from '@/ui/heading';
import { Icon, type SymbolName } from '@/ui/icon';
import { TextLink } from '@/ui/text-link';
import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { INTRO, INTRO_LINK, INTRO_LINK_LABEL, MAP_HEADING } from '../tense-map-copy';
import { GuideCard } from './guide-card';

/** Read together they make a timeline: now, back, forward. Decorative. */
export const TIME_FRAME_ICONS: Readonly<Record<TenseTime, SymbolName>> = {
  present: 'smallcircle.filled.circle',
  past: 'arrow.left.circle',
  future: 'arrow.right.circle',
};

/** Two rows of two: Simple | Continuous, then Perfect | Perfect Continuous. */
const ASPECT_ROWS: readonly (readonly TenseAspect[])[] = [
  TENSE_ASPECTS.slice(0, 2),
  TENSE_ASPECTS.slice(2, 4),
];

export type TenseMapProps = {
  readonly onOpenTopic: (id: TopicId) => void;
  readonly onOpenPicker: () => void;
  readonly isLearned: (id: TopicId) => boolean;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    map: { gap: spacing.lg },
    head: { gap: spacing.lg },
    top: { gap: spacing.sm },
    blocks: { gap: spacing.xl },
    block: { gap: spacing.md },
    blockHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    headingText: { flex: 1 },
    tiles: { gap: spacing.sm },
    row: { flexDirection: 'row', alignItems: 'stretch', gap: spacing.sm },
    cell: { flex: 1 },
  }),
);

/**
 * The page title, count and intro, the 12 tenses as three blocks of 2×2 tiles (one column at
 * large text), then the card that opens the tense picker.
 */
export function TenseMap({ onOpenTopic, onOpenPicker, isLearned }: TenseMapProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const oneColumn = fontScale >= sizes.gridMaxFontScale;
  const grid = getTenseGrid();
  // Derived every render, never stored (spec 0006, AC-3).
  const writtenIds = TENSE_TIMES.flatMap((time) =>
    TENSE_ASPECTS.flatMap((aspect) => {
      const topic = grid[time][aspect];
      return topic?.isWritten === true ? [topic.id] : [];
    }),
  );
  const learnedCount = writtenIds.filter(isLearned).length;

  const tile = (topic: TopicStatus<TopicId>) => (
    <TopicCard
      topicId={topic.id}
      variant="plain"
      layout="tile"
      learned={isLearned(topic.id)}
      onPress={() => onOpenTopic(topic.id)}
    />
  );

  const tiles = (time: TenseTime) => {
    const slots = grid[time];
    if (oneColumn) {
      return TENSE_ASPECTS.map((aspect) => {
        const topic = slots[aspect];
        return topic === undefined ? null : (
          <View key={aspect} testID="tense-row">
            {tile(topic)}
          </View>
        );
      });
    }
    return ASPECT_ROWS.map((row) => (
      <View key={row.join('-')} style={styles.row} testID="tense-row">
        {row.map((aspect) => {
          const topic = slots[aspect];
          return (
            <View key={aspect} style={styles.cell}>
              {topic !== undefined && tile(topic)}
            </View>
          );
        })}
      </View>
    ));
  };

  return (
    <View style={styles.map}>
      <Appear index={0} style={styles.head}>
        <View style={styles.top}>
          <Heading level={1}>{MAP_HEADING}</Heading>
          {writtenIds.length > 0 && (
            <AppText variant="caption">{learnedCountLine(learnedCount, writtenIds.length)}</AppText>
          )}
        </View>
        <View>
          <InlineText text={INTRO} />
          {getTopic(GUIDE_TOPIC_ID) !== undefined && (
            <TextLink
              accessibilityLabel={INTRO_LINK_LABEL}
              onPress={() => onOpenTopic(GUIDE_TOPIC_ID)}
            >
              {INTRO_LINK}
            </TextLink>
          )}
        </View>
      </Appear>
      <View style={styles.blocks}>
        {TENSE_TIMES.map((time, index) => (
          <Appear key={time} index={index + 1} style={styles.block}>
            <View style={styles.blockHeading}>
              <Icon name={TIME_FRAME_ICONS[time]} color="accentText" />
              <View style={styles.headingText}>
                <Heading level={3}>{TENSE_TIME_LABELS[time]}</Heading>
              </View>
            </View>
            <View style={styles.tiles}>{tiles(time)}</View>
          </Appear>
        ))}
        <Appear index={TENSE_TIMES.length + 1}>
          <GuideCard onPress={onOpenPicker} />
        </Appear>
      </View>
    </View>
  );
}
