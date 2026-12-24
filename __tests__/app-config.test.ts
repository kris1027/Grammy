import { themes } from '@/ui/theme';

import { expo } from '../app.json';

// These settings only take effect in a real build. The tests stop them from
// changing by accident; `/check verify` still has to check them on the iPhone.

test('keeps the app in portrait (covers: AC-3)', () => {
  expect(expo.orientation).toBe('portrait');
});

test('lets the app follow the iPhone light or dark setting (covers: AC-3)', () => {
  expect(expo.userInterfaceStyle).toBe('automatic');
});

test('builds for iPhone only', () => {
  expect(expo.platforms).toEqual(['ios']);
  expect(expo.ios.supportsTablet).toBe(false);
});

// Spec 0001: a different identifier installs a second app, without your saved progress.
test('keeps the same bundle identifier', () => {
  expect(expo.ios.bundleIdentifier).toBe('com.personal.grammygrammar');
});

const pluginOptions = (name: string): Record<string, unknown> | undefined => {
  const entry = expo.plugins.find((plugin) => Array.isArray(plugin) && plugin[0] === name);
  return Array.isArray(entry) ? (entry[1] as Record<string, unknown>) : undefined;
};

test('bundles no font: every text uses the system font (covers spec 0010: AC-3)', () => {
  expect(JSON.stringify(expo.plugins)).not.toContain('expo-font');
});

test('paints the splash in the page colours, light and dark (covers spec 0010: AC-6)', () => {
  expect(pluginOptions('expo-splash-screen')).toMatchObject({
    backgroundColor: themes.light.colors.page,
    image: './assets/images/splash-icon.png',
    dark: {
      backgroundColor: themes.dark.colors.page,
      image: './assets/images/splash-icon-dark.png',
    },
  });
});

test('keeps the app icon in the .icon file', () => {
  expect(expo.ios.icon).toBe('./assets/expo.icon');
});

// Spec 0011: the system's own words (the search tab, clear, cancel) follow the app language.
test('says the app is Polish (covers spec 0011: AC-19)', () => {
  expect(expo.ios.infoPlist).toMatchObject({
    CFBundleDevelopmentRegion: 'pl',
    CFBundleLocalizations: ['pl'],
  });
});
