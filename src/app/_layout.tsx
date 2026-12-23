import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ProgressProvider } from '@/features/progress';
import { PICKER_TITLE } from '@/features/tense-picker';
import { useTheme } from '@/ui/use-theme';

export default function RootLayout() {
  const { scheme, colors, typeScale } = useTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <ProgressProvider>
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
        <Stack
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
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="lesson/[id]" options={{ title: '' }} />
          <Stack.Screen name="category/[id]" options={{ title: '' }} />
          <Stack.Screen name="choose-tense" options={{ title: PICKER_TITLE }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ProgressProvider>
  );
}
