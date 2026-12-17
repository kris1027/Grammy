import { learnedCountLine } from '@/features/progress';

import { CATEGORY_NOT_READY } from './grammar-map-copy';
import { hasWrittenLessons, type CategoryCounts } from './model/category-counts';

const countLine = (counts: CategoryCounts, notReady: string): string =>
  hasWrittenLessons(counts) ? learnedCountLine(counts.learned, counts.written) : notReady;

/** The line on the card and on the page: the learned count, or that nothing is written yet. */
export const categoryCountLine = (counts: CategoryCounts): string =>
  countLine(counts, CATEGORY_NOT_READY);

/** The same line inside a spoken label, where the not ready text sits mid sentence. */
export const spokenCountLine = (counts: CategoryCounts): string =>
  countLine(counts, CATEGORY_NOT_READY.toLowerCase());
