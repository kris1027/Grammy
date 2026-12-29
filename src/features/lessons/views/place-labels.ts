import type { Timeline } from '../model/types';

export type LabelPlaces = {
  /** Left margin of the first label. */
  readonly first: number;
  /** Left margin of the second label, after the first one and the gap. */
  readonly second: number;
};

/** Measured widths in points: the whole row, then each label (0 for a missing second one). */
export type LabelWidths = {
  readonly row: number;
  readonly first: number;
  readonly second: number;
};

const clamp = (value: number, max: number): number => Math.max(0, Math.min(value, max));

/** The middle of what the first label names, unless it can start where a wave does. */
const centreOfFirst = ({ wave, dots, dashes, pulse, labels }: Timeline): number => {
  if (wave !== undefined) return (wave[0] + wave[1]) / 2;
  if (dashes !== undefined) return dashes[0];
  return labels.length === 1 ? (pulse ?? 0.5) : (dots?.[0] ?? 0.5);
};

/**
 * Puts each label under its part of the drawing, in points, with nothing cut off (spec 0012).
 * The second label belongs to the moving dot, so it is placed first and the other one gives way.
 * Both margins are 0 when the labels do not fit on one line, because then they wrap.
 */
export const placeLabels = (timeline: Timeline, widths: LabelWidths, gap: number): LabelPlaces => {
  const { row, first: firstWidth, second: secondWidth } = widths;
  const centred = clamp(centreOfFirst(timeline) * row - firstWidth / 2, row - firstWidth);
  if (timeline.labels.length === 1) return { first: centred, second: 0 };

  const needed = firstWidth + gap + secondWidth;
  if (needed > row) return { first: 0, second: 0 };

  const wanted = timeline.wave === undefined ? centred : timeline.wave[0] * row;
  const secondLeft = Math.max(
    firstWidth + gap,
    clamp((timeline.pulse ?? 1) * row - secondWidth / 2, row - secondWidth),
  );
  const first = Math.min(wanted, secondLeft - gap - firstWidth);
  return { first, second: secondLeft - gap - firstWidth - first };
};
