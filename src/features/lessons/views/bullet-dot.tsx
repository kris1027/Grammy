import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

const themed = createThemedStyles(({ colors, typeScale }) =>
  StyleSheet.create({
    // As tall as one body line, so the dot sits beside the first line of text.
    line: { height: typeScale.body.lineHeight, justifyContent: 'center' },
    dot: { backgroundColor: colors.inkMuted },
  }),
);

/** The small grey bullet of a list. Decorative. */
export function BulletDot() {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const diameter = sizes.dot * Math.min(fontScale, sizes.maxGraphicScale);

  return (
    <View
      style={[styles.line, { height: styles.line.height * fontScale }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View
        testID="bullet-dot"
        style={[styles.dot, { width: diameter, height: diameter, borderRadius: diameter / 2 }]}
      />
    </View>
  );
}
