# Verify: Learned marks and resume · spec 0006 · updated 2026-11-29 (next lesson added)
_Steps derived from spec 0006 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual
- [ ] Fresh install, open home → `Zacznij tutaj` with Present Simple, and `Nauczone: 0 z 4 gotowych lekcji` under `Mapa czasów` → AC-3, AC-5
- [ ] Open Present Simple, scroll to the end → a plain card button `Oznacz jako nauczone` with an empty grey circle, after section 8 and before `Zobacz też`, at least 44 points tall → AC-1
- [ ] Tap it → it reads `Nauczone` with a green filled check, no dialog; VoiceOver reads it as selected with the hint `Stuknij, aby cofnąć` → AC-1, AC-10
- [ ] Go back → the start block reads `Następna lekcja` with a card for Present Continuous (no `Nauczone` row); the Present Simple tile shows `Nauczone`; the count reads `Nauczone: 1 z 4 gotowych lekcji` → AC-2, AC-3, AC-5
- [ ] Open a lesson without marking it, go home → `Kontynuuj` for that lesson → AC-5
- [ ] Mark Present Continuous too (Present Simple already learned), go home → `Następna lekcja` skips the unwritten tenses and offers Past Simple → AC-5
- [ ] Mark Future Simple, go home → `Następna lekcja` offers Articles; mark Articles → it wraps to the first unlearned lesson from the start → AC-5
- [ ] Mark every written lesson → home has no start block, just the title then the intro → AC-5
- [ ] Unmark the last lesson → `Kontynuuj` for it comes back at once → AC-5
- [ ] VoiceOver on the `Następna lekcja` card → `Następna lekcja: Present Continuous`; on a `Kontynuuj` card → `Kontynuuj lekcję: <title>`; on the tile → `Present Simple, czas teraźniejszy prosty, nauczone`; the check icons are silent; the count line is read as plain text → AC-2, AC-5, AC-10
- [ ] Open the lesson again, tap `Nauczone` → back to `Oznacz jako nauczone`; home shows no mark and the count is 0 → AC-1, AC-2
- [ ] Mark Articles → its `Inne tematy` card shows `Nauczone`, the tense count does not change → AC-2, AC-3
- [ ] Mark Past Simple, then open Present Simple → its `Zobacz też` card for Past Simple shows `Nauczone` → AC-2
- [ ] Open Present Simple, open Past Simple from `Zobacz też`, go back to Present Simple, then go home → `Kontynuuj` is for Past Simple (going back did not change it) → AC-4
- [ ] Open an inline link (Present Continuous inside Present Simple), go home → `Kontynuuj` is for Present Continuous → AC-4
- [ ] Open `Present Perfect` (not written) from its tile → no learned button; home `Kontynuuj` is unchanged → AC-1, AC-4
- [ ] Mark two lessons, open a third, force quit, reopen → marks and `Kontynuuj` are there on the first frame, no flash of `Zacznij tutaj` → AC-6
- [ ] Install a new Release build over the app (`pnpm expo run:ios --device --configuration Release`) → marks and `Kontynuuj` remain → AC-6
- [ ] Light and dark: the green check and `Nauczone` are readable on a plain card and on the orange `Kontynuuj` card → AC-10
- [ ] Largest text size: the learned button, a learned tile, the `Kontynuuj` card and the count line all grow and nothing is cut off → AC-10
- [ ] Check whether the progress file is in your iPhone backup and record the answer in spec 0001 → AC-6
- [ ] Read and approve the copy: `Oznacz jako nauczone`, `Nauczone`, `Kontynuuj`, `Kontynuuj lekcję: `, `Następna lekcja`, `Następna lekcja: `, the count line (and `gotowej lekcji` for one), `Stuknij, aby cofnąć` → AC-11

## Value sourcing
- [ ] Launch, saved progress: seed `grammy.progress` with marks and `lastTopicId`, relaunch → home reflects exactly the saved value (`kvProgressStorage.read()` → `parseProgress`) → AC-6
- [ ] Launch, valid ids: a saved mark for `present-perfect` or an unknown id is ignored and gone after the next save (`getLesson(id).kind === 'ok'`) → AC-7
- [ ] Learned button state: toggle on one lesson, open another → the second shows its own state, not the first's (`isLearned(id)`) → AC-1
- [ ] Toggle date: mark a lesson, read the saved JSON → `learnedAt` is the current time in ISO 8601 UTC; unmark and mark again → a new `learnedAt` (`new Date().toISOString()` in the provider) → AC-6
- [ ] Toggle lesson id: mark from Past Simple → the saved mark is `past-simple`, not the lesson underneath (the `id` passed to `lessonEnd`) → AC-1
- [ ] Last lesson id: open Future Simple through a deep link `grammy://lesson/future-simple` → `Kontynuuj` is Future Simple (`lookup.topic.id` via `onLessonShown`) → AC-4
- [ ] Home start block: with a saved `lastTopicId` that is no longer written, home falls back to `Zacznij tutaj` (`getTopic`, else `START_TOPIC_ID`) → AC-5, AC-7
- [ ] Next lesson order: the recommendation follows catalog order (tenses in map order, then Articles), only written lessons; a new written lesson joins the order with no home change (`writtenTopicOrder()`) → AC-5
- [ ] Count `m`: equals the written tense tiles on the map (4 today); it changes when a tense lesson is added, never counts Articles (`getTenseGrid()` `isWritten`) → AC-3
- [ ] Save text: reopen the app with no change → nothing is written; a failing save keeps the change for the session and only warns in the console (`serializeProgress`, skipped when equal) → AC-7, AC-8

## Commands
- [ ] `pnpm typecheck` → passes → AC-9
- [ ] `pnpm lint` → passes → AC-9
- [ ] `pnpm test` → all pass, including `__tests__/progress/` → AC-1 to AC-10
- [ ] `pnpm jest __tests__/progress/boundaries.test.ts` → only `src/features/progress/storage.ts` imports `expo-sqlite`; `lessons` imports neither `progress` nor `home`; no network calls → AC-9
- [ ] `pnpm jest __tests__/theme.test.ts` → `success` on `accentSoft` (text and icon) and the `inkMuted` icon on `surface` pass in both schemes → AC-10

## Acceptance-criteria coverage
- AC-1: UI steps 2, 3, 6, 11; value sourcing 3, 5; Jest `learned-flow`, `progress-model`
- AC-2: UI steps 4, 5, 6, 7, 8; Jest `learned-flow`, `topic-card`
- AC-3: UI steps 1, 4, 7; value sourcing 8; Jest `home-screen` count line
- AC-4: UI steps 9, 10, 11; value sourcing 6; Jest `learned-flow`, `progress-provider`
- AC-5: UI steps 1, 4, 5; value sourcing 7; Jest `learned-flow`
- AC-6: UI steps 12, 13, 16; value sourcing 1, 4; Jest `progress-provider`, `learned-flow`
- AC-7: value sourcing 2, 7, 9; Jest `progress-model`, `progress-provider`
- AC-8: value sourcing 9; Jest `progress-provider`, `learned-flow`
- AC-9: commands 1, 2, 4
- AC-10: UI steps 3, 5, 14, 15; command 5
- AC-11: UI step 17
