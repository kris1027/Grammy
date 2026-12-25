import { Image, StyleSheet, View } from 'react-native';

import { sizes, type ColorScheme } from '@/ui/theme';
import { useTheme } from '@/ui/use-theme';

import darkLogo from '../../../../assets/images/splash-icon-dark.png';
import lightLogo from '../../../../assets/images/splash-icon.png';
import { LOGO_LABEL } from '../home-copy';

const LOGOS = { light: lightLogo, dark: darkLogo } as const satisfies Record<ColorScheme, unknown>;

const styles = StyleSheet.create({
  frame: { alignSelf: 'center' },
  image: { width: sizes.logo, height: sizes.logo },
});

/** The splash bubble as the page heading. A fixed size, so it does not grow with Dynamic Type. */
export function Logo() {
  const { scheme } = useTheme();

  return (
    <View accessible role="heading" accessibilityLabel={LOGO_LABEL} style={styles.frame}>
      <Image testID="logo" source={LOGOS[scheme]} style={styles.image} />
    </View>
  );
}
