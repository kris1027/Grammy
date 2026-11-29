import { getTenseGrid, TENSE_ASPECTS, TENSE_TIMES } from '@/features/lessons';
import { pickTense } from '@/features/tense-picker/pick-tense';

// spec 0007

const PAIRS = TENSE_TIMES.flatMap((time) => TENSE_ASPECTS.map((aspect) => ({ time, aspect })));

test.each(PAIRS)(
  'the pair $time + $aspect gives the tense in that grid slot (covers: AC-3)',
  ({ time, aspect }) => {
    const result = pickTense(getTenseGrid(), { time, aspect });
    expect(result.kind).toBe('ok');
    if (result.kind !== 'ok') return;
    expect(result.topic.tense).toEqual({ time, aspect });
  },
);

test('all 12 pairs give 12 different tenses (covers: AC-3)', () => {
  const ids = PAIRS.map((answers) => {
    const result = pickTense(getTenseGrid(), answers);
    return result.kind === 'ok' ? result.topic.id : undefined;
  });
  expect(new Set(ids).size).toBe(12);
});

test.each([{}, { time: 'past' }, { aspect: 'perfect' }] as const)(
  'the answers %j are incomplete (covers: AC-4)',
  (answers) => {
    expect(pickTense(getTenseGrid(), answers)).toEqual({ kind: 'incomplete' });
  },
);

test('an empty grid slot gives empty, never a throw (covers: AC-10)', () => {
  const grid = getTenseGrid();
  const holed = { ...grid, past: { ...grid.past, perfect: undefined } };
  expect(pickTense(holed, { time: 'past', aspect: 'perfect' })).toEqual({ kind: 'empty' });
});
