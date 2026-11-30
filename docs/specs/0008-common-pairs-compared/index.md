# 0008. Common pairs compared: three comparison lessons in a new Porównania category

**Date**: 2026-11-30
**Status**: In Progress

## Summary

You get three new lessons, one for each pair of forms that are easy to mix up: Present Simple and Present Continuous, Present Perfect and Past Simple, and will and be going to. They are normal lessons in the existing content model (the typed lesson data from spec 0002), so they open on the existing lesson route, get the learned button, and show in `Inne tematy` under a new `Porównania` heading with no screen code. Every comparison follows the same 5 section template, keeps its side by side tables short enough to fit a phone without sideways scrolling, and links both ways with the tense lessons and the tense guide. No new screen, block type, library or saved data is needed.

## Requirements

**User stories**:
- As the learner, I want one page per confusing pair that puts both forms next to each other, so that I see the difference at a glance instead of jumping between two lessons.
- As the learner, I want the comparison to read easily on my phone, so that I never scroll a table sideways to understand it.
- As the learner, I want to reach a comparison from the lessons I am already reading, and reach those lessons from the comparison, so that the pair and its tenses stay connected.

**Acceptance criteria** (the contract):
- **AC-1**: A new category `comparisons` (`Porównania`) sits in the catalog after `tense-guide` and before `nouns-and-articles`. It holds three topics, in this order: `present-simple-vs-continuous` (`Present Simple czy Continuous?`), `present-perfect-vs-past-simple` (`Present Perfect czy Past Simple?`), `will-vs-going-to` (`will czy going to?`). Each has a Polish `summary`, no `subtitle` and no `tense` slot.
- **AC-2**: `Inne tematy` on home shows the `Porównania` heading between `Wybór czasu` and `Rzeczowniki i przedimki`, with the three topic cards in catalog order, with no home code change.
- **AC-3**: Each comparison lesson has exactly these 5 sections, in this order: `Najważniejsza różnica`, `<A>: kiedy?`, `<B>: kiedy?`, `Pułapki`, `Słowa sygnałowe`. `<A>` and `<B>` are `Present Simple` / `Present Continuous`, `Present Perfect` / `Past Simple`, and `will` / `going to`.
- **AC-4**: `Najważniejsza różnica` opens with a `text` block of at most 2 sentences that states the core difference, then a 2 column `table` with the header `[<A>, <B>]` and 2 to 4 rows of short cells (a key idea or a key word, never a full sentence: at most 40 characters per cell in plain text).
- **AC-5**: Each `<X>: kiedy?` section holds, in this order: the form's main uses (one `list` block), one `examples` block of 3 to 5 items (each with English, Polish and a short Polish `note` naming the use), then its tip(s). The only exception is `going to: kiedy?`, which opens with one `formula` block (`label: 'Budowa'`, `parts: ['am / is / are', '+ going to', '+ forma podstawowa']`; a leading `+ ` or `= ` in a part is that part's sign, drawn once) before its list. The comparisons teach no other form: they assume the learner has read the tense lessons.
- **AC-6**: Each comparison covers its key extra, as a `tip` in a fixed section plus one `mistake` per extra in `Pułapki`:
  - pair 1: stative verbs (know, want, like and similar take no `-ing`) as a tip in `Present Continuous: kiedy?`;
  - pair 2: just / already / yet as a tip in `Present Perfect: kiedy?`, and finished time words (yesterday, last year, ago) as a tip in `Past Simple: kiedy?`;
  - pair 3: a prediction from evidence (going to) versus from opinion (will) as a tip in `going to: kiedy?`, placed before the Present Continuous tip of AC-9.
  Nothing beyond A1 to A2 core uses plus these extras is added.
