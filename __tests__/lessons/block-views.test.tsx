import { fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet, useColorScheme } from 'react-native';

import { BlockView, InlineText, plainText, SectionView, type Block } from '@/features/lessons';
import { border, sizes, themes } from '@/ui/theme';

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

describe('InlineText (covers: AC-6)', () => {
  test('bold is semibold ink and highlight is semibold orange with no background', async () => {
    await render(<InlineText text="Dodaj **końcówkę** ==-s== tutaj." />);
    expect(screen.getByText('końcówkę')).toHaveStyle({ fontWeight: '600', color: colors.ink });
    expect(screen.getByText('-s')).toHaveStyle({ fontWeight: '600', color: colors.accentText });
    expect(StyleSheet.flatten(screen.getByText('-s').props.style)).not.toHaveProperty(
      'backgroundColor',
    );
  });

  test('a link to a written lesson is underlined burnt orange and opens the topic', async () => {
    const onOpenTopic = jest.fn();
    await render(<InlineText text="Zobacz [[present-simple]]." onOpenTopic={onOpenTopic} />);

    const link = screen.getByRole('link', { name: 'Present Simple' });
    expect(link).toHaveStyle({ color: colors.accentText, textDecorationLine: 'underline' });

    await fireEvent.press(link);
    expect(onOpenTopic).toHaveBeenCalledWith('present-simple');
  });

  test('a link to an unwritten topic is muted but still a pressable link', async () => {
    const onOpenTopic = jest.fn();
    await render(
      <InlineText text="Użyj [[present-perfect|tego czasu]]." onOpenTopic={onOpenTopic} />,
    );

    const link = screen.getByRole('link', { name: 'tego czasu' });
    expect(link).toHaveStyle({ color: colors.inkMuted, textDecorationLine: 'underline' });
    await fireEvent.press(link);
    expect(onOpenTopic).toHaveBeenCalledWith('present-perfect');
  });

  test('without onOpenTopic a link is styled but not pressable', async () => {
    await render(<InlineText text="[[present-simple]]" />);
    expect(screen.getByRole('link', { name: 'Present Simple' }).props.onPress).toBeUndefined();
  });

  test('malformed markup and Polish letters render as plain text without a throw', async () => {
    await render(<InlineText text="Zażółć **gęślą jaźń" />);
    expect(screen.getByText('Zażółć **gęślą jaźń')).toBeOnTheScreen();
  });
});

describe('plainText (covers: AC-7)', () => {
  test('drops markup and turns links into their labels', () => {
    expect(
      plainText('Jeśli **teraz**, ==tak==, użyj [[present-continuous]] lub [[articles|a/an]].'),
    ).toBe('Jeśli teraz, tak, użyj Present Continuous lub a/an.');
  });
});

