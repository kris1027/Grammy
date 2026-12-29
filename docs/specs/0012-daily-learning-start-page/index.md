# 0012. Daily learning: a livelier start page with a streak, a daily goal and quick questions

**Date**: 2026-12-25
**Status**: Accepted
**Amended**: 2026-12-29, after a review (failed reads, how opening moves end, the press with Reduce Motion)

## Summary

`Start` becomes the page that brings you back every day. It greets you, counts the days in a row you studied 15 minutes, shows how far you got in the current lesson, and asks three quick questions from the tense you learned last. The livelier look (soft shadows, rounder cards, motion) reaches the whole app, and each of the 12 tense lessons gets a small timeline drawing. Everything stays on the phone and works offline.

## Requirements

**User stories**:
- As the learner, I want to see a streak and today's minutes, so that I have a reason to study every day.
- As the learner, I want to see how much of the current lesson I have read, so that I can pick it up easily.
- As the learner, I want short questions from the tense I learned last, so that it stays in my head.
- As the learner, I want a small drawing of each tense, so that I see when things happen.

**Acceptance criteria**:

*Start page*
- **AC-1**: `Start` shows, from top to bottom: the header (small logo, `Cześć!`, a line under it, the streak), the lesson card, the goal card, and the quick questions when there are any. It scrolls, and the native tab bar does not change.
- **AC-2**: The lesson card keeps today's rules for which lesson it offers (spec 0006) and its headings `Zacznij tutaj`, `Kontynuuj` and `Następna lekcja`. It adds the timeline for a tense, and a bar with `n z m` once at least one section is read. With every lesson learned, `Wszystkie lekcje nauczone!` stands in for the card.

*Lesson progress*
- **AC-3**: A section counts as read once its bottom edge has been on screen in an open lesson. The saved number is the highest section reached. It never goes down, and it survives a restart. `m` is the lesson's real number of sections (8 in a tense lesson).

*Goal and streak*
- **AC-4**: Time counts while the app is active on screen, on any page. It stops when you leave the app or lock the phone. The goal is always 15 minutes. At most 15 seconds are lost if the app is killed.
- **AC-5**: The goal card shows whole minutes in a ring (`8/15`) and what is left (`Jeszcze 7 minut nauki w aplikacji`), in correct Polish for 1, 2 to 4, and 5 or more. At 15 minutes the ring is full and the text says `Cel na dziś osiągnięty!`. The number in the ring stops at 15.
- **AC-6**: A day joins the streak when it reaches 15 minutes. Before that the streak shows the days so far with a grey flame, and after it an orange flame. If yesterday did not reach the goal, the streak shows `0 dni` until today does. The words are `1 dzień` and otherwise `n dni`.
- **AC-7**: A day is the calendar day on the phone's clock. The page moves to the new day by itself, at most 15 seconds after midnight or when you come back to the app. Moving the clock back never adds a day or removes the streak.

*Quick questions*
- **AC-8**: The questions come from the most recently learned lesson that has questions. With none, the whole block is hidden. Learning or unlearning a lesson updates the block at once.
- **AC-9**: Three questions show each day, in turn through the lesson's set. Answers stay until the day ends, also after a restart.
- **AC-10**: A right answer fills the gap, turns green and gets a check mark, and that question is then closed. A wrong one turns red with a cross and shows that question's Polish hint, and you can pick again. The line under the questions follows the *Questions* rules, also after a restart.
- **AC-11**: Each of the 12 tenses has 6 questions. Each has 3 different options, exactly one of them correct in English, and one hint. You have checked all 72.

*Look and motion, whole app*
- **AC-12**: Every card has the soft shadow in light mode (none in dark) and the new corner radius. All values live in `src/ui/theme.ts` and match `docs/design.md`.
- **AC-13**: Everything you press shrinks slightly while pressed, except links inside a sentence, which cannot.
- **AC-14**: On every page the first items slide in once, when the page opens. A tab's own page plays them the first time you open that tab, not at launch. They do not repeat when you come back to a tab, scroll or type in search. You can scroll and tap during the entrance.
- **AC-15**: Each of the 12 tense lessons shows its timeline in a card after the summary. No lesson text changes.
- **AC-16**: With Reduce Motion on, nothing moves and everything is visible at once. Turning it on while the app runs stops the motion too.

