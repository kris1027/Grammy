# 0007. How to choose a tense: a two question picker plus a guide lesson

**Date**: 2026-11-29
**Status**: In Progress

## Summary

You get two ways to choose a tense. The first is a picker screen that asks two questions: when it happens (3 answers), and how you see the action (4 answers). When both have an answer, it shows the one matching tense with an example from its lesson, and you can open that lesson. The second is a normal guide lesson, `Jak wybrać czas?`, that explains the method and adds the full tense list, traps for Polish speakers and a signal word table. A card on home, right under the intro, opens the picker. The lesson sits in `Inne tematy` under a new `Wybór czasu` category. Nothing new is saved, and no new library is needed.

## Requirements

**User stories**:
- As the learner, I want to answer two simple questions and see which tense fits, so that I stop guessing between 12 names.
- As the learner, I want to see why the tense fits (an example) and open its lesson in one tap, so that the answer turns into learning.
- As the learner, I want a lesson that explains the method, warns me about traps from Polish, and lists signal words, so that I can choose without the picker later.

**Acceptance criteria** (the contract):
- **AC-1**: Home shows a guide card between the intro speech bubble and `Mapa czasów`. Tapping it opens the picker at route `/choose-tense`, under a native header titled `Jak wybrać czas?` with the usual `Wstecz` back button.
- **AC-2**: The picker shows question 1 (`Kiedy to się dzieje?`) with 3 answers in `TENSE_TIMES` order, each with its `TENSE_TIME_LABELS` name and a hint line. It shows question 2 (`Jak na to patrzysz?`) with 4 answers in `TENSE_ASPECTS` order, each with a Polish name, the English aspect name, one plain line, and one English example with its Polish meaning. Each question is a radio group (one answer at most). You can answer them in any order, and nothing is selected when the screen opens.
- **AC-3**: When both questions have an answer, a result block shows the matching tense as a `TopicCard` (accent, with summary and the `Nauczone` mark when learned), followed by one example: the first item of the first `examples` block in that lesson's first section. Tapping the card opens `/lesson/[id]`. All 12 answer pairs give the tense in that grid slot.
- **AC-4**: Changing either answer updates the result right away. Until both have an answer, the result block shows the muted line `Odpowiedz na oba pytania, a pokażę pasujący czas.` instead of a card.
- **AC-5**: Whenever the result tense appears or changes, the screen scrolls the result into view (no animation when Reduce Motion is on), and VoiceOver announces `Pasuje: <tense title>`.
- **AC-6**: The picker shows a `Jak to działa?` text link under its intro line that opens the guide lesson.
- **AC-7**: A new category `tense-guide` (`Wybór czasu`) sits after `tenses` and before `nouns-and-articles`. It holds one topic, `choosing-a-tense` (`Jak wybrać czas?`), which appears in `Inne tematy` with no home code change and opens on the existing lesson route. Its lesson has these 6 sections, in this order: `Dwa pytania`, `Pytanie 1: kiedy?`, `Pytanie 2: jak na to patrzysz?`, `Wszystkie 12 czasów` (a `[[link]]` to every tense), `Pułapki dla Polaków`, `Słowa sygnałowe`. It passes the content test.
- **AC-8**: The guide lesson works like any lesson: it has the learned button, it can be the `Kontynuuj` lesson, and it follows the last tense in `Następna lekcja` order. The home count line (`Nauczone: n z m`) still counts only the 12 tenses.
- **AC-9**: The picker saves nothing. When you leave and come back, nothing is selected. `src/features/tense-picker` never imports storage.
- **AC-10**: Missing data never crashes. A pair whose grid slot is empty shows the muted line `Brak lekcji dla tej pary.`. A tense whose lesson has no example shows the card alone. A missing guide topic hides the `Jak to działa?` link. A missing `choosing-a-tense` lesson shows the usual not written card in `Inne tematy`.
- **AC-11**: Accessibility follows the baseline. Each question is a `radiogroup` labelled by its heading, and each answer is a `radio` with a Polish label and its selected state read aloud. Headings have `role="heading"`. Text scales with Dynamic Type, nothing is cut off at the largest size, and contrast meets AA in light and dark. All UI text is Polish, and English example sentences carry `language="en"`.
- **AC-12**: All new Polish text (picker copy, home card copy, the guide lesson) is an AI draft. You check it with the spec 0004 *Grammar checklist* before `done`, then set the guide lesson's `review: 'checked'`.

