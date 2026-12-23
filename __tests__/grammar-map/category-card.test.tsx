import { fireEvent, render, screen } from '@testing-library/react-native';
import { useColorScheme, useWindowDimensions } from 'react-native';

import type { Level, TopicId, TopicStatus } from '@/features/lessons';
import { CategoryCard } from '@/features/grammar-map/views/category-card';
import { sizes, themes } from '@/ui/theme';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const setFontScale = (fontScale: number) =>
  jest
    .mocked(useWindowDimensions)
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

const category = {
  id: 'tense-guide',
  title: 'Wybór czasu',
  summary: 'Który czas wybrać.',
} as const;

const topic = (id: TopicId, level: Level, isWritten: boolean): TopicStatus<TopicId> => ({
  id,
  categoryId: category.id,
  title: id,
  summary: 'S',
  level,
  isWritten,
});

const show = (
  topics: readonly TopicStatus<TopicId>[],
  learned: readonly TopicId[] = [],
  onPress = jest.fn(),
) =>
  render(
    <CategoryCard
      category={category}
      topics={topics}
      isLearned={(id) => learned.includes(id)}
      onPress={onPress}
    />,
  );

const icons = () =>
  screen
    .getAllByTestId('icon', { includeHiddenElements: true })
    .map(({ props }) => [props.name, props.tintColor]);

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
  setFontScale(1);
});

test('shows the range, summary and count, and reads as one link (covers: AC-4, AC-11)', async () => {
  const onPress = jest.fn();
  await show(
    [
      topic('choosing-a-tense', 'A2', true),
      topic('will-vs-going-to', 'A2', true),
      topic('present-perfect-vs-past-simple', 'B1', false),
    ],
    ['choosing-a-tense'],
    onPress,
  );

  expect(screen.getByRole('heading', { name: 'Wybór czasu' })).toHaveStyle({
    color: themes.light.colors.ink,
  });
  expect(screen.getByText('A2 do B1')).toBeOnTheScreen();
  expect(screen.getByText('Który czas wybrać.')).toBeOnTheScreen();
  expect(screen.getByText('Nauczone: 1 z 2 gotowych lekcji')).toBeOnTheScreen();

  await fireEvent.press(
    screen.getByRole('link', {
      name: 'Wybór czasu, poziom A2 do B1, Nauczone: 1 z 2 gotowych lekcji, Który czas wybrać',
    }),
  );
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('one level and one lesson use the short range and the singular (covers: AC-4)', async () => {
  await show([topic('choosing-a-tense', 'A2', true)]);

  expect(screen.getByText('A2')).toBeOnTheScreen();
  expect(screen.getByText('Nauczone: 0 z 1 gotowej lekcji')).toBeOnTheScreen();
});

test.each(['light', 'dark'] as const)(
  'with nothing written it is muted in %s, and still opens (covers: AC-5, AC-11, AC-12)',
  async (mode) => {
    jest.mocked(useColorScheme).mockReturnValue(mode);
    const { inkMuted, onAccent } = themes[mode].colors;
    const onPress = jest.fn();
    await show([topic('choosing-a-tense', 'A2', false)], [], onPress);

    expect(screen.getByText('Lekcje jeszcze niegotowe')).toBeOnTheScreen();
    expect(screen.queryByText(/^Nauczone/)).toBeNull();
    expect(screen.getByRole('heading', { name: 'Wybór czasu' })).toHaveStyle({ color: inkMuted });
    expect(icons()).toEqual([
      ['arrow.left.arrow.right', inkMuted],
      ['chevron.right', inkMuted],
    ]);
    await fireEvent.press(
      screen.getByRole('link', {
        name: 'Wybór czasu, poziom A2, lekcje jeszcze niegotowe, Który czas wybrać',
      }),
    );
    expect(onPress).toHaveBeenCalledTimes(1);

    await show([topic('choosing-a-tense', 'A2', true)]);
    expect(icons()).toEqual([
      ['arrow.left.arrow.right', onAccent],
      ['chevron.right', inkMuted],
    ]);
  },
);

test.each([
  [1.4, false],
  [sizes.rowStackFontScale, true],
  [3.1, true],
])(
  'at font scale %s the icon tile is above the text: %s (spec 0010, covers: AC-16)',
  async (scale, stacked) => {
    setFontScale(scale);
    await show([topic('choosing-a-tense', 'A2', true)]);

    // Beside the text, the tile and the text column share one row.
    const tileRow = screen.getByTestId('icon-tile').parent;
    const title = screen.getByRole('heading', { name: 'Wybór czasu' });
    expect(tileRow).toHaveStyle({ flexDirection: 'row' });
    expect(tileRow?.queryAll((node) => node === title)).toHaveLength(stacked ? 0 : 1);
  },
);
