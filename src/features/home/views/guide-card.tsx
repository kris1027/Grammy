import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Icon } from '@/ui/icon';
import { SketchCard } from '@/ui/sketch-card';
import { sizes } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';

import { GUIDE_CARD_LABEL, GUIDE_CARD_LINE, GUIDE_CARD_TITLE } from '../home-copy';

export type GuideCardProps = {
  readonly onPress: () => void;
};

const themed = createThemedStyles(({ spacing, typeScale }) =>
  StyleSheet.create({
    pressed: { opacity: 0.6 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    text: { flex: 1, gap: spacing.xs },
    title: { ...typeScale.heading },
  }),
);

/**
 * Opens the tense picker (spec 0007). Plain, so the start card stays the one accent card,
 * and no chevron: the card reads as tappable without one.
 */
export function GuideCard({ onPress }: GuideCardProps) {
  const styles = useThemedStyles(themed);

  return (
    <Pressable
      role="link"
      accessibilityLabel={GUIDE_CARD_LABEL}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <SketchCard>
        <View style={styles.row}>
          <Icon name="signpost.right" color="accentText" />
          <View style={styles.text}>
            <AppText style={styles.title} maxFontSizeMultiplier={sizes.maxHeadingScale}>
              {GUIDE_CARD_TITLE}
            </AppText>
            <AppText variant="muted">{GUIDE_CARD_LINE}</AppText>
          </View>
        </View>
      </SketchCard>
    </Pressable>
  );
}
