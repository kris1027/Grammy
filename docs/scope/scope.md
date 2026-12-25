# Scope: Grammy

A personal iPhone app, written in Polish, for learning English grammar and nothing else. It is for one learner (you), starting from simple A1 to A2 explanations. It is built with React Native and has no accounts, database, server or serverless functions. All lessons live inside the app and work offline.

**Build approach:** Tracer Bullet (build one small piece fully working, then add the next).
**Workflow:** Alpha (after `/develop`, run `/check verify` on the real app). This is the default level of care. `/architect` is the recommended first stop for a feature with a real decision, but you can skip it when you already know the build. A feature with its own tag (such as `· Beta`) gets more checking.

**Decisions so far**
- Lessons first: short explanations, tables and examples. Short quick questions on `Start` are planned (feature 23, decided 2026-12-25). It replaces the earlier rule of no exercises or quizzes.
- The 12 tenses come first, then the rest of English grammar.
- AI drafts the lessons in Polish, and you check them as you learn.
- The look is a calm native iPhone one: white or dark grey cards, the system font, and orange only where it means something, in light and dark. It replaced the first hand drawn look (feature 20, [spec 0010](../specs/0010-readable-native-redesign/index.md)).
- Progress is saved on your phone only.
- iPhone only, with a free install for now. A free install stops working after about 7 days until you install it again.

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit. You decide when a feature is `done`._

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| 1 | Stack and architecture | Foundation | done |
| 2 | Coding standards and tooling | Foundation | done |
| 3 | Lesson content model | Foundation | done |
| 4 | Design system and UI foundation | Foundation | done |
| 5 | First lesson on your iPhone | Skeleton | done |
| 6 | Home and tense map | Slice 1 | done |
| 7 | Starter tense lessons | Slice 1 | done |
| 8 | Learned marks and resume | Slice 1 | done |
| 9 | Remaining tense lessons | Slice 2 | done |
| 10 | How to choose a tense | Slice 2 | done |
| 11 | Common pairs compared | Slice 2 | done |
| 12 | Full grammar map | Slice 3 | done |
| 13 | Verb forms | Slice 4 | done |
| 14 | Conditionals, passive and reported speech | Slice 4 | done |
| 15 | Nouns, articles and quantifiers | Slice 5 | done |
| 16 | Pronouns, adjectives, adverbs and prepositions | Slice 5 | done |
| 17 | Sentences and clauses | Slice 5 | done |
| 18 | Advanced structures | Slice 6 | done |
| 19 | Words and spelling | Slice 5 | done |
| 20 | Readable redesign | Slice 7 | done |
| 21 | Main menu and search | Slice 8 | done |
| 22 | Logo and a shorter start page | Slice 8 | done |
| 23 | Daily learning on the start page | Slice 9 | in-progress |

## Foundations

### 1. Stack and architecture · Beta · done
Settle how the React Native app is set up, then create an empty project that runs. The free iPhone install is a limit the decision has to respect.
**Done when:** the setup is recorded in a spec, and the empty app builds and opens on your iPhone with no server.
**Spec:** [0001](../specs/0001-expo-offline-iphone-stack/index.md)
**Code:** code in `src/` (config in `app.json`, sample test in `__tests__/`)
- [x] Decide the stack (spec): `/architect stack and architecture`
- [x] Scaffold from the decision: `/develop stack and architecture`
- [x] Verify it: `/check verify stack and architecture`
- [x] Test it: `/test stack and architecture`

### 2. Coding standards and tooling · done
Write down the project rules and set up automatic code checks, based on the real project.
**Done when:** root `AGENTS.md` matches the real project, and all code checks run clean.
**Code:** config in `eslint.config.js`, `.prettierrc.json`, `package.json` (scripts, hook, lint-staged), `.github/workflows/ci.yml`
- [x] Capture rules and tool choices: `/audit`
- [x] Install the tooling: `/develop tooling`
- [x] Check it runs clean: `/check verify tooling`

