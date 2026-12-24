import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { useColorScheme } from 'react-native';

import { listCategories, listTopics } from '@/features/lessons';
import { themes } from '@/ui/theme';

import { appRoutes } from '../../test-fixtures/app-routes';
import { currentTab, currentTabNode } from '../../test-fixtures/current-tab';

// The category page under the real layout and the real catalog (spec 0009).

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const open = (path: string) => renderRouter(appRoutes, { initialUrl: path });

const links = () =>
  currentTab()
    .getAllByRole('link')
    .map((node) => String(node.props.accessibilityLabel));

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('a topics row opens the page under a native header with no title (covers: AC-6)', async () => {
  await open('/topics');

  await fireEvent.press(currentTab().getByRole('link', { name: /^Wybór czasu i porównania/ }));

  expect(screen).toHavePathname('/category/tense-guide');
  const header = currentTabNode()
    .queryAll((node) => node.type === 'RNSScreenStackHeaderConfig')
    .find((node) => node.props.hidden !== true);
  expect(header?.props).toMatchObject({
    title: '',
    backTitle: 'Wstecz',
    backgroundColor: themes.light.colors.page,
  });
});

test('shows the title, summary, count and every topic in catalog order (covers: AC-6)', async () => {
  await open('/category/tense-guide');

  expect(currentTab().getByRole('heading', { name: 'Wybór czasu i porównania' })).toBeOnTheScreen();
  expect(
    currentTab().getByText('Który czas wybrać i czym różnią się podobne formy.'),
  ).toBeOnTheScreen();
  expect(currentTab().getByText('Nauczone: 0 z 4 gotowych lekcji')).toBeOnTheScreen();
  expect(links().map((label) => label.split(', ')[0])).toEqual([
    'Jak wybrać czas?',
    'Present Simple czy Continuous?',
    'will czy going to?',
    'Present Perfect czy Past Simple?',
  ]);

  await fireEvent.press(currentTab().getByRole('link', { name: /^will czy going to\?/ }));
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

    expect(
      currentTab().getByRole('heading', { name: 'Nie znaleziono kategorii' }),
    ).toBeOnTheScreen();

    await fireEvent.press(currentTab().getByText('Wróć do strony głównej'));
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

  const card = currentTab()
    .getAllByRole('link')
    .find((node) => String(node.props.accessibilityLabel).startsWith(`${topic.title}, `));
  if (card === undefined) throw new Error(`no card for ${topic.id}`);
  expect(card.props.accessibilityLabel).toBe(
    `${topic.title}, ${topic.subtitle}, poziom ${topic.level}, lekcja jeszcze niegotowa, ${topic.summary.replace(/\.$/, '')}`,
  );

  await fireEvent.press(card);
  expect(screen).toHavePathname(`/lesson/${topic.id}`);
  expect(currentTab().getByText(`Poziom ${topic.level}`)).toBeOnTheScreen();
  expect(currentTab().getByText('Ta lekcja jeszcze nie powstała.')).toBeOnTheScreen();
});
