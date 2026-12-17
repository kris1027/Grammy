import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { useColorScheme } from 'react-native';

import RootLayout from '@/app/_layout';
import CategoryRoute from '@/app/category/[id]';
import HomeScreen from '@/app/index';
import LessonRoute from '@/app/lesson/[id]';
import { NOT_WRITTEN_TEXT } from '@/features/lessons/screens/lesson-screen';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

// Spec 0008 AC-13: the real content with the `will-vs-going-to` lesson missing. Its card
// shows as not written, and links to it open the not written page.
jest.mock('@/features/lessons/views/queries', () => {
  const { categories, topics } = jest.requireActual('@/features/lessons/content/catalog');
  const { lessonsById } = jest.requireActual('@/features/lessons/content/lessons');
  const { createQueries } = jest.requireActual('@/features/lessons/model/catalog-queries');
  const withoutPair3 = Object.fromEntries(
    Object.entries(lessonsById).filter(([id]) => id !== 'will-vs-going-to'),
  );
  return createQueries(categories, topics, withoutPair3);
});

const routes = {
  _layout: RootLayout,
  index: HomeScreen,
  'category/[id]': CategoryRoute,
  'lesson/[id]': LessonRoute,
};

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
});

afterEach(() => {
  // renderRouter switches fake timers on.
  jest.useRealTimers();
});

test('a missing comparison shows a not written card that opens the not written page (covers: AC-13)', async () => {
  await renderRouter(routes, { initialUrl: '/category/tense-guide' });

  const card = screen.getByRole('link', {
    name: 'will czy going to?, poziom A2, lekcja jeszcze niegotowa, Decyzja w chwili mówienia czy wcześniejszy plan',
  });
  await fireEvent.press(card);

  expect(screen).toHavePathname('/lesson/will-vs-going-to');
  expect(screen.getByText(NOT_WRITTEN_TEXT)).toBeOnTheScreen();
});

test('a link to a missing comparison opens the not written page (covers: AC-13)', async () => {
  await renderRouter(routes, { initialUrl: '/lesson/future-simple' });

  await fireEvent.press(screen.getAllByRole('link', { name: /^will czy going to\?/ })[0]!);

  expect(screen).toHavePathname('/lesson/will-vs-going-to');
  expect(screen.getByText(NOT_WRITTEN_TEXT)).toBeOnTheScreen();
});
