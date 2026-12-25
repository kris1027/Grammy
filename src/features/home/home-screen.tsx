import { StyleSheet, View } from 'react-native';

import { useDaily, useProgress } from '@/features/progress';
import { AppText } from '@/ui/app-text';
import { Appear } from '@/ui/appear';
import { Screen } from '@/ui/screen';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { ALL_LEARNED } from './home-copy';
import { startBlockFor, writtenTopicOrder } from './start-block';
import { GoalCard } from './views/goal-card';
import { LessonCard } from './views/lesson-card';
import { QuickQuestions } from './views/quick-questions';
import { StartHeader } from './views/start-header';

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    page: { gap: spacing.lg, paddingTop: spacing.lg },
    message: { alignItems: 'center' },
  }),
);

/** The first page of the `Start` tab: greeting, lesson, daily goal and quick questions (spec 0012). */
export function HomeScreen() {
  const styles = useThemedStyles(themed);
  const { lastTopicId, isLearned } = useProgress();
  const { day, streakDays, goal, questions, picks, pick } = useDaily();
  const block = startBlockFor({ order: writtenTopicOrder(), lastTopicId, isLearned });

  return (
    <Screen>
      <View style={styles.page}>
        <Appear index={0}>
          <StartHeader
            firstLaunch={block.kind === 'start'}
            streakDays={streakDays}
            goalReached={goal.reached}
          />
        </Appear>
        {block.kind === 'all-learned' && (
          <Appear index={1} style={styles.message}>
            <AppText>{ALL_LEARNED}</AppText>
          </Appear>
        )}
        {block.kind !== 'all-learned' && block.kind !== 'none' && (
          <Appear index={1}>
            <LessonCard kind={block.kind} topicId={block.id} />
          </Appear>
        )}
        <Appear index={2}>
          <GoalCard goal={goal} />
        </Appear>
        {questions !== undefined && (
          <Appear index={3}>
            {/* A new day or another lesson starts the block over. */}
            <QuickQuestions
              key={`${day} ${questions.topicId}`}
              questions={questions.questions}
              picks={picks}
              onPick={pick}
            />
          </Appear>
        )}
      </View>
    </Screen>
  );
}
