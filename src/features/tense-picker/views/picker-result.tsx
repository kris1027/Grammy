import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { BlockView, getLessonExample, TopicCard, type TopicId } from '@/features/lessons';
import { AppText } from '@/ui/app-text';
import { Heading } from '@/ui/heading';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import type { PickResult } from '../pick-tense';
import { RESULT_EMPTY, RESULT_HEADING, RESULT_INCOMPLETE } from '../picker-copy';

export type PickerResultProps = {
  readonly result: PickResult;
  readonly isLearned: (id: TopicId) => boolean;
  readonly onOpenTopic: (id: TopicId) => void;
  /** Reports where the block sits, so the screen can scroll to it. */
  readonly onLayout?: (event: LayoutChangeEvent) => void;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    block: { gap: spacing.md },
  }),
);

/** The matching tense and one example from its lesson, or a muted line until there is one. */
export function PickerResult({ result, isLearned, onOpenTopic, onLayout }: PickerResultProps) {
  const styles = useThemedStyles(themed);

  return (
    <View testID="picker-result" style={styles.block} onLayout={onLayout}>
      <Heading level={2}>{RESULT_HEADING}</Heading>
      {result.kind === 'ok' ? (
        <OkResult id={result.topic.id} isLearned={isLearned} onOpenTopic={onOpenTopic} />
      ) : (
        <AppText variant="muted">
          {result.kind === 'empty' ? RESULT_EMPTY : RESULT_INCOMPLETE}
        </AppText>
      )}
    </View>
  );
}

type OkResultProps = {
  readonly id: TopicId;
  readonly isLearned: (id: TopicId) => boolean;
  readonly onOpenTopic: (id: TopicId) => void;
};

function OkResult({ id, isLearned, onOpenTopic }: OkResultProps) {
  const example = getLessonExample(id);

  return (
    <>
      <TopicCard
        topicId={id}
        variant="accent"
        showSummary
        learned={isLearned(id)}
        onPress={() => onOpenTopic(id)}
      />
      {example !== undefined && <BlockView block={{ type: 'examples', items: [example] }} />}
    </>
  );
}