### 3. Lesson content model · done
Define the shape every lesson follows (headings, explanations in Polish, tables, examples, tips) and how lessons are grouped. It matters because all content depends on it.
**Done when:** a tense lesson and a different kind of grammar topic both fit the same shape, and adding a lesson needs no screen changes. All content ships inside the app.
**Spec:** [0002](../specs/0002-lesson-content-model/index.md)
**Code:** code in `src/features/lessons/` (tests in `__tests__/lessons/`)
- [x] Design it (spec): `/architect lesson content model`
- [x] Build it: `/develop lesson content model`
  - [x] Types, lookups and a thin Present Simple thread, with odd input tests (AC-3)
  - [x] Inline markup parser and checker (AC-4)
  - [x] Full catalog of 12 tenses plus articles, and the tense grid (AC-2)
  - [x] Content validator and the two short sample lessons (AC-1, AC-5)
  - [x] Draft list and extensibility test (AC-6, AC-7)
- [x] Verify it: `/check verify lesson content model`

### 4. Design system and UI foundation · done
Turn your sketch picture into a clean, reusable look: colours, fonts, icons, cards, tables and speech bubbles, in light and dark.
**Done when:** `design.md` and the base components cover light and dark mode, Polish letters display correctly, text and tables are easy to read on an iPhone, and the style does not copy artwork from the sample picture.
**Spec:** [0003](../specs/0003-design-system-ui-foundation/index.md) · code in `src/ui`, `src/features/lessons/views`, `src/features/showcase` · spec revised 2026-11-27 after `/check verify`: table columns sized by their longest word, tip links reachable by VoiceOver, back button keeps the iOS glass colour
- [x] Design it (spec): `/architect design system and UI foundation`
- [x] Build it: `/develop design system and UI foundation`
  - [x] Font, tokens, contrast checks and a thin showcase thread on the iPhone (AC-1, AC-2, AC-3, AC-11)
  - [x] Shared parts in `src/ui` (AC-4, AC-5)
  - [x] Views for the 7 lesson block types and the full showcase (AC-6, AC-7, AC-8)
  - [x] App icon, splash and `docs/design.md` (AC-9, AC-10)
- [x] Verify it: `/check verify design system and UI foundation`

## Skeleton

### 5. First lesson on your iPhone · Beta · done
One complete Present Simple lesson, from stored content to the finished screen. It proves the content shape and design before more lessons are written.
**Done when:** you can open the app on your iPhone without internet and read the whole Present Simple lesson in Polish, in light and dark, and you have checked that its grammar is correct.
**Spec:** [0004](../specs/0004-first-lesson-on-iphone/index.md)
**Code:** code in `src/features/lessons/screens/`, `src/features/lessons/views/topic-card.tsx`, route `src/app/lesson/[id].tsx` (tests in `__tests__/lessons/`)
- [x] Design it (spec): `/architect first lesson on your iPhone`
- [x] Build it: `/develop first lesson on your iPhone`
  - [x] Thin thread: home card, `/lesson/[id]` route and the lesson page with numbered sections and `Zobacz też` (AC-1, AC-2)
  - [x] Not written and not found pages, link and card navigation, header title on scroll (AC-3, AC-4, AC-5, AC-6)
  - [x] English voice for English text, the `example-count` rule, and the full 8 section Present Simple lesson (AC-7, AC-8, AC-9)
  - [x] Design notes, light and dark, large text and an offline Release run on the iPhone (AC-10, AC-11)
  - [x] Your grammar check, then mark the lesson `checked` (AC-12)
- [x] Verify it: `/check verify first lesson on your iPhone`
- [x] Test it: `/test first lesson on your iPhone`

## Slice 1: Starter tenses

### 6. Home and tense map · done
The home screen shows the 12 tenses as 3 time frames by 4 aspects, with a short intro to the system and a clear place to start.
**Done when:** all 12 tenses appear in the grid, available lessons open, unwritten ones are clearly marked, and all app text is in Polish.
**Spec:** [0005](../specs/0005-home-tense-map/index.md) · code in `src/features/home/`
- [x] Design it (spec): `/architect home and tense map`
- [x] Build it: `/develop home and tense map`
  - [x] Thin thread: `src/features/home/` with the start card and the present block as 2×2 tiles, `TENSE_TIME_LABELS`, the `tile` layout (AC-1, AC-2, AC-4, AC-5)
  - [x] Full map with icons and the one column switch, the intro bubble, `Inne tematy` and missing data guards (AC-3, AC-4, AC-6, AC-7, AC-9)
  - [x] Remove the sample book and update `docs/design.md` (AC-8)
  - [x] Light, dark, large text, VoiceOver and an offline Release run on the iPhone, then your Polish copy check (AC-6, AC-10, AC-11)
