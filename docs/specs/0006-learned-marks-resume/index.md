# 0006. Learned marks and resume: one saved progress value behind a provider

**Date**: 2026-11-29
**Status**: In Progress

## Summary

You can mark a lesson as learned with a button at the end of the lesson, and tap it again to undo. A learned lesson shows a green check and the word `Nauczone` on every topic card, and the home screen counts how many of the written tense lessons you have learned. The home start card becomes `Kontynuuj` for the last written lesson you opened, and once you have learned that lesson it becomes `Następna lekcja`: the next written lesson you have not learned yet, in catalog order. Everything is saved on the phone in one small versioned value (a JSON text stored under one name, with a shape number so it can change safely later) in `expo-sqlite/kv-store`. Only the new `src/features/progress` folder touches storage, and a missing or broken saved value just means a fresh start, never a crash.

## Requirements

**User stories**:
- As the learner, I want to mark a lesson as learned when I finish it, so that I can see what I have covered.
- As the learner, I want to undo a mark with one tap, so that a mistake costs nothing.
- As the learner, I want to see learned lessons on the home screen and a simple count, so that I feel progress through the tenses.
- As the learner, I want the home screen to offer the lesson I was last reading, so that I can pick up where I stopped.
- As the learner, I want the home screen to offer the next lesson once I have learned the last one, so that I never get sent back to something I finished.
- As the learner, I want all of this to survive closing the app and the weekly reinstall, so that I never lose my progress.

**Acceptance criteria** (the contract):
- **AC-1**: A written lesson (review `checked` or `draft`) shows a learned button after its last numbered section and before `Zobacz też` (or at the end when there is no `Zobacz też`). Not learned: icon `circle` in `inkMuted` and the text `Oznacz jako nauczone`. Learned: icon `checkmark.circle.fill` in `success` and the text `Nauczone`. One tap toggles the state with no confirm dialog. It is at least `sizes.minTouch` (44) points tall. The not written page and the not found page show no button.
- **AC-2**: `TopicCard` shows a learned mark for a learned topic, wherever it is used: home tiles, `Inne tematy` cards and `Zobacz też` cards in a lesson. (Under AC-5 the start card never holds a learned topic, but it is the same `TopicCard` and would follow the same rule.) The mark is a row under the title, subtitle and summary: icon `checkmark.circle.fill` in `success` and the caption `Nauczone` in `success`. Its accessibility label ends with `, nauczone` (also when a custom `accessibilityLabel` is passed). A topic that is not learned looks and reads exactly as today. After you toggle a mark in a lesson and go back, every card already shows the new state.
- **AC-3**: Under the `Mapa czasów` heading, before the first time frame block, a muted line reads `Nauczone: <n> z <m> gotowych lekcji`, where `m` is the number of written tense lessons and `n` is how many of those are learned. When `m` is 1 it reads `gotowej lekcji`. When `m` is 0 the line is left out. Learned topics outside the tenses do not count.
- **AC-4**: Each time a lesson page opens for a written lesson (from home, `Kontynuuj`, a `Zobacz też` card or an inline link), that lesson becomes your last lesson. Going back to a lesson page that is still open underneath does not change it. The not written page and the not found page never change it.
- **AC-5**: The home start block shows one of four states, decided at render time from the last lesson, the learned marks and the catalog:
  - **First launch** (no valid last lesson, and Present Simple not learned): exactly as spec 0005 AC-2 (`Zacznij tutaj`, Present Simple). With no valid last lesson but Present Simple already learned (only possible with damaged saved data), the block follows the **Next** and **All learned** rules below, counting from Present Simple.
  - **Continue** (the last lesson is not learned): Heading level 2 `Kontynuuj` and an `accent` `TopicCard` with its summary for that lesson, labelled `Kontynuuj lekcję: <title>`.
  - **Next** (the last lesson is learned and some written lesson is not): Heading level 2 `Następna lekcja` and an `accent` `TopicCard` with its summary for the next lesson, labelled `Następna lekcja: <title>`. The next lesson is the first written lesson that is not learned, going forward in catalog order (every tense in the map's reading order, then each other category's topics in order) from the one after the last lesson, wrapping around to the start. Unwritten and learned lessons are skipped.
  - **All learned** (the last lesson is learned and every written lesson is learned): no start block at all; home goes from the title straight to the intro bubble.

  Pressing the card pushes `/lesson/<id>`, which opens at the top (opening the next lesson makes it the last lesson, so the block then reads `Kontynuuj`). Only one state ever shows. Unmarking the last lesson brings `Kontynuuj` back at once.
