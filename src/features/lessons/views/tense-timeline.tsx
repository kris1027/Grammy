import { useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Circle, Line, Path, Svg } from 'react-native-svg';

import { AppText } from '@/ui/app-text';
import { WAVE_LENGTH } from '@/ui/motion';
import { LoopingMotion } from '@/ui/moving';
import { sizes, spacing, typeScale } from '@/ui/theme';
import { createThemedStyles, useThemedStyles } from '@/ui/themed-styles';
import { useTheme } from '@/ui/use-theme';

import type { Timeline } from '../model/types';
import { placeLabels, type LabelWidths } from './place-labels';

export const NOW_LABEL = 'teraz';

const HEIGHT = sizes.timeline;
const MIDDLE = HEIGHT / 2;
const DOT_RADIUS = sizes.timelineDot / 2;
const NOW_TICK = sizes.timelineTick / 2;
/** Longer than any phone is wide, plus the one period the loop moves by. */
const WAVE_PERIODS = 24;
const HALF_WAVE = WAVE_LENGTH / 2;
const WAVE_PATH = `M0 ${MIDDLE}q${HALF_WAVE / 2}-10 ${HALF_WAVE} 0${`t${HALF_WAVE} 0`.repeat(2 * WAVE_PERIODS - 1)}`;
const LABEL_GAP = spacing.md;

const percent = (place: number): `${number}%` => `${place * 100}%`;

const themed = createThemedStyles(({ colors }) =>
  StyleSheet.create({
    timeline: { gap: spacing.xs },
    drawing: { height: HEIGHT },
    wave: { position: 'absolute', top: 0, height: HEIGHT, overflow: 'hidden' },
    pulse: {
      position: 'absolute',
      top: MIDDLE - DOT_RADIUS,
      width: 2 * DOT_RADIUS,
      height: 2 * DOT_RADIUS,
      marginLeft: -DOT_RADIUS,
      borderRadius: DOT_RADIUS,
      backgroundColor: colors.accentText,
    },
    labels: { flexDirection: 'row', flexWrap: 'wrap', columnGap: LABEL_GAP },
    second: { fontWeight: typeScale.strong.fontWeight },
  }),
);

/** `teraz` centred on its place. At either end it stays inside the drawing. */
const nowStyle = (now: number) => {
  if (now === 0) return { alignItems: 'flex-start' } as const;
  if (now === 1) return { alignItems: 'flex-end' } as const;
  return { alignItems: 'center', width: '100%', marginLeft: percent(now - 0.5) } as const;
};

export type TenseTimelineProps = {
  readonly timeline: Timeline;
  /** `endless` while you see the page, `short` stops within 5 seconds, beside text you read. */
  readonly motion: 'endless' | 'short';
};

/**
 * When a tense happens, as one small drawing (spec 0012). Hidden from VoiceOver: say
 * `timeline.spoken` on the card around it.
 */
export function TenseTimeline({ timeline, motion }: TenseTimelineProps) {
  const styles = useThemedStyles(themed);
  const { colors } = useTheme();
  const { now, wave, dashes, dots = [], pulse, labels } = timeline;
  const short = motion === 'short';

  return (
    <View
      testID="tense-timeline"
      style={styles.timeline}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={nowStyle(now)}>
        <AppText variant="caption">{NOW_LABEL}</AppText>
      </View>
      <View style={styles.drawing}>
        <Svg width="100%" height={HEIGHT}>
          <Line
            x1="0"
            x2="100%"
            y1={MIDDLE}
            y2={MIDDLE}
            stroke={colors.accentTrack}
            strokeWidth={sizes.timelineLine}
          />
          <Line
            x1={percent(now)}
            x2={percent(now)}
            y1={MIDDLE - NOW_TICK}
            y2={MIDDLE + NOW_TICK}
            stroke={colors.inkMuted}
            // Half of it is cut off at either end, so it is twice as thick there.
            strokeWidth={(now === 0 || now === 1 ? 2 : 1) * sizes.timelineLine}
          />
          {dashes !== undefined && (
            <Line
              x1={percent(dashes[0])}
              x2={percent(dashes[1])}
              y1={MIDDLE}
              y2={MIDDLE}
              stroke={colors.accentStroke}
              strokeWidth={sizes.timelineStroke}
              strokeDasharray="6 5"
            />
          )}
        </Svg>
        {wave !== undefined && (
          <View
            style={[styles.wave, { left: percent(wave[0]), width: percent(wave[1] - wave[0]) }]}
          >
            <LoopingMotion name="wave" short={short}>
              <Svg width={WAVE_PERIODS * WAVE_LENGTH} height={HEIGHT}>
                <Path
                  d={WAVE_PATH}
                  fill="none"
                  stroke={colors.accentStroke}
                  strokeWidth={sizes.timelineStroke}
                />
              </Svg>
            </LoopingMotion>
          </View>
        )}
        {pulse !== undefined && (
          <LoopingMotion
            name="pulse"
            short={short}
            style={[styles.pulse, { left: percent(pulse) }]}
          />
        )}
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height={HEIGHT}>
            {dots.map((dot) => (
              <Circle
                key={dot}
                cx={percent(dot)}
                cy={MIDDLE}
                r={DOT_RADIUS}
                fill={colors.accentText}
              />
            ))}
          </Svg>
        </View>
      </View>
      <TimelineLabels timeline={timeline} first={labels[0]} second={labels[1]} />
    </View>
  );
}

type TimelineLabelsProps = {
  readonly timeline: Timeline;
  readonly first: string;
  readonly second: string | undefined;
};

function TimelineLabels({ timeline, first, second }: TimelineLabelsProps) {
  const styles = useThemedStyles(themed);
  const [widths, setWidths] = useState<Partial<LabelWidths>>({});
  const measure =
    (key: keyof LabelWidths) =>
    ({ nativeEvent: { layout } }: LayoutChangeEvent) =>
      setWidths((current) =>
        current[key] === layout.width ? current : { ...current, [key]: layout.width },
      );

  const { row, first: firstWidth, second: secondWidth = 0 } = widths;
  const places =
    row === undefined || firstWidth === undefined
      ? { first: 0, second: 0 }
      : placeLabels(timeline, { row, first: firstWidth, second: secondWidth }, LABEL_GAP);

  return (
    <View style={styles.labels} onLayout={measure('row')}>
      <AppText
        variant="caption"
        onLayout={measure('first')}
        style={{ marginLeft: places.first }}
        accessibilityLanguage="en-US"
      >
        {first}
      </AppText>
      {second !== undefined && (
        <AppText
          variant="caption"
          tone="accentText"
          onLayout={measure('second')}
          style={[styles.second, { marginLeft: places.second }]}
          accessibilityLanguage="en-US"
        >
          {second}
        </AppText>
      )}
    </View>
  );
}
