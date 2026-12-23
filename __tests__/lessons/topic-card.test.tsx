import { fireEvent, render, screen } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';

import { getTopic, TopicCard, type TopicCardProps, type TopicId } from '@/features/lessons';
import { sizes, themes } from '@/ui/theme';

// All 12 tenses are written now; this file tests unwritten tenses, so it keeps the
// starter lesson set (feature 7).
jest.mock('@/features/lessons/views/queries', () =>
  jest.requireActual('../../test-fixtures/starter-lessons'),
);

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const { colors } = themes.light;

beforeEach(() => {
  jest.mocked(useColorScheme).mockReturnValue('light');
});

test('a written topic: title, subtitle, grey chevron and one link (spec 0004, covers: AC-1, AC-2)', async () => {
  const onPress = jest.fn();
  await render(<TopicCard topicId="present-simple" variant="plain" onPress={onPress} />);

  const card = screen.getByRole('link', { name: 'Present Simple, czas teraźniejszy prosty' });
  expect(screen.queryByText('Lekcja jeszcze niegotowa')).toBeNull();
  const icon = screen.getByTestId('icon', { includeHiddenElements: true });
  expect(icon.props).toMatchObject({ name: 'chevron.right', tintColor: colors.inkMuted });

  await fireEvent.press(card);
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('the summary shows only when asked (spec 0004, covers: AC-1)', async () => {
  const summary = getTopic('present-simple')?.summary ?? '';
  expect(summary).not.toBe('');

  await render(
    <TopicCard topicId="present-simple" variant="accent" showSummary onPress={jest.fn()} />,
  );
  expect(screen.getByText(summary)).toBeOnTheScreen();

  await render(<TopicCard topicId="present-simple" variant="accent" onPress={jest.fn()} />);
  expect(screen.queryByText(summary)).toBeNull();
});

test('an unwritten topic is muted and says so in words (spec 0004, covers: AC-5)', async () => {
  await render(<TopicCard topicId="past-continuous" variant="plain" onPress={jest.fn()} />);

  expect(
    screen.getByRole('link', {
      name: 'Past Continuous, czas przeszły ciągły, lekcja jeszcze niegotowa',
    }),
  ).toBeOnTheScreen();
  expect(screen.getByText('Lekcja jeszcze niegotowa')).toBeOnTheScreen();
  expect(screen.getByText('Past Continuous')).toHaveStyle({ color: colors.inkMuted });
  expect(screen.getByTestId('icon', { includeHiddenElements: true }).props.tintColor).toBe(
    colors.inkMuted,
  );
});

test('an id that is not in the catalog renders nothing (spec 0004)', async () => {
  await render(<TopicCard topicId={'nie-ma' as TopicId} variant="plain" onPress={jest.fn()} />);

  expect(screen.toJSON()).toBeNull();
});

test('the tile layout has no chevron and fills its cell (spec 0005, covers: AC-5)', async () => {
  await render(
    <TopicCard topicId="present-simple" variant="plain" layout="tile" onPress={jest.fn()} />,
  );

  const card = screen.getByRole('link', { name: 'Present Simple, czas teraźniejszy prosty' });
  expect(card).toHaveStyle({ flexGrow: 1 });
  expect(screen.queryByTestId('icon', { includeHiddenElements: true })).toBeNull();
});

test('a tile cannot take an eyebrow: `pnpm typecheck` fails if the types allow it', () => {
  // @ts-expect-error `eyebrow` belongs to the row layout only.
  const props: TopicCardProps = {
    topicId: 'past-simple',
    variant: 'plain',
    layout: 'tile',
    eyebrow: 'Kontynuuj',
    onPress: jest.fn(),
  };
  expect(props.layout).toBe('tile');
});

describe('eyebrow (spec 0010, covers: AC-15)', () => {
  const show = (onPress = jest.fn()) =>
    render(
      <TopicCard
        topicId="past-simple"
        variant="accent"
        eyebrow="Kontynuuj"
        accessibilityLabel="Kontynuuj lekcję: Past Simple"
        learned
        onPress={onPress}
      />,
    );

  test('is a heading of its own beside the link, on one soft orange card', async () => {
    await show();

    const heading = screen.getByRole('heading', { name: 'Kontynuuj' });
    const link = screen.getByRole('link', { name: 'Kontynuuj lekcję: Past Simple, nauczone' });
    expect(link).not.toContainElement(heading);
    expect(heading.parent).toHaveStyle({ backgroundColor: colors.accentSoft });
    expect(heading.parent).toContainElement(link);
    expect(screen.getByTestId('learned-mark')).toBeOnTheScreen();
  });

  test('a tap on the title or the eyebrow, and a VoiceOver tap, open the topic', async () => {
    const onPress = jest.fn();
    await show(onPress);

    await fireEvent.press(screen.getByText('Past Simple'));
    await fireEvent.press(screen.getByText('Kontynuuj'));
    await fireEvent(screen.getByRole('link'), 'accessibilityTap');
    expect(onPress).toHaveBeenCalledTimes(3);
  });
});

describe('learned mark (spec 0006)', () => {
  test('adds the small green check, no caption, and ", nauczone" to the built label (covers: AC-2)', async () => {
    await render(<TopicCard topicId="past-simple" variant="plain" learned onPress={jest.fn()} />);

    expect(
      screen.getByRole('link', { name: 'Past Simple, czas przeszły prosty, nauczone' }),
    ).toBeOnTheScreen();
    expect(screen.queryByText('Nauczone')).toBeNull();
    const check = screen
      .getAllByTestId('icon', { includeHiddenElements: true })
      .find((node) => node.props.name === 'checkmark.circle.fill');
    // Jest's default font scale is 2.
    expect(check?.props).toMatchObject({ tintColor: colors.success, size: 2 * sizes.check });
    // The check is decorative: the label carries the meaning (AC-10).
    expect(screen.queryAllByTestId('icon')).toHaveLength(0);
  });

  test('appends to a custom label too (covers: AC-2, AC-5)', async () => {
    await render(
      <TopicCard
        topicId="past-simple"
        variant="accent"
        learned
        accessibilityLabel="Kontynuuj lekcję: Past Simple"
        onPress={jest.fn()}
      />,
    );

    expect(
      screen.getByRole('link', { name: 'Kontynuuj lekcję: Past Simple, nauczone' }),
    ).toBeOnTheScreen();
  });

  test.each(['row', 'tile'] as const)(
    'a %s card that is not learned looks and reads as before (covers: AC-2)',
    async (layout) => {
      await render(
        <TopicCard topicId="past-simple" variant="plain" layout={layout} onPress={jest.fn()} />,
      );

      expect(
        screen.getByRole('link', { name: 'Past Simple, czas przeszły prosty' }),
      ).toBeOnTheScreen();
      expect(screen.queryByTestId('learned-mark')).toBeNull();
      expect(screen.queryByText('Nauczone')).toBeNull();
    },
  );

  test('a learned tile keeps the check in the title row, at its top right (spec 0010, covers: AC-15)', async () => {
    await render(
      <TopicCard topicId="past-simple" variant="plain" layout="tile" learned onPress={jest.fn()} />,
    );

    const mark = screen.getByTestId('learned-mark');
    const row = mark.parent;
    expect(row).toHaveStyle({ flexDirection: 'row', alignItems: 'flex-start' });
    expect(row?.children.at(-1)).toBe(mark);
    expect(row).toContainElement(screen.getByText('Past Simple'));
  });
});

describe('level (spec 0009)', () => {
  test('showLevel adds a bare level chip and reads the level and summary (covers: AC-7, AC-11)', async () => {
    await render(
      <TopicCard
        topicId="articles"
        variant="plain"
        showSummary
        showLevel
        learned
        onPress={jest.fn()}
      />,
    );

    expect(screen.getByText('A1')).toBeOnTheScreen();
    expect(
      screen.getByRole('link', {
        name: 'a, an, the, przedimki, poziom A1, Kiedy mówimy a, an albo the, a kiedy nie używamy przedimka wcale, nauczone',
      }),
    ).toBeOnTheScreen();
  });

  test('a tense has no chip and no level in its label (covers: AC-7, AC-11)', async () => {
    await render(
      <TopicCard
        topicId="past-continuous"
        variant="plain"
        showSummary
        showLevel
        onPress={jest.fn()}
      />,
    );

    expect(screen.queryByText(/^[ABC][12]$/)).toBeNull();
    expect(
      screen.getByRole('link', {
        name: 'Past Continuous, czas przeszły ciągły, lekcja jeszcze niegotowa, Czynność, która była w trakcie w danym momencie w przeszłości',
      }),
    ).toBeOnTheScreen();
  });

  test('without showLevel a card shows and reads as before, even with its summary (covers: AC-7)', async () => {
    await render(<TopicCard topicId="articles" variant="plain" showSummary onPress={jest.fn()} />);

    expect(screen.queryByText('A1')).toBeNull();
    expect(screen.getByRole('link', { name: 'a, an, the, przedimki' })).toBeOnTheScreen();
  });
});
