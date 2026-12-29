import { pickedOption, questionFeedback } from '@/features/home/question-feedback';
import type { QuickQuestion } from '@/features/lessons';

// The line under the quick questions takes the first rule that fits (spec 0012, Questions).

const question = (id: string): QuickQuestion => ({
  id,
  before: 'I',
  after: 'yesterday.',
  options: ['go', 'went', 'gone'],
  answer: 'went',
  hint: `Podpowiedź ${id}.`,
});
const questions = [question('a'), question('b'), question('c')];
const line = (picks: Record<string, string>, lastId?: string) =>
  questionFeedback({ questions, picks, lastId });

describe('questionFeedback (covers: AC-10)', () => {
  test('all three right beats every other rule, also with a last answer', () => {
    const picks = { a: 'went', b: 'went', c: 'went' };
    expect(line(picks, 'c')).toBe('Brawo! Wszystkie odpowiedzi poprawne.');
    expect(line(picks)).toBe('Brawo! Wszystkie odpowiedzi poprawne.');
  });

  test('a wrong answer just now shows the hint of that question', () => {
    expect(line({ a: 'went', b: 'go' }, 'b')).toBe('Podpowiedź b.');
  });

  test('a right answer just now shows the score, also with an older wrong one', () => {
    expect(line({ a: 'go', b: 'went' }, 'b')).toBe('Świetnie! Wynik: 1 z 3.');
  });

  test('after a restart, saved answers show only the score, even when all are wrong', () => {
    expect(line({ a: 'go' })).toBe('Wynik: 0 z 3.');
    expect(line({ a: 'went', b: 'go' })).toBe('Wynik: 1 z 3.');
  });

  test('with no answer it asks you to choose', () => {
    expect(line({})).toBe('Wybierz poprawną formę.');
  });

  test('a last answer from questions that are gone does not count', () => {
    expect(line({}, 'yesterday-1')).toBe('Wybierz poprawną formę.');
  });
});

test('a saved pick that is no longer an option reads as not answered (covers: AC-17)', () => {
  expect(pickedOption(question('a'), { a: 'was going' })).toBeUndefined();
  expect(pickedOption(question('a'), { a: 'go' })).toBe('go');
  expect(line({ a: 'was going' })).toBe('Wybierz poprawną formę.');
});
