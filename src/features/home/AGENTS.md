# Home

The first page of the `Start` tab, at route `/`: the logo and the start card, and nothing else. Governing specs: [0005](../../../docs/specs/0005-home-tense-map/index.md), with the layout replaced by [0011](../../../docs/specs/0011-main-menu-and-search/index.md) (the tense map, with the intro and the picker card, and the categories have their own tabs).

## Layout

- `home-screen.tsx`: `HomeScreen`, re-exported by the thin route `src/app/(start)/index.tsx`. Opens lessons with the shared `openTopic` from `@/features/lessons`.
- `home-copy.ts`: every Polish string on the screen, plus `START_TOPIC_ID` (the lesson the first launch card opens). Change copy here, not in the views.
- `start-block.ts`: `startBlockFor`, which picks the start block (`Zacznij tutaj`, `Kontynuuj`, `Następna lekcja`, the all learned message or nothing) from the last lesson, the learned marks and `writtenTopicOrder()`, every render, never stored (spec 0006).
- `views/logo.tsx`: `Logo`, the splash bubble for light or dark at `sizes.logo`. It is the page's level 1 heading for VoiceOver, so keep its label.

## Rules

- All content comes from `@/features/lessons` (the only door). Home never hardcodes a topic list: a new lesson joins the start card order with no home code change.
- Missing data never crashes: a missing start topic drops the whole start block, and only `all-learned` shows `Wszystkie lekcje nauczone!`.
- Learned marks and the last lesson come from `@/features/progress` (`useProgress`), never from storage.
- Tests: `__tests__/home/home-screen.test.tsx`, `__tests__/home/start-block.test.ts`, `__tests__/home/home-guide.test.tsx`.

_Drafted by /sync from the introducing change, worth a quick human pass._
