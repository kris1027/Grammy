import { render, screen, within } from '@testing-library/react-native';

import { listTopics } from '@/features/lessons';
import { LessonRow } from '@/features/search/views/lesson-row';
import { themes } from '@/ui/theme';

// A lesson that is not written yet (spec 0011, *Key invariants*).

test('is still listed, muted, and says so on screen and to VoiceOver', async () => {
  const [topic] = listTopics('pronouns');
  if (topic === undefined) throw new Error('no topic');
  await render(
    <LessonRow
      topic={{ ...topic, isWritten: false }}
      learned={false}
      facts={[{ line: 'Zaimki · A1', spoken: 'Zaimki, poziom A1' }]}
    />,
  );

  const row = screen.getByRole('link', {
    name: `${topic.title}, Zaimki, poziom A1, lekcja jeszcze niegotowa`,
  });
  expect(within(row).getByText(topic.title)).toHaveStyle({ color: themes.light.colors.inkMuted });
  expect(
    within(row)
      .getAllByText(/Zaimki · A1|Lekcja jeszcze niegotowa/)
      .map(({ props }) => props.children),
  ).toEqual(['Zaimki · A1', 'Lekcja jeszcze niegotowa']);
});
