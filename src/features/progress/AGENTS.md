# Progress

Learned marks and resume: which lessons you marked as learned and the last lesson you opened, saved on the phone. Governing spec: [docs/specs/0006-learned-marks-resume/index.md](../../../docs/specs/0006-learned-marks-resume/index.md).

## Layout

- `index.ts`: the only door. Other features import from `@/features/progress`, never from a file inside it. It exports `ProgressProvider`, `useProgress`, `LessonWithProgressScreen`, `learnedCountLine` (the `Nauczone: n z m` wording, shared by the tense map and the grammar map) and the types `ProgressValue`, `ProgressProviderProps`, `Progress`, `LearnedMark`, `ProgressStorage`.
- `model/progress.ts`: the saved shape (`{ version: 1, learned, lastTopicId? }`) plus pure functions (`parseProgress`, `serializeProgress`, `toggleLearned`, `recordOpened`, `isLearned`). No React, no storage.
- `storage.ts`: the only file in the app that imports `expo-sqlite/kv-store`. One key, `PROGRESS_KEY` (`grammy.progress`), read and written with the sync calls.
- `progress-provider.tsx`: `ProgressProvider`, mounted once in `src/app/_layout.tsx`. It reads storage once at launch (a lazy sync read, so the first frame shows saved state) and writes only when the saved text changes. `useProgress()` outside the provider gives the first launch state, it never throws.
- `screens/lesson-with-progress.tsx`: `LessonWithProgressScreen`, re-exported by the thin route `src/app/(start,tenses,topics,search)/lesson/[id].tsx`. It wraps `LessonScreen` from lessons and fills in the learned button and `recordOpened`.
- `views/learned-button.tsx`: the `Oznacz jako nauczone` / `Nauczone` toggle at the end of a lesson.
- `progress-copy.ts`: every Polish string in this folder.

## Rules

- Never crash on saved data: a missing value, bad JSON, another `version`, wrong types or a topic id that is not a written lesson all read as empty or get dropped. A failed write logs a warning and the change still shows for this session.
- Bump `version` and add a migration in `parseProgress` if the saved shape ever changes. Topic ids are stored, so they never change once a lesson ships.
- Lessons never imports progress or home; progress reaches lessons only through `@/features/lessons`. `__tests__/progress/boundaries.test.ts` enforces this, the one storage file and no network calls.
- Tests: `__tests__/progress/`. Jest swaps `expo-sqlite/kv-store` for an in memory `Map` (`jest.setup.ts`) and clears it before each test (`jest.after-env.ts`). `ProgressProvider` also takes a `storage` prop, so a test can pass a fake that throws.

_Drafted by /sync from the introducing change, worth a quick human pass._
