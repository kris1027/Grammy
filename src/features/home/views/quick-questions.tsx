import { useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';

import type { QuickQuestion } from '@/features/lessons';
import type { Picks } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Heading } from '@/ui/heading';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';
import { useStackedRows } from '@/ui/use-stacked-rows';

import { QUESTIONS_HEADING } from '../home-copy';
import { pickedOption, questionFeedback } from '../question-feedback';
import { AnswerButton } from './answer-button';
import { GapSentence } from './gap-sentence';

export type QuickQuestionsProps = {
  readonly questions: readonly QuickQuestion[];
  readonly picks: Picks;
  readonly onPick: (questionId: string, option: string) => void;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    questions: { gap: spacing.xl },
    question: { gap: spacing.md },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    stackedOptions: { gap: spacing.sm },
  }),
);

/** Today's three questions, and one line that says how you are doing (spec 0012, AC-9, AC-10). */
export function QuickQuestions({ questions, picks, onPick }: QuickQuestionsProps) {
  const styles = useThemedStyles(themed);
  const stacked = useStackedRows();
  // The question answered last since the page opened. Saved answers alone do not set it.
  const [lastId, setLastId] = useState<string | undefined>(undefined);

  const choose = (question: QuickQuestion, option: string) => {
    onPick(question.id, option);
    setLastId(question.id);
    AccessibilityInfo.announceForAccessibilityWithOptions(
      questionFeedback({
        questions,
        picks: { ...picks, [question.id]: option },
        lastId: question.id,
      }),
      { queue: true },
    );
  };

  return (
    <Card>
      <Heading level={2} look="eyebrow">
        {QUESTIONS_HEADING}
      </Heading>
      <View style={styles.questions}>
        {questions.map((question) => {
          const picked = pickedOption(question, picks);
          const closed = picked === question.answer;
          return (
            <View key={question.id} style={styles.question}>
              <GapSentence question={question} filled={closed} />
              <View
                testID={`options-${question.id}`}
                style={stacked ? styles.stackedOptions : styles.options}
              >
                {question.options.map((option) => (
                  <AnswerButton
                    key={option}
                    option={option}
                    state={picked !== option ? 'open' : closed ? 'right' : 'wrong'}
                    justPicked={lastId === question.id && picked === option}
                    disabled={closed}
                    onPress={() => choose(question, option)}
                  />
                ))}
              </View>
            </View>
          );
        })}
      </View>
      <AppText variant="subhead">{questionFeedback({ questions, picks, lastId })}</AppText>
    </Card>
  );
}
