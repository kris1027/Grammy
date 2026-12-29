# Progress

Everything saved on the phone: which lessons you marked as learned, the last lesson you opened, how many sections you read, today's study time and answers, and the day streak. Governing specs: [0006](../../../docs/specs/0006-learned-marks-resume/index.md) for the marks and resume, and [0012](../../../docs/specs/0012-daily-learning-start-page/index.md) for the daily part.

## Layout

- `index.ts`: the only door. Other features import from `@/features/progress`, never from a file inside it. It exports `ProgressProvider`, `useProgress`, `useDaily`, `GOAL_SECONDS`, `LessonWithProgressScreen`, `learnedCountLine` (the `Nauczone: n z m` wording, shared by the tense map and the grammar map) and the types `ProgressValue`, `ProgressProviderProps`, `Progress`, `LearnedMark`, `ProgressStorage`, `DailyValue`, `GoalStatus`, `Picks`, `TodaysQuestions`.
- `model/progress.ts`: the saved shape (`{ version: 1, learned, lastTopicId?, sectionsRead?, streak?, today? }`) plus pure functions (`parseProgress`, `serializeProgress`, `toggleLearned`, `recordOpened`, `recordSectionsRead`, `isLearned`). No React, no storage.
- `model/daily.ts`: days, the 15 minute goal and the streak, as pure functions that get the time passed in. `model/todays-questions.ts`: `todaysQuestions`, three questions a day from the most recently learned lesson that has any.
- `use-study-time.ts`: counts the time the app is active, in ticks of 15 seconds and once more when you leave.
- `storage.ts`: the only file in the app that imports `expo-sqlite/kv-store`. One key, `PROGRESS_KEY` (`grammy.progress`), read and written with the sync calls.
- `progress-provider.tsx`: `ProgressProvider`, mounted once in `src/app/_layout.tsx`. It reads storage once at launch (a lazy sync read, so the first frame shows saved state) and writes only when the saved text changes. `useProgress()` and `useDaily()` are two contexts, so a tick of study time never redraws the lesson rows. Outside the provider both give the first launch state, they never throw.
- `screens/lesson-with-progress.tsx`: `LessonWithProgressScreen`, re-exported by the thin route `src/app/(start,tenses,topics,search)/lesson/[id].tsx`. It wraps `LessonScreen` from lessons and fills in the learned button, `recordOpened` and `recordSectionsRead`.
- `views/learned-button.tsx`: the `Oznacz jako nauczone` / `Nauczone` toggle at the end of a lesson.
- `progress-copy.ts`: every Polish string in this folder.

## Rules

- Never crash on saved data: a missing value, bad JSON, another `version`, wrong types or a topic id that is not a written lesson all read as empty or get dropped. A failed write logs a warning and the change still shows for this session. After a failed read at launch nothing is written until the next start, so a tick of study time never replaces marks that may still be there.
- A new field is optional, checked on its own in `parseProgress`, and keeps `version` 1, so an older build still reads the marks (spec 0012, AC-17). Bump `version` and add a migration only for a change an older build could misread. Topic ids and question ids are stored, so they never change once they ship.
- A day is the calendar day on the phone's clock (`dayOf`), never from `toISOString()`. Every action first moves to the current day, and one tick adds at most 30 seconds, so a changed clock adds no hours.
- Lessons never imports progress or home; progress reaches lessons only through `@/features/lessons`. `__tests__/progress/boundaries.test.ts` enforces this, the one storage file and no network calls.
- Tests: `__tests__/progress/`. Jest swaps `expo-sqlite/kv-store` for an in memory `Map` (`jest.setup.ts`) and clears it before each test (`jest.after-env.ts`). `ProgressProvider` also takes a `storage` prop, so a test can pass a fake that throws.

_Drafted by /sync from the introducing change, worth a quick human pass._
