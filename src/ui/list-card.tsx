import { Children, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card } from './card';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type ListCardProps = {
  /** `ListRow`s, each with a key. */
  readonly children: ReactNode;
};

const themed = createThemedStyles(({ border, colors }) =>
  StyleSheet.create({
    divided: { borderTopWidth: border.hairline, borderTopColor: colors.divider },
  }),
);

/** The grouped list: rows on one card, with a hairline between them. */
export function ListCard({ children }: ListCardProps) {
  const styles = useThemedStyles(themed);

  return (
    <Card flush>
      {Children.map(children, (row, index) => (
        <View style={index > 0 && styles.divided}>{row}</View>
      ))}
    </Card>
  );
}
