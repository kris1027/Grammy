import { AppText } from '@/ui/app-text';
import { Card } from '@/ui/card';
import { IconRow } from '@/ui/icon-row';
import { PressableScale } from '@/ui/pressable-scale';

import { GUIDE_CARD_LABEL, GUIDE_CARD_LINE, GUIDE_CARD_TITLE } from '../tense-map-copy';

export type GuideCardProps = {
  readonly onPress: () => void;
};

/**
 * Opens the tense picker (spec 0007). Plain, like the tiles above it, and no chevron:
 * the card reads as tappable without one.
 */
export function GuideCard({ onPress }: GuideCardProps) {
  return (
    <PressableScale role="link" accessibilityLabel={GUIDE_CARD_LABEL} onPress={onPress}>
      <Card>
        <IconRow icon="signpost.right">
          <AppText variant="headline">{GUIDE_CARD_TITLE}</AppText>
          <AppText variant="subhead">{GUIDE_CARD_LINE}</AppText>
        </IconRow>
      </Card>
    </PressableScale>
  );
}
