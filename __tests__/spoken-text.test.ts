import { joinLabel, withoutFinalPeriod } from '@/ui/spoken-text';

test.each([
  ['Kto, kogo, czyj i który.', 'Kto, kogo, czyj i który'],
  ['Za dużo, w sam raz i tak bardzo, że…', 'Za dużo, w sam raz i tak bardzo, że…'],
  ["Anna's car czy the door of the car?", "Anna's car czy the door of the car?"],
  ['A. B.', 'A. B'],
  ['', ''],
])('%s reads as %s (covers: spec 0009 AC-11)', (text, expected) => {
  expect(withoutFinalPeriod(text)).toBe(expected);
});

test('joinLabel leaves out the parts that do not apply (covers: spec 0009 AC-11)', () => {
  expect(joinLabel(['Zaimki', undefined, 'poziom A1'])).toBe('Zaimki, poziom A1');
  expect(joinLabel([undefined])).toBe('');
});
