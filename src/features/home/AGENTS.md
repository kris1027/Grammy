# Home

The first page of the `Start` tab, at route `/`, from top to bottom: the header (logo, `Cześć!`, day streak), the lesson card, the daily goal and the quick questions. Governing spec: [0012](../../../docs/specs/0012-daily-learning-start-page/index.md). Which lesson the card offers comes from [0006](../../../docs/specs/0006-learned-marks-resume/index.md), and the tense map and the categories have their own tabs ([0011](../../../docs/specs/0011-main-menu-and-search/index.md)).

## Layout

- `home-screen.tsx`: `HomeScreen`, re-exported by the thin route `src/app/(start)/index.tsx`. Opens lessons with the shared `openTopic` from `@/features/lessons`.
- `home-copy.ts`: every Polish string on the screen, plus `START_TOPIC_ID` (the lesson the first launch card opens). Change copy here, not in the views. The word for a learned lesson is `LEARNED_LABEL` from lessons.
- `start-block.ts`: `startBlockFor`, which picks the start block (`Zacznij tutaj`, `Kontynuuj`, `Następna lekcja`, the all learned message or nothing) from the last lesson, the learned marks and `writtenTopicOrder()`, every render, never stored (spec 0006).
- `question-feedback.ts`: `questionFeedback`, the one line under the quick questions (the first rule that fits), and `pickedOption`, which ignores a saved answer that is no longer an option.
- `views/start-header.tsx`, `views/lesson-card.tsx`, `views/goal-card.tsx`, `views/quick-questions.tsx`: the four blocks, each in an `Appear`. `Flame`, `GapSentence` and `AnswerButton` are their parts.
- `views/logo.tsx`: `Logo`, the splash bubble for light or dark at `sizes.logo`. It is decorative and hidden from VoiceOver. `Cześć!` is the level 1 heading.

## Rules

- All content comes from `@/features/lessons` (the only door). Home never hardcodes a topic list: a new lesson joins the start card order with no home code change.
- Missing data never crashes: a missing start topic drops the whole start block, and only `all-learned` shows `Wszystkie lekcje nauczone!`.
- Learned marks and the last lesson come from `@/features/progress` (`useProgress`), the streak, goal, questions and answers from `useDaily`, never from storage.
- `QuickQuestions` has a `key` of the day and the lesson. Keep it: the same three questions come back every second day, and without the key an old hint would show again.
- Tests: `__tests__/home/`.

_Drafted by /sync from the introducing change, worth a quick human pass._