- **AC-7**: `Pułapki` has 2 to 4 `mistake` blocks (wrong English, right English, Polish note), aimed at errors Polish speakers make with this pair. Their `wrong` sentences differ from the ones already in the guide's `Pułapki dla Polaków`, so the two pages add up instead of repeating.
- **AC-8**: `Słowa sygnałowe` has a 2 column `table` with the header `[<A>, <B>]`, whose cells list typical signal words for each side (at most 40 characters per cell in plain text).
- **AC-9**: The `will-vs-going-to` lesson stays a two sided comparison. Its `going to: kiedy?` section ends with one `tip` saying that fixed arrangements with a person, day or time usually use Present Continuous, linking `[[present-continuous]]`.
- **AC-10**: Every `table` in the three comparison lessons fits without sideways scrolling at the default text size on the narrowest supported iPhone (375 points wide), checked by a unit test with `columnMinWidths` and `tableNeedsScroll` from `src/ui/sketch-table.tsx`. Because those size a column by its longest word (longer cells wrap), the 40 character cap in AC-4 and AC-8 is what keeps cells short; the template test checks both. At larger Dynamic Type sizes the existing sideways scroll and its hint are allowed.
- **AC-11**: Links, all through existing markup and fields:
  - each comparison's `related` lists its two lessons: pair 1 `['present-simple', 'present-continuous']`, pair 2 `['present-perfect', 'past-simple']`, pair 3 `['future-simple', 'present-continuous']`;
  - the `X czy Y?` section of `present-simple`, `present-continuous`, `present-perfect`, `past-simple` and `future-simple` keeps its content and gains one final `text` block `Więcej przykładów i pułapek: [[<pair-id>]]` (no closing period: every pair title already ends in `?`);
  - those same 5 lessons append the matching comparison id at the end of their `related` list;
  - the guide lesson `choosing-a-tense` links the comparisons from three existing spots: the `Yesterday I have seen him.` mistake note (pair 2), the `I am knowing him for years.` mistake note (pair 1), and the going to / Present Continuous tip in `Słowa sygnałowe` (pair 3).
- **AC-12**: The comparisons work like any lesson: the learned button, the `Kontynuuj` card, and `Następna lekcja` order (after `choosing-a-tense`, before `articles`). The home count line `Nauczone: n z m` still counts only the 12 tenses.
- **AC-13**: All three lessons pass the content test (`validateContent`), and a new template test pins AC-3, AC-4 (table shape), AC-8 and AC-11 (`related`). A missing comparison lesson shows the usual not written card, and a link to it opens the not written page; nothing crashes.
- **AC-14**: Accessibility follows the baseline with no new view code: English in `examples` and `mistake` blocks is read as English (existing views set `language="en"`), text scales with Dynamic Type, and contrast meets AA in light and dark.
- **AC-15**: All new Polish text (the three lessons, the topic summaries, the 5 link lines and the guide link edits) is an AI draft. The three comparison lessons ship with `review: 'draft'`. You check them with the spec 0004 *Grammar checklist* on the iPhone before `done`, then set `review: 'checked'`. The edited tense and guide lessons keep `review: 'checked'`; their new link lines are part of the same check.

## Decision

**Chosen option**: Option 1: three comparison lessons, one per pair, in the existing content model under a new `Porównania` category.

Add each pair as a normal catalog topic with a lesson file, built only from existing block types, following a fixed 5 section template, and linked both ways with the tense lessons and the guide.

**Implementation skills**: `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`) for the home and lesson screen tests. No routing or UI skill is needed, since no route or view changes.

### Decisions settled here (made while writing the spec)

- **Category id and placement**: `{ id: 'comparisons', title: 'Porównania' }` in `content/catalog.ts`, between `tense-guide` and `nouns-and-articles`. No category `summary`, matching `tense-guide` (`OtherTopics` does not show one). Runner up: id `pairs`, less clear once non tense pairs join.
- **Topic summaries** (AI drafts, checked in AC-15):
  - pair 1: `Co robisz zwykle, a co dzieje się teraz.`
  - pair 2: `Przeszłość ważna teraz czy zamknięta przeszłość z datą.`
  - pair 3: `Decyzja w chwili mówienia czy wcześniejszy plan.`