*Quality*
- **AC-17**: A missing, broken or older saved value never crashes the app. Learned marks and the last lesson saved by today's version are kept, and an older build still reads the marks this one saves.
- **AC-18**: Every colour pair passes the contrast rule in light and dark. `Start` and the timelines work at the largest text size with nothing cut off.
- **AC-19**: VoiceOver reads the streak, goal, progress, timeline and each answer's state in Polish, and speaks the result after an answer. English sentences use the English voice. Everything you press is at least 44 points tall.
- **AC-20**: No network request. The only added packages are `react-native-reanimated`, `react-native-worklets` and `react-native-svg`.

## Decision

**Chosen option**: Option 1: Extend the one saved record, with shared motion parts in `src/ui`.

Add optional fields to the saved progress (still version 1), draw with `react-native-svg`, move things with `react-native-reanimated`, and keep questions and timelines as plain typed content next to the lessons.

**Design source**: [the Start screen canvas](https://claude.ai/artifact/XtPoAMRnVvAzJjrbXhakZ8), saved here as [start-screen.html](start-screen.html). Read that file for the layout, sizes, wave shape and every animation's timing. It is light mode only, so dark mode follows the theme. See *Where the app differs from the canvas*.

**Implementation skills**: `expo-native-ui` (`expo/skills`, `.claude/skills/expo-native-ui/`) · `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`) · `react-native-best-practices` (`callstackincubator/agent-skills`, `.claude/skills/react-native-best-practices/`)

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Feature design

### Saved data

One record under the same key (`grammy.progress`), still read and written only by `src/features/progress/storage.ts`.

| Field | Type | Meaning |
|---|---|---|
| `version` | `1` | Unchanged. The new fields below are optional, so there is no migration. An older build ignores them, keeps the marks, and drops only the new fields when it next saves |
| `learned` | list of `{ topicId, learnedAt }` | Unchanged. The last item is the most recently learned |
| `lastTopicId` | topic id, optional | Unchanged |
| `sectionsRead` | map of topic id to a whole number, 1 or more | Highest section reached. Capped at the lesson's real count when shown |
| `streak` | `{ count, lastGoalDay }`, optional | `lastGoalDay` is `YYYY-MM-DD` |
| `today` | `{ day, seconds, picks }`, optional | `picks` maps a question id to the option text you chose last |

- Each field is checked on its own. A bad `streak` is dropped without losing `learned`. Unknown topic ids, unknown question ids, negative or non finite numbers and impossible dates are dropped. A pick whose text is no longer one of the question's options is ignored when shown.
- When the read itself throws at launch, the app starts empty and saves nothing until the next start. The record on the phone may be fine, and the first tick of study time would otherwise write over it (amended 2026-12-29).
- When `today.day` is not the current day, it reads as zero seconds and no picks.

### Day, goal and streak rules

Pure functions in `src/features/progress/model/daily.ts`. The caller passes the time in.

- `dayOf(date)` builds `YYYY-MM-DD` from the phone's local date parts, never from `toISOString()`. The day before is found with calendar dates, not by taking away 24 hours (clock changes).
- `dayNumber(date)` is `Date.UTC(year, month, day) / 86400000`, built from the local date parts, so it changes at local midnight.
- `GOAL_SECONDS = 900`. Shown minutes are `floor(seconds / 60)`, at most 15. Minutes left are `ceil((900 - seconds) / 60)`.
- When `today.seconds` first reaches 900: if `lastGoalDay` is today or later, nothing changes. If it is yesterday, `count + 1`. Otherwise `count` is 1.
- Shown streak: `count` when `lastGoalDay` is yesterday, today or later, else 0. The flame is orange only when today's goal is reached.

### Counting time