- **AC-6**: Learned marks (each with the date you marked it) and the last lesson are saved on the phone under the one key `grammy.progress`, in the version 1 shape from *Feature design*. They survive force quitting and reopening the app, and installing a new Release build **over** the old app. On launch, home shows the saved marks and `Kontynuuj` on the first frame, with no loading state and no visible jump from `Zacznij tutaj`.
- **AC-7**: Reading never crashes. A missing value, text that is not JSON, a `version` other than `1`, wrong field types, a mark with a duplicate `topicId` (the first wins), and ids that are not in the catalog or not written are all ignored, falling back to an empty default for the broken part. Ignored entries are gone from the saved value after the next save.
- **AC-8**: If saving throws, the change still shows for the rest of the session, the error goes to `console.warn` only, and the app does not crash or show any message.
- **AC-9**: Only `src/features/progress` imports `expo-sqlite/kv-store`. No file under `src/features/lessons` imports `progress` or `home`; `progress` may import `lessons` (through its door), and `home` may import both. No network requests. `pnpm typecheck`, `pnpm lint` and `pnpm test` pass.
- **AC-10**: In light and dark every new colour pair is in `CONTRAST_PAIRS` and passes (text 4.5:1, icons 3:1), plus the `success` on `accentSoft` pairs, kept as a safety net for a learned card on the `accent` background even though AC-5 no longer produces one. VoiceOver reads the learned button with its state and the count line as plain text, the check icons are silent (the words carry the meaning), and every new text scales with Dynamic Type without clipping. All new text is Polish.
- **AC-11**: You have read and approved the new Polish copy (`Oznacz jako nauczone`, `Nauczone`, `Kontynuuj`, `Kontynuuj lekcję: `, `Następna lekcja`, `Następna lekcja: `, the count line and the button hint) on the iPhone. Fix anything you change in the copy constants before the feature is `done`.

## Decision

**Chosen option**: Option 1: a `progress` feature that wraps the lesson screen, with one versioned JSON value and a React context provider.

Add `src/features/progress/` (model, storage adapter, provider, learned button and a wrapper lesson screen). `lessons` stays free of storage and gains plain props; `progress` fills them; home reads `useProgress()`. The route `src/app/lesson/[id].tsx` re-exports the wrapper screen, and the root layout wraps everything in `ProgressProvider`.

**Implementation skills**: `expo-native-ui` (`expo/skills`, `.claude/skills/expo-native-ui/`) · `expo-router` (`expo/skills`, `.claude/skills/expo-router/`) · `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`)

### Decisions settled here (made while writing the spec)

- **Library**: `pnpm expo install expo-sqlite` (the SDK matched version), as spec 0001 chose. Import the store as `import Storage from 'expo-sqlite/kv-store'` and use its sync calls `Storage.getItemSync(key)` and `Storage.setItemSync(key, value)`. If the installed version names them differently, use its sync equivalents; the adapter is the only file that changes. Do not use the `localStorage` shim. Runner up: the async `getItem`, which brings back the loading jump you ruled out.
- **Folder layout** (`src/features/progress/`):
  - `model/progress.ts`: types and pure functions (`emptyProgress`, `parseProgress`, `serializeProgress`, `toggleLearned`, `recordOpened`, `isLearned`). No React, no storage import.
  - `storage.ts`: `ProgressStorage` type and `kvProgressStorage`, the only file that imports `expo-sqlite/kv-store`.
  - `progress-provider.tsx`: `ProgressProvider` and `useProgress()`.
  - `views/learned-button.tsx`: `LearnedButton`.
  - `screens/lesson-with-progress.tsx`: `LessonWithProgressScreen`, which renders the lessons `LessonScreen` with the progress props filled in.
  - `progress-copy.ts`: the Polish strings used inside `progress`.
  - `index.ts`: the door: `ProgressProvider`, `useProgress`, `LessonWithProgressScreen`, and the types. Other features import only from `@/features/progress`.