- **Files**: `content/lessons/present-simple-vs-continuous.ts` (`presentSimpleVsContinuous`), `content/lessons/present-perfect-vs-past-simple.ts` (`presentPerfectVsPastSimple`), `content/lessons/will-vs-going-to.ts` (`willVsGoingTo`), each `Lesson<TopicId>`, each registered in `content/lessons/index.ts`. A header comment in each file names this spec and its 5 section template, like `choosing-a-tense.ts` does.
- **Short table cells (AC-4, AC-10)**: a cell holds a label plus at most a short phrase (for example `nawyk, rutyna` / `teraz, w tej chwili`), and full sentences go in `examples` blocks. Width is the real rule, checked by the test, not a word count. Runner up: a word limit in the validator, which cannot see the width that actually matters.
- **Table fit test width**: `375 − 2 × spacing.lg` = 343 points (the `Screen` content padding in `src/ui/screen.tsx`; the lesson screen and block views add no side padding, only gaps). The test maps the header and every row through `plainText` (as `TableBlock` does for `SketchTable`), calls `columnMinWidths([header, ...rows], columns, 1)`, then `tableNeedsScroll(widths, 343)`, which already adds the border, so do not subtract it again. 375 points is the narrowest iPhone the app targets (iPhone SE and mini class widths); `supportsTablet` is `false`.
- **Cell cap**: 40 characters per table cell after `plainText`, checked in the template test. It is the real "no full sentence" rule; the fit test alone mostly catches one overly long word. Runner up: no cap, relying on review, which is how today's sentence tables got in.
- **Link line wording (AC-11)**: a new final `text` block, `Więcej przykładów i pułapek: [[<pair-id>]]` (no closing period, since the title ends in `?`), so the link shows the topic title. It goes after the existing `tip`, so the 8 section template and the existing tip stay intact. In `present-perfect` that tip already ends with `Więcej w lekcji [[past-simple]].`, so two "more" pointers sit together there; that is intended (one points to the other tense, one to the comparison). Runner up: appending the link to the existing `tip`, which mixes two ideas in one tip.
- **`related` order**: the comparison is appended last in each tense lesson's `related`, so the existing `Zobacz też` cards keep their order. `present-continuous` gets only pair 1, not pair 3 (pair 3 mentions it only in a tip).
- **Guide lesson edits**: append ` Porównanie: [[present-perfect-vs-past-simple]]` to the `Yesterday I have seen him.` note, ` Porównanie: [[present-simple-vs-continuous]]` to the `I am knowing him for years.` note, and ` Porównanie: [[will-vs-going-to]]` to the going to tip in `Słowa sygnałowe`. No `related` is added to the guide. Its section count and the `guide-lesson.test.ts` checks are unaffected.
- **Template test home**: `__tests__/lessons/comparisons.test.ts`. It reads the real catalog and `lessonsById`, finds every topic with `categoryId === 'comparisons'`, and checks the section titles, the first section's shape, the block order of each `kiedy?` section, the `Słowa sygnałowe` table header, the 40 character cell cap, `related`, and table fit. It is driven by the category, so a 4th pair later is checked with no test edit except its `[<A>, <B>]` names, kept in one `PAIR_SIDES` map in the test. Section titles and table headers use exactly these strings, with this casing: `Present Simple` / `Present Continuous`, `Present Perfect` / `Past Simple`, `will` / `going to` (lowercase).
- **Failure test fixture**: built inline in the test with `createQueries` from the real `categories`, `topics` and `lessonsById` minus `will-vs-going-to`, mocked into `@/features/lessons/views/queries`. `test-fixtures/starter-lessons.ts` is not used for it.
- **Starter fixture**: `test-fixtures/starter-lessons.ts` filters out the `comparisons` category as it already does `tense-guide` (update its header comment), so home tests that count headings, cards or unwritten topics keep their numbers.
- **No model change**: nothing under `lessons/model/` changes. If the build needs one, stop and revisit this spec (lessons `AGENTS.md` rule).

## Feature design

**Data model sketch** (bundled content only; no storage, no migration):

