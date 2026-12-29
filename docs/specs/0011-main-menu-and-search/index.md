# 0011. Main menu and search: four native tabs with a shared lesson page and an offline search

**Date**: 2026-12-23
**Status**: Accepted
**Amended**: 2026-12-25, shorter `Start` page (AC-3, AC-4 and [Amendment](#amendment-2026-12-25-a-logo-and-a-shorter-start-page)). AC-3 is then replaced by [0012](../0012-daily-learning-start-page/index.md), which rebuilds `Start`

## Summary

All 79 lessons hang off one long home page today, so most of them take a long scroll and two more taps. This spec adds the iPhone's own tab bar with four tabs (`Start`, `Czasy`, `Tematy`, `Szukaj`) and a search that works offline. Lessons open inside the tab you are in, so the bar is always there and Back always returns you to where you were. It is built in two steps, tabs first and search second, with no new library and nothing new saved on the phone.

## Requirements

**User stories**:
- As the learner, I want to type a word I have in mind (`went`, `przedimki`, `gdyby`) and land on the right lesson, so that I don't have to remember where it lives.
- As the learner, I want to browse the tenses and the other topics from a menu that is always visible, so that no lesson is more than a few taps away.
- As the learner, I want each tab to remember its place, so that looking something up doesn't lose the lesson I was reading.

**Acceptance criteria**:

*Tabs*
- **AC-1**: The app shows the native iPhone tab bar with exactly four tabs in this order: `Start` (`house`), `Czasy` (`arrow.left.and.right.circle`, was `clock` until 2026-12-25), `Tematy` (`square.grid.2x2`) and `Szukaj` (the system search tab, magnifying glass). It is visible on every screen, lessons included, and shrinks when you scroll down (`minimizeBehavior="onScrollDown"`, iOS 26 and later). While you are typing in `Szukaj`, iOS may fold the bar into the search field; that is accepted.
- **AC-2**: A lesson, a category page or a link inside a lesson opens in the tab you are in. Back returns to the previous page of that same tab. Each tab keeps its own pages and scroll position while you visit another. Tapping the open tab goes back to its first page. A full restart opens `Start`.
- **AC-3** (amended 2026-12-25, then replaced by spec 0012, AC-1 and AC-2): `Start` shows the logo and the start card, and nothing else. VoiceOver reads the logo as the heading `Grammy, gramatyka angielska`. Start card choice, progress and wording do not change. With every written lesson learned, `Wszystkie lekcje nauczone!` stands in for the card.
- **AC-4** (amended 2026-12-25): `Czasy` shows the title `Mapa czasów`, the learned count line, the intro with `Jak to działa?`, the same three time frames of tense tiles as home did before, with the same behaviour at large text, and the tense picker card at the bottom. The tense picker opens inside `Czasy`.
- **AC-5**: `Tematy` shows the title `Tematy` and one grouped list (one `card`, hairlines between rows) with the 15 categories outside the tenses, in catalog order. Each row shows the category icon, its name, its learned count and a chevron, and opens the category page. Summaries and level ranges are not shown here. A category with no written lesson has a muted icon and name, and says `Lekcje jeszcze niegotowe`. The category page itself does not change.
- **AC-6**: The selected tab is `accentText` and the others `inkMuted`, in light and dark. If iOS draws the unselected tabs in its own glass colour, that is accepted and noted in `docs/design.md`. The orange rule there lists the selected tab and the search field's cursor.
- **AC-7**: Page content scrolls behind the tab bar, and the last item of every page can be scrolled fully clear of it, with no extra empty band.
- **AC-8**: On the not found page, `Wróć do strony głównej` leads to the first page of `Start` from any tab, and the not found page is gone from the tab it was in. It works even when `Start` has a lesson open. A link from outside, `grammy:///lesson/<id>`, opens in `Start` with the start page behind it when the app was closed, and in the current tab when the app is already running.

*Search*
- **AC-9**: Opening `Szukaj` puts the cursor in the field and opens the keyboard. With no letters or digits typed, the page lists every lesson as short rows (title, learned check, chevron), grouped under category titles in catalog order, tenses included. Scrolling hides the keyboard, and the last row can be scrolled clear of it. One tap on a row opens the lesson even while the keyboard is up.
- **AC-10**: Results update with every letter. Search looks at the title, subtitle, keywords, category name and summary, plus the word tables of `irregular-verbs` and `phrasal-verbs`, and at no other lesson text. A typed word matches the start of a word. Capitals, Polish accents (`ł` too) and apostrophes, straight or curly, make no difference. There is no typo correction.
- **AC-11**: With several words, every word must match somewhere in the lesson, in any order.
- **AC-12**: Results are ordered title, subtitle, keyword, category, summary (exact rule in *Search rules*). On equal rank, whole word matches come before partly typed ones, then catalog order decides. On the real catalog the first result for `past perfect` is Past Perfect, for `a` it is `a, an, the`, for `przedimki` it is `a, an, the`, and for `bought` it is Irregular Verbs.
- **AC-13**: Results sit in one grouped list with no headings. A row shows the title, one line with the category and level (`Zaimki · A1`, or only `Czasy` for a tense), the learned check when learned, and a chevron. When a keyword or table word is what matched, it also shows `pasuje: <word>`, for example `pasuje: went`.
- **AC-14**: With no result the page shows `Brak wyników dla „<typed text>”.` and a `Przeglądaj tematy` link that opens the first page of `Tematy`, even when `Tematy` has a category or lesson open.
- **AC-15**: The typed text and results stay when you come back from a lesson or another tab, until you clear or cancel. The field and the list never disagree. A full restart starts empty. No searches are saved.
- **AC-16**: Every lesson has 3 to 10 hidden keywords in one file: English forms and Polish names you might think of. `pnpm typecheck` fails if a lesson has no entry, and Jest checks the count and the quality rules in *Keywords*. AI drafts them, you check them.

*Both*
- **AC-17**: VoiceOver reads each row as one link: category rows as `<title>, <count line>`, search rows as `<title>`, and results as `<title>, <category>, poziom <level>, pasuje: <word>`, leaving out parts that do not apply and ending in `, nauczone` when learned. Half a second after typing stops it announces `Wyniki: <n>` or `Brak wyników`, and nothing for an empty field.
- **AC-18**: Every page works in light, dark, the largest text size and Bold Text on your iPhone: nothing clips, overlaps or scrolls sideways, and rows are at least 44 points tall.
- **AC-19**: The app declares Polish as its language, so the system's own words (the search tab name, clear and cancel buttons) appear and are spoken in Polish, whatever language the iPhone uses.
- **AC-20**: No lesson text, saved progress or topic id changes, there is no network request, and no package is added.

## Decision

**Chosen option**: Option 1: Native tabs with shared routes, and a small search of our own.

Use Expo Router's `NativeTabs` (from `expo-router/native-tabs`) with one stack per tab, share the lesson and category pages between tabs with one array folder, and search an in memory index with plain functions.

**Implementation skills**: `expo-router` (`expo/skills`, `.claude/skills/expo-router/`) · `expo-native-ui` (`expo/skills`, `.claude/skills/expo-native-ui/`) · `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`)

The `expo-router` skill still shows `expo-router/unstable-native-tabs`. On SDK 58 use `expo-router/native-tabs`.

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Feature design

### Routes

```
src/app/
  _layout.tsx                                  ProgressProvider, ThemeProvider, NativeTabs, StatusBar
  (start,tenses,topics,search)/
    _layout.tsx                                one Stack, used once per tab
    lesson/[id].tsx                            shared by all four tabs
    category/[id].tsx                          shared by all four tabs
  (start)/index.tsx                            /
  (tenses)/choose-tense.tsx                    /choose-tense
  (tenses)/tenses.tsx                          /tenses
  (topics)/topics.tsx                          /topics
  (search)/search.tsx                          /search
```

- The names in brackets never show in an address, so `/lesson/[id]`, `/category/[id]` and `/choose-tense` stay the same and `openTopic` and `openCategory` need no change. Expo Router looks in the current tab first.
- The shared `_layout.tsx` exports `unstable_settings = { anchor: 'index', tenses: { anchor: 'tenses' }, topics: { anchor: 'topics' }, search: { anchor: 'search' } }` (the anchor is the first page of each tab). It reads the `segment` prop to declare only the pages that exist in that tab.
- Move today's header options from the root layout into this stack unchanged. `index`, `tenses` and `topics` hide the header and draw their title as a level 1 `Heading`. `search` shows the native header with the title `Szukaj`. `choose-tense` keeps `PICKER_TITLE`.
- `NativeTabs` gets `tintColor` `accentText`, and default `iconColor` and label colour `inkMuted`, all from `useTheme()`. The search trigger is last, has `role="search"`, and does not set `disableAutomaticSearchActivation` (setting it would stop the keyboard opening and, on iOS 27, move the tab).
- `openFirstPage(href: '/' | '/topics')`, next to `openTopic` in lessons and exported from its door, serves the not found link and `Przeglądaj tematy`. In order: `dismissAll()` if `router.canDismiss()`, then `router.navigate(href)`, then in the next `requestAnimationFrame` `dismissAll()` again if `router.canDismiss()`. The last step must wait a frame: done at once it acts on the old tab. Tested on 58.0.32: a plain `navigate` stacks a second first page on top of what the tab has open, and today's `<Link href="/" dismissTo>` does nothing outside `Start`.
- `app.json` gets `ios.infoPlist` with `CFBundleDevelopmentRegion: "pl"` and `CFBundleLocalizations: ["pl"]`. This is a native change: run `pnpm expo prebuild -p ios --clean` and install again.

### Where the code goes

| Place | Change |
|---|---|
| `src/features/home` | Loses the tense map and `CategoryList`. Uses the shared `openTopic` from lessons instead of its own copy |
| `src/features/tense-map` (new) | `TenseMapScreen`, with `TenseMap`, `TIME_FRAME_ICONS` and `MAP_HEADING` moved from home. The heading becomes level 1 |
| `src/features/grammar-map` | Adds `TopicsScreen`. Deletes `CategoryList`, `CategoryCard`, its label, `levelRange` and copy nobody uses any more. Keeps `CATEGORY_ICONS`, the counts and the category page |
| `src/features/search` (new) | `model/` (fold words, build the index, search), `search-copy.ts`, `screens/search-screen.tsx`, `views/` |
| `src/features/lessons/content/keywords.ts` (new) | `TOPIC_KEYWORDS`, exported through the lessons door |
| `src/ui/list-card.tsx`, `src/ui/list-row.tsx` (new) | The grouped list: a flush `Card`, and a pressable row with hairlines between rows |
| `src/ui/screen.tsx` | A scrolling page no longer adds the bottom safe area, because iOS already insets the scroll view for the bar. New optional `keyboardDismissMode`, `keyboardShouldPersistTaps` and `automaticallyAdjustKeyboardInsets` |

`ListRow` takes `title`, `lines` (extra `caption` lines), an optional `icon` with its variant (drawn with `IconRow`), `muted`, `learned`, `accessibilityLabel` and `onPress`. The pressable has `role="link"`. In a search result the lines come in this order: category and level, `pasuje:`, `Lekcja jeszcze niegotowa`. The title is `body`, not a heading, so it scales fully and VoiceOver's heading list stays short. Minimum height `minTouch`, padding `lg` at the sides and `md` above and below. Pressed lowers opacity to 0.6. In search, category titles are level 3 headings, `sm` above their card and `xl` between groups.

**Data model sketch** (bundled, read only, nothing stored):

| Item | Shape | Notes |
|---|---|---|
| `TOPIC_KEYWORDS` | `Readonly<Record<TopicId, readonly string[]>>` | 1:1 with topics, complete by type |
| `SearchEntry` | the topic, its category, and five fields of folded words (title, subtitle, keywords, category, summary) plus the keyword phrases as written | Built once in memory on first use |
| `SearchOutcome` | `{ kind: 'browse' }` or `{ kind: 'results', items: readonly { topic, category, reason?: string }[] }` | Worked out from the typed text on every render |

### Search rules

1. **Fold** both sides: lower case, `ł` to `l`, strip accents (`normalize('NFD')`), remove `'`, `’` and `‘`, then split on everything that is not `a` to `z` or `0` to `9`. So `don't` becomes `dont`, and `'s` becomes `s`. No words left means `browse`.
2. **Word tables**: for `irregular-verbs` and `phrasal-verbs` only, take every cell of each table with a `caption`. Drop text in brackets, split on `,` `;` and `/`, trim. Both columns count, so `go, went, gone` gives three words. These join the keywords field, after the hand written ones.
3. **Match**: a typed word matches a field when any word in it starts with the typed word. Each typed word takes its best field: title 0, subtitle 1, keyword 2, category 3, summary 4. If one typed word matches nothing, the lesson is out.
4. **Rank** a lesson by its worst typed word (the highest number). On equal rank, lessons where every typed word is a whole word in its best field come first, then catalog order.
5. **Reason**: take only the typed words whose best field is keyword. If there are any, show the keyword phrase that matches the most of them (a phrase matches when any of its words starts with the typed word), the first one on a tie, as written.

Search is a plain filter over 79 entries, so there is no delay or background work. When the words change, the list goes back to its top with the first row fully visible. Check this on the iPhone, because a plain `scrollTo({ y: 0 })` can tuck it under the header when iOS insets the page.

### Keywords

Each entry has 3 to 10, for example `articles: ['rodzajniki', 'przedimek określony', 'przedimek nieokreślony']`. Jest checks that every keyword still has words after folding, that none repeats in the same lesson after folding, and that none is made only of words already in that lesson's title or subtitle, because it would add nothing.

**API surface** (functions, no server):

| Function | Inputs | Output | Errors |
|---|---|---|---|
| `foldWords` | `text: string` | `readonly string[]` | none, empty for no letters or digits |
| `buildSearchIndex` | categories, topics, lessons and keywords, from the lessons door | `readonly SearchEntry[]` | a missing lesson gives an entry without table words |
| `searchLessons` | `index`, `query: string` | `SearchOutcome` | none, never throws |

**Value sourcing**:

| Action | Value produced or displayed | Source |
|---|---|---|
| Tab bar | names and icons | AC-1, constants in the root layout. The search name comes from iOS in the app language (AC-19), with the label `Szukaj` also set |
| `Czasy`, `Tematy` | counts | `learnedCountLine` with `useProgress`, and `categoryCounts`, as today |
| `Tematy` row | icon, name, muted state | `CATEGORY_ICONS`, the catalog, `hasWrittenLessons` |
| Search field | typed text | `onChangeText` of the native field. Cancel sets it to empty |
| Browse list | groups and order | `listCategories` and `listTopics` |
| Result | title, category, level | the catalog. A tense has no level, so none is shown |
| Result | learned check | `isLearned` from `useProgress` |
| Result | `pasuje:` word | rule 5 |
| No result | typed text | the field's text, trimmed |
| Announcement | the number | length of `items`, 500 ms after the last change (`SEARCH_ANNOUNCE_DELAY_MS`), with `announceForAccessibilityWithOptions` and `queue: true` so the keyboard echo does not cut it off |

**The search field**: `headerSearchBarOptions` with `placeholder: 'Szukaj lekcji'`, `autoCapitalize: 'none'`, `hideWhenScrolling: false`, `hideNavigationBar: false`, `obscureBackground: false`, `tintColor` `accentText` and `textColor` `ink`. The page also sets `headerTransparent: false`: with a solid header that stays while you type, the list starts below it, so scrolling to 0 shows the first row fully. The typed text lives in the search screen's state, which survives because tabs stay mounted. An empty `onChangeText` counts only while the search page is focused, or together with cancel. One that arrives as you leave the tab or open a lesson is ignored, and if the field came back empty, its `setText` puts the text back when the page gets focus.

**Key invariants**:
- The catalog is the only list of topics. A new lesson needs one keywords entry and shows up in search by itself.
- Imports flow `app → features → ui`. `search` and `tense-map` import only the lessons and progress doors, `src/ui`, React, React Native and `expo-router`. The one exception: `search` may `import type` from `react-native-screens`, for the commands of the native field. Nothing imports them except `src/app`.
- A lesson that is not written yet still appears, with a muted title and the line `Lekcja jeszcze niegotowa`.
- Nothing about search is stored, and `src/features/progress` stays the one storage door.

**Security model**: one learner, no accounts, no network and no personal data. Typed text stays in memory.

**Critical test scenarios**:
- Happy path: from each tab, open a lesson, follow a link inside it, go back twice, and land on that tab's first page, verifies **AC-2**
- Happy path: type `bought`, see Irregular Verbs with `pasuje: bought`, open it, go back, and the text is still there, verifies **AC-10**, **AC-13**, **AC-15**
- Failure case: type `xyz`, see the message, and the link opens `Tematy`, verifies **AC-14**
- Failure case: an unknown lesson opened in `Tematy`, then the home link, lands on `Start`, verifies **AC-8**
- Failure case: `Przeglądaj tematy` with a category open in `Tematy`, and the home link with a lesson open in `Start`, each land on exactly one first page, verifies **AC-8**, **AC-14**
- Edge: only spaces or `'` shows the full list; `PRZEDIMKI`, `przedimki` and `don’t` match as expected, verifies **AC-9**, **AC-10**
- Access: not applicable, there is one user and no roles

Jest cannot draw the native bar. The keyboard, shrinking, insets, colours on glass and system words are checked on the iPhone.

## Build plan

Tracer Bullet: a thin working thread first, then thicker. Step 1 is usable alone and can be merged before step 2.

**Step 1: tabs**
1. [x] Move the routes into the four tab folders with the shared stack, anchors and `NativeTabs`, with home still whole and simple first versions of the other tabs. Put the route map for tests in one shared fixture. Run it on the simulator before going on, satisfies **AC-1**, **AC-2**
2. [x] Fix the bottom inset in `Screen` and check every page under the bar, satisfies **AC-7**
3. [x] Add `openFirstPage`, use it for the not found link, and test links from outside with the app closed and running, satisfies **AC-8**
4. [x] Add the `tense-map` feature and move the map out of home, satisfies **AC-3**, **AC-4**
5. [x] Add `ListCard` and `ListRow`, build `TopicsScreen`, delete the old category cards, satisfies **AC-3**, **AC-5**, **AC-17**, **AC-18**
6. [x] Set the tab colours, the app language in `app.json`, and update `docs/design.md` (orange rule, new parts, screens, navigation) and the orange test list, satisfies **AC-6**, **AC-19**

**Step 2: search**

7. [x] Write the search model with tests, first over title, subtitle, category and summary, satisfies **AC-10**, **AC-11**, **AC-12**
8. [x] Build the search screen: field, full list, results, no result, kept text, satisfies **AC-9**, **AC-13**, **AC-14**, **AC-15**
9. [x] Draft the keywords for all 79 lessons with their tests, add the word tables and the `pasuje:` line, then run the four AC-12 searches on the final keywords. You check the keywords, satisfies **AC-10**, **AC-12**, **AC-13**, **AC-16**
10. [x] Add the VoiceOver labels and announcement, then check light, dark, largest text and Bold Text on the iPhone, satisfies **AC-17**, **AC-18**
11. [x] Run the full test suite, and confirm that no lesson file, saved shape or dependency changed, satisfies **AC-20**

## Consequences

**Positive**:
- Any lesson is reachable from any screen, and a lookup no longer loses your place.
- Home gets short, and the tense map gets its own page.
- Lesson links and addresses stay the same.

**Negative / tradeoffs**:
- The same lesson can be open in two tabs at once, each with its own scroll position.
- 79 keyword lists need your check, and every new lesson needs one.
- The keyboard covers part of the full list when `Szukaj` opens.
- Most screen tests must use the new route map, and tests for home and the category cards need rewriting.
- iOS controls the look of the bar, so some colours may not follow our tokens.

**Neutral**:
- This replaces the home layout of specs 0005 and 0009 and the category card and home rules of spec 0010 (AC-15, AC-16, AC-19). The rest of those specs stands.
- The language setting needs a fresh native build.

## Amendment, 2026-12-25: a logo and a shorter Start page

`Start` should offer one thing, the lesson to open. Everything about choosing a tense belongs next to the 12 tenses.

- **Logo**: the splash bubble (`splash-icon.png`, `splash-icon-dark.png`) replaces the visible title. It is centred, `sizes.logo` (120) wide as on the splash, and keeps that size at every text size. No new library and no new artwork. A redrawn app icon stays deferred and would replace it.
- **Moved to `Czasy`, wording unchanged**: the intro and its link go above the tiles, because they explain the map. The picker card goes below them, so the map stays near the top. The cost is a scroll to reach the card.
- **`/choose-tense`** moves from the `(start)` group to `(tenses)`. Its address stays the same, and Back returns to `Czasy`.
- **`startBlockFor`** tells `all-learned` apart from `none`, so a missing lesson never claims that you learned everything.
- This also replaces the place of the guide card in [spec 0007](../0007-choose-tense-guide/index.md) (AC-1).

## Follow-up

- [x] After the build, `/sync` should update the root and nested `AGENTS.md` files (new features, moved tense map, keywords step when adding a lesson)
- [ ] The `expo-router` skill's native tabs import is out of date for SDK 58; update the skill when a new version is out
