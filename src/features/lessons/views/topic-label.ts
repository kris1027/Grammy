import { joinLabel, withoutFinalPeriod } from '@/ui/spoken-text';

export const NOT_WRITTEN_CAPTION = 'Lekcja jeszcze niegotowa';

export type TopicLabelParts = {
  readonly title: string;
  /** What the row or card shows about the topic, in order. */
  readonly facts?: readonly (string | undefined)[];
  readonly isWritten: boolean;
  /** Read after the written state, without its final period. */
  readonly summary?: string;
  readonly learned: boolean;
};

/** A level as VoiceOver says it. */
export const spokenLevel = (level: string): string => `poziom ${level}`;

/** How VoiceOver says that a lesson is learned. */
export const LEARNED_LABEL = 'nauczone';

/** One topic as one Polish phrase, the same way wherever a lesson is listed. */
export const topicLabel = ({
  title,
  facts = [],
  isWritten,
  summary,
  learned,
}: TopicLabelParts): string =>
  joinLabel([
    title,
    ...facts,
    isWritten ? undefined : NOT_WRITTEN_CAPTION.toLowerCase(),
    summary === undefined ? undefined : withoutFinalPeriod(summary),
    learned ? LEARNED_LABEL : undefined,
  ]);
