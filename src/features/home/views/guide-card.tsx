import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { IconRow } from '@/ui/icon-row';

import { GUIDE_CARD_LABEL, GUIDE_CARD_LINE, GUIDE_CARD_TITLE } from '../home-copy';

export type GuideCardProps = {
  readonly onPress: () => void;
};

const styles = StyleSheet.create({
  pressed: { opacity: 0.6 },
});

/**
 * Opens the tense picker (spec 0007). Plain, so the start card stays the one accent card,
 * and no chevron: the card reads as tappable without one.
 */
export function GuideCard({ onPress }: GuideCardProps) {
  return (
    <Pressable
      role="link"
      accessibilityLabel={GUIDE_CARD_LABEL}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card>
        <IconRow icon="signpost.right">
          <AppText variant="headline">{GUIDE_CARD_TITLE}</AppText>
          <AppText variant="subhead">{GUIDE_CARD_LINE}</AppText>
        </IconRow>
      </Card>
    </Pressable>
  );
}
