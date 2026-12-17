import type { Category } from '@/features/lessons';
import { joinLabel, withoutFinalPeriod } from '@/ui/spoken-text';

import { spokenCountLine } from '../category-count-line';
import { spokenLevel } from '../grammar-map-copy';
import type { CategoryCounts } from '../model/category-counts';

/** What VoiceOver reads for the whole card (spec 0009, AC-11). */
export const categoryCardLabel = (
  category: Category,
  range: string | undefined,
  counts: CategoryCounts,
): string =>
  joinLabel([
    category.title,
    range === undefined ? undefined : spokenLevel(range),
    spokenCountLine(counts),
    withoutFinalPeriod(category.summary),
  ]);
