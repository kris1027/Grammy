// Design tokens (specs 0010 and 0012). The only file in src/ that may hold a colour literal.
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
  /** Drawn orange shapes: the timeline wave, the goal ring and the progress bar. */
  accentStroke: '#A35600',
  /** What is behind `accentStroke`: decorative, so it has no contrast pair. */
  accentTrack: '#F1D9B4',
  successSoft: '#E2F2E5',
  errorSoft: '#FBE3E1',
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
  accentStroke: '#F0A83A',
  accentTrack: '#5A4320',
  successSoft: '#12301A',
  errorSoft: '#3A1715',
  error: '#FF8A80',
  success: '#7BD88F',
} as const satisfies Record<keyof typeof lightColors, string>;

export type ColorKey = keyof typeof lightColors;
export type ColorScheme = 'light' | 'dark';

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 14, lg: 20, pill: 999 } as const;

/** The only shadow anywhere, under every card. None in dark, where it would not show. */
const shadows = {
  light: { card: '0 2px 10px rgba(60, 40, 20, 0.06)' },
  dark: { card: undefined },
} as const satisfies Record<ColorScheme, { readonly card: string | undefined }>;

/** The only border anywhere, always in `divider`. */
export const border = { hairline: StyleSheet.hairlineWidth } as const;

export const sizes = {
  /** List bullet. */
  dot: 6,
  /** Rounded square behind a card's icon. */
  iconTile: 28,
  /** Learned check, and the symbol inside an icon tile. */
  check: 18,
  /** Table column floor, before font scale. Columns are otherwise as wide as their longest word. */
  minColumn: 64,
  /** Default icon size. */
  icon: 20,
  /** The logo in the start page header. Does not grow. */
  logo: 56,
  /** The flame of the streak. */
  flame: 20,
  /** The goal ring, and how thick it is drawn. */
  ring: 56,
  ringStroke: 7,
  /** How thick the progress bar is. */
  bar: 8,
  /** The timeline of a tense: its height, a dot, the mark of now, and how thick it is drawn. */
  timeline: 32,
  timelineDot: 14,
  timelineTick: 14,
  timelineLine: 2,
  timelineStroke: 3,
  /** Titles, card titles and section numbers stop growing here. */
  maxTitleScale: 1.5,
  /** Icons, tiles, checks and dots stop growing here. */
  maxGraphicScale: 2,
  /** Minimum height of anything you can press (Apple's 44 point touch target). */
  minTouch: 44,
  /** At or above this text size the tense map shows one tile per row instead of two. */
  gridMaxFontScale: 1.2,
  /** At or above this text size parts side by side go under each other (`useStackedRows`). */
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
  light: { scheme: 'light', colors: lightColors, shadow: shadows.light, ...shared },
  dark: { scheme: 'dark', colors: darkColors, shadow: shadows.dark, ...shared },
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
  ...pairs('text', 'ink', ['page', 'card', 'fill', 'accentSoft', 'successSoft', 'errorSoft']),
  ...pairs('text', 'inkMuted', ['page', 'card', 'fill', 'accentSoft', 'successSoft']),
  ...pairs('text', 'accentText', ['page', 'card', 'fill', 'accentSoft']),
  ...pairs('text', 'onAccent', ['accent']),
  ...pairs('status', 'error', ['card']),
  ...pairs('status', 'success', ['card']),
  ...pairs('graphic', 'success', ['card', 'accentSoft', 'successSoft']),
  ...pairs('graphic', 'error', ['card', 'errorSoft']),
  ...pairs('graphic', 'accentText', ['accentSoft', 'page', 'card']),
  ...pairs('graphic', 'accentStroke', ['card', 'accentSoft']),
  ...pairs('graphic', 'onAccent', ['accent']),
  ...pairs('graphic', 'inkMuted', ['card', 'accentSoft', 'fill']),
];
