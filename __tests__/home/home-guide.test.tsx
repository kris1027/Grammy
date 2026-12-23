import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';

import HomeScreen from '@/app/index';
import { NEXT_HEADING } from '@/features/home/home-copy';
import { startBlockFor, writtenTopicOrder } from '@/features/home/start-block';
import {
  getTenseGrid,
  listCategories,
  listTopics,
  TENSE_ASPECTS,
  TENSE_TIMES,
  type TopicId,
} from '@/features/lessons';
import { spacing } from '@/ui/theme';

// Home with the real catalog, after the guide lesson joined it (spec 0007).

const TENSE_IDS = TENSE_TIMES.flatMap((time) =>
  TENSE_ASPECTS.flatMap((aspect) => {
    const id = getTenseGrid()[time][aspect]?.id;
    return id === undefined ? [] : [id];
  }),
);

const linkLabels = () =>
  screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel));

test('`Inne tematy` shows one card per category except the tenses, and no topic cards (covers: spec 0009 AC-3)', async () => {
  await render(<HomeScreen />);

  const headings = screen.getAllByRole('heading').map((node) => String(node.props.children));
  const expected = listCategories().filter((category) => category.id !== 'tenses');
  expect(headings.slice(headings.indexOf('Inne tematy'))).toEqual([
    'Inne tematy',
    ...expected.map((category) => category.title),
  ]);

  expect(expected).toHaveLength(15);

  const cards = linkLabels().slice(-expected.length);
  cards.forEach((label, i) => expect(label.startsWith(`${expected[i]?.title}, `)).toBe(true));
  // The start card, the intro link, the guide card and the 12 tiles.
  expect(linkLabels()).toHaveLength(15 + expected.length);
});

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

test('both home section titles sit `md` above their first block (spec 0010, covers: AC-23)', async () => {
  await render(<HomeScreen />);

  const topics = screen.getByRole('heading', { name: 'Inne tematy' });
  expect(topics.parent).toHaveStyle({ gap: spacing.md });
  // The map title shares a small block with its count line.
  const map = screen.getByRole('heading', { name: 'Mapa czasów' });
  expect(map.parent?.parent).toHaveStyle({ gap: spacing.md });
});

test('a category with no written lesson is grey and says so (covers: spec 0009 AC-5)', async () => {
  await render(<HomeScreen />);

  const waiting = listCategories().filter(
    ({ id }) => id !== 'tenses' && !listTopics(id).some((topic) => topic.isWritten),
  );
  expect(screen.queryAllByText('Lekcje jeszcze niegotowe')).toHaveLength(waiting.length);
});

test('the count line still counts only the 12 tenses (covers: AC-8)', async () => {
  await render(<HomeScreen />);

  expect(screen.getByText('Nauczone: 0 z 12 gotowych lekcji')).toBeOnTheScreen();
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