- [x] Verify it: `/check verify home and tense map`

### 7. Starter tense lessons · done
Add Present Continuous, Past Simple and Future Simple. With Present Simple, these are the four your picture suggests starting with.
**Done when:** all three lessons open from the home screen, follow the same layout, and you have checked them.
**Code:** code in `src/features/lessons/content/lessons/` (`present-continuous.ts`, `past-simple.ts`, `future-simple.ts`; tests in `__tests__/lessons/`) · no own spec, built to the 8 section template of spec [0004](../specs/0004-first-lesson-on-iphone/index.md)
- [x] Build it: `/develop starter tense lessons`
  - [x] Three lessons in the 8 section template, registered in `lessonsById`, as drafts
- [x] Check them: read each lesson on your iPhone with the spec 0004 *Grammar checklist*, fix anything wrong, then set `review: 'checked'` in each file

### 8. Learned marks and resume · done
Mark lessons as learned and return to where you stopped.
**Done when:** you can mark and unmark a lesson, see it on the home screen, and keep both the marks and your last lesson after restarting the app. It all stays on your phone.
**Spec:** [0006](../specs/0006-learned-marks-resume/index.md) · code in `src/features/progress/` (plus `TopicCard`, `LessonScreen`, home and route `src/app/lesson/[id].tsx`; tests in `__tests__/progress/`)
- [x] Design it (spec): `/architect learned marks and resume`
- [x] Build it: `/develop learned marks and resume`
  - [x] Thin thread: `expo-sqlite`, the progress model, storage, provider and the learned button on the lesson page, surviving a restart (AC-1, AC-6, AC-7, AC-9)
  - [x] Marks on every topic card and the tense count on home (AC-2, AC-3, AC-10)
  - [x] Resume: last lesson saved on open and the `Kontynuuj` card (AC-4, AC-5)
  - [x] Failure paths, import boundary and full screen tests (AC-7, AC-8, AC-9)
  - [x] Next lesson: `Następna lekcja` when the last lesson is learned, nothing when all are (AC-5, AC-11)
  - [x] On the iPhone: restart, install over, backup check, light, dark, large text, VoiceOver, then your copy check (AC-6, AC-10, AC-11)
- [x] Verify it: `/check verify learned marks and resume`

## Slice 2: All tenses

### 9. Remaining tense lessons · done
Write the other 8 tense lessons so all 12 are complete.
**Done when:** all 12 tenses open and read correctly, and you have checked the new ones.
**Code:** code in `src/features/lessons/content/lessons/` (the 8 new tense files; tests in `__tests__/lessons/content.test.ts`, starter state fixture in `test-fixtures/starter-lessons.ts`) · no own spec, built to the 8 section template of spec [0004](../specs/0004-first-lesson-on-iphone/index.md)
- [x] Build it: `/develop remaining tense lessons`
  - [x] Eight lessons in the 8 section template, registered in `lessonsById`, as drafts
  - [x] First grammar pass (2026-11-29): 10 fixes applied (the -ing doubling rule, the `Did you ever` note, one error per mistake, Polish translations)
- [x] Verify it: `/check verify remaining tense lessons` in a fresh session after `/clear`. Recheck the grammar of all 12 tense lessons (English, Polish, rules, mistake notes) against grammar websites, and confirm the 10 fixes landed
- [x] Check them: read each lesson on your iPhone with the spec 0004 *Grammar checklist*, fix anything wrong, then set `review: 'checked'` in each file

