import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet, Text, useColorScheme, useWindowDimensions } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Heading } from '@/ui/heading';
import { Icon } from '@/ui/icon';
import { IconTile } from '@/ui/icon-tile';
import { ListCard } from '@/ui/list-card';
import { ListRow } from '@/ui/list-row';
import { Screen } from '@/ui/screen';
import { SectionNumber } from '@/ui/section-number';
import {
  columnMinWidths,
  longestWordWidth,
  SCROLL_HINT,
  Table,
  tableNeedsScroll,
} from '@/ui/table';
import { TipCard } from '@/ui/tip-card';
import { TextLink } from '@/ui/text-link';
import { border, sizes, spacing, themes, typeScale } from '@/ui/theme';

jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
  __esModule: true,
  default: jest.fn(),
}));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockColorScheme = jest.mocked(useColorScheme);
const mockDimensions = jest.mocked(useWindowDimensions);

const setFontScale = (fontScale: number) =>
  mockDimensions.mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });

beforeEach(() => {
  mockColorScheme.mockReturnValue('light');
  setFontScale(1);
});

describe.each(['light', 'dark'] as const)('%s mode (covers: AC-5)', (mode) => {
  const { colors } = themes[mode];
  beforeEach(() => mockColorScheme.mockReturnValue(mode));

  test('Screen paints the page background', async () => {
    await render(
      <Screen>
        <Text>treść</Text>
      </Screen>,
    );
    expect(screen.root).toHaveStyle({ backgroundColor: colors.page });
  });

  test('Heading is a bold system heading in ink that stops growing at 1.5x (covers: AC-4)', async () => {
    await render(<Heading level={2}>Budowa</Heading>);
    const heading = screen.getByRole('heading', { name: 'Budowa' });
    expect(heading).toHaveStyle({ fontSize: 22, fontWeight: '700', color: colors.ink });
    expect(heading.props.maxFontSizeMultiplier).toBe(1.5);
  });

  test.each([
    [1, 34, '700'],
    [2, 22, '700'],
    [3, 17, '600'],
  ] as const)(
    'Heading level %s is %s points and capped at 1.5x (covers: AC-4, AC-5)',
    async (level, fontSize, fontWeight) => {
      await render(<Heading level={level}>Budowa</Heading>);
      const heading = screen.getByRole('heading', { name: 'Budowa' });
      expect(heading).toHaveStyle({ fontSize, fontWeight, color: colors.ink });
      expect(heading.props.maxFontSizeMultiplier).toBe(1.5);
    },
  );

  test('AppText variants use the system font and their colours', async () => {
    await render(
      <>
        <AppText>zwykły</AppText>
        <AppText variant="muted">wyciszony</AppText>
        <AppText variant="strong">mocny</AppText>
        <AppText variant="caption" tone="error">
          błąd
        </AppText>
      </>,
    );
    expect(screen.getByText('zwykły')).toHaveStyle({ fontSize: 17, color: colors.ink });
    expect(screen.getByText('zwykły').props.maxFontSizeMultiplier).toBeUndefined();
    expect(screen.getByText('wyciszony')).toHaveStyle({ color: colors.inkMuted });
    expect(screen.getByText('mocny')).toHaveStyle({ fontWeight: '600' });
    expect(screen.getByText('błąd')).toHaveStyle({ fontSize: 13, color: colors.error });
  });

  test('AppText sizes and colours follow the text style map (covers: AC-5, AC-23)', async () => {
    await render(
      <>
        <AppText variant="headline">tytuł</AppText>
        <AppText variant="subhead">podtytuł</AppText>
        <AppText variant="callout">komórka</AppText>
        <AppText variant="example">She works.</AppText>
      </>,
    );
    expect(screen.getByText('tytuł')).toHaveStyle({ fontSize: 17, fontWeight: '600' });
    expect(screen.getByText('tytuł').props.maxFontSizeMultiplier).toBe(1.5);
    expect(screen.getByText('podtytuł')).toHaveStyle({ fontSize: 15, color: colors.inkMuted });
    expect(screen.getByText('podtytuł').props.maxFontSizeMultiplier).toBeUndefined();
    expect(screen.getByText('komórka')).toHaveStyle({ fontSize: 16, color: colors.ink });
    expect(screen.getByText('She works.')).toHaveStyle({ fontSize: 17, fontWeight: '500' });
  });

  test('Card fills with card, accent with soft orange, and flush drops the padding', async () => {
    await render(
      <>
        <Card>
          <Text>zwykła</Text>
        </Card>
        <Card variant="accent">
          <Text>wyróżniona</Text>
        </Card>
        <Card flush>
          <Text>wiersze</Text>
        </Card>
      </>,
    );
    expect(screen.getByText('zwykła').parent).toHaveStyle({
      backgroundColor: colors.card,
      borderRadius: 20,
      boxShadow: mode === 'light' ? '0 2px 10px rgba(60, 40, 20, 0.06)' : undefined,
      padding: 16,
      gap: 12,
    });
    expect(screen.getByText('wyróżniona').parent).toHaveStyle({
      backgroundColor: colors.accentSoft,
    });
    expect(screen.getByText('wiersze').parent).toHaveStyle({ padding: 0 });
  });

  test('SectionNumber is plain orange text that stops growing with the titles (covers: AC-7)', async () => {
    await render(<SectionNumber value={3} />);
    const number = screen.getByText('3');
    expect(number).toHaveStyle({ color: colors.accentText, fontWeight: '600' });
    expect(number).not.toHaveStyle({ backgroundColor: colors.accent });
    expect(number.props.maxFontSizeMultiplier).toBe(1.5);
  });

  test('Chip always differs from the surface behind it', async () => {
    await render(
      <>
        <Chip surface="page" size="callout">
          podmiot
        </Chip>
        <Chip surface="card" size="caption">
          A1
        </Chip>
      </>,
    );
    expect(screen.getByText('podmiot')).toHaveStyle({ fontSize: 16 });
    expect(screen.getByText('podmiot').parent).toHaveStyle({ backgroundColor: colors.card });
    expect(screen.getByText('A1')).toHaveStyle({ fontSize: 13 });
    expect(screen.getByText('A1').parent).toHaveStyle({ backgroundColor: colors.fill });
  });

  test('IconTile is orange, or grey when muted', async () => {
    await render(
      <>
        <IconTile name="key" />
        <IconTile name="cube" variant="muted" />
      </>,
    );
    const [accent, muted] = screen.getAllByTestId('icon-tile');
    expect(accent).toHaveStyle({ backgroundColor: colors.accent, borderRadius: 8, width: 28 });
    expect(muted).toHaveStyle({ backgroundColor: colors.fill });
    // Decorative, so both symbols are hidden from screen readers.
    expect(screen.queryAllByTestId('icon')).toHaveLength(0);
    expect(
      screen
        .getAllByTestId('icon', { includeHiddenElements: true })
        .map(({ props }) => props.tintColor),
    ).toEqual([colors.onAccent, colors.inkMuted]);
  });

  test('TipCard is soft orange with an orange bulb', async () => {
    await render(
      <TipCard>
        <Text>rada</Text>
      </TipCard>,
    );
    expect(screen.getByTestId('tip-row').parent).toHaveStyle({
      backgroundColor: colors.accentSoft,
      borderRadius: 20,
    });
    expect(screen.getByRole('image', { name: 'Wskazówka' })).toHaveProp(
      'tintColor',
      colors.accentText,
    );
  });

  test('Icon takes its tint from the theme', async () => {
    await render(<Icon name="lightbulb.fill" color="accentText" />);
    expect(screen.getByTestId('icon', { includeHiddenElements: true })).toHaveProp(
      'tintColor',
      colors.accentText,
    );
  });
});