describe('BlockView (covers: AC-6, AC-7)', () => {
  test('text block', async () => {
    await render(<BlockView block={{ type: 'text', text: 'Zwykły tekst.' }} />);
    expect(screen.getByText('Zwykły tekst.')).toHaveStyle({ fontSize: 17, color: colors.ink });
  });

  test('table block shows caption, header and cells', async () => {
    await render(
      <BlockView
        block={{
          type: 'table',
          caption: 'Czasownik work',
          header: ['Osoba', 'Forma'],
          rows: [['he', 'He **works**']],
        }}
      />,
    );
    expect(screen.getByText('Czasownik work')).toHaveStyle({ fontSize: 13 });
    expect(screen.getByText('Osoba')).toHaveStyle({ fontSize: 16, fontWeight: '600' });
    expect(screen.getByText('works')).toHaveStyle({ fontWeight: '600' });
    expect(screen.getByText('he')).toHaveStyle({ fontSize: 16 });
  });

  test('examples block is one card: medium English, muted Polish, a plain caption note, no dots', async () => {
    await render(
      <BlockView
        block={{
          type: 'examples',
          items: [
            { en: 'She works.', pl: 'Ona pracuje.', note: 'Uwaga.' },
            { en: 'He works.', pl: 'On pracuje.' },
          ],
        }}
      />,
    );
    expect(screen.getByText('She works.')).toHaveStyle({
      fontSize: 17,
      fontWeight: '500',
      color: colors.ink,
    });
    expect(screen.getByText('Ona pracuje.')).toHaveStyle({ fontSize: 15, color: colors.inkMuted });
    expect(screen.getByText('Uwaga.')).toHaveStyle({ fontSize: 13, color: colors.inkMuted });
    expect(screen.getByText('Uwaga.')).not.toHaveStyle({ fontStyle: 'italic' });

    const [first, second] = screen.getAllByTestId('example-row');
    expect(first).not.toHaveStyle({ borderTopWidth: border.hairline });
    expect(second).toHaveStyle({
      borderTopWidth: border.hairline,
      borderTopColor: colors.divider,
    });
    expect(first?.parent).toHaveStyle({ backgroundColor: colors.card, borderRadius: 14 });
    expect(screen.queryByTestId('bullet-dot', { includeHiddenElements: true })).toBeNull();
  });

  test('tip block: the bulb reads "Wskazówka" and its topic link stays reachable', async () => {
    const onOpenTopic = jest.fn();
    await render(
      <BlockView
        block={{
          type: 'tip',
          text: 'Jeśli coś dzieje się **teraz**, w tej chwili, użyj [[present-continuous]].',
        }}
        onOpenTopic={onOpenTopic}
      />,
    );
    expect(screen.getByRole('image', { name: 'Wskazówka' })).toHaveProp('name', 'lightbulb.fill');
    // Not grouped into one element, or VoiceOver could not reach the link (regression).
    const link = screen.getByRole('link', { name: 'Present Continuous' });
    await fireEvent.press(link);
    expect(onOpenTopic).toHaveBeenCalledWith('present-continuous');
    expect(screen.queryByLabelText(/^Wskazówka: /)).toBeNull();
  });

  test('formula block is one element labelled with its parts', async () => {
    await render(
      <BlockView
        block={{ type: 'formula', label: 'Pytanie', parts: ['Do / Does', 'podmiot', 'czasownik'] }}
      />,
    );
    expect(
      screen.getByLabelText('Wzór, Pytanie: Do / Does plus podmiot plus czasownik'),
    ).toBeOnTheScreen();
  });

  test('formula part with its own sign draws that sign once', async () => {
    await render(<BlockView block={{ type: 'formula', parts: ['kiedy?', '+ jak?', '= czas'] }} />);
    expect(screen.getByLabelText('Wzór: kiedy? plus jak? równa się czas')).toBeOnTheScreen();
    expect(screen.getByText('+')).toHaveStyle({ color: colors.inkMuted });
    expect(screen.getAllByText('+')).toHaveLength(1);
    expect(screen.getAllByText('=')).toHaveLength(1);
    expect(screen.getByText('jak?')).toBeOnTheScreen();
    expect(screen.getByText('czas')).toBeOnTheScreen();
  });

  test('formula parts are white chips under a small label (spec 0010, covers: AC-13)', async () => {
    await render(
      <BlockView block={{ type: 'formula', label: 'Pytanie', parts: ['Do', 'podmiot'] }} />,
    );
    expect(screen.getByText('Pytanie')).toHaveStyle({ fontSize: 13, color: colors.inkMuted });
    ['Do', 'podmiot'].forEach((part) => {
      expect(screen.getByText(part)).toHaveStyle({ fontSize: 16 });
      expect(screen.getByText(part).parent).toHaveStyle({ backgroundColor: colors.card });
    });
  });

  test('formula block without a label', async () => {
    await render(<BlockView block={{ type: 'formula', parts: ['a', 'b'] }} />);
    expect(screen.getByLabelText('Wzór: a plus b')).toBeOnTheScreen();
  });

  test('mistake block never relies on colour alone', async () => {
    await render(
      <BlockView
        block={{
          type: 'mistake',
          wrong: 'He work every day.',
          right: 'He works every day.',
          note: 'Dodaj ==-s==.',
        }}
      />,
    );

    // Two elements per row: the Polish label, then the English sentence (spec 0004, AC-9).
    expect(screen.getByText('Błędnie')).toBeOnTheScreen();
    expect(screen.getByText('Poprawnie')).toBeOnTheScreen();
    expect(screen.getByText('He work every day.')).toHaveProp('accessibilityLanguage', 'en-US');
    expect(screen.getByText('He works every day.')).toHaveProp('accessibilityLanguage', 'en-US');
    expect(screen.getByText('Błędnie')).not.toHaveProp('accessibilityLanguage');
    ['He work every day.', 'He works every day.'].forEach((sentence) => {
      expect(screen.getByText(sentence)).toHaveStyle({ fontSize: 17, color: colors.ink });
      expect(screen.getByText(sentence)).not.toHaveStyle({ textDecorationLine: 'line-through' });
    });
    expect(screen.getByText('Błędnie')).toHaveStyle({ color: colors.error });
    expect(screen.getByText('Poprawnie')).toHaveStyle({ color: colors.success });
    // The note sits in small muted text under a hairline.
    expect(screen.getByText('-s').parent).toHaveStyle({ fontSize: 15, color: colors.inkMuted });
    expect(screen.getByText('-s').parent?.parent).toHaveStyle({
      borderTopWidth: border.hairline,
      borderTopColor: colors.divider,
    });

    const icons = screen.getAllByTestId('icon', { includeHiddenElements: true });
    expect(icons.map((icon) => [icon.props.name, icon.props.tintColor])).toEqual([
      ['xmark.circle.fill', colors.error],
      ['checkmark.circle.fill', colors.success],
    ]);
    expect(screen.getByText('-s')).toBeOnTheScreen();
  });

  test('list block shows every item with a small grey dot', async () => {
    await render(<BlockView block={{ type: 'list', items: ['jeden', 'dwa'] }} />);
    expect(screen.getByText('jeden')).toBeOnTheScreen();
    expect(screen.getByText('dwa')).toBeOnTheScreen();
    const dots = screen.getAllByTestId('bullet-dot', { includeHiddenElements: true });
    expect(dots).toHaveLength(2);
    // Jest's default font scale is 2.
    dots.forEach((dot) =>
      expect(dot).toHaveStyle({ backgroundColor: colors.inkMuted, width: 2 * sizes.dot }),
    );
  });

  test('the block type list is closed', () => {
    // @ts-expect-error An eighth block type is not part of the model.
    const unknown: Block = { type: 'quiz', text: '?' };
    expect(unknown.type).toBe('quiz');
  });
});

