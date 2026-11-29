import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  AccessibilityInfo,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type ScrollViewInstance,
} from 'react-native';

import {
  getTenseGrid,
  getTopic,
  openTopic,
  TENSE_ASPECTS,
  TENSE_TIME_LABELS,
  TENSE_TIMES,
  type TopicId,
} from '@/features/lessons';
import { useProgress } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Heading } from '@/ui/heading';
import { Screen } from '@/ui/screen';
import { TextLink } from '@/ui/text-link';
import { sizes, spacing } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { ANNOUNCE_DELAY_MS, pickTense, type Answers } from '../pick-tense';
import {
  HOW_IT_WORKS_LABEL,
  HOW_IT_WORKS_LINK,
  PICKER_INTRO,
  resultAnnouncement,
  TIME_HINTS,
  TIME_QUESTION,
  VIEW_CHOICES,
  VIEW_QUESTION,
} from '../picker-copy';
import { ChoiceCard } from '../views/choice-card';
import { ChoiceGroup } from '../views/choice-group';
import { PickerResult } from '../views/picker-result';

const UNDER_HEADER = ['left', 'right', 'bottom'] as const;
const GUIDE_TOPIC_ID: TopicId = 'choosing-a-tense';
const PAGE_PADDING_TOP = spacing.lg;

const themed = createThemedStyles(({ spacing, typeScale }) =>
  StyleSheet.create({
    page: { gap: spacing.xl, paddingTop: PAGE_PADDING_TOP },
    block: { gap: spacing.md },
    intro: { gap: spacing.xs },
    name: { ...typeScale.heading },
  }),
);

type ScrollState = { y: number | undefined; pending: boolean };

/** Reduce Motion is read at scroll time; a failed read counts as off. */
const isReduceMotionOn = (): Promise<boolean> =>
  AccessibilityInfo.isReduceMotionEnabled().catch(() => false);

/**
 * Scrolls to the result once a new tense is pending and the block's place is known.
 * Called from the result effect and from the block's onLayout, whichever comes last wins.
 */
const tryScroll = (state: ScrollState, scrollRef: RefObject<ScrollViewInstance | null>) => {
  const { y, pending } = state;
  if (!pending || y === undefined) return;
  state.pending = false;
  void isReduceMotionOn().then((reduceMotion) =>
    scrollRef.current?.scrollTo({ y: Math.max(0, y - spacing.md), animated: !reduceMotion }),
  );
};

/** Two questions, then the one tense in that grid slot (spec 0007). Saves nothing. */
export function TensePickerScreen() {
  const styles = useThemedStyles(themed);
  const { isLearned } = useProgress();
  const [answers, setAnswers] = useState<Answers>({});
  const scrollRef = useRef<ScrollViewInstance>(null);
  const scrollState = useRef<ScrollState>({ y: undefined, pending: false });

  const result = pickTense(getTenseGrid(), answers);
  const resultId = result.kind === 'ok' ? result.topic.id : undefined;
  const resultTitle = result.kind === 'ok' ? result.topic.title : undefined;
  const hasGuide = getTopic(GUIDE_TOPIC_ID) !== undefined;

  useEffect(() => {
    if (resultTitle === undefined) return;
    scrollState.current.pending = true;
    tryScroll(scrollState.current, scrollRef);
    const timer = setTimeout(
      () => AccessibilityInfo.announceForAccessibility(resultAnnouncement(resultTitle)),
      ANNOUNCE_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [resultId, resultTitle]);

  const onResultLayout = ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
    scrollState.current.y = layout.y + PAGE_PADDING_TOP;
    tryScroll(scrollState.current, scrollRef);
  };

  return (
    <Screen edges={UNDER_HEADER} scrollRef={scrollRef}>
      <View style={styles.page}>
        <View style={styles.intro}>
          <AppText>{PICKER_INTRO}</AppText>
          {hasGuide && (
            <TextLink
              accessibilityLabel={HOW_IT_WORKS_LABEL}
              onPress={() => openTopic(GUIDE_TOPIC_ID)}
            >
              {HOW_IT_WORKS_LINK}
            </TextLink>
          )}
        </View>

        <View style={styles.block}>
          <Heading level={2}>{TIME_QUESTION}</Heading>
          <ChoiceGroup label={TIME_QUESTION}>
            {TENSE_TIMES.map((time) => (
              <ChoiceCard
                key={time}
                selected={answers.time === time}
                label={`${TENSE_TIME_LABELS[time]}, ${TIME_HINTS[time]}`}
                onPress={() => setAnswers((prev) => ({ ...prev, time }))}
              >
                <AppText style={styles.name} maxFontSizeMultiplier={sizes.maxHeadingScale}>
                  {TENSE_TIME_LABELS[time]}
                </AppText>
                <AppText variant="muted">{TIME_HINTS[time]}</AppText>
              </ChoiceCard>
            ))}
          </ChoiceGroup>
        </View>

        <View style={styles.block}>
          <Heading level={2}>{VIEW_QUESTION}</Heading>
          <ChoiceGroup label={VIEW_QUESTION}>
            {TENSE_ASPECTS.map((aspect) => {
              const choice = VIEW_CHOICES[aspect];
              return (
                <ChoiceCard
                  key={aspect}
                  selected={answers.aspect === aspect}
                  label={`${choice.name}, ${choice.aspectName}. ${choice.line} ${choice.example.en} ${choice.example.pl}`}
                  onPress={() => setAnswers((prev) => ({ ...prev, aspect }))}
                >
                  <AppText style={styles.name} maxFontSizeMultiplier={sizes.maxHeadingScale}>
                    {choice.name}
                  </AppText>
                  <AppText variant="caption">{choice.aspectName}</AppText>
                  <AppText>{choice.line}</AppText>
                  <AppText variant="strong" accessibilityLanguage="en-US">
                    {choice.example.en}
                  </AppText>
                  <AppText variant="muted">{choice.example.pl}</AppText>
                </ChoiceCard>
              );
            })}
          </ChoiceGroup>
        </View>

        <PickerResult
          result={result}
          isLearned={isLearned}
          onOpenTopic={openTopic}
          onLayout={onResultLayout}
        />
      </View>
    </Screen>
  );
}
