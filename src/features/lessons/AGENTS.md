# Lessons

The lesson content model: the shape every lesson follows, the catalog of categories and topics, and the queries other features read. Governing spec: [docs/specs/0002-lesson-content-model/index.md](../../../docs/specs/0002-lesson-content-model/index.md).

## Layout

- `index.ts`: the only door. Other features import from here, never from `content/` or `model/`. It exports the types, `TopicId`, `CategoryId`, `LEVELS`, `TENSE_TIMES`, `TENSE_ASPECTS`, `TENSE_TIME_LABELS` (Polish time frame names, spec 0005), `GUIDE_TOPIC_ID` (the lesson behind each `Jak to działa?` link), the bound queries (`listCategories`, `getCategory`, `listTopics`, `getTopic`, `getLesson`, `getTenseGrid`, `listDraftLessons`, `getLessonExample`) and `parseInline`, plus the views `BlockView`, `SectionView`, `InlineText` and `plainText` (spec 0003) and `TopicCard` (spec 0004; `layout="tile"` is the tense map tile, spec 0005; `learned` adds a green check and `, nauczone` to the label, spec 0006; `eyebrow` is the start card heading, spec 0010; `showLevel` adds the level and reads the summary, only on the category page, spec 0009), plus `LessonScreen` (spec 0006) and `openTopic`, which pushes `/lesson/[id]` (spec 0007), and `NotFoundPage`, shared with the category page (spec 0009). `validateContent`, `findMarkupProblems`, `createQueries` and the raw content stay internal.
- `model/`: generic, content agnostic code (types, queries, markup parser, validator, `collectStrings`). Ids are plain `string` here.
- `content/catalog.ts`: categories and topics, in screen order. `TopicId` and `CategoryId` come from here. It holds all 79 topics of the grammar map, written or not (spec 0009).
- `content/lessons/`: one file per written lesson, plus `index.ts` mapping topic id to lesson (`lessonsById`).
- `screens/`: `lesson-screen.tsx`, the one screen for every topic (spec 0004). The route `src/app/lesson/[id].tsx` now shows it through `LessonWithProgressScreen` in `src/features/progress`, which passes `isLearned`, `onLessonShown` and `lessonEnd` (spec 0006); lessons never imports progress. It turns `getLesson(id)` into a lesson page, a not written page or a not found page, and never throws. A new lesson never needs a new route or screen.
- `views/`: renders lesson content with the shared parts from `src/ui` (`block-views.tsx` holds one view per block type, `block-view.tsx` picks among them with an exhaustive `switch`). Look rules live in [docs/design.md](../../../docs/design.md). Screen reader labels go through `plainText()`, so markup never reaches VoiceOver.

## Adding content

