import type { TopicId } from '@/features/lessons';
import {
  emptyProgress,
  isLearned,
  parseProgress,
  recordOpened,
  serializeProgress,
  toggleLearned,
  type IsKnownTopic,
  type Progress,
} from '@/features/progress/model/progress';

// Any predicate works: the model never reads the catalog itself.
const KNOWN = new Set(['present-simple', 'past-simple', 'articles']);
const isKnown: IsKnownTopic = (id): id is TopicId => KNOWN.has(id);

const AT = '2026-11-29T18:04:11.000Z';
const LATER = '2026-11-30T09:00:00.000Z';

const saved = (value: unknown) => JSON.stringify(value);

describe('parseProgress (covers: AC-7)', () => {
  test.each([
    ['a missing value', null],
    ['text that is not JSON', 'not json'],
    ['an empty string', ''],
    ['JSON null', 'null'],
    ['a JSON array', '[]'],
    ['a JSON number', '1'],
    ['version 2', '{"version":2,"learned":[]}'],
    ['version as text', '{"version":"1","learned":[]}'],
    ['no version', '{"learned":[]}'],
  ])('%s reads as empty', (_, raw) => {
    expect(parseProgress(raw, isKnown)).toEqual(emptyProgress);
  });

  test('reads a valid version 1 value', () => {
    const raw = saved({
      version: 1,
      learned: [{ topicId: 'present-simple', learnedAt: AT }],
      lastTopicId: 'past-simple',
    });

    expect(parseProgress(raw, isKnown)).toEqual({
      version: 1,
      learned: [{ topicId: 'present-simple', learnedAt: AT }],
      lastTopicId: 'past-simple',
    });
  });

  test.each([
    ['not an array', { version: 1, learned: 'present-simple' }],
    ['an object', { version: 1, learned: { topicId: 'present-simple', learnedAt: AT } }],
    ['missing', { version: 1 }],
  ])('learned %s reads as no marks', (_, value) => {
    expect(parseProgress(saved(value), isKnown).learned).toEqual([]);
  });

  test('drops broken marks and keeps the good ones in order', () => {
    const raw = saved({
      version: 1,
      learned: [
        { topicId: 'past-simple', learnedAt: AT },
        { topicId: 'present-simple' },
        { topicId: 'present-simple', learnedAt: 42 },
        { topicId: 7, learnedAt: AT },
        null,
        'articles',
        { topicId: 'nope', learnedAt: AT },
        { topicId: 'present-perfect', learnedAt: AT },
        { topicId: 'articles', learnedAt: LATER },
      ],
    });

    expect(parseProgress(raw, isKnown).learned).toEqual([
      { topicId: 'past-simple', learnedAt: AT },
      { topicId: 'articles', learnedAt: LATER },
    ]);
  });

  test('a duplicate topicId keeps the first mark', () => {
    const raw = saved({
      version: 1,
      learned: [
        { topicId: 'present-simple', learnedAt: AT },
        { topicId: 'present-simple', learnedAt: LATER },
      ],
    });

    expect(parseProgress(raw, isKnown).learned).toEqual([
      { topicId: 'present-simple', learnedAt: AT },
    ]);
  });

  test('strips extra fields from a mark', () => {
    const raw = saved({
      version: 1,
      learned: [{ topicId: 'present-simple', learnedAt: AT, extra: true }],
    });

    expect(parseProgress(raw, isKnown).learned[0]).toEqual({
      topicId: 'present-simple',
      learnedAt: AT,
    });
  });

  test.each([
    ['unknown', 'nope'],
    ['not written', 'present-perfect'],
    ['not text', 3],
    ['null', null],
  ])('a lastTopicId that is %s is dropped, the marks stay', (_, lastTopicId) => {
    const progress = parseProgress(
      saved({ version: 1, learned: [{ topicId: 'articles', learnedAt: AT }], lastTopicId }),
      isKnown,
    );

    expect(progress).toEqual({ version: 1, learned: [{ topicId: 'articles', learnedAt: AT }] });
    expect('lastTopicId' in progress).toBe(false);
  });

  test('ids like __proto__ never get through a catalog backed check', () => {
    const raw = saved({
      version: 1,
      learned: [{ topicId: '__proto__', learnedAt: AT }],
      lastTopicId: 'constructor',
    });

    expect(parseProgress(raw, isKnown)).toEqual(emptyProgress);
  });
});

