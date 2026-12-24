# Grammar map

The first page of the `Tematy` tab, at `/topics`, with one row per category, and the page at `/category/[id]` that lists one category's topics. Governing specs: [0009](../../../docs/specs/0009-full-grammar-map/index.md), which also holds the full topic list and what each lesson must cover, and [0011](../../../docs/specs/0011-main-menu-and-search/index.md) for the rows, which replaced the category cards on home.

## Layout

- `index.ts`: the only door. Exports `TopicsScreen` and `CategoryScreen`, re-exported by the thin routes `src/app/(topics)/topics.tsx` and `src/app/(start,tenses,topics,search)/category/[id].tsx`.
- `grammar-map-copy.ts`: the Polish strings of this folder. The learned count wording is `learnedCountLine` in `@/features/progress`, shared with the tense map; `category-count-line.ts` picks between it and `Lekcje jeszcze niegotowe`, on screen and in the spoken label.
- `model/`: pure functions. `categoryCounts` counts written topics only, `hasWrittenLessons` is the one check for the grey state.
- `open-category.ts`: `openCategory(id)`, pushes `/category/[id]`.
- `screens/topics-screen.tsx`: every category outside the tenses as a `ListRow` in one `ListCard` (icon, name, count line, chevron). Summaries and levels stay on the category page.
- `screens/category-screen.tsx`: one screen for every category, or the shared `NotFoundPage` from lessons for an unknown id.
- `views/category-icons.ts`: `CATEGORY_ICONS`.

## Rules

- The catalog in lessons is the only list of categories and topics. A new category needs one line here, its icon in `CATEGORY_ICONS`; `pnpm typecheck` fails until it has one. A new topic or lesson needs nothing here.
- `tenses` never gets a row, because it has its own `Czasy` tab. `/category/tenses` still works, but nothing links to it.
- Counts and the grey state are worked out on every render, never stored.
- An unknown, missing or repeated `id` param shows the not found page and never throws.
- Imports only `@/features/lessons`, `@/features/progress`, `@/ui`, React, React Native, `expo-router` and its own files; lessons and progress never import it. `__tests__/grammar-map/boundaries.test.ts` enforces it.
- Tests: `__tests__/grammar-map/`, with the 15 rows on the real catalog in `topics-screen.test.tsx`.

_Drafted by /sync from the introducing change, worth a quick human pass._
