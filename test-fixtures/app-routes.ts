// The route map of `src/app` for `renderRouter`, in one place, so tests run through the
// real tabs, stacks and shared pages (spec 0011). `app-routes.test.ts` checks that it
// matches the files.

import CategoryRoute from '@/app/(start,tenses,topics,search)/category/[id]';
import LessonRoute from '@/app/(start,tenses,topics,search)/lesson/[id]';
import * as tabStack from '@/app/(start,tenses,topics,search)/_layout';
import SearchRoute from '@/app/(search)/search';
import StartRoute from '@/app/(start)/index';
import TensePickerRoute from '@/app/(tenses)/choose-tense';
import TensesRoute from '@/app/(tenses)/tenses';
import TopicsRoute from '@/app/(topics)/topics';
import RootLayout from '@/app/_layout';
import * as nativeIntent from '@/app/+native-intent';

/**
 * In the order Metro lists the files, by name. When a link fits more than one tab, Expo
 * Router takes the first, so another order here would hide a link that opens in the wrong tab.
 */
export const appRoutes = {
  '(search)/search': SearchRoute,
  '(start)/index': StartRoute,
  // The whole module: Expo Router reads its `unstable_settings` too.
  '(start,tenses,topics,search)/_layout': tabStack,
  '(start,tenses,topics,search)/category/[id]': CategoryRoute,
  '(start,tenses,topics,search)/lesson/[id]': LessonRoute,
  '(tenses)/choose-tense': TensePickerRoute,
  '(tenses)/tenses': TensesRoute,
  '(topics)/topics': TopicsRoute,
  '+native-intent': nativeIntent,
  _layout: RootLayout,
};
