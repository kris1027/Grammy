import { StyleSheet, Text, type TextProps } from 'react-native';

import { sizes, type TEXT_COLOR_KEYS } from './theme';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type TextVariant =
  'body' | 'strong' | 'headline' | 'example' | 'callout' | 'muted' | 'subhead' | 'caption';
export type TextTone = (typeof TEXT_COLOR_KEYS)[number];

export type AppTextProps = TextProps & {
  readonly variant?: TextVariant;
  /** Overrides the variant's colour. Only keys checked for contrast are allowed. */
  readonly tone?: TextTone;
};

const themed = createThemedStyles(({ colors, typeScale }) =>
  StyleSheet.create({
    body: { ...typeScale.body, color: colors.ink },
    strong: { ...typeScale.strong, color: colors.ink },
    headline: { ...typeScale.headline, color: colors.ink },
    example: { ...typeScale.example, color: colors.ink },
    callout: { ...typeScale.callout, color: colors.ink },
    muted: { ...typeScale.body, color: colors.inkMuted },
    subhead: { ...typeScale.subhead, color: colors.inkMuted },
    caption: { ...typeScale.caption, color: colors.inkMuted },
    ink: { color: colors.ink },
    inkMuted: { color: colors.inkMuted },
    accentText: { color: colors.accentText },
    onAccent: { color: colors.onAccent },
    error: { color: colors.error },
    success: { color: colors.success },
  }),
);

/**
 * Reading text in the system font. Scales fully with Dynamic Type, except `headline`,
 * which stops with the titles. Use `Heading` instead when the text is a heading.
 */
export function AppText({ variant = 'body', tone, style, ...rest }: AppTextProps) {
  const styles = useThemedStyles(themed);

  return (
    <Text
      maxFontSizeMultiplier={variant === 'headline' ? sizes.maxTitleScale : undefined}
      {...rest}
      style={[styles[variant], tone !== undefined && styles[tone], style]}
    />
  );
}
