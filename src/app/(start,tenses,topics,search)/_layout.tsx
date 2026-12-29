import { Stack, useIsFocused } from 'expo-router';
import type { ReactNode } from 'react';

import { PICKER_TITLE } from '@/features/tense-picker';
import { SEARCH_TITLE } from '@/features/search';
import { PageMotionProvider } from '@/ui/page-motion';
import { useTheme } from '@/ui/use-theme';

/** The first page of each tab, so a page opened from outside has it behind (spec 0011, AC-8). */
export const unstable_settings = {
  anchor: 'index',
  tenses: { anchor: 'tenses' },
  topics: { anchor: 'topics' },
  search: { anchor: 'search' },
};

export type TabSegment = '(start)' | '(tenses)' | '(topics)' | '(search)';

export type TabStackProps = {
  /** The tab this stack draws, filled in by Expo Router. */
  readonly segment: TabSegment;
};

/** Around every page, so its motion starts when you first see it (spec 0012, AC-14). */
function Page({ children }: { readonly children: ReactNode }) {
  return <PageMotionProvider focused={useIsFocused()}>{children}</PageMotionProvider>;
}

/** One stack per tab: the tab's own pages, then the lesson and category pages they all share. */
export default function TabStack({ segment }: TabStackProps) {
  const { colors, typeScale } = useTheme();

  return (
    <Stack
      screenLayout={({ children }) => <Page>{children}</Page>}
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.page },
        headerShadowVisible: false,
        headerTintColor: colors.accentText,
        headerTitleStyle: {
          fontSize: typeScale.headline.fontSize,
          fontWeight: typeScale.headline.fontWeight,
          color: colors.ink,
        },
        headerBackTitle: 'Wstecz',
        headerBackButtonDisplayMode: 'default',
      }}
    >
      {segment === '(start)' && <Stack.Screen name="index" options={{ headerShown: false }} />}
      {segment === '(tenses)' && <Stack.Screen name="tenses" options={{ headerShown: false }} />}
      {segment === '(tenses)' && (
        <Stack.Screen name="choose-tense" options={{ title: PICKER_TITLE }} />
      )}
      {segment === '(topics)' && <Stack.Screen name="topics" options={{ headerShown: false }} />}
      {segment === '(search)' && <Stack.Screen name="search" options={{ title: SEARCH_TITLE }} />}
      <Stack.Screen name="lesson/[id]" options={{ title: '' }} />
      <Stack.Screen name="category/[id]" options={{ title: '' }} />
    </Stack>
  );
}
