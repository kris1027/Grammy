import { withoutFinalPeriod } from '@/ui/spoken-text';

test.each([
  ['Kto, kogo, czyj i który.', 'Kto, kogo, czyj i który'],
  ['Za dużo, w sam raz i tak bardzo, że…', 'Za dużo, w sam raz i tak bardzo, że…'],
  ["Anna's car czy the door of the car?", "Anna's car czy the door of the car?"],
  ['A. B.', 'A. B'],
  ['', ''],
])('%s reads as %s (covers: spec 0009 AC-11)', (text, expected) => {
  expect(withoutFinalPeriod(text)).toBe(expected);
});
