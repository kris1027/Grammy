import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';

import HomeScreen from '@/app/(start)/index';
import { NEXT_HEADING } from '@/features/home/home-copy';
import { startBlockFor, writtenTopicOrder } from '@/features/home/start-block';
import { getTenseGrid, TENSE_ASPECTS, TENSE_TIMES, type TopicId } from '@/features/lessons';

// Home with the real catalog, after the guide lesson joined it (spec 0007).

const TENSE_IDS = TENSE_TIMES.flatMap((time) =>
  TENSE_ASPECTS.flatMap((aspect) => {
    const id = getTenseGrid()[time][aspect]?.id;
    return id === undefined ? [] : [id];
  }),
);

test('the intro link opens the guide lesson (spec 0010, covers: AC-15)', async () => {
  const push = jest.spyOn(router, 'push').mockImplementation(() => {});
  await render(<HomeScreen />);

  const link = screen.getByRole('link', { name: 'Otwórz lekcję: Jak wybrać czas?' });
  expect(within(link).getByText('Jak to działa?')).toBeOnTheScreen();
  await fireEvent.press(link);

  expect(push).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'choosing-a-tense' },
  });
  push.mockRestore();
});

test('the guide follows the last tense in the written order (covers: AC-8)', () => {
  const order = writtenTopicOrder();
  expect(order.indexOf('choosing-a-tense')).toBe(order.indexOf('future-perfect-continuous') + 1);
  expect(order.indexOf('choosing-a-tense')).toBeLessThan(order.indexOf('articles'));
});

test('with every tense learned and the last tense open, next is the guide (covers: AC-8)', () => {
  const learned = new Set<TopicId>(TENSE_IDS);
  expect(
    startBlockFor({
      order: writtenTopicOrder(),
      lastTopicId: 'future-perfect-continuous',
      isLearned: (id) => learned.has(id),
    }),
  ).toEqual({ kind: 'next', id: 'choosing-a-tense' });
  expect(NEXT_HEADING).toBe('Następna lekcja');
});

test('the guide can be the `Kontynuuj` lesson (covers: AC-8)', () => {
  expect(
    startBlockFor({
      order: writtenTopicOrder(),
      lastTopicId: 'choosing-a-tense',
      isLearned: () => false,
    }),
  ).toEqual({ kind: 'continue', id: 'choosing-a-tense' });
});

test('the comparisons follow the guide in the written order (covers: spec 0008 AC-12, spec 0009 AC-10)', () => {
  const order = writtenTopicOrder();
  const guide = order.indexOf('choosing-a-tense');
  expect(order.slice(guide, guide + 5)).toEqual([
    'choosing-a-tense',
    'present-simple-vs-continuous',
    'will-vs-going-to',
    'present-perfect-vs-past-simple',
    'word-order',
  ]);
});

test('with the guide open and learned, next is the first comparison (covers: spec 0008 AC-12)', () => {
  const learned = new Set<TopicId>([...TENSE_IDS, 'choosing-a-tense']);
  expect(
    startBlockFor({
      order: writtenTopicOrder(),
      lastTopicId: 'choosing-a-tense',
      isLearned: (id) => learned.has(id),
    }),
  ).toEqual({ kind: 'next', id: 'present-simple-vs-continuous' });
});

test('a comparison can be the `Kontynuuj` lesson (covers: spec 0008 AC-12)', () => {
  expect(
    startBlockFor({
      order: writtenTopicOrder(),
      lastTopicId: 'will-vs-going-to',
      isLearned: () => false,
    }),
  ).toEqual({ kind: 'continue', id: 'will-vs-going-to' });
});
