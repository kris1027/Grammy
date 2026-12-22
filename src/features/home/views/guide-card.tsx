import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { IconTile } from '@/ui/icon-tile';
import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { GUIDE_CARD_LABEL, GUIDE_CARD_LINE, GUIDE_CARD_TITLE } from '../home-copy';

export type GuideCardProps = {
  readonly onPress: () => void;
};

const themed = createThemedStyles(({ spacing }) =>
  StyleSheet.create({
    pressed: { opacity: 0.6 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    stacked: { gap: spacing.md, alignItems: 'flex-start' },
    text: { flex: 1, gap: spacing.xs },
    stackedText: { gap: spacing.xs },
  }),
);

/**
 * Opens the tense picker (spec 0007). Plain, so the start card stays the one accent card,
 * and no chevron: the card reads as tappable without one.
 */
export function GuideCard({ onPress }: GuideCardProps) {
  const styles = useThemedStyles(themed);
  const { fontScale } = useWindowDimensions();
  const stacked = fontScale >= sizes.rowStackFontScale;

  return (
    <Pressable
      role="link"
      accessibilityLabel={GUIDE_CARD_LABEL}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card>
        <View style={stacked ? styles.stacked : styles.row}>
          <IconTile name="signpost.right" />
          <View style={stacked ? styles.stackedText : styles.text}>
            <AppText variant="headline">{GUIDE_CARD_TITLE}</AppText>
            <AppText variant="subhead">{GUIDE_CARD_LINE}</AppText>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}
