import { StyleSheet } from 'react-native';

import { AppText } from './app-text';
import { PressableScale, type PressableScaleProps } from './pressable-scale';
import { createThemedStyles, useThemedStyles } from './themed-styles';

export type TextLinkProps = Omit<PressableScaleProps, 'children' | 'style' | 'role'> & {
  readonly children: string;
};

const themed = createThemedStyles(({ sizes }) =>
  StyleSheet.create({
    link: { alignSelf: 'flex-start', minHeight: sizes.minTouch, justifyContent: 'center' },
    text: { textDecorationLine: 'underline' },
  }),
);

/**
 * A standalone underlined text link, at least `minTouch` tall. The link role sits on a
 * `Pressable`, because iOS reads a lone `Text` with `role="link"` as static text.
 */
export function TextLink({ children, ...rest }: TextLinkProps) {
  const styles = useThemedStyles(themed);

  return (
    <PressableScale {...rest} role="link" style={styles.link}>
      <AppText tone="accentText" style={styles.text}>
        {children}
      </AppText>
    </PressableScale>
  );
}
