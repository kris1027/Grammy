import { View } from 'react-native';

import { Icon } from './icon';
import { sizes } from './theme';

/** The green check of a learned lesson. Decorative: say it in the label of the row or card. */
export function LearnedMark() {
  return (
    <View testID="learned-mark">
      <Icon name="checkmark.circle.fill" color="success" size={sizes.check} />
    </View>
  );
}
