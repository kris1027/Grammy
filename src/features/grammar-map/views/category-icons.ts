import type { CategoryId } from '@/features/lessons';
import type { SymbolName } from '@/ui/icon';

/** Every category except the tenses, which home shows as the tense map. */
export type CardCategoryId = Exclude<CategoryId, 'tenses'>;

/** Decorative. A new category fails `pnpm typecheck` until it has an icon here. */
export const CATEGORY_ICONS: Readonly<Record<CardCategoryId, SymbolName>> = {
  'tense-guide': 'arrow.left.arrow.right',
  'sentences-and-questions': 'questionmark.bubble',
  'nouns-and-articles': 'cube',
  quantifiers: 'number',
  pronouns: 'person.2',
  'adjectives-and-adverbs': 'paintpalette',
  prepositions: 'mappin.and.ellipse',
  'verb-forms': 'figure.walk',
  'modal-verbs': 'key',
  'words-and-spelling': 'textformat.abc',
  conditionals: 'arrow.triangle.branch',
  passive: 'arrow.triangle.swap',
  'reported-speech': 'quote.bubble',
  clauses: 'link',
  'advanced-grammar': 'graduationcap',
};
