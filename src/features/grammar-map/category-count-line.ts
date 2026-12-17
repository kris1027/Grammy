import { learnedCountLine } from '@/features/progress';

import { CATEGORY_NOT_READY } from './grammar-map-copy';
import type { CategoryCounts } from './model/category-counts';

/** The line on the card and on the page: the learned count, or that nothing is written yet. */
export const categoryCountLine = ({ learned, written }: CategoryCounts): string =>
  written === 0 ? CATEGORY_NOT_READY : learnedCountLine(learned, written);
