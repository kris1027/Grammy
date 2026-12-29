import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { StatusBar } from 'expo-status-bar';

import { ProgressProvider } from '@/features/progress';
import { ReduceMotionProvider } from '@/ui/reduce-motion';
import { useTheme } from '@/ui/use-theme';

export default function RootLayout() {
  const { scheme, colors } = useTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ProgressProvider>
      <ReduceMotionProvider>
        <ThemeProvider
          value={{
            ...base,
            colors: {
              ...base.colors,
              primary: colors.accentText,
              background: colors.page,
              card: colors.page,
              text: colors.ink,
              border: colors.divider,
              notification: colors.accent,
            },
          }}
        >
          <NativeTabs
            minimizeBehavior="onScrollDown"
            tintColor={colors.accentText}
            iconColor={{ default: colors.inkMuted }}
            labelStyle={{ default: { color: colors.inkMuted } }}
          >
            <NativeTabs.Trigger name="(start)">
              <NativeTabs.Trigger.Icon sf="house" />
              <NativeTabs.Trigger.Label>Start</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="(tenses)">
              <NativeTabs.Trigger.Icon sf="arrow.left.and.right.circle" />
              <NativeTabs.Trigger.Label>Czasy</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="(topics)">
              <NativeTabs.Trigger.Icon sf="square.grid.2x2" />
              <NativeTabs.Trigger.Label>Tematy</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
            {/* Last, so iOS sets it apart. iOS draws its icon and names it in the app language. */}
            <NativeTabs.Trigger name="(search)" role="search">
              <NativeTabs.Trigger.Label>Szukaj</NativeTabs.Trigger.Label>
            </NativeTabs.Trigger>
          </NativeTabs>
          <StatusBar style="auto" />
        </ThemeProvider>
      </ReduceMotionProvider>
    </ProgressProvider>
  );
}
