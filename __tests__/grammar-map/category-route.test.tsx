import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { useColorScheme } from 'react-native';

import RootLayout from '@/app/_layout';
import CategoryRoute from '@/app/category/[id]';
import HomeScreen from '@/app/index';
import LessonRoute from '@/app/lesson/[id]';
import { listCategories, listTopics } from '@/features/lessons';
import { themes } from '@/ui/theme';

// The category page under the real layout and the real catalog (spec 0009).

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const routes = {
  _layout: RootLayout,
  index: HomeScreen,
  'category/[id]': CategoryRoute,
  'lesson/[id]': LessonRoute,
};

const open = (path: string) => renderRouter(routes, { initialUrl: path });

const links = () =>
  screen.getAllByRole('link').map((node) => String(node.props.accessibilityLabel));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('a home card opens the page under a native header with no title (covers: AC-6)', async () => {
  await open('/');

  await fireEvent.press(screen.getByRole('link', { name: /^Wybór czasu i porównania/ }));

  expect(screen).toHavePathname('/category/tense-guide');
  const header = screen.container
    .queryAll((node) => node.type === 'RNSScreenStackHeaderConfig')
    .find((node) => node.props.hidden !== true);
  expect(header?.props).toMatchObject({
    title: '',
    backTitle: 'Wstecz',
    backgroundColor: themes.light.colors.paper,
  });
});

test('shows the title, summary, count and every topic in catalog order (covers: AC-6)', async () => {
  await open('/category/tense-guide');

  expect(screen.getByRole('heading', { name: 'Wybór czasu i porównania' })).toBeOnTheScreen();
  expect(screen.getByText('Który czas wybrać i czym różnią się podobne formy.')).toBeOnTheScreen();
  expect(screen.getByText('Nauczone: 0 z 4 gotowych lekcji')).toBeOnTheScreen();
  expect(links().map((label) => label.split(', ')[0])).toEqual([
    'Jak wybrać czas?',
    'Present Simple czy Continuous?',
    'will czy going to?',
    'Present Perfect czy Past Simple?',
  ]);

  await fireEvent.press(screen.getByRole('link', { name: /^will czy going to\?/ }));
  expect(screen).toHavePathname('/lesson/will-vs-going-to');
});

test.each(listCategories().map((category) => category.id))(
  '/category/%s lists all its topics (covers: AC-6)',
  async (id) => {
    await open(`/category/${id}`);

    expect(links()).toHaveLength(listTopics(id).length);
  },
);

test.each(['nope', 'comparisons', 'constructor', '__proto__'])(
  '/category/%s shows the not found page, which goes home (covers: AC-9)',
  async (id) => {
    await open(`/category/${id}`);

    expect(screen.getByRole('heading', { name: 'Nie znaleziono kategorii' })).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Wróć do strony głównej'));
    expect(screen).toHavePathname('/');
  },
);

test('a topic with no lesson yet opens its not written page (covers: AC-6, AC-7, AC-8, AC-11)', async () => {
  // Any unwritten topic will do, so this keeps working while lessons are added.
  const topic = listCategories()
    .flatMap((category) => listTopics(category.id))
    .find(({ isWritten }) => !isWritten);
  if (topic === undefined) return;
  await open(`/category/${topic.categoryId}`);

  const card = screen
    .getAllByRole('link')
    .find((node) => String(node.props.accessibilityLabel).startsWith(`${topic.title}, `));
  if (card === undefined) throw new Error(`no card for ${topic.id}`);
  expect(card.props.accessibilityLabel).toBe(
    `${topic.title}, ${topic.subtitle}, poziom ${topic.level}, lekcja jeszcze niegotowa, ${topic.summary.replace(/\.$/, '')}`,
  );

  await fireEvent.press(card);
  expect(screen).toHavePathname(`/lesson/${topic.id}`);
  expect(screen.getByText(`Poziom ${topic.level}`)).toBeOnTheScreen();
  expect(screen.getByText('Ta lekcja jeszcze nie powstała.')).toBeOnTheScreen();
});
