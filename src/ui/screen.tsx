import type { ReactNode, RefObject } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type ScrollViewProps,
  type ScrollViewInstance,
  type NativeSyntheticEvent,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { createThemedStyles, useThemedStyles } from './themed-styles';

const ALL_EDGES: readonly Edge[] = ['top', 'right', 'bottom', 'left'];

/** For a screen under a native header, which already covers the top safe area. */
export const UNDER_HEADER_EDGES: readonly Edge[] = ['left', 'right', 'bottom'];

type KeyboardProps = Pick<
  ScrollViewProps,
  'keyboardDismissMode' | 'keyboardShouldPersistTaps' | 'automaticallyAdjustKeyboardInsets'
>;

/** The keyboard props go straight to the ScrollView. */
export type ScreenProps = KeyboardProps & {
  readonly children: ReactNode;
  /** Default true. */
  readonly scroll?: boolean;
  /**
   * Default all four. Under a native header pass `UNDER_HEADER_EDGES`. A scrolling page never
   * pads the bottom, because iOS already insets it for the tab bar it scrolls behind.
   */
  readonly edges?: readonly Edge[];
  /** Passed to the ScrollView. Ignored when `scroll` is false. */
  readonly onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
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
  onScroll,
  scrollEventThrottle = 16,
  scrollRef,
  keyboardDismissMode,
  keyboardShouldPersistTaps,
  automaticallyAdjustKeyboardInsets,
}: ScreenProps) {
  const styles = useThemedStyles(themed);

  return (
    <SafeAreaView
      edges={scroll ? edges.filter((edge) => edge !== 'bottom') : edges}
      style={styles.root}
    >
      {scroll ? (
        <ScrollView
          ref={scrollRef}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.content}
          onScroll={onScroll}
          scrollEventThrottle={scrollEventThrottle}
          keyboardDismissMode={keyboardDismissMode}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          automaticallyAdjustKeyboardInsets={automaticallyAdjustKeyboardInsets}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.fill, styles.content]}>{children}</View>
      )}
    </SafeAreaView>
  );
}
