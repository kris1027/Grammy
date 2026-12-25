import type { ReactNode } from 'react';
import { StyleSheet, Text } from 'react-native';

import type { TextTone } from './app-text';
import { sizes } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type HeadingLevel = 1 | 2 | 3;

export type HeadingProps = {
  readonly level: HeadingLevel;
  readonly children: ReactNode;
  /**
   * `eyebrow` draws the heading as small orange capitals above a card title. `title` draws any
   * level as big as level 2.
   */
  readonly look?: 'eyebrow' | 'title';
  /** Default `ink`. Only keys checked for contrast are allowed. */
  readonly tone?: TextTone;
  /** What VoiceOver reads instead of the visible text, for example `1. Budowa`. */
  readonly accessibilityLabel?: string;
};

const themed = createThemedStyles(({ colors, typeScale }) =>
  StyleSheet.create({
    1: { ...typeScale.largeTitle, color: colors.ink },
    2: { ...typeScale.title, color: colors.ink },
    3: { ...typeScale.headline, color: colors.ink },
    title: { ...typeScale.title, color: colors.ink },
    eyebrow: {
      ...typeScale.caption,
      fontWeight: typeScale.strong.fontWeight,
      color: colors.accentText,
      textTransform: 'uppercase',
    },
  }),
);

const tones = createThemedStyles(({ colors }) =>
  StyleSheet.create({
    ink: { color: colors.ink },
    inkMuted: { color: colors.inkMuted },
    accentText: { color: colors.accentText },
    onAccent: { color: colors.onAccent },
    error: { color: colors.error },
    success: { color: colors.success },
  }),
);

/** System bold heading. Grows with Dynamic Type up to 1.5 times; an eyebrow scales fully. */
export function Heading({ level, look, children, tone, accessibilityLabel }: HeadingProps) {
  const styles = useThemedStyles(themed);
  const toneStyles = useThemedStyles(tones);

  // iOS would hand VoiceOver the capitals, so an eyebrow always carries its own words.
  const label =
    accessibilityLabel ??
    (look === 'eyebrow' && typeof children === 'string' ? children : undefined);

  return (
    <Text
      role="heading"
      accessibilityLabel={label}
      maxFontSizeMultiplier={look === 'eyebrow' ? undefined : sizes.maxTitleScale}
      style={[styles[look ?? level], tone !== undefined && toneStyles[tone]]}
    >
      {children}
    </Text>
  );
}
