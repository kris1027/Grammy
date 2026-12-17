import type { CategoryId } from '@/features/lessons';
import type { SymbolName } from '@/ui/icon';

/** Every category except the tenses, which home shows as the tense map. */
export type CardCategoryId = Exclude<CategoryId, 'tenses'>;

/** Decorative. A new category fails `pnpm typecheck` until it has an icon here. */
export const CATEGORY_ICONS: Readonly<Record<CardCategoryId, SymbolName>> = {
  'tense-guide': 'arrow.left.arrow.right',
  'nouns-and-articles': 'cube',
};
