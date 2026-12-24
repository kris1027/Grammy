# 0011. Rationale: main menu and search

The decision record for [index.md](index.md). `/develop` does not need it.

## Context

The catalog grew from 4 lessons to 79, but the way in did not change. Home shows the start card, the intro, the picker, 12 tense tiles and then 15 tall category cards. A lesson outside the tenses takes a long scroll, a tap on a category and another tap. Inside a lesson there is no way to look something up without going back out.

You said the main job is finding a lesson you already have in mind, and browsing by topic comes second. Lesson titles are mostly English while the learner thinks partly in Polish, and often starts from a word met in a text (`went`), not from a grammar name.

The app is offline, has no server, installs from a free account and follows Apple's own look (spec 0010). The catalog is small and fixed at build time. One person builds and uses it, so every extra part has a lasting cost.

Agreed in the scope before this spec: the four tabs and what they hold, native tabs, the bar inside lessons, the orange selected tab, compact rows, what search covers and how it matches, and building the tabs first.

## Options considered

### Option 1: Native tabs with shared routes, and a small search of our own

Expo Router's `NativeTabs`, one stack per tab, with the lesson and category pages in one array folder, `(start,tenses,topics,search)`. Search is a few plain functions over the bundled catalog.

**Pros**:
- The real iPhone bar and search tab, with glass, shrinking, VoiceOver and tap to go back built in.
- Addresses and `openTopic` do not change, and one lesson file serves every tab.
- No new package. The search rules are easy to test in Jest.

**Cons**:
- The array folder needs a special layout with anchors, which is easy to get wrong.
- iOS decides parts of the look and of the search field's behaviour.

### Option 2: Native tabs, with lessons above the tabs in one outer stack

Tabs hold only the four first pages. Lessons open in a stack around them.

**Pros**:
- The simplest routes, with one place for lessons.

**Cons**:
- The bar disappears inside lessons, which breaks what you agreed.
- One shared history, so a tab cannot remember the lesson you left open in it.

### Option 3: Keep home as it is and add a search field at the top

No tabs. Home gets a search bar in a native header.

**Pros**:
- The smallest change, and it already serves the main job.

**Cons**:
- Search is only on home, so you still leave the lesson to look something up.
- Browsing stays a long scroll.

### Option 4: Option 1 with a search library

The same tabs, with a fuzzy search package in place of our own functions.

**Pros**:
- Typo correction and ranking come ready made.

**Cons**:
- A new dependency for 79 entries, and you decided against typo correction.
- Polish accents, apostrophes and the `pasuje:` reason would still need our own code.

## Rationale

Option 1 is the only one that keeps the bar in lessons and gives each tab its own place, which is the heart of the request. Its main risk was the shared folder, so it was tested before this spec was written. A throwaway Jest test on your installed version (expo-router 58.0.32) opened lessons from all four tabs. Each stayed in its own tab, Back returned to that tab's first page, and a lesson opened from outside had the start page behind it.

The same test found that today's link on the not found page does nothing outside `Start`. A cross check by another model then found that a plain `navigate` stacks a second first page on a tab that already has pages open. Further tests confirmed it, and showed that closing the pages one frame later works, while the router's own options (`dismissTo`, `withAnchor`, `dangerouslySingular`) do not.

Our own search beats a library here because the data is tiny and the rules are specific. A trial on the real catalog gave sensible first results. It also showed that a whole word rule across all fields ranked `Countable and Uncountable Nouns` above `a, an, the` for `a`, so rule 4 looks only at the best field.

Decisions you made in this session:

| Question | Pick | Passed over |
|---|---|---|
| Keyboard when `Szukaj` opens | Opens at once | Wait for a tap, which on iOS 27 also moves the tab |
| Word list lessons | Read from their tables | Hand picked words, or copying every word |
| Where keywords live | One separate file | The catalog, or each lesson file |
| Row look | Grouped list | Separate small cards |
| Several words | All must match | Exact phrase, any word |
| Ranking | Title, subtitle, keyword, category, summary | Subtitle equal to title, both after keywords |
| Typed text | Kept until cleared | Kept on Back only, always cleared |
| VoiceOver | Says the count after a pause | Only when empty, nothing |
| Icons | House, clock, grid | Calendar and books, list |
| Titles | `Mapa czasów` and `Tematy` | `Czasy`, `Inne tematy` |
| Keyword mix | English and Polish, 3 to 10 | English only, no fixed count |

Smaller calls made while writing, open to your veto:

- **Whole words first on equal rank**, so short words such as `so` and `a` find their lesson. Runner up: catalog order only.
- **The app declares Polish.** The generated iPhone project lists only English today, and the system search tab names itself in the app's language. Runner up: trust the label, which Expo's docs say may be ignored on system tabs.
- **The tense map gets its own feature folder**, since it is now a page. Runner up: leave it in home and export it.
- **Only captioned tables count as word tables**, because the word lists have captions and the rule tables in those lessons do not.
- **Both columns of the word tables are searched**, so a Polish meaning finds its verb too. Runner up: English column only.
