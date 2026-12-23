import { AppText } from './app-text';
import { sizes } from './theme';

export type SectionNumberProps = {
  readonly value: number;
};

/** The orange number before a section title. Stops growing with the titles. */
export function SectionNumber({ value }: SectionNumberProps) {
  return (
    <AppText
      testID="section-number"
      variant="strong"
      tone="accentText"
      maxFontSizeMultiplier={sizes.maxTitleScale}
    >
      {value}
    </AppText>
  );
}
