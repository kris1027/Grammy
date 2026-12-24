import {
  NOT_WRITTEN_CAPTION,
  openTopic,
  topicLabel,
  type TopicId,
  type TopicStatus,
} from '@/features/lessons';
import { ListRow } from '@/ui/list-row';

/** One small line under the title, and the same fact for VoiceOver. */
export type LessonFact = {
  readonly line: string;
  readonly spoken: string;
};

export type LessonRowProps = {
  readonly topic: TopicStatus<TopicId>;
  readonly learned: boolean;
  /** Shown under the title, before the not written line. */
  readonly facts?: readonly LessonFact[];
};

const NONE: readonly LessonFact[] = [];

/** One lesson on the search page. A lesson that is not written yet is muted and says so. */
export function LessonRow({ topic, learned, facts = NONE }: LessonRowProps) {
  const lines = facts.map(({ line }) => line);

  return (
    <ListRow
      title={topic.title}
      lines={topic.isWritten ? lines : [...lines, NOT_WRITTEN_CAPTION]}
      muted={!topic.isWritten}
      learned={learned}
      accessibilityLabel={topicLabel({
        title: topic.title,
        facts: facts.map(({ spoken }) => spoken),
        isWritten: topic.isWritten,
        learned,
      })}
      onPress={() => openTopic(topic.id)}
    />
  );
}