| Thing | Where | Shape | Rules |
|---|---|---|---|
| Category `comparisons` | `content/catalog.ts` `categories` | `Category` | after `tense-guide`, before `nouns-and-articles` |
| 3 topics | `content/catalog.ts` `topics` | `Topic` with `categoryId: 'comparisons'`, `summary`, no `tense` | ids from AC-1, never change once shipped |
| 3 lessons | `content/lessons/<id>.ts` | `Lesson<TopicId>`: `review`, 5 `sections`, `related` (2 ids) | template AC-3 to AC-9, `review: 'draft'` until checked |
| `lessonsById` | `content/lessons/index.ts` | 3 new entries | one lesson per topic id (type enforced) |
| 5 tense lessons, 1 guide | existing files | one `text` block or note edit, one `related` id | no section added or removed |

Learned marks and the last lesson come from the existing progress value (spec 0006), keyed by topic id, with no change.

**State transitions**: none. The content is static.

**API surface** (in app functions; no network):

| Function | Kind | Key inputs | Key outputs | Auth | Key errors |
|---|---|---|---|---|---|
| `listCategories()` | existing query | none | now 4 categories, `comparisons` third | none (local) | none |
| `listTopics('comparisons')` | existing query | category id | 3 `TopicStatus`, `isWritten` true once registered | none | unknown id → `[]` |
| `getLesson(id)` | existing query | topic id | `ok` / `not-written` / `unknown` | none | never throws |
| `writtenTopicOrder()` | existing (home) | none | adds the 3 ids after `choosing-a-tense` | none | none |

No new function, route or view.

**Value sourcing**:

| Action | Value produced / displayed | Source |
|---|---|---|
| `Inne tematy` | `Porównania` heading and position | `categories` entry, catalog order (AC-1, AC-2) |
| `Inne tematy` | topic titles and summaries | `topics` entries (AC-1, drafts listed above) |
| Lesson page | section titles | lesson file, fixed by AC-3 |
| Lesson page | `<A>` / `<B>` names in titles and table headers | per pair, fixed in AC-3 |
| Lesson page | section numbers | position, never stored (spec 0004) |
| Lesson page | `Zobacz też` cards | lesson `related` (AC-11) |
| Tense lesson | link line and its label | new `text` block, label from the linked topic's title |
| Home | `Następna lekcja` order | catalog order via `writtenTopicOrder()` (AC-12) |
| Home | `Nauczone: n z m` | unchanged, 12 tenses only (AC-12) |
| Table fit test | available width | `375 − 2 × spacing.lg` (decided above) |
| Learned mark | learned or not | progress value from spec 0006 by topic id |

**Key invariants**:
- Every comparison lesson has the 5 sections of AC-3 in order, and every `examples` block has 3 to 5 items (validator).
- Every comparison table fits 375 points at default text size (AC-10).
- Every `[[link]]` and `related` id points at an existing topic (validator and `pnpm typecheck`).
- No file under `lessons/model/`, `src/app`, `src/ui` or `src/features/home` changes.
- The tense lessons keep their 8 sections; the guide keeps its 6.

**Security model**: none. Bundled, read only content for one offline learner; no personal data, no network, nothing saved beyond the existing learned marks.

**Critical test scenarios** (each maps to an acceptance criterion):
- Happy path: `listCategories()` returns `tenses`, `tense-guide`, `comparisons`, `nouns-and-articles`, and home shows `Porównania` with the three cards between `Wybór czasu` and `Rzeczowniki i przedimki`, verifies **AC-1**, **AC-2**
- Template: every `comparisons` topic has a written lesson with the 5 titles of AC-3, a first section of `text` then a 2 column table with the `[<A>, <B>]` header and 2 to 4 rows, and a `Słowa sygnałowe` table with the same header, verifies **AC-3**, **AC-4**, **AC-8**
- Fit: every table in every comparison lesson gives `tableNeedsScroll(...) === false` at width `375 − 2 × spacing.lg` and font scale 1, verifies **AC-10**
- Links: each comparison's `related` equals the AC-11 list, each of the 5 tense lessons' `related` ends with its comparison id, and their `X czy Y?` section's last block contains the `[[<pair-id>]]` link, verifies **AC-11**
- Content: `validateContent` passes on the real content, verifies **AC-5**, **AC-7**, **AC-13**
- Order: `writtenTopicOrder()` places the three ids right after `choosing-a-tense`, and the home count still reads out of 12, verifies **AC-12**
- Failure: with a fixture where `will-vs-going-to` has no lesson, its card shows as not written and opening it shows the not written page, verifies **AC-13**
- Auth/permission: not applicable (no users or roles).

