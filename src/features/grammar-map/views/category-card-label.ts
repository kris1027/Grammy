import type { Category } from '@/features/lessons';
import { withoutFinalPeriod } from '@/ui/spoken-text';

import { categoryCountLine } from '../category-count-line';
import { CATEGORY_NOT_READY } from '../grammar-map-copy';
import type { CategoryCounts } from '../model/category-counts';

/** What VoiceOver reads for the whole card (spec 0009, AC-11). */
export const categoryCardLabel = (category: Category, counts: CategoryCounts): string =>
  [
    category.title,
    counts.written === 0 ? CATEGORY_NOT_READY.toLowerCase() : categoryCountLine(counts),
    withoutFinalPeriod(category.summary),
  ].join(', ');
