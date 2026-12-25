import { START_TOPIC_ID } from '@/features/home/home-copy';
import { startBlockFor, writtenTopicOrder } from '@/features/home/start-block';
import {
  getLesson,
  getTenseGrid,
  TENSE_ASPECTS,
  TENSE_TIMES,
  type TopicId,
} from '@/features/lessons';

// All 12 tenses are written now; this file tests unwritten tenses, so it keeps the
// starter lesson set (feature 7).
jest.mock('@/features/lessons/views/queries', () =>
  jest.requireActual('../../test-fixtures/starter-lessons'),
);

// A made up order: START_TOPIC_ID first, then other real ids (startBlockFor only compares ids).
const ORDER: readonly TopicId[] = [START_TOPIC_ID, 'present-continuous', 'past-simple', 'articles'];

const learnedSet =
  (...ids: TopicId[]) =>
  (id: TopicId) =>
    ids.includes(id);

const block = (lastTopicId: TopicId | undefined, isLearned = learnedSet()) =>
  startBlockFor({ order: ORDER, lastTopicId, isLearned });

describe('startBlockFor (covers: AC-5)', () => {
  test('no last lesson and the start topic not learned gives the first launch card', () => {
    expect(block(undefined)).toEqual({ kind: 'start', id: START_TOPIC_ID });
  });

  test('no last lesson but the start topic learned walks on from it', () => {
    expect(block(undefined, learnedSet(START_TOPIC_ID))).toEqual({
      kind: 'next',
      id: 'present-continuous',
    });
  });

  test('a last lesson outside the order counts as no last lesson', () => {
    expect(block('present-perfect')).toEqual({ kind: 'start', id: START_TOPIC_ID });
  });

  test('a last lesson not learned gives continue', () => {
    expect(block('past-simple')).toEqual({ kind: 'continue', id: 'past-simple' });
  });

  test('a learned last lesson gives the next one in order', () => {
    expect(block('present-continuous', learnedSet('present-continuous'))).toEqual({
      kind: 'next',
      id: 'past-simple',
    });
  });

  test('learned lessons are skipped', () => {
    expect(
      block(START_TOPIC_ID, learnedSet(START_TOPIC_ID, 'present-continuous', 'past-simple')),
    ).toEqual({
      kind: 'next',
      id: 'articles',
    });
  });

  test('from the last lesson in the order it wraps to the start', () => {
    expect(block('articles', learnedSet('articles', START_TOPIC_ID))).toEqual({
      kind: 'next',
      id: 'present-continuous',
    });
  });

  test('with everything learned it says so', () => {
    expect(block('past-simple', learnedSet(...ORDER))).toEqual({ kind: 'all-learned' });
    expect(block(undefined, learnedSet(...ORDER))).toEqual({ kind: 'all-learned' });
  });

  test('an empty order never throws', () => {
    expect(startBlockFor({ order: [], lastTopicId: 'past-simple', isLearned: () => true })).toEqual(
      {
        kind: 'none',
      },
    );
  });
});

describe('writtenTopicOrder (covers: AC-5)', () => {
  test('holds only written lessons, tenses in map reading order, then other topics', () => {
    const order = writtenTopicOrder();
    const gridOrder = TENSE_TIMES.flatMap((time) =>
      TENSE_ASPECTS.map((aspect) => getTenseGrid()[time][aspect]),
    ).flatMap((slot) => (slot?.isWritten === true ? [slot.id] : []));

    expect(order.every((id) => getLesson(id).kind === 'ok')).toBe(true);
    expect(order.slice(0, gridOrder.length)).toEqual(gridOrder);
    expect(order).toEqual([
      'present-simple',
      'present-continuous',
      'past-simple',
      'future-simple',
      'articles',
    ]);
  });
});
