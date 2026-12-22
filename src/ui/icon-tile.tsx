import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { Icon, type SymbolName } from './icon';
import { sizes } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type IconTileProps = {
  readonly name: SymbolName;
  /** Default `accent`. `muted` is for something with no content yet. */
  readonly variant?: 'accent' | 'muted';
};

const themed = createThemedStyles(({ colors, radius }) =>
  StyleSheet.create({
    tile: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm },
    accent: { backgroundColor: colors.accent },
    muted: { backgroundColor: colors.fill },
  }),
);

/** A decorative SF Symbol on a rounded square. Grows with Dynamic Type up to 2 times. */
export function IconTile({ name, variant = 'accent' }: IconTileProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const side = sizes.iconTile * Math.min(fontScale, sizes.maxGraphicScale);

  return (
    <View testID="icon-tile" style={[styles.tile, styles[variant], { width: side, height: side }]}>
      <Icon name={name} size={sizes.check} color={variant === 'accent' ? 'onAccent' : 'inkMuted'} />
    </View>
  );
}