- `ProgressProvider` listens to `AppState`. While it is `active`, a timer adds the time since the last tick every 15 seconds. Leaving `active` adds the rest, saves and stops the timer.
- One tick adds 0 to 30 seconds at most, so a changed clock or a paused app cannot add hours. A tick belongs to the day it ends in.
- `ProgressProvider` holds two separate states: the lasting one (`learned`, `lastTopicId`, `sectionsRead`, for `useProgress()`) and the daily one (`streak`, `today`, for `useDaily()`). A tick changes only the second, so lesson rows do not redraw. One effect writes both into the one record.
- `useDaily()` also gives the current day. Each action (a tick, a pick, coming back to the app) first moves to the current day. A pick on a question that is no longer one of today's three is dropped.

### Reading sections

`LessonScreen` gets an optional `onSectionsRead(id, count)`. Lessons still never imports progress.

- Each section sits in a wrapper with a ref. Its bottom edge comes from `measureInWindow`, so nested parents do not matter.
- The visible bottom is `windowHeight - useSafeAreaInsets().bottom`. The scroll event is no source for it: on iOS its `contentInset` leaves out the tab bar.
- It checks while you scroll, when scrolling stops, and when the content's size changes (first layout, a new text size). `Screen` passes the extra scroll props through.
- It calls back only when the number grows.
- Check on the iPhone or simulator that the bottom inset really covers the tab bar, both full and shrunk. If it does not, a section hidden behind the bar must still not count. Checked on 2026-12-29 in the simulator (iPhone 17, iOS 27.2): the visible bottom is 791 points, exactly the top of the tab bar, full and shrunk, and a section that ended at 796 did not count.

### Questions

`src/features/lessons/content/questions.ts`, exported through the lessons door as `getQuestions(id)`.

```ts
type QuickQuestion = {
  readonly id: string; // 'past-continuous-1', never changes once shipped
  readonly before: string; // English, text before the gap
  readonly after: string; // English, text after the gap
  readonly options: readonly [string, string, string];
  readonly answer: string; // one of `options`
  readonly hint: string; // Polish
};
```

- A set holds a multiple of 3, at least 6. Today's three start at `(dayNumber * 3) % set.length`, where `dayNumber` counts calendar days, so every question comes round.
- Only one option may be correct English in that sentence. A signal word or a second clause has to rule out the other two. For example, `She ___ dinner at 7 yesterday` with `was cooking` and `cooked` is not allowed, because both work.
- The line under the questions takes the first rule that fits:
  1. All three right: `Brawo! Wszystkie odpowiedzi poprawne.`
  2. You answered since the page opened: the hint after a wrong pick, or `Świetnie! Wynik: n z 3.` after a right one
  3. Any saved answer today: `Wynik: n z 3.`
  4. Otherwise: `Wybierz poprawną formę.`
- When the three questions change (a new day or another lesson), rule 2 starts over.

### Timelines

`src/features/lessons/content/timelines.ts` holds one entry per tense, so a missing tense fails `pnpm typecheck`. The view `TenseTimeline` is exported through the lessons door and used on `Start` and in the lesson.

Places run from 0 (left) to 1 (right). A wave is an action in progress, a dot is one event, a dashed line joins a past event to its result.

| Tense | Now | Drawing | Labels |
|---|---|---|---|
| `present-simple` | 0.5 | dots at 0.1, 0.3, 0.5, 0.7, 0.9 | I walk every day |
| `present-continuous` | 0.5 | wave 0.3 to 0.7 | I am reading |
| `present-perfect` | 0.8 | dot 0.35, dashed line to 0.8 | I have lost my key |
| `present-perfect-continuous` | 0.8 | wave 0.2 to 0.8 | I have been waiting |
| `past-simple` | 1 | dot 0.4 | I called |
| `past-continuous` | 1 | wave 0 to 0.74, dot 0.55 | I was reading… · **you called** |
| `past-perfect` | 1 | dots 0.3 and 0.65 | the train had left · **I arrived** |
| `past-perfect-continuous` | 1 | wave 0.15 to 0.6, dot 0.6 | I had been waiting · **the bus came** |
| `future-simple` | 0 | dot 0.6 | I will call |
| `future-continuous` | 0 | wave 0.35 to 0.85, dot 0.6 | I will be working · **at eight** |
| `future-perfect` | 0 | dot 0.45, dot 0.8 | I will have finished · **by Friday** |
| `future-perfect-continuous` | 0.3 | wave 0.1 to 0.8, dot 0.8 | I will have been working · **by June** |

