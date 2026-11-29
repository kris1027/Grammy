import { LessonScreen, type TopicId } from '@/features/lessons';

import { useProgress } from '../progress-provider';
import { LearnedButton } from '../views/learned-button';

/** The lesson route: the lessons screen with learned marks and resume filled in (spec 0006). */
export function LessonWithProgressScreen() {
  const { isLearned, toggleLearned, recordOpened } = useProgress();

  return (
    <LessonScreen
      isLearned={isLearned}
      onLessonShown={recordOpened}
      lessonEnd={(id: TopicId) => (
        <LearnedButton learned={isLearned(id)} onToggle={() => toggleLearned(id)} />
      )}
    />
  );
}
