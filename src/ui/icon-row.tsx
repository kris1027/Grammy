import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { IconTile, type IconTileProps } from './icon-tile';
import { sizes } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type IconRowProps = {
  readonly icon: IconTileProps['name'];
  readonly iconVariant?: IconTileProps['variant'];
  /** Drawn at the end of the row, such as a chevron. */
  readonly trailing?: ReactNode;
  /** The lines of text beside the icon tile. */
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
    stacked: { gap: spacing.md },
    stackedTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    stackedText: { gap: spacing.xs },
  }),
);

/**
 * The inside of a card with an `IconTile`: tile, text, then `trailing`. At large text the tile
 * and `trailing` move above the text, so long words get the full width.
 */
export function IconRow({ icon, iconVariant, trailing, children }: IconRowProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const tile = <IconTile name={icon} variant={iconVariant} />;

  if (fontScale >= sizes.rowStackFontScale) {
    return (
      <View style={styles.stacked}>
        {trailing === undefined ? (
          tile
        ) : (
          <View style={styles.stackedTop}>
            {tile}
            {trailing}
          </View>
        )}
        <View style={styles.stackedText}>{children}</View>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      {tile}
      <View style={styles.text}>{children}</View>
      {trailing}
    </View>
  );
}
