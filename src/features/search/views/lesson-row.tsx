import {
  LEARNED_LABEL_PART,
  NOT_WRITTEN_CAPTION,
  openTopic,
  type TopicId,
  type TopicStatus,
} from '@/features/lessons';
import { ListRow } from '@/ui/list-row';
import { joinLabel } from '@/ui/spoken-text';

export type LessonRowProps = {
  readonly topic: TopicStatus<TopicId>;
  readonly learned: boolean;
  /** Small lines under the title, before the not written line. */
  readonly lines?: readonly string[];
  /** The same facts for VoiceOver, after the title. */
  readonly spoken?: readonly string[];
};

const NONE: readonly string[] = [];

/** One lesson on the search page. A lesson that is not written yet is muted and says so. */
export function LessonRow({ topic, learned, lines = NONE, spoken = NONE }: LessonRowProps) {
  return (
    <ListRow
      title={topic.title}
      lines={topic.isWritten ? lines : [...lines, NOT_WRITTEN_CAPTION]}
      muted={!topic.isWritten}
      learned={learned}
      accessibilityLabel={joinLabel([
        topic.title,
        ...spoken,
        topic.isWritten ? undefined : NOT_WRITTEN_CAPTION.toLowerCase(),
        learned ? LEARNED_LABEL_PART : undefined,
      ])}
      onPress={() => openTopic(topic.id)}
    />
  );
}
