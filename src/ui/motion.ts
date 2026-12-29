import { cubicBezier, type CSSAnimationProperties } from 'react-native-reanimated';

// Every animation of the app (spec 0012). A move that starts away from the item's own look also
// names its end and holds it (`both`). Reanimated sends the return to the item's own style only
// once, and drops it if React commits at that moment. After a slow launch that hid the page.

const settle = cubicBezier(0.2, 0.8, 0.2, 1);
const spring = cubicBezier(0.3, 1.7, 0.5, 1);

const APPEAR_STAGGER_MS = 50;

/** One period of the timeline wave in points, so the loop has no seam. */
export const WAVE_LENGTH = 24;

/** The entrance of the item at `index` on its page. */
export const appearMotion = (index: number): CSSAnimationProperties => ({
  animationName: {
    from: { opacity: 0, transform: [{ translateY: 22 }] },
    to: { opacity: 1, transform: [{ translateY: 0 }] },
  },
  animationDuration: 600,
  animationDelay: index * APPEAR_STAGGER_MS,
  animationTimingFunction: settle,
  animationFillMode: 'both',
});

/** Moves that play once, or a few times, when the page opens. */
export const onceMotions = {
  /** The logo. */
  pop: {
    animationName: {
      from: { opacity: 0, transform: [{ scale: 0.4 }, { rotate: '-12deg' }] },
      to: { opacity: 1, transform: [{ scale: 1 }, { rotate: '0deg' }] },
    },
    animationDuration: 800,
    animationTimingFunction: spring,
    animationFillMode: 'both',
  },
  /** The streak's flame. */
  flame: {
    animationName: {
      '0%': { transform: [{ scale: 1 }, { rotate: '0deg' }] },
      '30%': { transform: [{ scale: 1.14 }, { rotate: '-5deg' }] },
      '65%': { transform: [{ scale: 0.95 }, { rotate: '4deg' }] },
      '100%': { transform: [{ scale: 1 }, { rotate: '0deg' }] },
    },
    animationDuration: 1600,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 3,
  },
  /** The arrow of the lesson card. */
  nudge: {
    animationName: { '50%': { transform: [{ translateX: 5 }] } },
    animationDuration: 1600,
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 3,
  },
  /** The progress bar, from its left edge. */
  fill: {
    animationName: { from: { transform: [{ scaleX: 0 }] }, to: { transform: [{ scaleX: 1 }] } },
    animationDuration: 1100,
    animationDelay: 500,
    animationTimingFunction: settle,
    animationFillMode: 'both',
  },
  /** A right answer. */
  bounce: {
    animationName: { '40%': { transform: [{ scale: 1.08 }] } },
    animationDuration: 500,
    animationTimingFunction: spring,
  },
  /** A wrong answer. */
  shake: {
    animationName: {
      '25%': { transform: [{ translateX: -6 }] },
      '75%': { transform: [{ translateX: 6 }] },
    },
    animationDuration: 400,
    animationTimingFunction: 'ease',
  },
} as const satisfies Readonly<Record<string, CSSAnimationProperties>>;

export type OnceMotion = keyof typeof onceMotions;

/** Moves that repeat. `shortRepeats` whole turns take less than 5 seconds. */
export const loopMotions = {
  /** The timeline wave runs to the left. */
  wave: {
    css: {
      animationName: { to: { transform: [{ translateX: -WAVE_LENGTH }] } },
      animationDuration: 1400,
      animationTimingFunction: 'linear',
    },
    shortRepeats: 3,
  },
  /** The ring around the timeline's main dot. */
  pulse: {
    css: {
      animationName: {
        from: { opacity: 0.6, transform: [{ scale: 1 }] },
        to: { opacity: 0, transform: [{ scale: 2.6 }] },
      },
      animationDuration: 1800,
      animationTimingFunction: 'ease-out',
    },
    shortRepeats: 2,
  },
} as const satisfies Readonly<
  Record<string, { readonly css: CSSAnimationProperties; readonly shortRepeats: number }>
>;

export type LoopMotion = keyof typeof loopMotions;

/**
 * The goal ring draws itself from `empty` to `filled`, two values of `strokeDashoffset`. For
 * `animatedProps`, because it moves an SVG value. It holds `filled`, so drop it when that changes.
 */
export const ringMotion = (empty: number, filled: number) => ({
  animationName: { from: { strokeDashoffset: empty }, to: { strokeDashoffset: filled } },
  animationDuration: 1300,
  animationDelay: 600,
  animationTimingFunction: settle,
  animationFillMode: 'both' as const,
});

export const PRESSED_SCALE = 0.96;

export const pressTransition = {
  transitionProperty: 'transform',
  transitionDuration: 180,
  transitionTimingFunction: cubicBezier(0.3, 1.6, 0.5, 1),
} as const;
