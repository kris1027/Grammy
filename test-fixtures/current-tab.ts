import { act, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { screen } from 'expo-router/testing-library';

// All four tabs stay mounted, so `screen` finds text in the tabs you do not see. These look
// only inside the selected one (spec 0011). The names are react-native-screens internals, so
// check them first if an upgrade breaks a test.

export const currentTabNode = () => {
  const [host] = screen.container.queryAll((node) => node.type === 'RNSTabsHostIOS');
  const key: unknown = host?.props.navStateRequest?.selectedScreenKey;
  const [tab] = screen.container.queryAll(
    (node) => node.type === 'RNSTabsScreenIOS' && node.props.screenKey === key,
  );
  if (tab === undefined) throw new Error('no selected tab');
  return tab;
};

/** The pages open in the selected tab, first page first. */
export const openPages = () => currentTabNode().queryAll((node) => node.type === 'RNSScreen');

/** The page on top of the selected tab: the one you see. */
export const currentPageNode = () => {
  const page = openPages().at(-1);
  if (page === undefined) throw new Error('no page in the selected tab');
  return page;
};

/** Queries for the selected tab, with the pages under the top one: `currentTab().getByRole()`. */
export const currentTab = () => within(currentTabNode());

/** Queries for the page you see. */
export const currentPage = () => within(currentPageNode());

export type TabPath = '/' | '/tenses' | '/topics' | '/search';

/** Goes to a tab by its first page's address. That page must be the only one open there. */
export const goToTab = (path: TabPath) =>
  act(async () => {
    router.navigate(path);
  });