### 10. How to choose a tense · done
A quick guide based on two questions: when does it happen, and how do you see the action (fact, ongoing, result, or lasting up to a moment).
**Done when:** you can follow both questions to the matching tenses and open their lessons.
**Spec:** [0007](../specs/0007-choose-tense-guide/index.md) · code in `src/features/tense-picker/` plus the guide lesson in `src/features/lessons/content/`
- [x] Design it (spec): `/architect how to choose a tense`
- [x] Build it: `/develop how to choose a tense`
  - [x] Thin thread: home guide card, `/choose-tense` route, both questions and the result card from the tense grid (AC-1, AC-2, AC-3, AC-4)
  - [x] Result example, learned mark, scroll and delayed announcement (AC-3, AC-5, AC-10)
  - [x] Full picker copy and accessibility: hints, view answers, radio roles and checked state (AC-2, AC-4, AC-9, AC-10, AC-11)
  - [x] Guide lesson `choosing-a-tense` in the new `Wybór czasu` category, the `Jak to działa?` link, updated tests (AC-6, AC-7, AC-8, AC-10)
- [x] Verify it: `/check verify how to choose a tense`, including a grammar check of the guide lesson and picker copy with the spec 0004 *Grammar checklist*, then `review: 'checked'` (AC-11, AC-12)

### 11. Common pairs compared · done
Side by side explanations of forms that are easy to mix up: Present Simple and Present Continuous, Present Perfect and Past Simple, will and be going to.
**Done when:** all three pairs show the differences with examples, are easy to read on a phone, and link to related lessons.
**Spec:** [0008](../specs/0008-common-pairs-compared/index.md) · code in `src/features/lessons/content/` (3 comparison lessons, catalog, link edits; tests in `__tests__/lessons/comparisons.test.ts` and `comparisons-not-written.test.tsx`)
- [x] Design it (spec): `/architect common pairs compared`
- [x] Build it: `/develop common pairs compared`
  - [x] Thin thread: `Porównania` category, the Present Simple czy Continuous? lesson, its links both ways, template and table fit tests, fixture and pinned test updates (AC-1 to AC-8, AC-10, AC-11, AC-13)
  - [x] Present Perfect czy Past Simple? and will czy going to? lessons with their links (AC-3 to AC-11)
  - [x] Order, home count and not written tests (AC-12, AC-13)
  - [x] On the iPhone: light, dark, largest text, VoiceOver, every new link both ways (AC-10, AC-11, AC-14)
- [x] Verify it: `/check verify common pairs compared`, including the grammar check of the three lessons with the spec 0004 *Grammar checklist*, then `review: 'checked'` (AC-15)

## Slice 3: Growing beyond tenses

### 12. Full grammar map · done
Agree the complete list of topics (including how advanced it goes) and extend the home screen so you can browse them all. This is how you will know when "all English grammar" is covered.
**Done when:** there is an agreed topic list assigned to features 13 to 19, and you can browse it by category with tenses still easy to find.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · 79 topics in 16 categories, A1 to C1
**Code:** code in `src/features/grammar-map/`, the catalog in `src/features/lessons/content/catalog.ts`, the lesson template checker in `test-fixtures/topic-template.ts` (tests in `__tests__/grammar-map/`, `__tests__/lessons/`)
- [x] Design it (spec): `/architect full grammar map`
- [x] Build it: `/develop full grammar map`
  - [x] Thin thread: category cards on home, the `/category/[id]` page, comparisons merged into `tense-guide`, and the tests this changes (AC-1, AC-3, AC-4, AC-6, AC-9, AC-10)
  - [x] Levels: the model, three validator rules, and level labels on cards and lessons (AC-2, AC-4, AC-7, AC-8)
  - [x] The full list of 79 topics with icons, grey cards for empty categories, and VoiceOver labels (AC-1, AC-2, AC-5, AC-7, AC-11)
  - [x] Lesson template checker and design notes (AC-12, AC-13, AC-14)
  - [x] On the iPhone: light, dark, largest text, VoiceOver, kept marks, then your copy and level check (AC-10, AC-11, AC-12, AC-15)
- [x] Verify it: `/check verify full grammar map`

## Slice 4: Verbs and key structures

The topics in features 13 to 19 are agreed in spec [0009](../specs/0009-full-grammar-map/index.md): its *Topic list* says what each lesson must cover, and its *Lesson template* sets the shape. If a topic needs a new kind of layout, run `/architect` for it first. Each feature may be split into smaller ones.