## Decision

**Chosen option**: Option 3: Both, a two question picker screen plus a guide lesson in the existing content model.

Build a new `tense-picker` feature with one screen at `/choose-tense`. It derives the result from the existing tense grid and lessons. Add the guide lesson as a normal catalog topic in a new `Wybór czasu` category. A home card opens the picker, and the picker links one way to the lesson.

**Implementation skills**: `expo-router` (`expo/skills`, `.claude/skills/expo-router/`) · `expo-native-ui` (`expo/skills`, `.claude/skills/expo-native-ui/`) · `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`)

### Decisions settled here (made while writing the spec)

- **Folder and route**: `src/features/tense-picker/` (`index.ts` is the only door, plus `picker-copy.ts`, `pick-tense.ts`, `screens/tense-picker-screen.tsx`, `views/choice-card.tsx`, `views/choice-group.tsx`, `views/picker-result.tsx`). The route is the thin file `src/app/choose-tense.tsx` (`export { TensePickerScreen as default } from '@/features/tense-picker';`). `_layout.tsx` adds `<Stack.Screen name="choose-tense" options={{ title: PICKER_TITLE }} />`, with `PICKER_TITLE` from the feature's index. Runner up: `src/app/guide/choose-tense.tsx`, a nested path with nothing else in it yet.
- **Header**: a static native title (`PICKER_TITLE`) shown from the start. There is none of the scroll driven title logic from `lessons/screens/header-title.ts`, since the picker has no big on page title to hand over from.
- **Page layout**: `Screen` with edges `['left', 'right', 'bottom']` and one page `View` styled like home's `page` (`gap: spacing.xl`, `paddingTop: spacing.lg`). Each question (its heading plus its group) and the result block is a `View` with `gap: spacing.md`, and the result block is a direct child of the page `View` (see *Scroll and announce*).
- **Learned mark wiring**: `TensePickerScreen` calls `useProgress()` from `@/features/progress` and passes `isLearned` to `PickerResult`, which passes `learned={isLearned(topic.id)}` to `TopicCard`.
- **The result is derived, never written**: `pickTense(grid, answers)` is a pure function in `pick-tense.ts`. It returns `{ kind: 'incomplete' } | { kind: 'empty' } | { kind: 'ok', topic: TopicStatus<TopicId> }`. Runner up: a hand written 12 entry lookup, which would copy the catalog and could drift from it.
- **Example lookup**: add `getLessonExample(id: unknown): Example | undefined` to `createQueries` in `lessons/model/catalog-queries.ts` and export it bound from `@/features/lessons`. It returns the first item of the first `examples` block in `sections[0]`, otherwise `undefined` (a not written or unknown topic, or no such block). It is content agnostic, so it belongs in `model/`. Wire it in three places: the `CatalogQueries` type and `createQueries`, the destructure in `lessons/views/queries.ts`, and the named exports in `lessons/index.ts`. Every test that does `jest.mock('@/features/lessons/views/queries', …)` with the starter fixture must also provide it (built from `createQueries` in `test-fixtures/starter-lessons.ts`). Runner up: the picker digs through `getLesson` itself, which spreads lesson structure knowledge outside lessons.
- **Opening a lesson**: export `openTopic` from `@/features/lessons` (it already exists in `lesson-screen.tsx`; move it to `screens/open-topic.ts`). The picker uses it. Home keeps its own copy for now (see Follow-up). Runner up: a third local copy in the picker.
- **Answer cards**: `ChoiceCard` lives in `tense-picker/views/` (not `src/ui`), until a second feature needs it. It is a `Pressable` with `role="radio"`, both `aria-checked={selected}` and `accessibilityState={{ checked: selected }}` (so iOS VoiceOver reads the state), and `accessibilityLabel` = name + line (+ the example for question 2, in plain text). It uses `SketchCard` with `variant="accent"` when selected and `plain` otherwise. Text on it uses only the `ink`, `muted` and `accentText` tones (the `SketchCard` accent rule): the name in the `hand` variant, the aspect caption and hint in `muted`, the example `en` in `strong` (ink) with `language="en"`, and `pl` in `muted`. A selected card also shows the `Icon` `checkmark.circle.fill` (decorative, no label), so selection never depends on colour alone. Tapping a selected card keeps it selected (radio buttons don't toggle off). `ChoiceGroup` wraps the cards in a `View` with `role="radiogroup"` and `accessibilityLabel` set to the question text. That works on iOS, where `aria-labelledby` does not, and `Heading` has no `nativeID` to point at anyway. Runner up: a new `src/ui/choice-card.tsx` straight away, which `design.md` would then have to document for one user.
- **Home card**: a new `home/views/guide-card.tsx`, a `Pressable` (`role="link"`) around a `SketchCard` (`plain`). It shows a decorative `Icon` `signpost.right`, the `hand` variant line `Nie wiesz, który czas wybrać?` and a `muted` line `Odpowiedz na dwa pytania.`. It has no chevron, because `home-screen.test.tsx` pins exactly 2 `chevron.right` icons on home and the card reads as tappable without one. Its label is `Otwórz przewodnik: jak wybrać czas`. It navigates with `router.push('/choose-tense')`. Copy goes in `home-copy.ts`. `plain`, not `accent`, so the start card stays the one accent card on home.
- **Scroll and announce**: `Screen` (`src/ui/screen.tsx`) gets an optional `scrollRef?: RefObject<ScrollView | null>`. The result block is a direct child of the page `View`, so its `onLayout` `y` plus the page's `paddingTop` is its offset in the scroll content. The screen keeps `resultY` and a `pendingScroll` flag in refs. When the result topic id changes to a new `ok` id, it sets `pendingScroll`. Both the effect on that id and the result's `onLayout` call one `tryScroll()`: if `pendingScroll` is set and `resultY` is known, it clears the flag, awaits `AccessibilityInfo.isReduceMotionEnabled()` (read at scroll time, `false` if it rejects), and calls `scrollRef.current?.scrollTo({ y: Math.max(0, resultY - spacing.md), animated: !reduceMotion })`, leaving a margin so the header never covers the result. The announcement `AccessibilityInfo.announceForAccessibility(resultAnnouncement(title))` runs after `ANNOUNCE_DELAY_MS = 400` (in `pick-tense.ts`), so VoiceOver finishes reading the tapped radio first. The timer is cleared when the id changes or the screen unmounts. Runner up: `scrollToEnd`, which breaks once anything sits below the result.
- **`Jak to działa?` link**: a `TextLink` with `accessibilityLabel` `Otwórz lekcję: Jak wybrać czas?` (`HOW_IT_WORKS_LABEL`), calling `openTopic('choosing-a-tense')`. It renders only when `getTopic('choosing-a-tense') !== undefined`.
- **Result example view**: render the one example with the lessons `BlockView` and `{ type: 'examples', items: [example] }`, so it looks like the lessons and keeps `language="en"`. The 3 to 5 example rule is a content validator rule, not a view rule, so one item renders fine.
- **English aspect names on question 2**: show `Simple`, `Continuous`, `Perfect` and `Perfect Continuous` as a muted caption under each Polish name, so the answer connects to the tense names on the map. They live in `picker-copy.ts`. No `TENSE_ASPECT_LABELS` goes into the catalog yet, since nothing else reads them.
- **The `Wszystkie 12 czasów` table**: 12 rows × 3 columns (`Czas` · `Kiedy` · `Jak`), not a 4 column 3×4 grid. Four columns of `Future Perfect Continuous` don't fit a phone width, and the home map already shows the grid. Each `Czas` cell is a `[[tense-id]]` link.

## Feature design

**Data model sketch** (bundled data plus screen state; no storage):

| Thing | Where | Shape | Rules |
|---|---|---|---|
| Category `tense-guide` | `lessons/content/catalog.ts` | `{ id: 'tense-guide', title: 'Wybór czasu' }` | Placed between `tenses` and `nouns-and-articles` |
| Topic `choosing-a-tense` | same | `{ id, categoryId: 'tense-guide', title: 'Jak wybrać czas?', summary: 'Dwa pytania, które prowadzą do właściwego czasu, i pułapki z polskiego.' }` | No `tense` slot. Id is fixed for good (progress and routes use it) |
| Guide lesson | `lessons/content/lessons/choosing-a-tense.ts`, one entry in `lessonsById` | `Lesson<TopicId>`, `review: 'draft'`, 6 sections (AC-7), `related: []` omitted | Passes `validateContent` |
| Time answers | `tense-picker/picker-copy.ts` | `TIME_HINTS: Readonly<Record<TenseTime, string>>` | Name comes from `TENSE_TIME_LABELS`, never copied |
| View answers | same | `VIEW_CHOICES: Readonly<Record<TenseAspect, { name: string; aspectName: string; line: string; example: Example }>>` | Examples are fixed, in the present, all about one subject |
| Picker state | `TensePickerScreen`, `useState` | `Answers = { readonly time?: TenseTime; readonly aspect?: TenseAspect }` | Starts `{}` on every mount. Never saved |
| Result | derived every render | `pickTense(getTenseGrid(), answers)` | 1 time × 1 aspect → 0 or 1 topic |
| Result example | derived | `getLessonExample(topic.id)` | 0 or 1 |

Relationships: `Category 1 → N Topic` (unchanged). The guide lesson links to all 12 tense topics through `[[links]]`. The picker links one way to `choosing-a-tense`.

**Copy** (Polish, AI draft; you check it, AC-12). In `picker-copy.ts`:

| Key | Text |
|---|---|
| `PICKER_TITLE` | `Jak wybrać czas?` |
| `PICKER_INTRO` | `Odpowiedz na dwa pytania o zdanie, które chcesz powiedzieć.` |
| `HOW_IT_WORKS_LINK` | `Jak to działa?` |
| `HOW_IT_WORKS_LABEL` | `Otwórz lekcję: Jak wybrać czas?` |
| `TIME_QUESTION` | `1. Kiedy to się dzieje?` |
| `VIEW_QUESTION` | `2. Jak na to patrzysz?` |
| `TIME_HINTS` | present `teraz, zwykle, do dziś` · past `wczoraj, rok temu, wcześniej` · future `jutro, za rok, później` |
| `VIEW_CHOICES.simple` | `Fakt` · `Simple` · `Coś po prostu się dzieje: regularnie, zawsze albo raz.` · `She drinks coffee every morning.` / `Ona pije kawę każdego ranka.` |
| `VIEW_CHOICES.continuous` | `W trakcie` · `Continuous` · `Coś trwa w danym momencie i jeszcze się nie skończyło.` · `She is drinking coffee now.` / `Ona teraz pije kawę.` |
| `VIEW_CHOICES.perfect` | `Już zrobione` · `Perfect` · `Coś już się stało i liczy się skutek albo doświadczenie.` · `She has already finished her coffee.` / `Ona już skończyła kawę.` |
| `VIEW_CHOICES.perfectContinuous` | `Trwa aż do momentu` · `Perfect Continuous` · `Coś trwa od jakiegoś czasu aż do danego momentu i liczy się, jak długo.` · `She has been drinking coffee for an hour.` / `Ona pije kawę od godziny.` |
| `RESULT_HEADING` | `Pasujący czas` |
| `RESULT_INCOMPLETE` | `Odpowiedz na oba pytania, a pokażę pasujący czas.` |
| `RESULT_EMPTY` | `Brak lekcji dla tej pary.` |
| `resultAnnouncement(title)` | `` `Pasuje: ${title}` `` |

In `home-copy.ts`: `GUIDE_CARD_TITLE` `Nie wiesz, który czas wybrać?`, `GUIDE_CARD_LINE` `Odpowiedz na dwa pytania.`, `GUIDE_CARD_LABEL` `Otwórz przewodnik: jak wybrać czas`.

**Guide lesson content brief** (`choosing-a-tense.ts`; every `examples` block has 3 to 5 items; English in `en`, Polish everywhere else):
1. `Dwa pytania`: a `text` on the two questions (when · how you see it), a `formula` (`kiedy?` + `jak na to patrzysz?` = `czas`), and a `tip` that points to the picker in words (`Karta „Nie wiesz, który czas wybrać?” na ekranie głównym zada ci te pytania.`).
2. `Pytanie 1: kiedy?`: a `table` (`Okres` · `Wskazówki`) with the 3 time frames and their hint words, plus `examples` with one Present, one Past and one Future Simple sentence.
3. `Pytanie 2: jak na to patrzysz?`: a `table` (`Sposób` · `Co znaczy`) with the 4 views (matching `VIEW_CHOICES`), plus `examples` with the same 4 present sentences as the picker.
4. `Wszystkie 12 czasów`: one `table` of 12 rows (`Czas` · `Kiedy` · `Jak`), with `Czas` as `[[tense-id]]`, `Kiedy` from the time names and `Jak` from the view names, in grid order (present, past, future; simple to perfect continuous).
5. `Pułapki dla Polaków`: a `text` (Polish has 3 tenses, English has 12; Polish verb aspect is not English Perfect), then `mistake` blocks: `I live here since 2020.` → `I have lived here since 2020.` (`od` + until now) · `Yesterday I have seen him.` → `Yesterday I saw him.` (a finished past time means Past Simple) · `When I will arrive, I will call you.` → `When I arrive, I will call you.` (no `will` after `when` or `if`) · `I am knowing him for years.` → `I have known him for years.` (state verbs, plus `od` + until now).
6. `Słowa sygnałowe`: a `table` (`Słowa` · `Zwykle`) with one row per tense (for example `every day, usually` → `[[present-simple]]`, `yesterday, ago, last week` → `[[past-simple]]`, `by the time, before` (past) → `[[past-perfect]]`, `this time tomorrow` → `[[future-continuous]]`), then a `tip`: `Słowa sygnałowe to wskazówki, nie reguły. Zawsze zadaj sobie dwa pytania.`

**Page composition** (picker, top to bottom inside `Screen` with edges `['left', 'right', 'bottom']`):
1. `PICKER_INTRO` (body text) and the `Jak to działa?` `TextLink` (AC-6).
2. `Heading level={2}` `TIME_QUESTION`, then a `ChoiceGroup` of 3 `ChoiceCard`s: name (hand font) + hint (muted).
3. `Heading level={2}` `VIEW_QUESTION`, then a `ChoiceGroup` of 4 `ChoiceCard`s: name, `aspectName` (muted caption), line, and the example (`en` strong with `language="en"`, `pl` muted).
4. `PickerResult`: `Heading level={2}` `RESULT_HEADING`, then by kind: `incomplete` → muted `RESULT_INCOMPLETE` · `empty` → muted `RESULT_EMPTY` · `ok` → `TopicCard` (`variant="accent"`, `showSummary`, `learned`) and the example `BlockView` when present.

**State transitions**: `Answers` goes `{}` → `{ time }` or `{ aspect }` → `{ time, aspect }`. Any later tap replaces that one field. There is no reset, and no transition goes back to fewer answers. The result kind follows: `incomplete` until both are set, then `ok` (or `empty`).

**API surface** (functions and components; no network):

| Name | Kind | Key inputs | Key outputs | Notes |
|---|---|---|---|---|
| `getLessonExample` | lessons query | `id: unknown` | `Example \| undefined` | Never throws. Unknown, `'__proto__'` or not written → `undefined` |
| `openTopic` | lessons export | `id: TopicId` | pushes `/lesson/[id]` | Moved from `lesson-screen.tsx` |
| `pickTense` | pure, `pick-tense.ts` | `grid: TenseGrid<TopicId>`, `answers: Answers` | `PickResult` | `incomplete` / `empty` / `ok` |
| `TensePickerScreen` | screen | none | the page | The route's default export |
| `ChoiceGroup` | view | `label: string` (the question text), `children` | `radiogroup` | |
| `ChoiceCard` | view | `selected: boolean`, `label: string`, `onPress`, `children` | `radio`, `checked` state | |
| `PickerResult` | view | `result: PickResult`, `isLearned`, `onOpenTopic`, `onLayout` | result block | `onLayout` reports `y` to the screen |
| `GuideCard` | home view | `onPress` | `link` card | |
| `Screen.scrollRef` | ui prop | `RefObject<ScrollView \| null>` (opt) | | Ignored when `scroll` is false |

**Value sourcing**:

| Action | Value produced / displayed | Source |
|---|---|---|
| Home guide card | title, line, label | `home-copy.ts` |
| Picker header | title | `PICKER_TITLE`, via `_layout.tsx` |
| Question 1 answers | name | `TENSE_TIME_LABELS[time]` (catalog, spec 0005) |
| Question 1 answers | hint | `TIME_HINTS[time]` |
| Question 1 answers | order | `TENSE_TIMES` |
| Question 2 answers | name, aspect name, line, example | `VIEW_CHOICES[aspect]` |
| Question 2 answers | order | `TENSE_ASPECTS` |
| Selected state | which card is checked | `Answers` in `useState` (your taps) |
| Result | tense topic and written state | `pickTense(getTenseGrid(), answers)` |
| Result | learned mark | `useProgress().isLearned(id)` (spec 0006) |
| Result | example | `getLessonExample(id)` |
| Result scroll | target y | the result block's `onLayout` `y` + page `paddingTop` − `spacing.md`, floored at 0 |
| Result scroll | animate or not | `AccessibilityInfo.isReduceMotionEnabled()` read at scroll time, `false` on failure |
| Announcement | text | `resultAnnouncement(topic.title)` |
| Announcement | when | `ANNOUNCE_DELAY_MS` (400) after the result id changes |
| Radio group | label | `TIME_QUESTION` / `VIEW_QUESTION` |
| `Jak to działa?` | shown or hidden, target | `getTopic('choosing-a-tense')` |
| Guide lesson in `Inne tematy` | title, summary, written, learned | the catalog plus `lessonsById` plus progress, through the existing `OtherTopics` |
| Home count line | `m` | still the 12 grid slots (`tense-map.tsx`), unchanged |

**Key invariants**:
- The picker never lists tenses by hand. Every result comes from `getTenseGrid()`, so a catalog change shows up in the picker with no picker code change.
- `Answers` holds at most one time and one aspect. A tap on a different answer replaces it.
- `src/features/tense-picker` imports only `@/features/lessons`, `@/features/progress` (for `useProgress`) and `src/ui`. It never imports `expo-sqlite`, home, or `lessons/content` directly.
- Home imports nothing from `tense-picker`. It only pushes the route.
- `choosing-a-tense` has no `tense` slot, so the map and the 12 tense count stay unchanged.

**Security model**: none. One local learner, no accounts, no network, and the picker stores nothing.

**Critical test scenarios** (Jest and RNTL, in `__tests__/tense-picker/` and the existing folders):
- Happy path: tap `Przeszłość`, then `W trakcie`. The result shows `Past Continuous` with the first `Kiedy używamy` example. Tapping the card pushes `/lesson/past-continuous`. Verifies **AC-2**, **AC-3**.
- All pairs: `pickTense` over all 12 (time, aspect) pairs with the real grid returns the topic whose `tense` equals that pair. Verifies **AC-3**.
- Order free and change: tap the aspect first, then the time, and the result shows. Changing the time swaps the card, and the announcement fires again with the new title. Verifies **AC-2**, **AC-4**, **AC-5**.
- Incomplete and empty: one answer only shows `RESULT_INCOMPLETE`. A fixture grid with an empty slot shows `RESULT_EMPTY`. A fixture lesson with no example block shows the card with no example. Verifies **AC-4**, **AC-10**.
- `getLessonExample`: a real tense gives its first example; `'articles'` gives its own first example or `undefined`; unknown, `'__proto__'` and not written give `undefined`. Verifies **AC-3**, **AC-10**.
- Accessibility: `getAllByRole('radio')` finds 7, `getAllByRole('radiogroup')` finds 2 with the question texts as names, and a tapped card passes `toBeChecked()` while the others in its group do not. Verifies **AC-11**.
- Scroll timing: with a mocked `scrollTo`, completing the pair calls it once whether `onLayout` fires before or after the effect, and with Reduce Motion mocked on it passes `animated: false`. The announcement fires after the delay with fake timers. Verifies **AC-5**.
- Name drift: a test in `__tests__/tense-picker/` checks that the guide lesson's `Wszystkie 12 czasów` rows use `TENSE_TIME_LABELS` for `Kiedy` and the `VIEW_CHOICES` names for `Jak`, in grid order. Verifies **AC-7**.
- Fresh state: unmount and mount again, and nothing is checked. Verifies **AC-9**.
- Home: the guide card sits between the intro and `Mapa czasów`, and tapping it pushes `/choose-tense`. `Inne tematy` now lists `Jak wybrać czas?` before articles. The count line still reads `z 12`. Verifies **AC-1**, **AC-7**, **AC-8**.
- Content: `validateContent` passes, the guide lesson has the 6 section titles in order, and its `Wszystkie 12 czasów` section links to every tense id. Verifies **AC-7**.
- Next lesson: with all 12 tenses learned and `future-perfect-continuous` last, the start block shows `Następna lekcja: Jak wybrać czas?`. Verifies **AC-8**.
- Light and dark render of the picker with a selected card. Verifies **AC-11**.
- Permission: not applicable (no accounts).

## Build plan

Tracer Bullet: first a thin thread from the home card to a working result, then thicken it.

1. **Thin thread**: route `src/app/choose-tense.tsx` and its `Stack.Screen` title; `tense-picker` with `index.ts`, `pick-tense.ts`, a first `picker-copy.ts`, `ChoiceGroup`, `ChoiceCard`, `PickerResult` (card only), `TensePickerScreen`; `GuideCard` on home; `openTopic` moved to `lessons/screens/open-topic.ts`, imported by `lesson-screen.tsx` and exported from lessons. Tests: `pickTense` over all 12 pairs, the happy path, and the home card. Update `__tests__/home/home-screen.test.tsx` (the new link in the page order and the link counts; the `chevron.right` count stays 2) and the root layout test, if one lists the stack screens. Satisfies **AC-1**, **AC-2**, **AC-3**, **AC-4**.
2. **Result example and learned mark**: `getLessonExample` in `createQueries`, the `views/queries.ts` destructure and the `index.ts` exports, plus the starter fixture mocks. The result shows the example `BlockView` and the `Nauczone` mark. Tests for the query and the result. Satisfies **AC-3**, **AC-10**.
3. **Scroll and announce**: the `scrollRef` prop on `Screen`, `resultY` and `pendingScroll` refs, `tryScroll()` from both the effect and `onLayout`, Reduce Motion at scroll time, and the delayed announcement. Tests (mock `AccessibilityInfo` and `scrollTo`, fake timers). Satisfies **AC-5**.
4. **Full picker copy and accessibility**: all `TIME_HINTS` and `VIEW_CHOICES`, the English aspect captions, the check icon, radio roles, labels, and the empty and incomplete lines. Tests for roles, fresh state, the empty fixture, and light and dark. Satisfies **AC-2**, **AC-4**, **AC-9**, **AC-10**, **AC-11**.
5. **Guide lesson**: the category and topic in `catalog.ts`, `choosing-a-tense.ts` to the content brief, the `lessonsById` entry, and the `Jak to działa?` link. Update the tests this breaks: `__tests__/lessons/catalog.test.ts` ("holds 2 categories" becomes 3, in order), `__tests__/lessons/content.test.ts` (any count of lessons or drafts), `__tests__/home/start-block.test.ts` (the written order now has `choosing-a-tense` after the last tense), and the `Inne tematy` assertions in `home-screen.test.tsx`. Decide per test whether `test-fixtures/starter-lessons.ts` should include the new category (keep it as the feature 7 snapshot and leave it out). `START_TOPIC_ID` is unaffected. Add the name drift test. Satisfies **AC-6**, **AC-7**, **AC-8**, **AC-10**.
6. **Verify and check**: `/check verify` on the iPhone or simulator, at the largest Dynamic Type size, with VoiceOver (it reads "selected" on a checked answer, speaks `Pasuje: …` in full, and the result is not hidden under the header after the scroll), in light and dark. Read the guide lesson and the picker copy with the spec 0004 *Grammar checklist*, fix anything wrong, then set `review: 'checked'`. Satisfies **AC-11**, **AC-12**.

## Consequences

**Positive**:
- The picker does the choosing, the lesson teaches the method, and both rest on data you already checked (the grid and the lesson examples).
- No new library, no storage change, and no content model change.
- A new or renamed tense in the catalog flows into the picker and the result example with no picker edit.
- The `Wybór czasu` category gives feature 11 (common pairs) a ready home.

**Negative / tradeoffs**:
- About twice the content of a single form: a full lesson plus picker copy, all AI drafted, all to check. The `Pułapki dla Polaków` section is the hardest to get exactly right.
- The 4 view examples are fixed in the present, so they show past and future forms only through the result example.
- The result example is whichever sentence comes first in each lesson. If you reorder a lesson's first section, the picker example changes too.
- Adding a category and a written lesson breaks tests that list categories, `Inne tematy` or the written order. They need updating in step 5.
- `openTopic` lives in two places (lessons and home) until home switches over.

**Neutral**:
- `Screen` gains one optional prop. Nothing else changes in `src/ui`.
- `ChoiceCard` starts feature local. Promote it to `src/ui` (and `docs/design.md`) the first time a second feature needs it.
- The guide lesson joins `Następna lekcja` order after the last tense, ahead of articles.

## Follow-up

- [ ] Switch `home-screen.tsx` to the `openTopic` exported from `@/features/lessons` and drop its local copy (a small refactor, outside this feature's ACs).
- [ ] If feature 11 needs answer cards or Polish aspect names, move `ChoiceCard` to `src/ui` and `aspectName` to a `TENSE_ASPECT_LABELS` in the catalog then (spec 0005 left this follow up open).
- [ ] After `/develop`, `/sync` adds `src/features/tense-picker/AGENTS.md` and the `choose-tense` route to the context files.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
