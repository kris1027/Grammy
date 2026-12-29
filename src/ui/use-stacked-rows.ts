import { useWindowDimensions } from 'react-native';

import { sizes } from './theme';

/** True at large text, when parts that sit side by side go under each other instead. */
export const useStackedRows = (): boolean =>
  useWindowDimensions().fontScale >= sizes.rowStackFontScale;