describe('SectionView (covers: AC-6)', () => {
  test('renders a level 2 heading, then its blocks', async () => {
    await render(
      <SectionView section={{ title: 'Budowa', blocks: [{ type: 'text', text: 'Treść.' }] }} />,
    );
    expect(screen.getByRole('heading', { name: 'Budowa' })).toBeOnTheScreen();
    expect(screen.getByText('Treść.')).toBeOnTheScreen();
  });

  test('an empty section renders only the heading', async () => {
    await render(<SectionView section={{ title: 'Pusta', blocks: [] }} />);
    expect(screen.getByRole('heading', { name: 'Pusta' })).toBeOnTheScreen();
  });
});

describe('Reading language and numbered sections (spec 0004, covers: AC-9)', () => {
  test('English example lines use the English voice, Polish lines do not', async () => {
    await render(
      <BlockView
        block={{
          type: 'examples',
          items: [
            { en: 'I work.', pl: 'Pracuję.', note: 'Nawyk.' },
            { en: 'He works.', pl: 'On pracuje.' },
            { en: 'We work.', pl: 'Pracujemy.' },
          ],
        }}
      />,
    );

    expect(screen.getByText('I work.')).toHaveProp('accessibilityLanguage', 'en-US');
    expect(screen.getByText('Pracuję.')).not.toHaveProp('accessibilityLanguage');
    expect(screen.getByText('Nawyk.')).not.toHaveProp('accessibilityLanguage');
  });

  test('the English voice covers a link inside the sentence', async () => {
    await render(<InlineText text="See [[present-simple]]." language="en" />);

    const link = screen.getByRole('link', { name: 'Present Simple' });
    expect(link.parent).toHaveProp('accessibilityLanguage', 'en-US');
  });

  test('a numbered section reads as one heading "N. title" and hides the number', async () => {
    await render(
      <SectionView
        section={{ title: 'Budowa', blocks: [{ type: 'text', text: 'x' }] }}
        number={2}
      />,
    );

    expect(screen.getByRole('heading', { name: '2. Budowa' })).toBeOnTheScreen();
    expect(screen.queryByTestId('section-number')).toBeNull();
    expect(screen.getByTestId('section-number', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  test('without a number a section has no number', async () => {
    await render(
      <SectionView section={{ title: 'Budowa', blocks: [{ type: 'text', text: 'x' }] }} />,
    );

    expect(screen.getByRole('heading', { name: 'Budowa' })).toBeOnTheScreen();
    expect(screen.queryByTestId('section-number', { includeHiddenElements: true })).toBeNull();
  });
});
