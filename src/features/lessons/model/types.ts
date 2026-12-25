// The shape every lesson and topic follows (spec 0002). This file imports nothing.

export const TENSE_TIMES = ['present', 'past', 'future'] as const;
export const TENSE_ASPECTS = ['simple', 'continuous', 'perfect', 'perfectContinuous'] as const;

/** CEFR levels, easiest first. A topic carries the one where it starts (spec 0009). */
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

export type Level = (typeof LEVELS)[number];
export type TenseTime = (typeof TENSE_TIMES)[number];
export type TenseAspect = (typeof TENSE_ASPECTS)[number];

export type TenseSlot = {
  readonly time: TenseTime;
  readonly aspect: TenseAspect;
};

export type Category<Id extends string = string> = {
  readonly id: Id;
  /** Polish. */
  readonly title: string;
  /** Polish. */
  readonly summary: string;
};

export type Topic<Id extends string = string> = {
  readonly id: Id;
  readonly categoryId: string;
  readonly title: string;
  /** Polish gloss, for example "czas teraźniejszy prosty". */
  readonly subtitle?: string;
  /** Polish. */
  readonly summary: string;
  readonly tense?: TenseSlot;
  /** Every topic without a `tense` has one, and no tense does (checked by the validator). */
  readonly level?: Level;
};

export type Example = {
  /** English. */
  readonly en: string;
  /** Polish. */
  readonly pl: string;
  /** Polish. */
  readonly note?: string;
};

export type Block =
  | { readonly type: 'text'; readonly text: string }
  | {
      readonly type: 'table';
      readonly caption?: string;
      readonly header?: readonly string[];
      readonly rows: readonly (readonly string[])[];
    }
  | { readonly type: 'examples'; readonly items: readonly Example[] }
  | { readonly type: 'tip'; readonly text: string }
  | { readonly type: 'formula'; readonly label?: string; readonly parts: readonly string[] }
  | {
      readonly type: 'mistake';
      /** English. */
      readonly wrong: string;
      /** English. */
      readonly right: string;
      /** Polish. */
      readonly note?: string;
    }
  | { readonly type: 'list'; readonly items: readonly string[] };

export type BlockType = Block['type'];

export type Section = {
  /** Polish. */
  readonly title: string;
  readonly blocks: readonly Block[];
};

export type LessonReview = 'draft' | 'checked';

export type Lesson<Id extends string = string> = {
  readonly review: LessonReview;
  readonly sections: readonly Section[];
  readonly related?: readonly Id[];
};

/** Lessons keyed by topic id, so one topic can never have two lessons. */
export type LessonsById<Id extends string = string> = Readonly<Partial<Record<Id, Lesson<Id>>>>;

export type TopicStatus<Id extends string = string> = Topic<Id> & {
  readonly isWritten: boolean;
};

/** A category with its topics, in screen order. */
export type TopicGroup<Id extends string = string, CategoryId extends string = string> = {
  readonly category: Category<CategoryId>;
  readonly topics: readonly TopicStatus<Id>[];
};

export type TenseGrid<Id extends string = string> = Readonly<
  Record<TenseTime, Readonly<Record<TenseAspect, TopicStatus<Id> | undefined>>>
>;

export type LessonLookup<Id extends string = string> =
  | { readonly kind: 'ok'; readonly topic: Topic<Id>; readonly lesson: Lesson<Id> }
  | { readonly kind: 'not-written'; readonly topic: Topic<Id> }
  | { readonly kind: 'unknown' };

export type InlineSpan =
  | { readonly kind: 'text'; readonly text: string; readonly source: string }
  | { readonly kind: 'bold'; readonly text: string; readonly source: string }
  | { readonly kind: 'highlight'; readonly text: string; readonly source: string }
  | {
      readonly kind: 'link';
      readonly topicId: string;
      readonly label?: string;
      readonly source: string;
    };

/** A quick question on the start page: one gap and three options (spec 0012). */
export type QuickQuestion = {
  /** `past-continuous-1`. Never changes once shipped: your answers are saved under it. */
  readonly id: string;
  /** English, before and after the gap. Either may be empty or start with a sign. */
  readonly before: string;
  readonly after: string;
  readonly options: readonly [string, string, string];
  /** One of `options`. */
  readonly answer: string;
  /** Polish, shown after a wrong answer. */
  readonly hint: string;
};

/** Two places on a timeline, from 0 (left) to 1 (right). */
export type TimelineSpan = readonly [from: number, to: number];

/** What a tense looks like in time (spec 0012). */
export type Timeline = {
  /** Where `teraz` is. */
  readonly now: number;
  /** An action in progress. */
  readonly wave?: TimelineSpan;
  /** Joins a past event to its result. */
  readonly dashes?: TimelineSpan;
  /** Single events. */
  readonly dots?: readonly number[];
  /** The dot that moves, and that the second label belongs to. */
  readonly pulse?: number;
  /** English. The second one is drawn bold. */
  readonly labels: readonly [string] | readonly [string, string];
  /** Polish: all that VoiceOver reads. */
  readonly spoken: string;
};