### 13. Verb forms · done
14 lessons in `verb-forms` and `modal-verbs`: be and have got, imperatives, be going to, irregular verbs, gerunds and infinitives, used to, stative verbs, phrasal verbs, and modal verbs.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (rows 8 and 9) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop verb forms`
  - [x] Thin thread: `be-and-have-got` written to the template, on its category page, template test green
  - [x] The other verb form lessons: imperatives, be going to, gerunds and infinitives, used to, stative verbs
  - [x] The 6 modal verb lessons
  - [x] `irregular-verbs` with its full list, then scroll it on the iPhone in a release build (spec 0009 follow-up)
  - [x] `phrasal-verbs` with its full list, only after that scroll check passes

### 14. Conditionals, passive and reported speech · done
11 lessons in `conditionals`, `passive` and `reported-speech`: conditionals and wishes, the passive voice, "have something done", and reported speech.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (rows 11, 12 and 13) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop conditionals, passive and reported speech`
  - [x] The 6 conditional lessons: zero, first, second, third, I wish and if only, mixed
  - [x] The 3 passive lessons: passive voice, passive tenses and modals, have something done
  - [x] The 2 reported speech lessons: statements, questions and requests
  - [x] Your check of the 11 lessons, then flip each to `checked`

## Slice 5: Words and sentences

### 15. Nouns, articles and quantifiers · done
7 lessons in `nouns-and-articles` and `quantifiers`: singular and plural, countable and uncountable nouns, possessives, a, an, the (a rewrite of the draft), and quantity words.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (rows 3 and 4) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop nouns, articles and quantifiers`
  - [x] Thin thread: `articles` rewritten to the template, retitled `a, an, the`, template exception removed
  - [x] The other 3 noun lessons: plural nouns, countable and uncountable, 's and of
  - [x] The 3 quantifier lessons: some and any, much and many, all and every
  - [x] Your check of the 7 lessons, then flip each to `checked`

### 16. Pronouns, adjectives, adverbs and prepositions · done
12 lessons in `pronouns`, `adjectives-and-adverbs` and `prepositions`: pronouns and determiners, comparing things, word position for adverbs, and prepositions.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (rows 5, 6 and 7) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop pronouns, adjectives, adverbs and prepositions`
  - [x] The 4 pronoun lessons: I and me, this and that, something and anything, myself and each other
  - [x] The 5 adjective and adverb lessons: adjectives, comparing, adverbs, adverb position, too and enough
  - [x] The 3 preposition lessons: time, place and movement, dependent prepositions
  - [x] Your check of the 12 lessons, then flip each to `checked`

### 17. Sentences and clauses · done
10 lessons in `sentences-and-questions` and `clauses`: word order, there is and there are, questions and negatives, question tags, relative clauses and linking words.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (rows 2 and 14) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop sentences and clauses`
  - [x] The 6 sentence and question lessons: word order, there is and there are, questions, negatives, question tags, indirect questions
  - [x] The 4 clause lessons: linking words, time clauses, relative clauses, contrast, reason and purpose
  - [x] Your check of the 10 lessons, then flip each to `checked`

### 19. Words and spelling · done
_From spec 0009._ 3 lessons in `words-and-spelling`: numbers, dates and time, punctuation and capitals, and word formation.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (row 10) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop words and spelling`
  - [x] The 3 lessons: numbers, dates and time, punctuation and capitals, word formation
  - [x] Your check of the 3 lessons, then flip each to `checked`

## Slice 6: Advanced grammar

### 18. Advanced structures · done
6 lessons in `advanced-grammar`: inversion, cleft sentences, the subjunctive, participle clauses, it's time and I'd rather, and emphasis, explained simply.
**Done when:** every topic assigned here on the grammar map has a lesson you have checked.
**Spec:** [0009](../specs/0009-full-grammar-map/index.md) · *Topic list* (row 15) and *Lesson template*
**Code:** lessons in `src/features/lessons/content/lessons/`, listed in its `index.ts`
- [x] Build it: `/develop advanced structures`
  - [x] The 2 B2 lessons: it's time and I'd rather, emphasis and ellipsis
  - [x] The 4 C1 lessons: inversion, cleft sentences, participle clauses, the subjunctive
  - [x] Your check of the 6 lessons, then flip each to `checked`

## Slice 7: Easier to read