describe('Icon accessibility (covers: AC-5)', () => {
  test('is hidden from screen readers without a label', async () => {
    await render(<Icon name="star.fill" />);
    expect(screen.queryByTestId('icon')).toBeNull();
    expect(screen.getByTestId('icon', { includeHiddenElements: true })).toHaveProp(
      'name',
      'star.fill',
    );
  });

  test('is an image with a Polish label when given one', async () => {
    await render(<Icon name="star.fill" label="Gwiazdka" />);
    expect(screen.getByRole('image', { name: 'Gwiazdka' })).toBeOnTheScreen();
  });

  test('grows with text size up to 2x', async () => {
    setFontScale(3);
    await render(<Icon name="star.fill" size={20} />);
    expect(screen.getByTestId('icon', { includeHiddenElements: true })).toHaveProp('size', 40);
  });
});

test('an eyebrow heading draws capitals but keeps its own words for VoiceOver (covers: AC-15)', async () => {
  await render(
    <Heading level={2} look="eyebrow">
      Zacznij tutaj
    </Heading>,
  );
  const heading = screen.getByRole('heading', { name: 'Zacznij tutaj' });
  expect(heading).toHaveStyle({
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    color: themes.light.colors.accentText,
  });
  expect(heading.props.accessibilityLabel).toBe('Zacznij tutaj');
  expect(heading.props.maxFontSizeMultiplier).toBeUndefined();
});

