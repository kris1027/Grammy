import { spokenLevel, type TopicId } from '@/features/lessons';
import { ListCard } from '@/ui/list-card';

import type { SearchResult } from '../model/search-lessons';
import { matchedLine } from '../search-copy';
import { LessonRow, type LessonFact } from './lesson-row';

export type ResultListProps = {
  readonly items: readonly SearchResult[];
  readonly isLearned: (id: TopicId) => boolean;
};

const placeFact = ({ topic: { level }, category: { title } }: SearchResult): LessonFact =>
  level === undefined
    ? { line: title, spoken: title }
    : { line: `${title} · ${level}`, spoken: `${title}, ${spokenLevel(level)}` };

const matchFacts = ({ reason }: SearchResult): readonly LessonFact[] =>
  reason === undefined ? [] : [{ line: matchedLine(reason), spoken: matchedLine(reason) }];

/** The lessons that match, best first, each with where it belongs and why it is here (AC-13). */
export function ResultList({ items, isLearned }: ResultListProps) {
  return (
    <ListCard>
      {items.map((item) => (
        <LessonRow
          key={item.topic.id}
          topic={item.topic}
          learned={isLearned(item.topic.id)}
          facts={[placeFact(item), ...matchFacts(item)]}
        />
      ))}
    </ListCard>
  );
}