### 20. Readable redesign · Beta · done
The app is hard to read: outlines and shadows on everything, hand written headings, orange everywhere. Restyle it to a calm native iPhone look (Apple grey and white in light, black and dark grey in dark, the system font, one orange accent used only for meaning), with all text at 7:1 contrast and no lesson text changed.
**Done when:** every screen and lesson block follows spec 0010 in light and dark, Jest proves every text pair reaches 7:1, Patrick Hand is gone, and you find lessons easy to read on your iPhone.
**Spec:** [0010](../specs/0010-readable-native-redesign/index.md) (supersedes 0003)
- [x] Design it (spec): `/architect readable redesign`
- [x] Build it: `/develop readable redesign`
  - [x] Thin thread: new colour tokens under every screen, three contrast kinds in Jest (AC-1, AC-2)
  - [x] System font, type scale and caps, header and splash, Patrick Hand removed (AC-3, AC-4, AC-6)
  - [x] Shared parts renamed and restyled, then the whole lesson page and learned button (AC-5, AC-7 to AC-14, AC-18, AC-22, AC-23)
  - [x] Home, category pages and the tense picker (AC-15, AC-16, AC-17, AC-23)
  - [x] `docs/design.md` rewritten, the orange rule checked, then on the iPhone in light, dark, largest text, Bold Text and VoiceOver (AC-19, AC-20, AC-21)
- [x] Verify it: `/check verify readable redesign`
- [x] Test it: `/test readable redesign`

## Slice 8: Faster to reach

### 21. Main menu and search · Beta · done
All 79 lessons hang off one long home page, so anything outside the tenses takes a long scroll and two more taps. Give the app a native iPhone tab bar and an offline search. Finding a lesson you have in mind comes first, browsing by topic second.
**Done when:** you can reach any of the 79 lessons from any screen, by search or by browsing, in light, dark, largest text and VoiceOver on your iPhone.
**Spec:** [0011](../specs/0011-main-menu-and-search/index.md)
**Code:** code in `src/features/search/`, `src/features/tense-map/`, `src/features/grammar-map/screens/topics-screen.tsx`, `src/features/lessons/content/keywords.ts`, `src/ui/list-card.tsx`, `src/ui/list-row.tsx`, routes in `src/app/` (tests in `__tests__/search/`, `__tests__/tense-map/`, `__tests__/tabs.test.tsx`)
**Agreed so far** (input for the spec):
- Four tabs. `Start`: the lesson card, the intro and the tense picker card, nothing new. `Czasy`: the tense map. `Tematy`: the 15 other categories. `Szukaj`: the system search tab.
- Expo Router native tabs. The bar stays inside lessons and shrinks as you scroll down. Each tab remembers its place, tapping the open tab goes back to its first page, and a full restart opens `Start`.
- The selected tab is orange (`accentText`), the rest are muted. This joins the orange rule in `docs/design.md`.
- `Tematy` shows compact rows: icon, name and learned count. Summaries and levels stay on the category page.
- Before you type, `Szukaj` lists every lesson in short rows grouped by category.
- Search covers title, subtitle, summary, category name and a short list of hidden keywords per lesson (AI drafts them, you check them), not the full lesson text. It updates as you type, matches the start of words, and ignores capitals, Polish accents and apostrophes. No typo correction.
- Results show title, category, level and the learned check. Title matches come first, then keywords, then summaries. A keyword match shows its keyword (`pasuje: went`). No match shows a short message and a button to `Tematy`.
- Build in two steps: the tabs first, then search.

- [x] Design it (spec): `/architect main menu and search`
- [x] Build it: `/develop main menu and search`
  - [x] Thin thread: four tabs with lessons opening inside each, page insets, the home link and outside links (AC-1, AC-2, AC-7, AC-8)
  - [x] `Czasy` and `Tematy` as their own pages, a short `Start`, tab colours, Polish as the app language, `docs/design.md` (AC-3 to AC-6, AC-19)
  - [x] Search: the rules, the field, the full list, results and no result (AC-9 to AC-12, AC-14, AC-15)
  - [x] Keywords for 79 lessons, the two word lists and the `pasuje:` line, then your check of the keywords (AC-10, AC-12, AC-13, AC-16)
  - [x] VoiceOver, then on the iPhone in light, dark, largest text and Bold Text, with no lesson or saved data changed (AC-17, AC-18, AC-20)