describe('serializeProgress (covers: AC-6, AC-7)', () => {
  test('writes the version 1 shape from the spec', () => {
    const progress: Progress = {
      version: 1,
      learned: [{ topicId: 'present-simple', learnedAt: AT }],
      lastTopicId: 'past-simple',
    };

    expect(serializeProgress(progress)).toBe(
      '{"version":1,"learned":[{"topicId":"present-simple","learnedAt":"2026-11-29T18:04:11.000Z"}],"lastTopicId":"past-simple"}',
    );
  });

  test('leaves lastTopicId out when there is none', () => {
    expect(serializeProgress(emptyProgress)).toBe('{"version":1,"learned":[]}');
  });

  test('round trips through parseProgress', () => {
    const progress = toggleLearned(recordOpened(emptyProgress, 'articles'), 'past-simple', AT);

    expect(parseProgress(serializeProgress(progress), isKnown)).toEqual(progress);
  });

  test('a parsed broken value saves without the broken parts', () => {
    const raw = saved({
      version: 1,
      learned: [{ topicId: 'nope', learnedAt: AT }, { topicId: 'articles' }],
      lastTopicId: 'present-perfect',
      junk: 1,
    });

    expect(serializeProgress(parseProgress(raw, isKnown))).toBe('{"version":1,"learned":[]}');
  });
});

describe('toggleLearned and isLearned (covers: AC-1)', () => {
  test('marks a lesson at the given time, appended at the end', () => {
    const once = toggleLearned(emptyProgress, 'articles', AT);
    const twice = toggleLearned(once, 'present-simple', LATER);

    expect(twice.learned).toEqual([
      { topicId: 'articles', learnedAt: AT },
      { topicId: 'present-simple', learnedAt: LATER },
    ]);
    expect(isLearned(twice, 'present-simple')).toBe(true);
    expect(isLearned(twice, 'past-simple')).toBe(false);
  });

  test('a second toggle removes the mark completely', () => {
    const marked = toggleLearned(emptyProgress, 'articles', AT);
    const unmarked = toggleLearned(marked, 'articles', LATER);

    expect(unmarked.learned).toEqual([]);
    expect(isLearned(unmarked, 'articles')).toBe(false);
  });

  test('marking again later saves the new date', () => {
    const again = toggleLearned(
      toggleLearned(toggleLearned(emptyProgress, 'articles', AT), 'articles', AT),
      'articles',
      LATER,
    );

    expect(again.learned).toEqual([{ topicId: 'articles', learnedAt: LATER }]);
  });

  test('never changes the input and keeps lastTopicId', () => {
    const before: Progress = { version: 1, learned: [], lastTopicId: 'past-simple' };
    const after = toggleLearned(before, 'articles', AT);

    expect(before.learned).toEqual([]);
    expect(after.lastTopicId).toBe('past-simple');
  });
});

describe('recordOpened (covers: AC-4)', () => {
  test('sets the last lesson and keeps the marks', () => {
    const marked = toggleLearned(emptyProgress, 'articles', AT);

    expect(recordOpened(marked, 'past-simple')).toEqual({
      version: 1,
      learned: [{ topicId: 'articles', learnedAt: AT }],
      lastTopicId: 'past-simple',
    });
  });

  test('returns the same object when the lesson is already the last one', () => {
    const opened = recordOpened(emptyProgress, 'past-simple');

    expect(recordOpened(opened, 'past-simple')).toBe(opened);
  });
});
