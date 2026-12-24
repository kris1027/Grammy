import { router } from 'expo-router';

const closePages = () => {
  if (router.canDismiss()) router.dismissAll();
};

/**
 * Shows the first page of a tab from any tab, and closes every page over it (spec 0011, AC-8).
 * `navigate` alone would stack a second first page on what the target tab has open. The last
 * step waits a frame, because until then the old tab is still the current one.
 */
export const openFirstPage = (href: '/' | '/topics') => {
  closePages();
  router.navigate(href);
  requestAnimationFrame(closePages);
};