describe('large text (covers: AC-4)', () => {
  test.each([1, 2, 3])(
    'a chip at font scale %s keeps one line corners when it wraps',
    async (scale) => {
      // Regression: a bare 999 radius turns a wrapped chip into an oval that cuts its text.
      setFontScale(scale);
      await render(
        <Chip surface="page" size="callout">
          czasownik
        </Chip>,
      );
      expect(screen.getByText('czasownik').parent).toHaveStyle({
        borderRadius: (typeScale.callout.lineHeight * scale + 2 * spacing.xs) / 2,
      });
    },
  );

  test('an icon tile stops growing at 2x', async () => {
    setFontScale(3);
    await render(<IconTile name="key" />);
    expect(screen.getByTestId('icon-tile')).toHaveStyle({ width: 2 * sizes.iconTile });
  });
});

describe('Table (covers: AC-4, AC-5)', () => {
  const header = ['Osoba', 'Twierdzenie', 'Przeczenie', 'Pytanie'];
  const rows = [
    ['I / you / we / they', 'I work', "I don't work", 'Do I work?'],
    ['he / she / it', 'She works', "She doesn't work", 'Does she work?'],
  ];

  const layout = (width: number) =>
    act(() =>
      fireEvent(screen.getByText('Czasownik'), 'layout', {
        nativeEvent: { layout: { width, height: 200, x: 0, y: 0 } },
      }),
    );

  test('fits its columns at the default text size', async () => {
    await render(<Table caption={<Text>Czasownik</Text>} header={header} rows={rows} />);
    await layout(390);
    expect(screen.queryByText(SCROLL_HINT)).toBeNull();
    expect(screen.queryByTestId('table-scroll')).toBeNull();
  });

  test('scrolls sideways with a hint at a huge text size on a narrow screen', async () => {
    setFontScale(3);
    await render(<Table caption={<Text>Czasownik</Text>} header={header} rows={rows} />);
    expect(screen.queryByText(SCROLL_HINT)).toBeNull();

    await layout(320);

    expect(screen.getByText(SCROLL_HINT)).toBeOnTheScreen();
    expect(screen.getByTestId('table-scroll')).toBeOnTheScreen();
  });

  test('has rounded corners, a fill header, hairline rows and its caption below (covers: AC-11)', async () => {
    await render(<Table caption="Czasownik" header={['a', 'b']} rows={[['x', 'y']]} />);
    const { colors } = themes.light;
    const headerRow = screen.getByText('a').parent?.parent;
    const row = screen.getByText('x').parent?.parent;
    expect(headerRow).toHaveStyle({ backgroundColor: colors.fill });
    expect(row).toHaveStyle({ borderTopWidth: border.hairline, borderTopColor: colors.divider });
    expect(row?.parent?.parent).toHaveStyle({ backgroundColor: colors.card, borderRadius: 14 });

    const all = screen.container.queryAll(() => true);
    expect(all.indexOf(screen.getByText('Czasownik'))).toBeGreaterThan(
      all.indexOf(screen.getByText('y')),
    );
  });

  test('splits columns with a hairline and has no line before the first (covers: AC-11)', async () => {
    await render(<Table rows={[['x', 'y']]} />);
    const [first, second] = [screen.getByText('x').parent, screen.getByText('y').parent];
    expect(first).not.toHaveStyle({ borderLeftWidth: border.hairline });
    expect(second).toHaveStyle({
      borderLeftWidth: border.hairline,
      borderLeftColor: themes.light.colors.divider,
    });
    // With no header the first row has no line above it either.
    expect(first?.parent).not.toHaveStyle({ borderTopWidth: border.hairline });
  });

  test('pads a short row with empty cells', async () => {
    await render(<Table header={['a', 'b', 'c']} rows={[['x']]} />);
    expect(screen.getByText('x')).toBeOnTheScreen();
  });

  test('estimates a word no narrower than SF Pro semibold draws it (16 pt)', () => {
    // Widths measured with the system font, semibold, 16 pt.
    const measured = { Twierdzenie: 90.5, Przeczenie: 82.2, Pytanie: 56.3, Osoba: 48.4 };
    Object.entries(measured).forEach(([word, width]) =>
      expect(longestWordWidth(word, 16)).toBeGreaterThanOrEqual(width - 0.5),
    );
    expect(longestWordWidth("I don't work", 16)).toBe(longestWordWidth("don't", 16));
    expect(longestWordWidth('', 16)).toBe(0);
  });

  test('every column is at least its longest word plus padding, never below the floor', () => {
    const widths = columnMinWidths([header, ...rows], 4, 1);
    expect(widths).toHaveLength(4);
    widths.forEach((width) => expect(width).toBeGreaterThanOrEqual(sizes.minColumn));
    expect(widths[1]).toBeGreaterThanOrEqual(longestWordWidth('Twierdzenie', 16) + 2 * spacing.sm);
    expect(columnMinWidths([['a']], 1, 2)).toEqual([sizes.minColumn * 2]);
  });

  test('the Present Simple table fits an iPhone at normal size and scrolls one step up', () => {
    // Regression: at 80 points per column "Twierdzenie" broke mid word on a 402 point iPhone.
    const iPhoneContent = 402 - 2 * spacing.lg;
    expect(tableNeedsScroll(columnMinWidths([header, ...rows], 4, 1), iPhoneContent)).toBe(false);
    expect(tableNeedsScroll(columnMinWidths([header, ...rows], 4, 1.24), iPhoneContent)).toBe(true);
  });

  test('six short columns still scroll at normal size (the floor)', () => {
    const six = [['I', 'you', 'he', 'she', 'we', 'they']];
    expect(tableNeedsScroll(columnMinWidths(six, 6, 1), 402 - 2 * spacing.lg)).toBe(true);
  });
});

