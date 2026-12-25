# Tense picker

The two question tense picker at route `/choose-tense`: `Kiedy to się dzieje?` and `Jak na to patrzysz?`, then the one tense in that slot of the tense grid. Governing spec: [docs/specs/0007-choose-tense-guide/index.md](../../../docs/specs/0007-choose-tense-guide/index.md).

## Layout

- `index.ts`: the only door. Exports `TensePickerScreen` (re-exported by the thin route `src/app/(tenses)/choose-tense.tsx`, so it opens in the `Czasy` tab) and `PICKER_TITLE` (the native header title in `src/app/(start,tenses,topics,search)/_layout.tsx`).
- `pick-tense.ts`: `pickTense(grid, answers)`, a pure function returning `incomplete`, `empty` or `ok` with the topic. The result is derived every render from `getTenseGrid()`, never stored and never a hand written lookup. Also `ANNOUNCE_DELAY_MS`, the pause before VoiceOver hears the result.
- `picker-copy.ts`: every Polish string on the screen, `TIME_HINTS` and `VIEW_CHOICES` (name, English aspect name, one line, one example per aspect). Change copy here, not in the views.
- `screens/tense-picker-screen.tsx`: holds the two answers in `useState`, scrolls the result into view through `Screen`'s `scrollRef` (no animation with Reduce Motion), and announces `Pasuje: <tense>`.
- `views/`: `ChoiceGroup` (`role="radiogroup"`), `ChoiceCard` (one radio answer, accent plus a check when selected) and `PickerResult` (the `TopicCard`, the example from `getLessonExample`, or a muted line).

## Rules

- Saves nothing: answers start empty on every visit. The picker never imports storage; learned marks come read only from `useProgress` in `@/features/progress`.
- Imports only `@/features/lessons`, `@/features/progress`, `@/ui`, React and its own files. `__tests__/tense-picker/boundaries.test.ts` enforces it.
- Time frame names come from `TENSE_TIME_LABELS` in lessons. The guide lesson `choosing-a-tense` repeats the time hints and the `Jak` names in its tables, so change both together; `__tests__/tense-picker/guide-lesson.test.ts` checks they match.
- Missing data never crashes: an empty grid slot shows `Brak lekcji dla tej pary.`, a lesson with no example shows the card alone, and a missing guide topic hides the `Jak to działa?` link.
- Tests: `__tests__/tense-picker/` (`pick-tense`, `tense-picker-screen`, `guide-lesson`, `boundaries`).

_Drafted by /sync from the introducing change, worth a quick human pass._
