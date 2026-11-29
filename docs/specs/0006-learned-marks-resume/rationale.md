# 0006. Learned marks and resume: rationale

## Context

Grammy is a personal, offline iPhone app with one learner and no server. Until now it saves nothing: every launch looks the same, and the home start card always opens Present Simple. Feature 8 adds the first saved data: which lessons you have learned, and the last lesson you opened, so home can offer `Kontynuuj`.

Earlier specs already fixed several forces. Spec 0001 chose `expo-sqlite/kv-store` (save and read a value by name) and ruled that only `src/features/progress` may touch storage, that a missing or unreadable value falls back to an empty default and never crashes, and that progress lives in one React provider. Spec 0002 made topic ids permanent so saved progress stays valid, and asked that saved ids no longer in the catalog are ignored. Spec 0005 left the start block self contained so this feature could turn it into `Kontynuuj`. The project rules ask for pure functions, immutable data, no shared mutable state, and imports that flow one way (`app → features → ui`).

The hard part is not storage, it is the boundaries. The learned button belongs on the lesson screen and the mark belongs on `TopicCard`, both inside `lessons`. But progress must check saved ids against the `lessons` catalog. If `lessons` called progress directly, the two features would import each other. The free Apple install adds one more force: you reinstall about every 7 days, and progress must survive installing over the old app. Finally, the learner ruled out any loading flash on home, so the saved data has to be there on the first frame.

If this is not decided up front, the build has to invent where the button lives, how the two features connect, what shape the saved value has, and what happens with broken data. Each wrong guess either breaks the import rule, flashes the wrong start card, or loses progress when the shape later changes.

## Options considered

### Option 1: `progress` wraps `lessons`, one versioned JSON value, context provider

`lessons` gains plain optional props (`learned` on `TopicCard`; `isLearned`, `onLessonShown` and a `lessonEnd` slot on `LessonScreen`) and never imports progress. `progress` owns the model, the storage adapter, the provider and a wrapper lesson screen that fills those props; the route re-exports the wrapper. All progress sits in one JSON value with a `version` field, read synchronously once at launch.

**Pros**:
- Imports flow one way, and `progress` can use the catalog to drop stale ids.
- One read, one atomic write, and a safe path to a future shape.
- No loading state, the first frame is right.
- Pure model functions plus an injected storage make failure cases easy to test.

**Cons**:
- `LessonScreen` gets three extra props and the route takes one more hop.
- A sync read blocks the JS thread at launch for a moment (tiny today).

### Option 2: `lessons` calls `useProgress()` directly

`LessonScreen` and `TopicCard` read progress themselves; `progress` takes the list of valid ids from the caller instead of importing the catalog.

**Pros**:
- Fewer props; each component finds its own state.

**Cons**:
- `lessons` stops being pure content plus views and starts depending on storage, against spec 0002.
- Progress cannot check ids against the catalog without the caller doing it, so the "ignore stale ids" rule spreads around.

### Option 3: separate keys per value or per lesson

Save `grammy.learned` and `grammy.lastTopic`, or one key per learned lesson.

**Pros**:
- Each write is smaller; per lesson keys fit how a key value store thinks.

**Cons**:
- Several reads and parsers, and no single version to evolve; per lesson keys need a key scan and grow with the catalog.

### Option 4: a module store with `useSyncExternalStore`

A small store module holds the state and lets components subscribe, with no provider.

**Pros**:
- No provider in the root layout; any file can read it.

**Cons**:
- It is shared mutable state in a module, which the project rules avoid, and it is harder to reset between tests.

## Rationale

Option 1 is the only one that keeps both the import rule and spec 0002's demand that `lessons` stays free of storage, while still letting progress filter saved ids against the catalog. Passing state down as props costs three optional props, but it keeps every existing lessons test valid and makes the dependency direction obvious: home and progress know about lessons, never the other way.

One versioned value fits the tiny data (a list of ids with dates and one id) and makes every save atomic, so a crash cannot leave marks and the last lesson out of step. The `version` field is cheap insurance: the deferred review reminders or a new field later can add a reader instead of wiping progress. Reading it synchronously at launch is what makes the first frame show `Kontynuuj` with no jump, which the learner asked for. The cost is a few hundred bytes read on the JS thread, which is not worth avoiding.

A React provider matches spec 0001 and the rule against shared mutable state, and the default context value (empty, no op) keeps any screen rendered on its own working like a first launch. Saving from an effect keeps side effects at the edge and away from the pure update functions, and skipping unchanged text means opening the same lesson again writes nothing. A silent failed save is accepted because there is one learner, the failure is very rare, and an error message would need copy and a path to test for almost no benefit.

## Update 2026-11-29: the next lesson

After the first iPhone run the learner found that a learned last lesson still showed as `Kontynuuj` with `Nauczone`, offering something already finished. AC-5 now adds a `Następna lekcja` state. Options weighed with the learner: the next unlearned lesson going forward from the last one and wrapping (chosen: it follows your path and never offers a finished lesson), the first unlearned lesson counting from Present Simple (simpler, but sends you back after you skip ahead), and strictly the next lesson even if learned (predictable, but can offer a finished one). Wording `Następna lekcja` was chosen over `Polecana lekcja` and `Co dalej?` as the plainest. With everything learned the block is hidden rather than showing a message (no new copy) or falling back to `Kontynuuj` (the very thing being fixed). The rule is a pure home function over an ordered id list so it is testable without the catalog, and the order comes from the catalog so new lessons need no home change.