- [x] Verify it: `/check verify main menu and search`
- [x] Test it: `/test main menu and search`

### 22. Logo and a shorter start page · done
`Start` should offer one thing: the lesson to open. The logo takes the place of the title, and the intro and the tense picker card move to `Czasy`.
**Done when:** `Start` shows only the logo and the lesson card, and the intro and the picker work from `Czasy`, in light and dark.
**Spec:** [0011](../specs/0011-main-menu-and-search/index.md), amended (AC-3, AC-4)
**Code:** `src/features/home/`, `src/features/tense-map/`
- [x] Design it (spec): agreed in a question round, spec 0011 amended
- [x] Build it, with tests
- [x] Verify it in the simulator: light, dark and the largest text size

## Slice 9: Coming back every day

### 23. Daily learning on the start page · Beta · in-progress
`Start` should make you want to come back: a greeting, a day streak, a daily time goal, a livelier `Kontynuuj` card that shows how far you got in the lesson, and a few quick questions. It brings motion and soft shadows to the calm look, so the design rules change too.
**Done when:** `Start` follows the agreed design in light, dark, largest text, VoiceOver and Reduce Motion, every number on it comes from real saved use, and a missing or broken saved value never crashes the app.
**Design:** [the Start screen canvas](https://claude.ai/artifact/XtPoAMRnVvAzJjrbXhakZ8)
**Spec:** [0012](../specs/0012-daily-learning-start-page/index.md)
**Code:** `src/features/home`, `src/features/progress`, `src/features/lessons/content/questions.ts`, `src/features/lessons/content/timelines.ts`, `src/ui/motion.ts`
- [x] Design it (spec): `/architect daily learning on the start page`
- [x] Build it: `/develop daily learning on the start page`
  - [x] Thin thread: the new saved values, time counting, and `Start` with the streak and goal (AC-1, AC-4 to AC-7, AC-17)
  - [x] Libraries, shadows, radius and colours, `docs/design.md` (AC-12, AC-18, AC-20)
  - [x] Lesson progress and the 12 timelines, on `Start` and in the lessons (AC-2, AC-3, AC-15)
  - [x] Quick questions for the 12 tenses, then your check of all 72 (AC-8 to AC-11)
  - [x] Motion on every page, then VoiceOver, largest text, light, dark and Reduce Motion (AC-13, AC-14, AC-16, AC-18, AC-19)
- [ ] Verify it: `/check verify daily learning on the start page`
- [ ] Test it: `/test daily learning on the start page`

## Deferred
Left out for now, kept so the plan stays honest.
- **Full exercises**: anything bigger than the quick questions of feature 23
- **Review reminders**: bringing back older topics
- **Favourites**: bookmark topics (left out of feature 21 on purpose, with a recently opened list)
- **Pronunciation audio**: hear the examples
- **Android**: iPhone only for now
- **Longer lasting install**: a paid Apple developer account, if the weekly reinstall annoys you
- **Hand drawn icons**: a few sketched SVG icons in place of SF Symbols, drawn fresh (from spec 0003)
- **Increase Contrast support**: a third, higher contrast token set for the iPhone setting (from spec 0010)
- **Refreshed app icon**: to match the calmer look (from spec 0010)
- **Jump to section**: a list at the top of a lesson that jumps to each numbered section, if lessons grow long (from spec 0004)

## Legend

**The decision box** is the box whose label ends with `(spec)`. `/architect` ticks it. Every other box is a build or check step.

- **Next step** = the first unticked box.
- **needs a decision** = run `/architect` first. Otherwise go to `/develop` (or `/audit` for standards and tooling). The tag drops once the spec exists.
- **After a spec is written**, `/architect` adds the build, milestone and check boxes. The detailed build tasks stay in the spec.
- **Status** goes `planned` → `in-progress` → `done`. `existing` means built before this workflow. `dropped` means removed from the plan but kept for history.
- **Workflow:** Prototype = nothing after `/develop`. Alpha = `/check verify`. Beta = `/check verify`, then `/test`. GA = also `/check review` and `/document`.
- **Approach tag** beside a heading changes the build approach for that feature only.
- **Spec and code pointers** appear under a feature once they exist.
