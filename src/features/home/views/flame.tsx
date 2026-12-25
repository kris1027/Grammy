import { useWindowDimensions } from 'react-native';
import { Path, Svg } from 'react-native-svg';

import { sizes } from '@/ui/theme';
import { useTheme } from '@/ui/use-theme';

const OUTER =
  'M12 2c1 4 7 6.500 7 12.500A7 7 0 0 1 5 14.500C5 11 7 9.500 8 8c.5 2 1.500 3 2.500 3C10 8 10.500 5 12 2z';
const INNER =
  'M12 12c.8 2 3.200 3 3.200 5.500a3.200 3.200 0 0 1-6.400 0c0-2 1.900-3.200 3.200-5.500z';

export type FlameProps = {
  /** Orange once today's goal is reached, grey before. */
  readonly lit: boolean;
};

/** The flame of the streak. Decorative: the streak's label says whether the goal is reached. */
export function Flame({ lit }: FlameProps) {
  const { colors } = useTheme();
  const { fontScale } = useWindowDimensions();
  const side = sizes.flame * Math.min(fontScale, sizes.maxGraphicScale);

  return (
    <Svg width={side} height={side} viewBox="0 0 24 24">
      <Path testID="flame" d={OUTER} fill={lit ? colors.accentStroke : colors.inkMuted} />
      <Path d={INNER} fill={lit ? colors.accentTrack : colors.divider} />
    </Svg>
  );
}
