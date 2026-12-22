// Design tokens (spec 0010). The only file in src/ that may hold a colour literal.
// docs/design.md explains how to use them; keep its values in step with this file.

import { StyleSheet } from 'react-native';

const lightColors = {
  page: '#F2F2F7',
  card: '#FFFFFF',
  fill: '#F2F2F7',
  /** Decorative hairlines, so it has no contrast pair. */
  divider: '#E3E3E8',
  ink: '#1C1C1E',
  inkMuted: '#4A4A50',
  accent: '#F5A524',
  onAccent: '#1C1C1E',
  accentText: '#7A3000',
  accentSoft: '#FFEBD2',
  successSoft: '#E2F2E5',
  error: '#C62828',
  success: '#1E7B34',
} as const;

const darkColors = {
  page: '#000000',
  card: '#1C1C1E',
  fill: '#2C2C2E',
  divider: '#38383A',
  ink: '#F2F2F7',
  inkMuted: '#B8B8BE',
  accent: '#F0A83A',
  onAccent: '#000000',
  accentText: '#FFB25C',
  accentSoft: '#35250F',
  successSoft: '#12301A',
  error: '#FF8A80',
  success: '#7BD88F',
} as const satisfies Record<keyof typeof lightColors, string>;

export type ColorKey = keyof typeof lightColors;
export type ColorScheme = 'light' | 'dark';

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 14, lg: 20, pill: 999 } as const;
/** The only border anywhere, always in `divider`. */
export const border = { hairline: StyleSheet.hairlineWidth } as const;

export const sizes = {
  /** Number circle diameter. */
  badge: 32,
  /** List and example bullet. */
  dot: 8,
  /** Speech bubble accent stripe width. */
  stripe: 4,
  /** Speech bubble tail square side. */
  tail: 14,
  /** Tail distance from the bubble's left edge. */
  tailInset: 20,
  /** Table column floor, before font scale. Columns are otherwise as wide as their longest word. */
  minColumn: 64,
  /** Default icon size. */
  icon: 20,
  /** Titles, card titles and section numbers stop growing here. */
  maxTitleScale: 1.5,
  /** Icons, badges and dots stop growing here. */
  maxGraphicScale: 2,
  /** Minimum height of anything you can press (Apple's 44 point touch target). */
  minTouch: 44,
  /** At or above this text size the tense map shows one tile per row instead of two. */
  gridMaxFontScale: 1.2,
  /** At or above this text size a card stacks its icon tile above the text. */
  rowStackFontScale: 1.5,
} as const;

/** Points before Dynamic Type, all in the system font, so no style names a font family. */
export const typeScale = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: '700' },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 17, lineHeight: 24 },
  strong: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  /** An English example sentence: body at medium weight. */
  example: { fontSize: 17, lineHeight: 24, fontWeight: '500' },
  callout: { fontSize: 16, lineHeight: 21 },
  subhead: { fontSize: 15, lineHeight: 20 },
  caption: { fontSize: 13, lineHeight: 18 },
} as const;

const shared = { spacing, radius, border, sizes, typeScale } as const;

export const themes = {
  light: { scheme: 'light', colors: lightColors, ...shared },
  dark: { scheme: 'dark', colors: darkColors, ...shared },
} as const;

export type Theme = (typeof themes)[ColorScheme];

/** Keys a part may use as a text colour. Each needs a `text` or `status` entry in CONTRAST_PAIRS. */
export const TEXT_COLOR_KEYS = [
  'ink',
  'inkMuted',
  'accentText',
  'onAccent',
  'error',
  'success',
] as const satisfies readonly ColorKey[];

/** `text` is anything you read, `status` the two mistake labels, `graphic` icons and checks. */
export type ContrastKind = 'text' | 'status' | 'graphic';

export type ContrastPair = {
  readonly fg: ColorKey;
  readonly bg: ColorKey;
  readonly kind: ContrastKind;
};

/** The lowest contrast ratio each kind may have, in both schemes. */
export const MIN_CONTRAST = {
  text: 7,
  status: 4.5,
  graphic: 4.5,
} as const satisfies Record<ContrastKind, number>;

const pairs = (
  kind: ContrastKind,
  fg: ColorKey,
  bgs: readonly ColorKey[],
): readonly ContrastPair[] => bgs.map((bg) => ({ fg, bg, kind }));

/** Every colour combination a part can draw. Jest checks each one against MIN_CONTRAST. */
export const CONTRAST_PAIRS: readonly ContrastPair[] = [
  ...pairs('text', 'ink', ['page', 'card', 'fill', 'accentSoft', 'successSoft']),
  ...pairs('text', 'inkMuted', ['page', 'card', 'fill', 'accentSoft', 'successSoft']),
  ...pairs('text', 'accentText', ['page', 'card', 'fill', 'accentSoft']),
  ...pairs('text', 'onAccent', ['accent']),
  ...pairs('status', 'error', ['card']),
  ...pairs('status', 'success', ['card']),
  ...pairs('graphic', 'success', ['card', 'accentSoft', 'successSoft']),
  ...pairs('graphic', 'error', ['card']),
  ...pairs('graphic', 'accentText', ['accentSoft', 'page']),
  ...pairs('graphic', 'onAccent', ['accent']),
  ...pairs('graphic', 'inkMuted', ['card', 'accentSoft', 'fill']),
];
