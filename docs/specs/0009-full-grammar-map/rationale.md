# 0009. Full grammar map: rationale

The decision record behind [index.md](index.md).

## Context

The scope promises "the rest of English grammar" after the tenses, but nothing says what that is. Features 13 to 18 hold a first draft of topics in a sentence each. Without an agreed list there is no way to know when the app covers everything, and two features could easily write the same topic or leave a gap between them.

Today the catalog has 17 topics in 4 categories. Home shows the 12 tenses as a map, then lists every other topic as a card under `Inne tematy`. That list has 5 cards. Any full list of grammar is many times longer, so the same design would bury home under dozens of cards, most of them for lessons that do not exist yet.

The limits are the ones the app already has: one learner, one iPhone, offline, all text in Polish, lessons only. AI drafts each lesson and you check it, so your checking time is the real cost of every topic on the list. Saved progress is keyed by topic id, which means ids must hold once a lesson ships, while categories can still move.

The scope's first draft also had gaps. It never mentioned be and have got, be going to, stative verbs, irregular verbs or there is and there are. Four of those five are beginner topics.

## Options considered

### Option 1: Category cards on home, one page per category (chosen)

Home shows one card per category. Each opens a generic page at `/category/[id]` with that category's topics.

**Pros**:
- Home has a fixed length, and the tense map stays where it is.
- One generic page serves every category, so new categories need only an icon.
- Category counts give progress at a useful size.

**Cons**:
- One new route, one new feature folder, and one extra tap to reach lessons outside the tenses.

### Option 2: Keep every topic on home

Change only the catalog. `Inne tematy` already lists any category with no code change.

**Pros**:
- No new code at all.
- Every lesson is one tap away.

**Cons**:
- 67 cards under the tense map, most of them grey.

### Option 3: Sections that fold open on home

Category headings on home that expand in place.

**Pros**:
- No new route, and home starts short.

**Cons**:
- Home changes length as you use it, and the open sections and scroll position need care when you come back from a lesson.
- Nested controls are harder to follow with VoiceOver.

### Option 4: A separate grammar map page

One card on home opens a single page with every category and topic.

**Pros**:
- The shortest home.

**Cons**:
- The long list just moves to another page, and all areas hide behind one card.

## Rationale

Length is the force that decides this. With 67 topics outside the tenses, only Options 1 and 4 keep home usable, and Option 4 hands the same long list to another screen. Option 1 splits it into pages of 2 to 8 cards (12 for the tenses, which nothing links to), and its cards also answer "what is left?" without opening anything. Option 2 is the honest runner up: it costs nothing and would do for 15 topics. The price of Option 1 is small because the catalog, the topic card, the lesson route and the learned marks already exist.

**The size of the list** was your call: keep one clear question per lesson, A1 to C1, rather than merge down to 60. It costs more checking, but each lesson stays short enough to read and mark as learned in one sitting. You also added numbers, word formation and punctuation, which sit on the edge of grammar, so they get their own category and their own small feature instead of stretching features 13 to 18.

**Levels** earn their place because the list now spans beginner to advanced, and a title like `Inversion` does not say it can wait. One level per topic keeps the data simple, and a validator rule keeps each category in order from easy to hard.

**Unwritten topics stay visible but grey** because the map is meant to show the whole of grammar, not only what is done. Counting only written lessons keeps every count reachable, and matches the tense map.

**The light template** exists because 62 lessons without one would each invent a shape, while the strict 8 section tense template does not fit punctuation or prepositions. A fixed start and end with a free middle is the least that keeps lessons alike and lets a test check them.

**Full word lists** were also your call, over a shorter list of common verbs. Two columns keep them free of sideways scrolling, and grouping by pattern or particle keeps them learnable. The runner up, a separate page with search, is a feature of its own, and search is deferred.
