# Tense map

The first page of the `Czasy` tab, at route `/tenses`: `Mapa czasów`, the learned count line and the 12 tenses as tiles (3 time frames × 4 aspects). Moved out of home by [spec 0011](../../../docs/specs/0011-main-menu-and-search/index.md); how the map works is in [spec 0005](../../../docs/specs/0005-home-tense-map/index.md).

## Layout

- `index.ts`: the only door. Exports `TenseMapScreen`, re-exported by the thin route `src/app/(tenses)/tenses.tsx`.
- `screens/tense-map-screen.tsx`: the page. It passes `openTopic` and `isLearned` to the map.
- `views/tense-map.tsx`: `TenseMap`, built from `getTenseGrid()`. `TIME_FRAME_ICONS` holds the SF Symbol per time frame. The time frame names come from `TENSE_TIME_LABELS` in lessons, not from this folder.
- `tense-map-copy.ts`: the page title.

## Rules

- A new tense lesson shows up with no change here. The count is worked out on every render, never stored.
- Missing data never crashes: a missing tense slot keeps the grid shape (empty space in two columns, nothing in one column).
- Tiles use `TopicCard` with `layout="tile"`. At or above `sizes.gridMaxFontScale` (in `src/ui/theme.ts`) each block shows one tile per row. If a word ever breaks mid word on a narrow screen, lower that value and record it in `docs/design.md`.
- Imports only `@/features/lessons`, `@/features/progress`, `@/ui`, React, React Native, `expo-router` and its own files, and only `src/app` imports it. `__tests__/search/boundaries.test.ts` enforces it for this folder and search.
- Tests: `__tests__/tense-map/`.

_Drafted by /sync from the introducing change, worth a quick human pass._
