# Search

The `Szukaj` tab, at route `/search`: the system search field over every lesson, then over what matches, all offline. Governing spec: [docs/specs/0011-main-menu-and-search/index.md](../../../docs/specs/0011-main-menu-and-search/index.md) (*Search rules* has the exact matching and ranking).

## Layout

- `index.ts`: the only door. Exports `SearchScreen` (re-exported by the thin route `src/app/(search)/search.tsx`) and `SEARCH_TITLE` (the native header title in the shared `_layout.tsx`).
- `model/`: pure functions. `foldWords` turns text into plain words (no capitals, accents or apostrophes), `buildSearchIndex` makes one entry per catalog topic, `searchLessons` returns `browse` or ranked `results`. `FIELDS` holds the field order, best first.
- `screens/search-screen.tsx`: the typed text, the native field, the scroll to the top and the VoiceOver announcement.
- `views/`: `BrowseList` (every lesson under its category), `ResultList`, `LessonRow` and `NoResults`. A row takes `facts`, each with its `line` on screen and its `spoken` form, so the two stay together.
- `search-copy.ts`: every Polish string in this folder.

## Rules

- The catalog is the only list of lessons. A new topic shows up here by itself, and its hidden words live in `src/features/lessons/content/keywords.ts`.
- Search looks at the title, subtitle, keywords, category name and summary, plus the captioned tables of the full word lists named in `WORD_LIST_IDS`. It reads no other lesson text and does not correct typos.
- Write to the native field (`setText`) only when the page gets focus again, never while you type: a write arrives late and wipes newer letters.
- iOS may empty the field as you leave the page. An empty change counts only while the page is focused, or on cancel.
- Keep the header solid (`headerTransparent: false`), or `scrollTo` 0 tucks the first row under it.
- Nothing is saved. The typed text lives in state and survives because tabs stay mounted.
- Imports only `@/features/lessons`, `@/features/progress`, `@/ui`, React, React Native, `expo-router` and its own files, and only `src/app` imports it. The one exception is an `import type` from `react-native-screens`. `__tests__/search/boundaries.test.ts` enforces it.
- Tests: `__tests__/search/`, plus `__tests__/lessons/keywords.test.ts` for the hidden words.

_Drafted by /sync from the introducing change, worth a quick human pass._