- `teraz` sits above the line at the `now` mark, as normal text outside the drawing. At 0 it starts at the left edge, at 1 it ends at the right edge, and elsewhere it is centred, so it is never cut off. The English labels are normal text below the drawing, not part of it, so they grow with Dynamic Type and wrap. The second label is the bold one and belongs to the pulsing dot.
- Each entry also has a Polish `spoken` line (see *Polish text*). VoiceOver reads only that line.

### The lesson card for VoiceOver

It keeps the pattern of the start card today: the small heading is one element and the rest is one link. The link's label joins, leaving out what does not apply: the prefix and title (`Kontynuuj lekcję: Past Continuous`), `przeczytane 3 z 8 części`, `nauczone`, and the timeline's spoken line. The drawing and the bar are hidden from VoiceOver, because the label already says them. In a lesson the timeline card is an image with its spoken line.

### Polish text

AI drafts, you check them. They live in `home-copy.ts`, except the timeline lines, which live with the timelines.

| Where | Shown | VoiceOver, when it differs |
|---|---|---|
| Header title (level 1 heading) | `Cześć!` | The logo is decorative and hidden |
| Header line | `Zaczynamy?` on first launch, else `Uczymy się dalej?` | |
| Streak | `5 dni` | `Seria: 5 dni. Dzisiejszy cel osiągnięty.` or `Seria: 5 dni. Dzisiejszy cel jeszcze przed tobą.` |
| Goal title | `Cel na dziś: min. 15 minut`, then `Cel na dziś osiągnięty!` | |
| Goal line | `Jeszcze 1 minuta nauki w aplikacji`, `Jeszcze 3 minuty nauki w aplikacji`, `Jeszcze 7 minut nauki w aplikacji`. Once reached: `Świetna robota. Do zobaczenia jutro!` | |
| Goal ring | `8/15` | `8 z 15 minut` |
| Progress | `3 z 8` | `przeczytane 3 z 8 części` |
| Questions heading (level 2) | `Szybkie pytania`, in the eyebrow look | |
| Gap | An empty line, then the answer | `luka` in the sentence until it is filled |
| Answer button | The option | The option, then `poprawna odpowiedź` or `błędna odpowiedź` once picked |
| Line under the questions | See *Questions* | Spoken aloud after each pick |

| Tense | Spoken line |
|---|---|
| `present-simple` | Oś czasu: chodzę pieszo codziennie, czynność się powtarza |
| `present-continuous` | Oś czasu: czytam właśnie teraz |
| `present-perfect` | Oś czasu: zgubiłem klucz i nadal go nie mam |
| `present-perfect-continuous` | Oś czasu: czekam od jakiegoś czasu aż do teraz |
| `past-simple` | Oś czasu: zadzwoniłem, jedno wydarzenie w przeszłości |
| `past-continuous` | Oś czasu: czytałem, gdy zadzwoniłeś |
| `past-perfect` | Oś czasu: pociąg odjechał, zanim przyjechałem |
| `past-perfect-continuous` | Oś czasu: czekałem przez jakiś czas, zanim przyjechał autobus |
| `future-simple` | Oś czasu: zadzwonię, jedno wydarzenie w przyszłości |
| `future-continuous` | Oś czasu: o ósmej będę w trakcie pracy |
| `future-perfect` | Oś czasu: skończę przed piątkiem |
| `future-perfect-continuous` | Oś czasu: w czerwcu minie jakiś czas, odkąd pracuję |

### Look

New theme values, with matching rows in `docs/design.md`:

