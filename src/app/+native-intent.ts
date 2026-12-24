import type { NativeIntent } from 'expo-router';

/** A lesson or category link, with or without the app's scheme. */
const SHARED_PAGE = /^(?:[a-z][a-z0-9+.-]*:\/\/)?\/*((?:lesson|category)\/.+)$/i;

/**
 * Every tab has the lesson and category pages, so a plain link fits all four and Expo Router
 * would take the first by file name, `Szukaj`. A link that starts the app names `Start`. When
 * the app is already open the link stays as it is and lands in the current tab (spec 0011, AC-8).
 */
export const redirectSystemPath: NonNullable<NativeIntent['redirectSystemPath']> = ({
  path,
  initial,
}) => (initial ? path.replace(SHARED_PAGE, '/(start)/$1') : path);
