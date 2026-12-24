import type { TopicId } from '@/features/lessons';
import { ListCard } from '@/ui/list-card';

import type { SearchResult } from '../model/search-lessons';
import { matchedLine, spokenLevel } from '../search-copy';
import { LessonRow } from './lesson-row';

export type ResultListProps = {
  readonly items: readonly SearchResult[];
  readonly isLearned: (id: TopicId) => boolean;
};

/** The lessons that match, best first, each with where it belongs and why it is here (AC-13). */
export function ResultList({ items, isLearned }: ResultListProps) {
  return (
    <ListCard>
      {items.map(({ topic, category, reason }) => {
        const matched = reason === undefined ? [] : [matchedLine(reason)];
        const { level } = topic;
        return (
          <LessonRow
            key={topic.id}
            topic={topic}
            learned={isLearned(topic.id)}
            lines={[
              level === undefined ? category.title : `${category.title} · ${level}`,
              ...matched,
            ]}
            spoken={[
              category.title,
              ...(level === undefined ? [] : [spokenLevel(level)]),
              ...matched,
            ]}
          />
        );
      })}
    </ListCard>
  );
}
