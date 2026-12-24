import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from './app-text';
import { Icon, type SymbolName } from './icon';
import { IconRow } from './icon-row';
import { sizes } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type ListRowProps = {
  readonly title: string;
  /** Small lines under the title, in order. */
  readonly lines?: readonly string[];
  /** A decorative icon tile before the text. */
  readonly icon?: SymbolName;
  /** Default false. Greys the title and the icon tile, for something with no content yet. */
  readonly muted?: boolean;
  /** Default false. Draws the learned check. Say it in `accessibilityLabel` too. */
  readonly learned?: boolean;
  /** The whole row as one Polish phrase. */
  readonly accessibilityLabel: string;
  readonly onPress: () => void;
};

const NO_LINES: readonly string[] = [];

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    row: {
      minHeight: sizes.minTouch,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    pressed: { opacity: 0.6 },
    plain: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
    stacked: { gap: spacing.sm },
    stackedText: { gap: spacing.xs },
    stackedTrailing: { alignSelf: 'flex-end' },
    trailing: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  }),
);

/**
 * One pressable row of a `ListCard`. The title is not a heading, so it scales fully and
 * VoiceOver's list of headings stays short. At large text the check and the chevron sit under
 * the text, so a long word gets the whole width of the row.
 */
export function ListRow({
  title,
  lines = NO_LINES,
  icon,
  muted = false,
  learned = false,
  accessibilityLabel,
  onPress,
}: ListRowProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();

  const text = (
    <>
      <AppText tone={muted ? 'inkMuted' : undefined}>{title}</AppText>
      {lines.map((line) => (
        <AppText key={line} variant="caption">
          {line}
        </AppText>
      ))}
    </>
  );
  const trailing = (
    <View style={styles.trailing}>
      {learned && (
        <View testID="learned-mark">
          <Icon name="checkmark.circle.fill" color="success" size={sizes.check} />
        </View>
      )}
      <Icon name="chevron.right" color="inkMuted" />
    </View>
  );

  const plainRow =
    fontScale >= sizes.rowStackFontScale ? (
      <View style={styles.stacked}>
        <View style={styles.stackedText}>{text}</View>
        <View style={styles.stackedTrailing}>{trailing}</View>
      </View>
    ) : (
      <View style={styles.plain}>
        <View style={styles.text}>{text}</View>
        {trailing}
      </View>
    );

  return (
    <Pressable
      role="link"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {icon === undefined ? (
        plainRow
      ) : (
        <IconRow icon={icon} iconVariant={muted ? 'muted' : 'accent'} trailing={trailing}>
          {text}
        </IconRow>
      )}
    </Pressable>
  );
}
