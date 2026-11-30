import { render, screen } from '@testing-library/react-native';

import HomeScreen from '@/app/index';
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

test('`Inne tematy` lists `Jak wybrać czas?` under `Wybór czasu`, before articles (covers: AC-7)', async () => {
  await render(<HomeScreen />);

  const headings = screen.getAllByRole('heading').map((node) => String(node.props.children));
  const from = headings.indexOf('Inne tematy');
  expect(headings.slice(from)).toEqual(
    expect.arrayContaining(['Inne tematy', 'Wybór czasu', 'Rzeczowniki i przedimki']),
  );
  expect(headings.indexOf('Wybór czasu')).toBeLessThan(headings.indexOf('Rzeczowniki i przedimki'));

  const links = screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel));
  const guide = links.findIndex((label) => label.startsWith('Jak wybrać czas?'));
  const articles = links.findIndex((label) => label.startsWith('Przedimki'));
  expect(guide).toBeGreaterThan(-1);
  expect(guide).toBeLessThan(articles);
  expect(links[guide]).not.toContain('niegotowa');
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

// Spec 0008: the comparisons join home with no home code change.

test('`Inne tematy` lists the three comparisons under `Porównania`, after the guide (covers: spec 0008 AC-2)', async () => {
  await render(<HomeScreen />);

  const headings = screen.getAllByRole('heading').map((node) => String(node.props.children));
  const categoryTitles = ['Wybór czasu', 'Porównania', 'Rzeczowniki i przedimki'];
  expect(headings.filter((title) => categoryTitles.includes(title))).toEqual(categoryTitles);

  const links = screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel));
  const at = (title: string) => links.findIndex((label) => label.startsWith(title));
  const order = [
    'Jak wybrać czas?',
    'Present Simple czy Continuous?',
    'Present Perfect czy Past Simple?',
    'will czy going to?',
    'Przedimki',
  ].map(at);
  order.forEach((index) => expect(index).toBeGreaterThan(-1));
  expect([...order].sort((x, y) => x - y)).toEqual(order);
  order.forEach((index) => expect(links[index]).not.toContain('niegotowa'));
});

test('the comparisons follow the guide in the written order (covers: spec 0008 AC-12)', () => {
  const order = writtenTopicOrder();
  const guide = order.indexOf('choosing-a-tense');
  expect(order.slice(guide, guide + 5)).toEqual([
    'choosing-a-tense',
    'present-simple-vs-continuous',
    'present-perfect-vs-past-simple',
    'will-vs-going-to',
    'articles',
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
