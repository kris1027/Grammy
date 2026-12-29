import { LessonScreen, type TopicId } from '@/features/lessons';

import { useProgress } from '../progress-provider';
import { LearnedButton } from '../views/learned-button';

/**
 * The lesson route: the lessons screen with learned marks and resume filled in (spec 0006), and
 * the sections you read (spec 0012).
 */
export function LessonWithProgressScreen() {
  const { isLearned, toggleLearned, recordOpened, recordSectionsRead } = useProgress();

  return (
    <LessonScreen
      isLearned={isLearned}
      onLessonShown={recordOpened}
      onSectionsRead={recordSectionsRead}
      lessonEnd={(id: TopicId) => (
        <LearnedButton learned={isLearned(id)} onToggle={() => toggleLearned(id)} />
      )}
    />
  );
}