| Token | Light | Dark | Use |
|---|---|---|---|
| `accentStroke` | `#A35600` | `#F0A83A` | Wave, ring and progress bar |
| `accentTrack` | `#F1D9B4` | `#5A4320` | Unfilled part of the bar, line of the timeline (decorative) |
| `errorSoft` | `#FBE3E1` | `#3A1715` | Wrong answer |
| `shadow.card` | `0 2px 10px rgba(60, 40, 20, 0.06)` | none | Every `Card` |
| `radius.lg` | 20 | 20 | Cards. Buttons and tables keep `md` 14 |

- The orange rule gains: the flame once today's goal is reached, the goal ring, the progress bar, timelines, and the gap and heading of the quick questions.
- A right answer uses `successSoft`. Both states also carry a mark, so colour is never the only signal.
- Answer text stays `ink` on both fills. `error` on `errorSoft` is only 4.6:1, enough for the cross but not for text.
- New `CONTRAST_PAIRS`: text `ink` on `errorSoft`; graphic `error` on `errorSoft`; graphic `accentStroke` and `accentText` on `card` and `accentSoft`. `drawn-colours.test.tsx` sees only text and icons today, so it must also read the stroke and fill of SVG shapes.
- `no-stray-styles.test.ts` bans every shadow today. It will allow `boxShadow` in `src/ui/theme.ts` and `src/ui/card.tsx` only.

### Motion

Shared parts in `src/ui`, so no screen writes its own animation:

| Part | What it does |
|---|---|
| `PressableScale` | A `Pressable` that shrinks to 0.96 while pressed. It replaces the 0.6 opacity in the topic card, list row, guide card, choice card, learned button and text link, and the answer buttons use it. With Reduce Motion nothing may move, so it fades to 0.6 instead (amended 2026-12-29) |
| `Appear` | Fades in and rises 22 points in 0.6 s, with 0.05 s between items. Starts when the page is first focused, once. Only the first 6 items of a page move, the rest are simply there |
| `useReduceMotion` | Starts from Reanimated's launch value, so the first frame is right, then follows `AccessibilityInfo` for changes |

- An item is a whole block that sits directly on the page, never a row or tile inside one:
  - `Start`: the header, the lesson card, the goal card, the questions
  - `Czasy`: the title block, each time frame, the guide card
  - `Tematy` and `Szukaj`: the title block if there is one, then each grouped list. Search results never animate
  - Category page: the title block, then each topic card
  - Lesson: the title block, the summary, the timeline, then each section
  - Tense picker: the intro, then each question. The result appears without motion
- On `Start`: the logo pops in, the flame and the lesson card's round arrow button move 3 times, the ring and the bar fill, an answer bounces or shakes.
- The timeline wave and dot move without end on `Start`, only while the tab is open and the app is active. In a lesson they stop after 5 seconds, so nothing moves beside text you are reading.
- An item's normal style is its finished look. A move that starts away from it also names that look as its end and holds it, because Reanimated can drop the return to the normal style after a slow launch, which hid the page. An item waits at its start only until its page is first seen (amended 2026-12-29).

### Where the app differs from the canvas

| Canvas | App | Why |
|---|---|---|
| Drawn tab bar | The native one | Spec 0011 |
| `3 z 5` | The real count, such as `3 z 8` | Tense lessons have 8 sections |
| Own greys and browns | Theme colours | The 7:1 contrast rule and dark mode |
| Text sizes 11 to 24 | The app's type scale | Dynamic Type |
| `teraz` under the line | Above it | Three labels collide in the longer tenses |
| Options always in one row | Stacked at large text (`rowStackFontScale`) | Words would be cut off |

### Value sourcing

| Where | Value | Source |
|---|---|---|
| Header | Line under `Cześć!` | Start block kind: `Zaczynamy?` for `start`, else `Uczymy się dalej?` |
| Header | Streak days, flame colour | `streak`, `today.seconds` and the current day |
| Lesson card | Lesson, heading | `startBlockFor` (spec 0006) |
| Lesson card | `n z m` | `sectionsRead[id]`, and `lesson.sections.length` |
| Lesson card | Timeline | `timelines[id]`, none for a lesson that is not a tense |
| Goal card | Minutes and what is left | `today.seconds` and `GOAL_SECONDS` |
| Questions | Lesson | The last item in `learned` that has questions |
| Questions | Which three | `dayNumber` and the set's length |
| Questions | Chosen answers, score | `today.picks` |
| Reading sections | Visible bottom edge | Window height minus the bottom safe area |
| Everything daily | Current day | The phone's local clock, read at each tick and when the app becomes active |

