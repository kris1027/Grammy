import type { ReactNode, RefObject } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewProps,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { createThemedStyles, useThemedStyles } from './themed-styles';

const ALL_EDGES: readonly Edge[] = ['top', 'right', 'bottom', 'left'];

/** For a screen under a native header, which already covers the top safe area. */
export const UNDER_HEADER_EDGES: readonly Edge[] = ['left', 'right', 'bottom'];

type PassedProps = Pick<
  ScrollViewProps,
  | 'keyboardDismissMode'
  | 'keyboardShouldPersistTaps'
  | 'automaticallyAdjustKeyboardInsets'
  | 'onScroll'
  | 'onScrollEndDrag'
  | 'onMomentumScrollEnd'
  | 'onContentSizeChange'
>;

/** The scroll and keyboard props go straight to the ScrollView. Ignored when `scroll` is false. */
export type ScreenProps = PassedProps & {
  readonly children: ReactNode;
  /** Default true. */
  readonly scroll?: boolean;
  /**
   * Default all four. Under a native header pass `UNDER_HEADER_EDGES`. A scrolling page never
   * pads the bottom, because iOS already insets it for the tab bar it scrolls behind.
   */
  readonly edges?: readonly Edge[];
  /** Default 16. Ignored when `scroll` is false. */
  readonly scrollEventThrottle?: number;
  /** Lets the screen scroll itself, for example to a result. Ignored when `scroll` is false. */
  readonly scrollRef?: RefObject<ScrollViewInstance | null>;
};

const themed = createThemedStyles(({ colors, spacing }) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.page },
    content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
    fill: { flex: 1 },
  }),
);

/** The page every screen sits on: page background, side padding, safe areas. */
export function Screen({
  children,
  scroll = true,
  edges = ALL_EDGES,
  scrollEventThrottle = 16,
  scrollRef,
  ...passed
}: ScreenProps) {
  const styles = useThemedStyles(themed);

  return (
    <SafeAreaView
      edges={scroll ? edges.filter((edge) => edge !== 'bottom') : edges}
      style={styles.root}
    >
      {scroll ? (
        <ScrollView
          {...passed}
          ref={scrollRef}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.content}
          scrollEventThrottle={scrollEventThrottle}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fill, styles.content]}>{children}</View>
      )}
    </SafeAreaView>
  );
}
