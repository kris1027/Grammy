# Grammar map

The category cards under `Inne tematy` on home, and the page at `/category/[id]` that lists one category's topics. Governing spec: [docs/specs/0009-full-grammar-map/index.md](../../../docs/specs/0009-full-grammar-map/index.md), which also holds the full topic list and what each lesson must cover.

## Layout

- `index.ts`: the only door. Exports `CategoryList` (used by home) and `CategoryScreen` (re-exported by the thin route `src/app/category/[id].tsx`).
- `grammar-map-copy.ts`: the Polish strings of this folder. The learned count wording is `learnedCountLine` in `@/features/progress`, shared with the tense map; `category-count-line.ts` picks between it and `Lekcje jeszcze niegotowe`, on screen and in the spoken label.
- `model/`: pure functions. `categoryCounts` counts written topics only, `hasWrittenLessons` is the one check for the grey state, `levelRange` gives `A1`, `A1 do B1` or undefined.
- `open-category.ts`: `openCategory(id)`, pushes `/category/[id]`.
- `screens/category-screen.tsx`: one screen for every category, or the shared `NotFoundPage` from lessons for an unknown id.
- `views/`: `CategoryList`, `CategoryCard`, its VoiceOver label (`category-card-label.ts`) and `CATEGORY_ICONS` (`category-icons.ts`).

## Rules

- The catalog in lessons is the only list of categories and topics. A new category needs one line here, its icon in `CATEGORY_ICONS`; `pnpm typecheck` fails until it has one. A new topic or lesson needs nothing here.
- `tenses` never gets a card, because home shows it as the tense map. `/category/tenses` still works, but nothing links to it.
- Counts, level ranges and the grey state are worked out on every render, never stored.
- An unknown, missing or repeated `id` param shows the not found page and never throws.
- Imports only `@/features/lessons`, `@/features/progress`, `@/ui`, React, React Native, `expo-router` and its own files; lessons and progress never import it. `__tests__/grammar-map/boundaries.test.ts` enforces it.
- Tests: `__tests__/grammar-map/`, plus the 15 cards on the real catalog in `__tests__/home/home-guide.test.tsx`.

_Drafted by /sync from the introducing change, worth a quick human pass._