### Key invariants

- Only `src/features/progress` touches storage. Question ids and topic ids never change once shipped.
- `sectionsRead` only grows. A day adds to the streak at most once.
- Every orange or motion value comes from `src/ui`.

### Security model

One learner, one phone. No account, no network, no personal data leaves the app.

### Critical test scenarios

- Happy path: 900 seconds pass, the flame turns orange, the streak grows by one, and it survives a restart, verifies **AC-4**, **AC-5**, **AC-6**
- Yesterday reached, a day missed, the clock moved back, midnight with the app open, a daylight saving day, verifies **AC-6**, **AC-7**
- A record from today's app, broken JSON, one bad field beside good ones, and a pick that is no longer an option, verifies **AC-17**
- Last learned lesson is not a tense, no tense learned, a tense unlearned, verifies **AC-8**
- Wrong, then right, then restart on the same day and on the next, verifies **AC-9**, **AC-10**
- Every question has 3 different options, contains its answer and has a hint, and the answer's position varies, verifies **AC-11**
- A lesson that fits on one screen, scrolling back up, verifies **AC-3**
- Reduce Motion on at launch and switched on later, verifies **AC-16**

## Build plan

Tracer Bullet: the first slice runs from storage to screen, and each later one adds to it.

1. The new optional fields in the saved record, `daily.ts`, the two separate states, time counting and `useDaily()`, satisfies **AC-4**, **AC-7**, **AC-17**
2. The new `Start` without motion: header, streak and goal card in the current look, satisfies **AC-1**, **AC-5**, **AC-6**
3. Add the libraries with `pnpm expo install react-native-reanimated react-native-worklets react-native-svg`, set up Jest, check that only one copy of each is installed (Expo's list asks for 4.7.1 and 0.13.0, while 4.8.0 and 0.14.0 are installed today through Expo Router), and make a new native build, satisfies **AC-20**
4. Theme values, card shadow and radius, `docs/design.md` and the look tests, satisfies **AC-12**, **AC-18**
5. Sections read, then the bar and `n z m` on the lesson card, satisfies **AC-2**, **AC-3**
6. `TenseTimeline` with all 12 entries, on `Start` and in the lessons, satisfies **AC-2**, **AC-15**
7. The questions block with Past Continuous only, then the other 11 tenses, satisfies **AC-8**, **AC-9**, **AC-10**, **AC-11**
8. `PressableScale`, `Appear`, `useReduceMotion` and the `Start` animations, then every other page, satisfies **AC-13**, **AC-14**, **AC-16**
9. Your check of the 72 questions, the 12 timelines and the *Polish text* tables, satisfies **AC-11**, **AC-15**
10. VoiceOver, largest text, light, dark and Reduce Motion on every changed page, satisfies **AC-16**, **AC-18**, **AC-19**

## Consequences

**Positive**:
- `Start` gives a reason to open the app every day, and shows real progress.
- One set of motion parts keeps every page consistent and easy to switch off.

**Negative / tradeoffs**:
- It reverses two earlier decisions: lessons only, and a calm flat look (spec 0010).
- 72 questions need your check, and other lessons have none yet.
- The goal counts time on screen, so an open phone on the desk counts too.
- Fast scrolling to the end of a lesson marks all its sections as read.
- Installing an older build and changing something there drops the streak, today's minutes and section progress, but not the learned marks.

**Neutral**:
- Two libraries become direct dependencies, and `react-native-svg` is new. The iPhone needs a new build.
- `docs/design.md`, the orange rule and several look tests change.

## Follow-up

- [ ] Questions for the other 67 lessons, a few categories at a time.
- [ ] A goal you can change, if 15 minutes turns out wrong.
- [x] Mark spec 0010 (no shadows) and spec 0011 (AC-3, `Start` page) as amended by this one when it is built.
