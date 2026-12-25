import { Image, StyleSheet } from 'react-native';

import { sizes, type ColorScheme } from '@/ui/theme';
import { useTheme } from '@/ui/use-theme';

import darkLogo from '../../../../assets/images/splash-icon-dark.png';
import lightLogo from '../../../../assets/images/splash-icon.png';

const LOGOS = { light: lightLogo, dark: darkLogo } as const satisfies Record<ColorScheme, unknown>;

const styles = StyleSheet.create({
  image: { width: sizes.logo, height: sizes.logo },
});

/** The splash bubble. Decorative, and a fixed size, so it does not grow with Dynamic Type. */
export function Logo() {
  const { scheme } = useTheme();

  return (
    <Image testID="logo" source={LOGOS[scheme]} style={styles.image} accessibilityElementsHidden />
  );
}
