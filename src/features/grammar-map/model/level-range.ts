import { LEVELS, type Level } from '@/features/lessons';

import { levelsFromTo } from '../grammar-map-copy';

/** `A1`, `A1 do B1`, or undefined when no topic has a level (the tenses). */
export const levelRange = (topics: readonly { readonly level?: Level }[]): string | undefined => {
  const used = LEVELS.filter((level) => topics.some((topic) => topic.level === level));
  const lowest = used[0];
  const highest = used.at(-1);
  if (lowest === undefined || highest === undefined) return undefined;
  return lowest === highest ? lowest : levelsFromTo(lowest, highest);
};
