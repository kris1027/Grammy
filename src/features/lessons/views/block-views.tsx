import { StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { Chip } from '@/ui/chip';
import { Icon } from '@/ui/icon';
import { Table } from '@/ui/table';
import { TipCard } from '@/ui/tip-card';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import type { TopicId } from '../content/catalog';
import { formulaParts, signWord } from './formula-parts';
import type { Block } from '../model/types';
import { BulletDot } from './bullet-dot';
import { InlineText } from './inline-text';
import { plainText } from './plain-text';

// One view per lesson block type (spec 0010, AC-9 to AC-14). BlockView picks among them.

type BlockOf<T extends Block['type']> = Extract<Block, { type: T }>;
type OpenTopic = { readonly onOpenTopic?: (id: TopicId) => void };

const themed = createThemedStyles(({ colors, border, spacing, typeScale }) =>
  StyleSheet.create({
    stack: { gap: spacing.md },
    tight: { gap: spacing.xs },
    item: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
    itemText: { flex: 1, gap: spacing.xs },
    formulaParts: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.sm },
    example: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.xs },
    divided: { borderTopWidth: border.hairline, borderTopColor: colors.divider },
    note: { paddingTop: spacing.md },
    // Table header: cell size, semibold, so whole words fit the columns (spec 0003).
    headerCell: { fontWeight: typeScale.strong.fontWeight },
  }),
);

export function TableBlock({
  block,
  onOpenTopic,
}: { readonly block: BlockOf<'table'> } & OpenTopic) {
  const styles = useThemedStyles(themed);

  return (
    <Table
      caption={
        block.caption === undefined ? undefined : (
          <InlineText text={block.caption} variant="caption" onOpenTopic={onOpenTopic} />
        )
      }
      header={block.header?.map((cell) => (
        <InlineText
          key={cell}
          text={cell}
          variant="callout"
          style={styles.headerCell}
          onOpenTopic={onOpenTopic}
        />
      ))}
      rows={block.rows.map((row) =>
        row.map((cell, column) => (
          <InlineText key={column} text={cell} variant="callout" onOpenTopic={onOpenTopic} />
        )),
      )}
      plain={{
        header: block.header?.map(plainText),
        rows: block.rows.map((row) => row.map(plainText)),
      }}
    />
  );
}

export function ExamplesBlock({
  block,
  onOpenTopic,
}: { readonly block: BlockOf<'examples'> } & OpenTopic) {
  const styles = useThemedStyles(themed);

  return (
    <Card flush>
      {block.items.map((item, index) => (
        <View
          key={index}
          testID="example-row"
          style={[styles.example, index > 0 && styles.divided]}
        >
          <InlineText text={item.en} variant="example" language="en" onOpenTopic={onOpenTopic} />
          <InlineText text={item.pl} variant="subhead" onOpenTopic={onOpenTopic} />
          {item.note !== undefined && (
            <InlineText text={item.note} variant="caption" onOpenTopic={onOpenTopic} />
          )}
        </View>
      ))}
    </Card>
  );
}

/**
 * Not grouped into one screen reader element: the bulb is read as `Wskazówka`, then the
 * text, so VoiceOver can still reach each topic link in it (spec 0003, AC-7).
 */
export function TipBlock({ block, onOpenTopic }: { readonly block: BlockOf<'tip'> } & OpenTopic) {
  return (
    <TipCard>
      <InlineText text={block.text} onOpenTopic={onOpenTopic} />
    </TipCard>
  );
}

const formulaLabel = (block: BlockOf<'formula'>): string => {
  const parts = formulaParts(block.parts)
    .map(({ sign, text }) => (sign === null ? '' : ` ${signWord[sign]} `) + plainText(text))
    .join('');
  return block.label === undefined ? `Wzór: ${parts}` : `Wzór, ${plainText(block.label)}: ${parts}`;
};

export function FormulaBlock({
  block,
  onOpenTopic,
}: { readonly block: BlockOf<'formula'> } & OpenTopic) {
  const styles = useThemedStyles(themed);

  return (
    <View style={styles.tight} accessible accessibilityLabel={formulaLabel(block)}>
      {block.label !== undefined && (
        <InlineText text={block.label} variant="caption" onOpenTopic={onOpenTopic} />
      )}
      <View style={styles.formulaParts}>
        {formulaParts(block.parts).map(({ sign, text }, index) => (
          <View key={index} style={styles.formulaParts}>
            {sign !== null && (
              <AppText variant="strong" tone="inkMuted">
                {sign}
              </AppText>
            )}
            <Chip surface="page" size="callout">
              <InlineText text={text} variant="callout" onOpenTopic={onOpenTopic} />
            </Chip>
          </View>
        ))}
      </View>
    </View>
  );
}

/**
 * Each row is two screen reader elements: the Polish label (`Błędnie` or `Poprawnie`), then
 * the English sentence in an English voice. The icons are hidden (spec 0004, AC-9).
 */
export function MistakeBlock({
  block,
  onOpenTopic,
}: { readonly block: BlockOf<'mistake'> } & OpenTopic) {
  const styles = useThemedStyles(themed);

  return (
    <Card>
      <View style={styles.item}>
        <Icon name="xmark.circle.fill" color="error" />
        <View style={styles.itemText}>
          <AppText variant="caption" tone="error">
            Błędnie
          </AppText>
          <InlineText text={block.wrong} language="en" />
        </View>
      </View>
      <View style={styles.item}>
        <Icon name="checkmark.circle.fill" color="success" />
        <View style={styles.itemText}>
          <AppText variant="caption" tone="success">
            Poprawnie
          </AppText>
          <InlineText text={block.right} language="en" />
        </View>
      </View>
      {block.note !== undefined && (
        <View style={[styles.divided, styles.note]}>
          <InlineText text={block.note} variant="subhead" onOpenTopic={onOpenTopic} />
        </View>
      )}
    </Card>
  );
}

export function ListBlock({ block, onOpenTopic }: { readonly block: BlockOf<'list'> } & OpenTopic) {
  const styles = useThemedStyles(themed);

  return (
    <View style={styles.stack}>
      {block.items.map((item, index) => (
        <View key={index} style={styles.item}>
          <BulletDot />
          <View style={styles.itemText}>
            <InlineText text={item} onOpenTopic={onOpenTopic} />
          </View>
        </View>
      ))}
    </View>
  );
}