- **Catalog check**: `parseProgress(raw, isKnown)` takes `isKnown: (id: string) => id is TopicId`. The provider passes a module level type guard `const isKnown = (id: string): id is TopicId => getLesson(id).kind === 'ok'` (lessons door), so only written lessons survive. The model file stays pure and testable with any predicate. Runner up: drop only ids missing from the catalog, which would keep a mark on a topic with no lesson.
- **Provider and state**: `ProgressProvider({ storage = kvProgressStorage, children })` holds `useState(() => parseProgress(storage.read(), isKnown))`, a lazy initial read so the first frame already has the data. `storage.read()` is wrapped in `try/catch`; a throw counts as `null`. Actions use the functional form only (`setProgress((p) => toggleLearned(p, id, now))`), so they never read the current state and their identity never changes (wrap them in `useCallback` with `[]`); this is what stops a lesson page still open underneath from firing `onLessonShown` again (AC-4). `now` is computed in the action, outside the updater, because updaters must stay pure (React may call them twice). A `useEffect` on the state saves `serializeProgress(state)` with `storage.write`, inside `try/catch` with `console.warn('Grammy: could not save progress', error)` (AC-8). A ref, started at `serializeProgress(initialState)`, holds the last saved text; the effect skips the write when the text matches, so launch and repeat opens of the same lesson write nothing, and broken entries dropped by the parser leave storage on the next real change (AC-7). The ref is updated only after a write succeeds, so a failed save is tried again on the next change. `kvProgressStorage` is a module constant, so the read runs once per provider mount. Runner up: write inside each action, which mixes a side effect into the state update.
- **Default context**: `createContext` gets a default value of `emptyProgress` with actions that do nothing. A screen rendered without the provider (the current `home-screen.test.tsx`) shows the first launch state instead of throwing. The root layout always provides the real one.
- **`useProgress()` returns** `{ lastTopicId: TopicId | undefined; isLearned: (id: TopicId) => boolean; toggleLearned: (id: TopicId) => void; recordOpened: (id: TopicId) => void }`. `toggleLearned` gets the date from `new Date().toISOString()` inside the provider (the edge), and passes it to the pure `toggleLearned(progress, id, now)`.
- **Mark order and dates**: a new mark is appended to the end of `learned`. Unmarking removes it completely. Marking again later saves a new `learnedAt`.
- **Lessons changes** (all new props optional, so today's lessons tests keep passing):
  - `TopicCard` gains `learned?: boolean` (default false). When true it adds the mark row from AC-2 at the end of the text column (row layout: inside the text column beside the chevron; tile layout: at the bottom of the tile) and appends `, nauczone` to the label (the built one or the passed `accessibilityLabel`). Only a written topic can be learned (the provider drops other ids), so an unwritten card never shows the mark. The mark row is a `View` with `flexDirection: 'row'`, `alignItems: 'center'`, `gap: spacing.xs`, holding a decorative `Icon` (`checkmark.circle.fill`, `success`) and `AppText variant="caption" tone="success"`. The strings `LEARNED_CAPTION = 'Nauczone'` and its lower case label part live in `topic-card.tsx` beside `NOT_WRITTEN_CAPTION`.
  - `LessonScreen` gains `isLearned?: (id: TopicId) => boolean` (default `() => false`, passed to every `Zobacz też` `TopicCard` as `learned`), `onLessonShown?: (id: TopicId) => void` (called from a `useEffect` placed before the early `NotFound` return, with inputs `[shownId, onLessonShown]`, where `shownId` is `lookup.topic.id` when the lookup is `ok` and `undefined` otherwise; it calls only when `shownId` is defined), and `lessonEnd?: (id: TopicId) => ReactNode` (rendered in `LessonBody` after the sections and before `Zobacz też`).
  - Export `LessonScreen` and a new `LessonScreenProps` type from `src/features/lessons/index.ts`, so `progress` uses the door.
  - No file under `src/features/lessons` imports `progress` or `home`. This keeps it pure content plus views, as spec 0002 requires.
- **Wrapper screen**: `LessonWithProgressScreen` reads `useProgress()` and renders `<LessonScreen isLearned={isLearned} onLessonShown={recordOpened} lessonEnd={(id) => <LearnedButton learned={isLearned(id)} onToggle={() => toggleLearned(id)} />} />`. `src/app/lesson/[id].tsx` becomes `export { LessonWithProgressScreen as default } from '@/features/progress';`.
- **Learned button**: a full width block in `LessonBody` between the sections `View` and `Zobacz też` (the page `gap` spaces it), with no heading of its own. A `Pressable` with `role="button"` around a plain `SketchCard`, holding a row (`gap: spacing.sm`, centred): `Icon` (decorative) then `AppText variant="strong"` with the state text. `accessibilityState={{ selected: learned }}` (tested; check on the simulator what VoiceOver says for it), `accessibilityLabel` equal to the visible text, and `accessibilityHint` `Stuknij, aby cofnąć` only when learned. Pressed state `opacity: 0.6`, as `TopicCard`. `minHeight: sizes.minTouch`. Same plain card in both states. Runner up: `role="switch"`, which VoiceOver reads as a switch that the card does not look like.
- **Root layout**: `<ProgressProvider>` wraps the `ThemeProvider` in `src/app/_layout.tsx`.
- **Home changes**:
  - Start block: `const { lastTopicId, isLearned } = useProgress()`, then a pure `startBlockFor({ order, lastTopicId, isLearned })` in a new `src/features/home/start-block.ts` returns one of `{ kind: 'start', id }`, `{ kind: 'continue', id }`, `{ kind: 'next', id }` or `{ kind: 'none' }` (AC-5). Rules, in order: a last lesson is valid only when `lastTopicId` is defined and in `order` (the same written check the order uses; the provider already guarantees this, so an id outside `order` is treated as no last lesson, defensively). No valid last lesson: `getTopic(START_TOPIC_ID)` missing → `none` (as spec 0005); `START_TOPIC_ID` not learned → `start`; learned → walk from `START_TOPIC_ID`. Valid last lesson not learned → `continue`; learned → walk from it. The walk checks `order` from the index after the anchor, wrapping around once (an anchor not in `order` starts at index 0), and returns `next` for the first id that is not learned, else `none`. `order` is `writtenTopicOrder()`, also in `start-block.ts`: `listCategories().flatMap((c) => listTopics(c.id))` keeping ids where `getLesson(id).kind === 'ok'`, so it follows catalog order and picks up a new lesson or category with no home change. `startBlockFor` takes `order` as an argument so tests can pass any list; it never reads storage. `HomeScreen` maps the kind to the heading and label (`START_HEADING` and `START_CARD_LABEL_PREFIX`, `CONTINUE_HEADING` and `CONTINUE_CARD_LABEL_PREFIX`, `NEXT_HEADING` and `NEXT_CARD_LABEL_PREFIX`) and renders nothing for `none`. The card still gets `learned={isLearned(id)}` (false for `next` by definition). The `START_TOPIC_ID` comment in `home-copy.ts` says it is the first launch card. Runner up: picking the next lesson from the tense grid only, which would never recommend Articles.
  - `TenseMap` and `OtherTopics` gain `isLearned: (id: TopicId) => boolean` and pass `learned` to each `TopicCard`.
  - The count line: `TenseMap` derives the written tense ids from the grid it already reads (every slot of every time frame whose `isWritten` is true), counts the learned ones, and renders `AppText variant="muted"` with `learnedCountLine(n, m)` from `home-copy.ts` as the sibling right after the `Mapa czasów` heading inside the map `View` (so the `spacing.lg` gap applies), or nothing when `m` is 0. It is plain text with no role, read as one string. It is computed every render, never stored.
- **Copy** (Polish, AI draft; you check it, AC-11):
  - `progress-copy.ts`: `MARK_LEARNED = 'Oznacz jako nauczone'`, `LEARNED = 'Nauczone'`, `UNMARK_HINT = 'Stuknij, aby cofnąć'`.
  - `topic-card.tsx`: `LEARNED_CAPTION = 'Nauczone'` (label part `nauczone`).
  - `home-copy.ts`: `CONTINUE_HEADING = 'Kontynuuj'`, `CONTINUE_CARD_LABEL_PREFIX = 'Kontynuuj lekcję: '`, `NEXT_HEADING = 'Następna lekcja'`, `NEXT_CARD_LABEL_PREFIX = 'Następna lekcja: '`, `learnedCountLine = (n, m) => \`Nauczone: ${n} z ${m} ${m === 1 ? 'gotowej lekcji' : 'gotowych lekcji'}\``.
- **Contrast**: add `success` to `textOn('accentSoft', …)`, a `{ fg: 'success', bg: 'accentSoft', kind: 'graphic' }` pair, and a `{ fg: 'inkMuted', bg: 'surface', kind: 'graphic' }` pair (the not learned `circle` icon) in `src/ui/theme.ts`. If the `inkMuted` icon pair fails, use `ink` for that icon. If either fails in a scheme, adjust that scheme's `success` value until both its `surface` and `accentSoft` pairs pass, and update `docs/design.md`.
- **Jest** (both seams): `jest.setup.ts` mocks `expo-sqlite/kv-store` globally with an in memory `Map` (default export with `getItemSync` and `setItemSync`), cleared in a global `beforeEach`, because the `renderRouter` tests render the real `RootLayout`, which takes no storage prop, and the native module does not load in Jest. Tests that render through the root layout read and seed that mock. Provider level failure tests pass their own `ProgressStorage` (one whose `read` or `write` throws). Note the mock in root `AGENTS.md` Tooling through `/sync` (this closes the spec 0001 follow-up). Runner up: the adapter prop alone, which cannot reach the routed screen tests.

## Feature design

**Data model sketch** (one key in `expo-sqlite/kv-store`, signed off in the design conversation):

| Entity | Field | Type | Required | Notes |
|---|---|---|---|---|
| `SavedProgress` (key `grammy.progress`) | `version` | literal `1` | yes | Any other value reads as empty |
| | `learned` | `readonly LearnedMark[]` | yes | Order of marking; `topicId` unique |
| | `lastTopicId` | `TopicId` | no | Omitted when there is none |
| `LearnedMark` | `topicId` | `TopicId` | yes | References catalog `Topic.id` (spec 0002) |
| | `learnedAt` | `string` (ISO 8601 from `toISOString()`) | yes | When you marked it |

Relationships: `SavedProgress` 1:N `LearnedMark`; `LearnedMark.topicId` N:1 catalog topic; `lastTopicId` 0..1 catalog topic. In memory the provider holds the same shape as `Progress` (the parsed, filtered value). Example: `{"version":1,"learned":[{"topicId":"present-simple","learnedAt":"2026-11-29T18:04:11.000Z"}],"lastTopicId":"past-simple"}`. No migration: the key is new. A future shape bumps `version` and `parseProgress` reads both.

**State transitions** (per lesson): `not learned` ⇄ `learned`, both ways by a tap on the learned button. Last lesson: `none → <id>` on the first written lesson shown, then `<id> → <other id>` on each new one. Home start block (derived, never stored): `start` (no last lesson) → `continue` (last not learned) ⇄ `next` (last learned, something left) → `none` (everything written learned); unmarking any lesson can move `none` back to `next`, and unmarking the last lesson moves to `continue`.

**API surface** (functions and components; no network, no auth):

| Name | Kind | Key inputs | Key outputs | Key errors |
|---|---|---|---|---|
| `parseProgress(raw, isKnown)` | pure fn | `raw: string \| null`, `isKnown: (id: string) => id is TopicId` | `Progress` | never throws; bad parts become empty (AC-7) |
| `serializeProgress(p)` | pure fn | `Progress` | `string` (JSON, version 1) | none |
| `toggleLearned(p, id, now)` | pure fn | `Progress`, `TopicId`, `now: string` | new `Progress` | none |
| `recordOpened(p, id)` | pure fn | `Progress`, `TopicId` | new `Progress` (same object when unchanged) | none |
| `isLearned(p, id)` | pure fn | `Progress`, `TopicId` | `boolean` | none |
| `ProgressStorage` | type | `read(): string \| null`, `write(value: string): void` | none | may throw; the provider catches |
| `kvProgressStorage` | adapter | key `grammy.progress` | sync read and write | throws pass to the provider |
| `ProgressProvider` | component | `storage?: ProgressStorage`, `children` | context | read throw → empty; write throw → `console.warn` (AC-8) |
| `useProgress()` | hook | none | `{ lastTopicId, isLearned, toggleLearned, recordOpened }` | outside the provider: empty, no op |
| `LearnedButton` | view | `learned: boolean`, `onToggle: () => void` | the button from AC-1 | none |
| `LessonWithProgressScreen` | screen | none | `LessonScreen` with progress props | none |
| `LessonScreen` (changed) | screen | adds `isLearned?`, `onLessonShown?`, `lessonEnd?` | as today plus the slot | as today |
| `TopicCard` (changed) | view | adds `learned?: boolean` | mark row and label suffix | as today |
| `TenseMap`, `OtherTopics` (changed) | views | add `isLearned` | `learned` on each card; count line | `m = 0` hides the line |
| `writtenTopicOrder()` | fn (home) | none (reads the lessons door) | `readonly TopicId[]`, written lessons in catalog order | none |
| `startBlockFor({ order, lastTopicId, isLearned })` | pure fn (home) | `order`, `lastTopicId?`, `isLearned` | `{ kind: 'start' \| 'continue' \| 'next', id }` or `{ kind: 'none' }` | never throws |

**Value sourcing**:

| Action | Value produced / displayed | Source |
|---|---|---|
| Launch | Saved progress | `kvProgressStorage.read()` → `parseProgress(raw, isKnown)` |
| Launch | Which ids are valid | `getLesson(id).kind === 'ok'` (lessons door) |
| Learned button | Current state | `isLearned(id)` from `useProgress()` |
| Learned button | Text, hint | `MARK_LEARNED`, `LEARNED`, `UNMARK_HINT` in `progress-copy.ts` |
| Toggle | `learnedAt` | `new Date().toISOString()` in the provider |
| Toggle | Lesson id | the `id` passed to `lessonEnd` by `LessonScreen` (its route lookup) |
| Lesson shown | Last lesson id | `lookup.topic.id` from `getLesson(id)` in `LessonScreen`, through `onLessonShown` |
| Topic card | Learned mark, caption, label part | `learned` prop (from `isLearned`), `LEARNED_CAPTION` |
| Home start block | Which state and card | `startBlockFor` over `lastTopicId` and `isLearned` from `useProgress()`, `getTopic`, and `START_TOPIC_ID` |
| Home start block | Next lesson order | `writtenTopicOrder()`: `listCategories()` then `listTopics(id)`, kept where `getLesson(id).kind === 'ok'` |
| Home start block | Heading, label | by kind: `START_HEADING` / `CONTINUE_HEADING` / `NEXT_HEADING` and the matching `…_CARD_LABEL_PREFIX` + `topic.title` |
| Count line | `m` | written tenses in `getTenseGrid()` (`isWritten`) |
| Count line | `n` | those with `isLearned(id)` |
| Count line | Text | `learnedCountLine(n, m)` in `home-copy.ts` |
| Save | Text written | `serializeProgress(state)`, skipped when equal to the last saved text |

**Key invariants**:
- At most one mark per `topicId`; every id in state is a written lesson in the catalog.
- `lastTopicId` is always a written lesson or absent.
- Only `src/features/progress/storage.ts` imports `expo-sqlite/kv-store`; `lessons` never imports `progress` (AC-9).
- Counts and the learned state on cards are derived at render time, never stored.
- Nothing about progress ever throws to the screen (AC-7, AC-8).
- Topic ids never change once shipped (spec 0002), so saved marks stay valid.

**Security model**: none to enforce. One local learner, no accounts, no network. The saved value holds lesson ids and dates only, nothing personal, and stays in the app's own storage on the phone.

**Configuration required**: none. No environment variables or credentials. One new library, `expo-sqlite`, chosen in spec 0001.

**Critical test scenarios** (Jest and RNTL; model tests in `__tests__/progress/`):
- Happy path: with an in memory storage, open `/lesson/present-simple` through `renderRouter`, tap `Oznacz jako nauczone`, see `Nauczone`, go home: the Present Simple tile shows `Nauczone`, the start block reads `Następna lekcja` for Present Continuous, the count reads `Nauczone: 1 z 4 gotowych lekcji`, and storage holds the version 1 JSON, verifies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-5**, **AC-6**
- Unmark: tap again, the mark is gone everywhere and from storage, verifies **AC-1**, **AC-2**
- Restart: render a fresh provider over the same storage; marks and `Kontynuuj` are there on the first render with no `Zacznij tutaj` in between, verifies **AC-6**
- Odd input: `parseProgress` with `null`, `'not json'`, `'{"version":2}'`, `learned` not an array, a mark missing `learnedAt`, a duplicate id, an unknown id, an unwritten id (`present-perfect`), and a bad `lastTopicId`; each returns the safe value and never throws, and the next save drops the bad parts, verifies **AC-7**
- Failure case: a storage whose `write` throws; the toggle still shows `Nauczone`, `console.warn` is called once, nothing throws. A storage whose `read` throws starts empty, verifies **AC-8**
- Not written and not found: `/lesson/present-perfect` and `/lesson/nope` show no button and leave `lastTopicId` as it was, verifies **AC-1**, **AC-4**
- Next lesson: with the last lesson learned, home shows `Następna lekcja` and a card labelled `Następna lekcja: <title>` for the next unlearned written lesson; learned and unwritten lessons are skipped; from the last written lesson it wraps to the start; with every written lesson learned there is no start block; unmarking the last lesson brings back `Kontynuuj`; `startBlockFor` unit tests cover each rule with a made up `order`, including no last lesson with `START_TOPIC_ID` learned (gives `next`) and a `lastTopicId` outside `order` (treated as none); a test checks that the tense ids in `writtenTopicOrder()` come in the same order as reading `getTenseGrid()` row by row, verifies **AC-5**
- Back does not flip: open A, open B from a `Zobacz też` card, go back to A; the last lesson is still B and home shows `Kontynuuj` for B, verifies **AC-4**
- Labels: a `TopicCard` with a custom label and `learned` reads `<label>, nauczone`; a learned tile reads `<title>, <subtitle>, nauczone`; the learned button has `selected` state true; a learned tile at the largest text size shows the mark without clipping, verifies **AC-2**, **AC-5**, **AC-10**
- Count: `m` and singular form with a mocked grid (0, 1 and 4 written), verifies **AC-3**
- Contrast: `theme.test.ts` covers the new `success` on `accentSoft` pairs in both schemes, verifies **AC-10**
- Boundaries: a test scans `src/` and finds `expo-sqlite` imported only in `src/features/progress/storage.ts`, and no import of `@/features/progress` or `@/features/home` under `src/features/lessons`, verifies **AC-9**

## Build plan

Tracer Bullet: the first slice proves save and reload end to end on the simulator with one lesson, then each slice adds one visible piece.

1. **Thin thread**: `pnpm expo install expo-sqlite`; `model/progress.ts` with `emptyProgress`, `parseProgress`, `serializeProgress`, `toggleLearned`, `isLearned` and their odd input tests; `storage.ts`; `ProgressProvider` with lazy read and the save effect; `LessonScreen` `lessonEnd` slot; `LearnedButton`; `LessonWithProgressScreen` and the route change and the `LessonScreen` door export; provider in `_layout.tsx`; the `expo-sqlite/kv-store` mock in `jest.setup.ts`, and confirm the installed version has `getItemSync` and `setItemSync`. On the simulator: mark Present Simple, force quit, reopen, still `Nauczone`, satisfies **AC-1**, **AC-6**, **AC-7**, **AC-9**
2. **Marks on cards and the count**: `TopicCard` `learned` prop and label suffix; `isLearned` through `LessonScreen` to `Zobacz też`, and through `TenseMap` and `OtherTopics`; the count line and `learnedCountLine`; the `success` on `accentSoft` contrast pairs, satisfies **AC-2**, **AC-3**, **AC-10**
3. **Resume**: `recordOpened` (model and stable provider action), `onLessonShown` in `LessonScreen`, the `Kontynuuj` start block and its copy, the back does not flip test, satisfies **AC-4**, **AC-5**
4. **Failure paths and boundaries**: write and read throw handling with `console.warn`, the skip when unchanged, the import boundary test, the full screen tests from *Critical test scenarios*, satisfies **AC-7**, **AC-8**, **AC-9**
5. **Next lesson** (added 2026-11-29 after the first iPhone run): `src/features/home/start-block.ts` with `writtenTopicOrder` and `startBlockFor` and their unit tests; `NEXT_HEADING` and `NEXT_CARD_LABEL_PREFIX` in `home-copy.ts`; `HomeScreen` renders the block by kind (nothing for `none`); update the home and routed tests that expect `Kontynuuj` for a learned last lesson, satisfies **AC-5**, **AC-11**
6. **On the iPhone**: Release build, mark two lessons, open a third, force quit and reopen (no jump from `Zacznij tutaj`); install a new Release build over the app and confirm marks and `Kontynuuj` remain; light, dark, largest text size and VoiceOver on the button, a learned tile, the `Kontynuuj` card and the count; check whether the progress file is in your iPhone backup and record the answer in spec 0001; then your copy check, satisfies **AC-6**, **AC-10**, **AC-11**

## Consequences

**Positive**:
- One read at launch and one small write per change; no loading state anywhere.
- `lessons` stays pure content and views; progress can be tested with plain functions and a fake storage.
- Dates on marks are ready for the deferred review reminders with no migration.
- Every card agrees about learned state because it lives in one prop on one component.

**Negative / tradeoffs**:
- `LessonScreen` grows three optional props, and the lesson route now goes through `progress`, one more hop to follow when reading the code.
- The sync read runs on the JS thread at launch. It is a few hundred bytes now; it would only matter if the value grew to many kilobytes.
- Deleting the app, or a free install that expires and is removed instead of installed over, erases all progress. There is no export or backup in the app.
- A failed save is silent: you would only notice after a restart. Accepted for one learner and a very rare failure.
- `Kontynuuj` follows the last lesson you opened, even after a quick peek through a `Zobacz też` card.
- `Następna lekcja` follows catalog order, not your own path: after Future Simple it offers Articles even if you think of the tenses as one block. Reordering means reordering the catalog.
- Peeking at an already learned lesson (for example through `Zobacz też`) makes it the last lesson, so `Następna lekcja` then counts on from that lesson, not from where you were. `recordOpened` stays simple on purpose.
- With everything learned, home has no start card at all; the count line is the only sign you are done.

**Neutral**:
- New dependency `expo-sqlite` (native), so the next run needs a fresh native build (`pnpm ios`), not just a reload.
- The `version` field means a future shape change adds a reader for version 2 instead of losing data.
- Spec 0005's `Zacznij tutaj` block stays as the first launch case.

## Follow-up

- [ ] After the iPhone check, record in spec 0001 whether the progress file is in your iPhone backup, and tick both feature 8 follow-ups there (Jest and backup).
- [ ] `/sync`: a nested `src/features/progress/AGENTS.md` (storage door, model, provider, the wrapper route), the feature import rule (`progress` may use `lessons`, never the reverse) in root `AGENTS.md` `## Rules`, the `LessonScreen` door export in `src/features/lessons/AGENTS.md`, and any `jest.setup.ts` mock under Tooling.
- [ ] Deferred review reminders can use `learnedAt` later; nothing is built for it now.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