## Build plan

Tracer Bullet: the first slice puts one comparison through every layer (catalog, lesson file, home listing, lesson page, links, tests, iPhone) before the other two are written.

1. **Thin thread, pair 1**: add the `comparisons` category and the `present-simple-vs-continuous` topic, write its lesson in the 5 section template, register it in `lessonsById`, add `__tests__/lessons/comparisons.test.ts` (template, block order, cell cap, table fit, `related`), filter `comparisons` out of `test-fixtures/starter-lessons.ts`, and update the tests that pin the content: `catalog.test.ts` (category list and shipped topic id list), `content.test.ts` (add the comparison ids to the draft allow list, ideally as a `COMPARISON_IDS` constant), and `home-guide.test.tsx` if it pins neighbours, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-5**, **AC-6**, **AC-7**, **AC-8**, **AC-10**, **AC-13**
2. **Links for pair 1**: the link line and `related` id in `present-simple` and `present-continuous`, the pair 1 note link in `choosing-a-tense`, the link assertions in the test, and the pinned `related` values for those two lessons in `content.test.ts` (steps 3 and 4 do the same for their lessons), satisfies **AC-11**
3. **Pair 2**: the `present-perfect-vs-past-simple` topic and lesson, its links in `present-perfect`, `past-simple` and the guide, satisfies **AC-1**, **AC-3** to **AC-8**, **AC-10**, **AC-11**
4. **Pair 3**: the `will-vs-going-to` topic and lesson with the Present Continuous tip, its links in `future-simple` and the guide, satisfies **AC-1**, **AC-3** to **AC-11**
5. **Order, count and failure tests**: `writtenTopicOrder()` placement and the 12 tense count in home tests, and the not written case with the inline fixture, satisfies **AC-12**, **AC-13**
6. **On the iPhone**: read all three in light and dark, at default and at the largest text size, with VoiceOver on one example and one mistake, follow every new link both ways, satisfies **AC-10**, **AC-11**, **AC-14**
7. **Check them**: read each lesson with the spec 0004 *Grammar checklist*, fix anything wrong, then set `review: 'checked'` in the three files, satisfies **AC-15**

## Consequences

**Positive**:
- No new code paths: the route, views, progress and home already handle any new topic, so the risk sits almost entirely in the content.
- The template test and the table fit test keep future pairs consistent and phone readable without a human measuring tables.
- Learners reach each comparison from four places (home, two tense lessons, the guide), so it does not stay hidden.

**Negative / tradeoffs**:
- The short `X czy Y?` sections in the tense lessons now overlap with the comparisons. Fixing a rule in one place means checking the other.
- Links now appear twice in each of the 5 tense lessons (the in section line and `Zobacz też`). That is your explicit choice; it adds a little clutter at the end of those lessons.
- The table fit test only covers the default text size. At the largest sizes, tables still scroll sideways, which is the existing app behaviour.
- `Następna lekcja` now walks through three more lessons before `articles`.

**Neutral**:
- `Porównania` is a home for later non tense pairs (for example say / tell, make / do), but this spec adds only the three.
- Five checked tense lessons and the checked guide get small text edits, covered by the AC-15 check.

## Follow-up

- [ ] If a later pair needs three sides or a genuinely side by side card layout on phone, revisit a dedicated `compare` block type (Option 3 in `rationale.md`) with `/architect` rather than stretching tables.
- [ ] Consider having the tense picker result (spec 0007) link to a comparison when the picked tense belongs to a pair; out of scope here.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
