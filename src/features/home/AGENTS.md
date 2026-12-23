# Home

The home screen at route `/`: title, the start card, the intro with its `Jak to działa?` link, the guide card, the tense map (3 time frames × 4 aspects) and `Inne tematy`. Governing spec: [docs/specs/0005-home-tense-map/index.md](../../../docs/specs/0005-home-tense-map/index.md).

## Layout

- `home-screen.tsx`: `HomeScreen`, re-exported by the thin route `src/app/index.tsx`. Also exports its own `openTopic`; `@/features/lessons` now exports a shared one (moving home to it is a spec 0007 follow up).
- `home-copy.ts`: every Polish string on the screen outside `Inne tematy`, plus `START_TOPIC_ID` (the lesson the first launch card opens). The intro link opens `GUIDE_TOPIC_ID` from `@/features/lessons`. Change copy here, not in the views.
- `start-block.ts`: `startBlockFor`, which picks the start block (`Zacznij tutaj`, `Kontynuuj`, `Następna lekcja` or nothing) from the last lesson, the learned marks and `writtenTopicOrder()`, every render, never stored (spec 0006).
- `views/tense-map.tsx`: `TenseMap`, built from `getTenseGrid()`. `TIME_FRAME_ICONS` holds the SF Symbol per time frame. The time frame names come from `TENSE_TIME_LABELS` in `src/features/lessons`, not from this folder.
- `views/guide-card.tsx`: `GuideCard`, the plain card under the intro that opens `/choose-tense` (spec 0007).
- `Inne tematy` is `CategoryList` from `@/features/grammar-map` (spec 0009): one card per category outside the tenses. Its views and copy live there.

## Rules

- All content comes from `@/features/lessons` (the only door). Home never hardcodes a topic list: a new tense lesson or a new category shows up with no home code change (a new category needs an icon in `src/features/grammar-map`).
- Missing data never crashes: a missing start topic drops the whole start block, a missing guide lesson drops the intro link, a missing tense slot keeps the grid shape (empty space in two columns, nothing in one column), and an empty `Inne tematy` drops the section.
- Tiles use `TopicCard` with `layout="tile"`. At or above `sizes.gridMaxFontScale` (in `src/ui/theme.ts`) each block shows one tile per row. If a word ever breaks mid word on a narrow screen, lower that value and record it in `docs/design.md`.
- Learned marks and the last lesson come from `@/features/progress` (`useProgress`), never from storage.
- Tests: `__tests__/home/home-screen.test.tsx`, `__tests__/home/start-block.test.ts`, `__tests__/home/home-guide.test.tsx`.

_Drafted by /sync from the introducing change, worth a quick human pass._
