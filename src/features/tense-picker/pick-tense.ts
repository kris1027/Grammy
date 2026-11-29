import type { TenseAspect, TenseGrid, TenseTime, TopicId, TopicStatus } from '@/features/lessons';

/** Your two answers. Each starts empty on every visit and is never saved (AC-9). */
export type Answers = {
  readonly time?: TenseTime;
  readonly aspect?: TenseAspect;
};

export type PickResult =
  | { readonly kind: 'incomplete' }
  | { readonly kind: 'empty' }
  | { readonly kind: 'ok'; readonly topic: TopicStatus<TopicId> };

/** VoiceOver first reads the tapped answer, then hears the result (AC-5). */
export const ANNOUNCE_DELAY_MS = 400;

/** The tense in the grid slot for both answers. Derived every render, never stored. */
export const pickTense = (grid: TenseGrid<TopicId>, { time, aspect }: Answers): PickResult => {
  if (time === undefined || aspect === undefined) return { kind: 'incomplete' };
  const topic = grid[time][aspect];
  return topic === undefined ? { kind: 'empty' } : { kind: 'ok', topic };
};
