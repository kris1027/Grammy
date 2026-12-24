import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useColorScheme, useWindowDimensions } from 'react-native';

import TopicsRoute from '@/app/(topics)/topics';
import { listCategories, listTopicGroups } from '@/features/lessons';
import { sizes, themes } from '@/ui/theme';

// The first page of the `Tematy` tab, on the real catalog (spec 0011, AC-5).

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  router: { push: jest.fn() },
}));
jest.mock('@/features/lessons', () => {
  const actual = jest.requireActual('@/features/lessons');
  return { ...actual, listTopicGroups: jest.fn(actual.listTopicGroups) };
});

const actual = jest.requireActual<typeof import('@/features/lessons')>('@/features/lessons');

const setFontScale = (fontScale: number) =>
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

const row = (name: RegExp) => screen.getByRole('link', { name });
const icons = (node: ReturnType<typeof row>) =>
  within(node)
    .getAllByTestId('icon', { includeHiddenElements: true })
    .map(({ props }) => [props.name, props.tintColor]);

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  jest.mocked(listTopicGroups).mockImplementation(actual.listTopicGroups);
  setFontScale(1);
});

test('lists the 15 categories outside the tenses, in catalog order (covers: AC-5)', async () => {
  await render(<TopicsRoute />);

  expect(screen.getAllByRole('heading').map(({ props }) => props.children)).toEqual(['Tematy']);
  const expected = listCategories().filter(({ id }) => id !== 'tenses');
  expect(expected).toHaveLength(15);
  expect(screen.getAllByRole('link').map((node) => node.props.accessibilityLabel)).toEqual(
    expected.map(({ id, title }) => {
      const count = actual.listTopics(id).length;
      return `${title}, Nauczone: 0 z ${count} gotowych lekcji`;
    }),
  );
});

test('a row shows its icon, name, count and chevron, and no summary or level (covers: AC-5)', async () => {
  await render(<TopicsRoute />);

  const { colors } = themes.light;
  const pronouns = row(/^Zaimki/);
  expect(within(pronouns).getByText('Zaimki')).toHaveStyle({ color: colors.ink, fontSize: 17 });
  expect(within(pronouns).getByText('Nauczone: 0 z 4 gotowych lekcji')).toBeOnTheScreen();
  expect(icons(pronouns)).toEqual([
    ['person.2', colors.onAccent],
    ['chevron.right', colors.inkMuted],
  ]);
  expect(pronouns).toHaveStyle({ minHeight: sizes.minTouch });
  expect(screen.queryByText('Kto, kogo, czyj i który.')).toBeNull();
  expect(screen.queryByText(/A1/)).toBeNull();
});

test('a row opens its category (covers: AC-5)', async () => {
  await render(<TopicsRoute />);

  await fireEvent.press(row(/^Zaimki/));
  expect(router.push).toHaveBeenCalledWith({
    pathname: '/category/[id]',
    params: { id: 'pronouns' },
  });
});

test.each(['light', 'dark'] as const)(
  'a category with no written lesson is muted and says so in %s (covers: AC-5, AC-17)',
  async (mode) => {
    jest.mocked(useColorScheme).mockReturnValue(mode);
    jest.mocked(listTopicGroups).mockImplementation(() =>
      actual.listTopicGroups().map(({ category, topics }) => ({
        category,
        topics: topics.map((topic) => ({ ...topic, isWritten: category.id !== 'pronouns' })),
      })),
    );
    await render(<TopicsRoute />);

    const { inkMuted } = themes[mode].colors;
    const pronouns = row(/^Zaimki, lekcje jeszcze niegotowe$/);
    expect(within(pronouns).getByText('Zaimki')).toHaveStyle({ color: inkMuted });
    expect(within(pronouns).getByText('Lekcje jeszcze niegotowe')).toBeOnTheScreen();
    expect(icons(pronouns)).toEqual([
      ['person.2', inkMuted],
      ['chevron.right', inkMuted],
    ]);
  },
);

test.each([
  [1.4, false],
  [sizes.rowStackFontScale, true],
  [3.1, true],
])('at font scale %s the icon sits above the text: %s (covers: AC-18)', async (scale, stacked) => {
  setFontScale(scale);
  await render(<TopicsRoute />);

  const tileRow = within(row(/^Zaimki/)).getByTestId('icon-tile').parent;
  const title = within(row(/^Zaimki/)).getByText('Zaimki');
  expect(tileRow?.queryAll((node) => node === title)).toHaveLength(stacked ? 0 : 1);
});