- A new lesson: write `content/lessons/<topic-id>.ts`, then add one import and one entry in `content/lessons/index.ts`. A topic with no entry counts as "not written".
- A new topic or category: add an entry in `content/catalog.ts`. A topic outside the tenses needs a `level` (`A1` to `C1`, where it starts), a tense never has one, and levels never go down inside a category (`missing-level`, `level-on-tense`, `level-order` in the validator). A new category also needs an icon in `src/features/grammar-map`.
- Neither should ever need a change under `model/`. If it does, the model is wrong; revisit spec 0002.
- A new block type also needs a view in `views/`: `pnpm typecheck` fails until `BlockView` handles it.
- A tense lesson follows the 8 section template from spec 0004, in this order: `Kiedy używamy`, `Budowa`, `Pisownia …` (or that tense's form rules), `Przeczenia`, `Pytania i krótkie odpowiedzi`, `Słowa sygnałowe`, `Typowe błędy`, `<tense> czy <neighbour>?`. Section numbers come from position, never stored.
- The guide lesson `choosing-a-tense` (category `tense-guide`, `Wybór czasu i porównania`) is not a tense lesson: it follows the 6 sections of spec 0007, and its time hints and `Jak` names must match the tense picker (`__tests__/tense-picker/guide-lesson.test.ts`).
- A comparison lesson (also in `tense-guide`) follows the 5 sections of spec 0008: `Najważniejsza różnica`, `<A>: kiedy?`, `<B>: kiedy?`, `Pułapki`, `Słowa sygnałowe`. Table cells stay at most 40 characters so tables fit a phone, and its `Pułapki` must not repeat the guide's mistakes; `__tests__/lessons/comparisons.test.ts` checks both. A tense lesson links its comparison with a final `Więcej przykładów i pułapek: [[<pair-id>]]` line (no closing period, the title ends in `?`).
- Every other lesson (outside `tenses` and `tense-guide`) follows the light template from spec 0009: `Najważniejsze` (a short `text` first, and `examples`), 2 to 5 sections that fit the topic (when the topic has a form to build, the first is `Budowa` with a `formula` or a `table`; no test checks this, so look for it when you review), then `Typowe błędy` with at least 2 `mistake` blocks, plus at least one `related` topic and tables that fit a phone. `findTemplateProblems` in `test-fixtures/topic-template.ts` checks it for every written lesson (`__tests__/lessons/topic-template.test.ts`), with no exceptions since feature 15 rewrote `articles`. What each lesson must cover is in the spec's *Topic list*.
- A full word list lesson (`irregular-verbs`, `phrasal-verbs`) puts its list in captioned 2 column tables, one per pattern or particle, at most 25 rows each (spec 0009 *Full word lists*). Lists of about 140 rows scroll smoothly in a release build on the iPhone, so the page stays a plain `ScrollView`.
- In a `formula` block, a part may start with `+ ` or `= ` to pick its own sign (`'= czas'`); otherwise parts are joined with `+`. The sign is drawn once (`views/formula-parts.ts`), and VoiceOver reads it as `plus` or `równa się`.
- Every `examples` block has 3 to 5 items (`example-count` in the validator, `MIN_EXAMPLES` and `MAX_EXAMPLES` in `model/validate-content.ts`).
- Topic ids are English kebab case and never change once a lesson ships (saved progress and routes use them).
- Every lesson has `review: 'draft' | 'checked'`. Flip it to `'checked'` by hand once you have checked the Polish text.
- All learner facing text is Polish. Inline markup is `**bold**`, `==highlight==`, `[[topic-id]]` and `[[topic-id|label]]`, with no nesting and no escapes.

## Checks

- `pnpm typecheck` catches a misspelled topic id in `related` or `lessonsById`.
- `__tests__/lessons/content.test.ts` runs `validateContent` on the real content and fails on any problem (dead link, ragged table, bad markup, empty text and so on). The "every tense has a grid slot" rule lives in `catalog.test.ts`, not in the validator.
- `content.test.ts` keeps the four starter tenses and every lesson of features 13 to 19 `checked` (one list per feature in `CHECKED_LESSONS_BY_FEATURE`). Other drafts are allowed for any lesson outside `tenses` and `tense-guide` (new template lessons start as `draft`), and inside those two only for the tenses, guide and comparisons it lists. It also holds the full word list rule (2 columns, at most 25 rows per captioned table) for `irregular-verbs` and `phrasal-verbs`.
- All 12 tenses are written now, so tests that need unwritten topics (muted tiles, counts, the next lesson card) mock `@/features/lessons/views/queries` with `test-fixtures/starter-lessons.ts`: the catalog as it was after feature 7, with only the four starter tenses and Articles written, and only the `tenses` and `nouns-and-articles` categories.
- No written lesson is a draft any more, so a test that needs the draft chip mocks `getLesson` to return a lesson with `review: 'draft'` (see `__tests__/lessons/lesson-route.test.tsx`).
- Lookups by id use a `Map` or `Object.hasOwn`, never a bare property read, so `'constructor'` and `'__proto__'` come back `unknown`.

_Drafted by /sync from the introducing change, worth a quick human pass._
