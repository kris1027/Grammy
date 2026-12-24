import { spokenLevel, topicLabel } from '@/features/lessons';

// What VoiceOver says for a lesson, on cards and search rows (specs 0006, 0009 and 0011).

test('reads the title, facts, written state, summary, then learned', () => {
  expect(
    topicLabel({
      title: 'Zaimki',
      facts: [undefined, spokenLevel('A1')],
      isWritten: false,
      summary: 'Kto i kogo.',
      learned: true,
    }),
  ).toBe('Zaimki, poziom A1, lekcja jeszcze niegotowa, Kto i kogo, nauczone');
});

test('leaves out what does not apply', () => {
  expect(topicLabel({ title: 'Zaimki', isWritten: true, learned: false })).toBe('Zaimki');
});