describe('TextLink (spec 0004, covers: AC-6, AC-10)', () => {
  test('puts the link role on a view, so iOS reads it as a link, not static text', async () => {
    await render(<TextLink>Wróć do strony głównej</TextLink>);
    const link = screen.getByRole('link', { name: 'Wróć do strony głównej' });
    expect(link.type).toBe('View');
    expect(link).toHaveStyle({ minHeight: sizes.minTouch });
  });

  test('shows underlined accent text and calls onPress', async () => {
    const onPress = jest.fn();
    await render(<TextLink onPress={onPress}>Zobacz wzornik</TextLink>);
    expect(screen.getByText('Zobacz wzornik')).toHaveStyle({
      color: themes.light.colors.accentText,
      textDecorationLine: 'underline',
    });
    await fireEvent.press(screen.getByRole('link', { name: 'Zobacz wzornik' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

test('a scrolling Screen leaves the bottom to iOS, a fixed one pads it (spec 0011, covers: AC-7)', async () => {
  await render(<Screen>{null}</Screen>);
  expect(screen.root?.props.edges).toMatchObject({ top: 'additive', bottom: 'off' });

  await render(<Screen scroll={false}>{null}</Screen>);
  expect(screen.root?.props.edges).toMatchObject({ top: 'additive', bottom: 'additive' });
});

test.each(['light', 'dark'] as const)(
  '%s: ListCard splits its rows with hairlines, none above the first (spec 0011, covers: AC-5)',
  async (mode) => {
    mockColorScheme.mockReturnValue(mode);
    await render(
      <ListCard>
        {['a', 'b', 'c'].map((name) => (
          <ListRow key={name} title={name} accessibilityLabel={name} onPress={jest.fn()} />
        ))}
      </ListCard>,
    );

    const [first, ...rest] = screen.getAllByRole('link').map((row) => row.parent);
    expect(first).not.toHaveStyle({ borderTopWidth: border.hairline });
    rest.forEach((row) =>
      expect(row).toHaveStyle({
        borderTopWidth: border.hairline,
        borderTopColor: themes[mode].colors.divider,
      }),
    );
  },
);

test('ListRow gives the title the whole width at large text (spec 0011, covers: AC-18)', async () => {
  const chevronIsBesideTitle = async (fontScale: number) => {
    setFontScale(fontScale);
    const { unmount } = await render(
      <ListRow title="Continuous" accessibilityLabel="Continuous" onPress={jest.fn()} />,
    );
    const row = screen.getByText('Continuous').parent?.parent;
    const beside = StyleSheet.flatten(row?.props.style).flexDirection === 'row';
    expect(screen.getByTestId('icon', { includeHiddenElements: true })).toHaveProp(
      'name',
      'chevron.right',
    );
    await unmount();
    return beside;
  };

  expect(await chevronIsBesideTitle(sizes.rowStackFontScale - 0.1)).toBe(true);
  expect(await chevronIsBesideTitle(sizes.rowStackFontScale)).toBe(false);
});

test.each(['light', 'dark'] as const)(
  '%s: ListRow is one link: body title, small lines, learned check and chevron (spec 0011, covers: AC-13, AC-17, AC-18)',
  async (mode) => {
    mockColorScheme.mockReturnValue(mode);
    const { colors } = themes[mode];
    const onPress = jest.fn();
    await render(
      <ListRow
        title="Zaimki"
        lines={['A1']}
        learned
        accessibilityLabel="Zaimki, A1"
        onPress={onPress}
      />,
    );

    const row = screen.getByRole('link', { name: 'Zaimki, A1' });
    expect(row).toHaveStyle({ minHeight: sizes.minTouch });
    expect(screen.queryByRole('heading')).toBeNull();
    expect(screen.getByText('Zaimki')).toHaveStyle({ fontSize: 17, color: colors.ink });
    expect(screen.getByText('Zaimki').props.maxFontSizeMultiplier).toBeUndefined();
    expect(screen.getByText('A1')).toHaveStyle({ fontSize: 13, color: colors.inkMuted });
    expect(
      screen
        .getAllByTestId('icon', { includeHiddenElements: true })
        .map(({ props }) => [props.name, props.tintColor]),
    ).toEqual([
      ['checkmark.circle.fill', colors.success],
      ['chevron.right', colors.inkMuted],
    ]);
    await fireEvent.press(row);
    expect(onPress).toHaveBeenCalledTimes(1);
  },
);
