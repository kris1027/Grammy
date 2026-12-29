import { minutesLeftLine, streakLabel, streakText } from '@/features/home/home-copy';

// Polish number forms on the start page (spec 0012).

test('every number of minutes left takes the right Polish form (covers: AC-5)', () => {
  const wordFor = (left: number) =>
    /^Jeszcze \d+ (\S+) nauki w aplikacji$/.exec(minutesLeftLine(left))?.[1];
  const words = Array.from({ length: 15 }, (_, index) => wordFor(index + 1));

  expect(words).toEqual([
    'minuta',
    ...Array.from({ length: 3 }, () => 'minuty'),
    ...Array.from({ length: 11 }, () => 'minut'),
  ]);
});

test.each([
  [0, '0 dni'],
  [1, '1 dzień'],
  [2, '2 dni'],
  [21, '21 dni'],
  [100, '100 dni'],
])('a streak of %s reads %s (covers: AC-6)', (days, text) => {
  expect(streakText(days)).toBe(text);
});

test('the spoken streak says whether today counts yet (covers: AC-19)', () => {
  expect(streakLabel(1, true)).toBe('Seria: 1 dzień. Dzisiejszy cel osiągnięty.');
  expect(streakLabel(5, false)).toBe('Seria: 5 dni. Dzisiejszy cel jeszcze przed tobą.');
});
