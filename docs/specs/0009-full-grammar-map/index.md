# 0009. Full grammar map: 79 topics in 16 categories, browsed through category pages

**Date**: 2026-12-17
**Status**: Accepted

## Summary

"All English grammar" now has a fixed meaning: 79 topics from A1 to C1, grouped in 16 categories. You already have 17 of them (the 12 tenses, the tense guide, 3 comparisons and articles), so 62 are new. Home keeps the tense map, and below it shows one card per category. Tapping a card opens a new page that lists that category's topics, with the ones not written yet shown in grey. Features 13 to 19 then write the lessons, each with its own list and a light lesson template, and no more screen code.

## Requirements

**User stories**:
- As the learner, I want to see the whole of English grammar as a short list of areas, so that I know what exists and what is left.
- As the learner, I want to open an area and see its topics from easy to hard, so that I can pick something at my level.
- As the learner, I want the tenses to stay as easy to find as they are now.
- As the author (you plus AI), I want every topic assigned to one feature, with notes on what it must cover, so that nothing is missed or written twice.

**Acceptance criteria** (the contract):
- **AC-1**: The catalog holds exactly the 16 categories and 79 topics in *Topic list* below, in that order, with those ids, titles, subtitles, levels and summaries. The 17 existing topic ids do not change. The only existing topics that move are the 3 comparisons (category `comparisons` is gone, they now sit in `tense-guide`) and `will-vs-going-to`, which now comes before `present-perfect-vs-past-simple`.
- **AC-2**: Every topic outside `tenses` has a `level` (`A1`, `A2`, `B1`, `B2` or `C1`), and no tense topic has one. Inside a category, levels never go down in catalog order. The content validator reports each breach by its own rule: `missing-level`, `level-on-tense`, `level-order`.
- **AC-3**: Home keeps everything above `Inne tematy` unchanged. `Inne tematy` shows one category card per category except `tenses`, in catalog order (15 cards), and no topic cards. If no such category has topics, the whole section is left out.
- **AC-4**: A category card shows its icon, title, level range, one line summary and a count line. The range is a chip that reads `A1 do B1`, or just `A1` when all topics share one level. The count line is `Nauczone: n z m gotowych lekcji`, where `m` counts written lessons only (the same rule and wording as the tense map).
- **AC-5**: A category with no written lesson shows its icon, title and chevron in `inkMuted`, and `Lekcje jeszcze niegotowe` in place of the count line. It still opens.
- **AC-6**: Pressing a category card opens `/category/[id]`. The page shows the category title (Heading level 1), its summary, the count line (or `Lekcje jeszcze niegotowe`), and one card per topic in catalog order. Pressing a topic card opens its lesson page, written or not.
- **AC-7**: A topic card on the category page shows title, subtitle, level (a chip that reads just `A1`) and summary, plus the existing `Lekcja jeszcze niegotowa` and `Nauczone` marks. Topic cards everywhere else look and read exactly as before.
- **AC-8**: The top of a lesson page shows `Poziom A1` (the topic's level) next to the draft chip, for written and not written topics. Tense lessons show no level.
- **AC-9**: `/category/<anything not in the catalog>` (an unknown string, a missing or repeated param, `constructor`, `__proto__`) shows `Nie znaleziono kategorii` with a `Wróć do strony głównej` link, and never throws. The lesson not found page looks and works as before.
- **AC-10**: Learned marks, the last lesson and the saved shape are unchanged. A lesson marked learned updates the category page and the home card as soon as you go back. `Następna lekcja` follows the new catalog order and still skips unwritten topics.
- **AC-11**: Each category card is one VoiceOver element with the link role, read as `<title>, poziom <range>, <count line or lekcje jeszcze niegotowe>, <summary>`. A topic card on the category page reads `<title>, <subtitle>, poziom <level>, lekcja jeszcze niegotowa, <summary>, nauczone`, leaving out parts that do not apply.
- **AC-12**: Home and category pages are readable in light and dark and at the largest Dynamic Type size (text wraps, nothing is cut off or overlaps), and they work offline.
- **AC-13**: A light lesson template (*Lesson template* below) exists as a written rule and as a tested checker that runs on every written lesson it applies to, so features 13 to 19 need no design step of their own.
- **AC-14**: Every category outside `tenses` and `tense-guide` belongs to exactly one of scope features 13 to 19 (*Who writes what* below), and the scope says so.
- **AC-15**: You have read the new Polish text (16 category titles and summaries, 62 topic titles, subtitles and summaries, and the new screen labels) and fixed what you want changed.

## Decision

**Chosen option**: Option 1: Category cards on home that open category pages.

The catalog grows to 79 topics in 16 categories, each topic outside the tenses gets a level, and a new `src/features/grammar-map` feature shows category cards on home and one generic page at `/category/[id]`.

**Implementation skills**: `expo-router` (`expo/skills`, `.claude/skills/expo-router/`) · `expo-native-ui` (`expo/skills`, `.claude/skills/expo-native-ui/`, styling follows `docs/design.md` instead) · `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`)

### Decisions settled here (made while writing the spec)

- **Folder**: a new `src/features/grammar-map` holds both the category cards and the category page. It imports `@/features/lessons`, `@/features/progress` and `src/ui`. Home imports `CategoryList` from its door. Neither `lessons` nor `progress` imports it. Runner up: put the page in `home`, but then home owns a second screen.
- **Category ids**: `tense-guide` is kept and retitled, `comparisons` is removed. Category ids are never saved, so this is safe.
- **Level is one value, where the topic starts.** A topic that reaches further (comparing starts at A2) keeps its starting level. Levels are estimates, for you to check.
- **Icons live in the view, not the catalog**: `CATEGORY_ICONS` in `grammar-map`, typed `Readonly<Record<Exclude<CategoryId, 'tenses'>, SymbolName>>`, so a new category without an icon fails `pnpm typecheck`. The tense map already keeps its icons this way. `tenses` never gets a card, so it has no icon.
- **No header title on scroll** on the category page. The native header title stays empty. Pages hold 2 to 8 cards, so the scroll effect from the lesson page is not worth repeating.
- **`/category/tenses` works** (it lists the 12 tenses without levels), but nothing links to it. No special case in code.
- **The count line wording moves** from `home-copy.ts` to the progress feature (`learnedCountLine`), because two features now use it.

## Feature design

### Data model

No saved data changes and nothing to migrate. Types in `src/features/lessons/model/types.ts`:

| Type | Field | Type | Rule |
|---|---|---|---|
| `Category<Id>` | `id` | `Id` (default `string`) | unique, kebab case |
| | `title` | Polish text | required |
| | `summary` | Polish text | **now required** |
| `Topic<Id>` | `level` | `Level`, optional | **new**. Required unless `tense` is set, forbidden when it is (checked by the validator, not the type) |
| | all others | unchanged | `categoryId` points to one category (1 category to many topics) |
| `Level` | | `'A1' \| 'A2' \| 'B1' \| 'B2' \| 'C1'` | from `LEVELS`, an `as const` list, easiest first |

`content/catalog.ts` also exports `CategoryId = (typeof categories)[number]['id']`. `createQueries` becomes generic over the category id in the same way it is over the topic id, so `listCategories()` returns `Category<CategoryId>[]`.

New query: `getCategory(id: unknown): Category<CategoryId> | undefined`, looked up in a `Map`, so any non string or unknown id gives `undefined`.

The lessons door also exports `LEVELS`, `Level`, `CategoryId`, `getCategory` and `NotFoundPage`.

New validator rules, each with its own failing fixture:

| Rule | Reports |
|---|---|
| `missing-level` | a topic with no `tense` and no `level` |
| `level-on-tense` | a topic with both |
| `level-order` | a topic whose level is lower than an earlier topic's in the same category |

### Interface surface

| Surface | Inputs | Shows or does | Errors |
|---|---|---|---|
| Route `/category/[id]` (`src/app/category/[id].tsx`, a thin re export) | `id` route param | `CategoryScreen` | unknown id gives the not found page |
| `CategoryList` (grammar map door, used by home) | none (reads `useProgress()` itself) | `Inne tematy` and the category cards | no categories with topics: renders nothing |
| `openCategory(id)` | `CategoryId` | `router.push` to `/category/[id]` | none |
| `levelRange(topics)` | topics | `'A1'`, `'A1 do B1'` or `undefined` (no topic has a level, so no chip) | none |
| `categoryCounts(topics, isLearned)` | `TopicStatus[]`, predicate | `{ written, learned }`, where `learned` counts written topics only | none |
| `TopicCard` new prop `showLevel` | default `false` | a `Chip` with the bare level (`A1`) under the subtitle, plus the AC-11 label | topic without a level: no chip and no `poziom` part |
| `NotFoundPage` | `title` | the existing not found page (same `dismissTo` home link) with that title. `LessonScreen` passes `NOT_FOUND_TITLE`, `CategoryScreen` passes `Nie znaleziono kategorii` | none |

`CategoryScreen` passes `showSummary` and `showLevel` to each `TopicCard` (variant `plain`, layout `row`). Label rules for AC-11:
- The count line is read as written (`Nauczone: 2 z 3 gotowych lekcji`). The not ready lines are lower case (`lekcje jeszcze niegotowe`, `lekcja jeszcze niegotowa`).
- A summary loses one final `.`. A final `…` stays.
- `TopicCard` reads the summary only when `showLevel` is on. The picker result already uses `showSummary` with the built in label, so tying it to `showSummary` would change what that card says.

### Look

- **Category card**: a `Pressable` (`role="link"`, 0.6 opacity when pressed) around a plain `SketchCard`. One row, `md` gap: the icon in `accentText`; a text column (`xs` gap) with Heading level 3 title, a `Chip` with the range that hugs its text, the summary in `body`, then the count line in `caption`; a `chevron.right` in `accentText`. Cards are `md` apart, always one per row.
- **Category page**: `Screen` under the native header (left, right and bottom edges), top padding `lg`. Heading level 1, summary in `body`, count line in `muted` (`sm` apart), then the topic cards (`md` apart), `xl` between the two groups.
- **Lesson top**: the level chip and the draft chip share one wrapping row, `sm` gap, level first.
- No new colour pair, size token or font. Record the new parts in `docs/design.md`.

Icons (all checked against the installed SF Symbols types):

| Category | Icon | Category | Icon |
|---|---|---|---|
| `tense-guide` | `arrow.left.arrow.right` | `modal-verbs` | `key` |
| `sentences-and-questions` | `questionmark.bubble` | `words-and-spelling` | `textformat.abc` |
| `nouns-and-articles` | `cube` | `conditionals` | `arrow.triangle.branch` |
| `quantifiers` | `number` | `passive` | `arrow.triangle.swap` |
| `pronouns` | `person.2` | `reported-speech` | `quote.bubble` |
| `adjectives-and-adverbs` | `paintpalette` | `clauses` | `link` |
| `prepositions` | `mappin.and.ellipse` | `advanced-grammar` | `graduationcap` |
| `verb-forms` | `figure.walk` | | |

### Value sourcing

| Where | Value | Source |
|---|---|---|
| Category card, page | title, summary | `Category.title`, `Category.summary` |
| Category card | icon | `CATEGORY_ICONS[category.id]` |
| Category card | level range | `levelRange(listTopics(category.id))`, lowest and highest by `LEVELS` order |
| Category card, page | `n` and `m` in the count line | `categoryCounts(listTopics(id), isLearned)`, with `isLearned` from `useProgress()` |
| Category card, page | count line text | `learnedCountLine(n, m)`, or `Lekcje jeszcze niegotowe` when `m` is 0 |
| Home section | which categories, what order | `listCategories()` without `tenses`, skipping any with no topics |
| Category page | which category | route param `id` through `getCategory(id)` |
| Category page | topics and their order | `listTopics(category.id)` |
| Topic card | level | `Topic.level` |
| Topic card | not written, learned | `getLesson(id).kind`, `isLearned(id)` (both existing) |
| Lesson top | `Poziom A1` | `Topic.level` |
| `Następna lekcja` | next lesson | `writtenTopicOrder()` (existing, follows catalog order) |

### Topic list

Levels sit in brackets. *Must cover* is the brief for the feature that writes the lesson; it does not go in the app. Rows marked *exists* keep their title and summary, and only gain a level.

**0. `tenses`, `Czasy`**: `Dwanaście czasów: kiedy coś się dzieje i jak na to patrzysz.` The 12 tense topics, unchanged, no levels.

**1. `tense-guide`, `Wybór czasu i porównania`**: `Który czas wybrać i czym różnią się podobne formy.`

| Id | Level |
|---|---|
| `choosing-a-tense` | A2, exists |
| `present-simple-vs-continuous` | A2, exists |
| `will-vs-going-to` | A2, exists |
| `present-perfect-vs-past-simple` | B1, exists |

**2. `sentences-and-questions`, `Zdania i pytania`**: `Jak ułożyć zdanie, pytanie i przeczenie.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `word-order` | Word Order / szyk zdania | A1 | Kto, co robi, co, gdzie i kiedy: stała kolejność słów. | subject always needed, SVO, place before time, two objects (give me it / give it to me) |
| `there-is-there-are` | there is, there are / „jest” i „są” | A1 | Jak powiedzieć, że coś gdzieś jest. | all forms with past and future, there is or it is |
| `questions` | Questions / pytania | A1 | Pytania z do, be i słowami typu what, where, who. | yes or no questions, question words, subject questions (Who called?), preposition at the end, negative questions (Don't you like it?) |
| `negatives` | Negatives / przeczenia | A1 | Jak zaprzeczać i dlaczego tylko raz w zdaniu. | not and n't, no double negative, no, never, nobody |
| `question-tags` | Question Tags / „prawda?” na końcu zdania | B1 | Krótkie pytania typu isn't it? i don't you? | tags, special cases, short agreement (So do I, Neither do I) |
| `indirect-questions` | Indirect Questions / pytania pośrednie | B1 | Uprzejme pytania typu Could you tell me where it is? | statement word order, if and whether |

**3. `nouns-and-articles`, `Rzeczowniki i przedimki`**: `Liczba mnoga, policzalność, przedimki i posiadanie.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `plural-nouns` | Plural Nouns / liczba mnoga rzeczowników | A1 | Końcówka -s, jej pisownia i formy nieregularne. | spelling, irregular plurals, always plural (trousers), singular with -s (news), group nouns (the team is or are) |
| `countable-and-uncountable` | Countable and Uncountable Nouns / rzeczowniki policzalne i niepoliczalne | A1 | Co można policzyć, a co nie: an apple, ale some water. | nouns that differ from Polish (advice, information, money), a piece of, two meanings (a coffee) |
| `articles` | exists | A1 | exists | rewrite of the draft: plus no article, general or specific, and names of places |
| `possessive-s-and-of` | 's and of / czyje to jest? | A2 | Anna's car czy the door of the car? | 's, s', of, a friend of mine, noun plus noun (a car door) |

**4. `quantifiers`, `Określenia ilości`**: `Ile czegoś jest: kilka, dużo, mało, każdy.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `some-and-any` | some, any, no / „trochę”, „jakieś”, „żadne” | A1 | Kiedy some, a kiedy any: w zdaniach, pytaniach i przeczeniach. | offers with some, any meaning „dowolny”, no and none |
| `much-many-few-little` | much, many, few, little / „dużo” i „mało” | A2 | Dużo i mało z rzeczownikami policzalnymi i niepoliczalnymi. | a lot of, plenty of, few or a few, less and fewer |
| `all-every-each-both` | all, every, each, both / „wszystkie”, „każdy”, „oba” | B1 | Jak mówić o całości, każdym z osobna i o dwóch rzeczach. | whole, either, neither, most of, verb number, other, another and the other |

**5. `pronouns`, `Zaimki`**: `Kto, kogo, czyj i który.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `personal-and-possessive-pronouns` | I, me, my, mine / zaimki osobowe i dzierżawcze | A1 | Ja, mnie, mój: cztery formy, które łatwo pomylić. | subject, object, my or mine, it for things, its or it's |
| `this-that-these-those` | this, that, these, those / „ten” i „tamten” | A1 | Rzeczy blisko i daleko, jedna i wiele. | near and far, with and without a noun, one and ones |
| `something-anything-nothing` | something, anything, nothing / „coś”, „cokolwiek”, „nic” | A2 | Ktoś, coś, gdzieś i dlaczego po angielsku nie ma podwójnego przeczenia. | some, any, no and every with one, thing and where; singular verb |
| `reflexive-pronouns` | myself, each other / „się”, „siebie”, „nawzajem” | B1 | Kiedy polskie „się” to myself, a kiedy nie tłumaczysz go wcale. | verbs with no reflexive (wash, meet, feel), by myself, each other |

**6. `adjectives-and-adverbs`, `Przymiotniki i przysłówki`**: `Jaki, jak i w jakim stopniu.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `adjectives` | Adjectives / przymiotniki | A1 | Jedna forma dla wszystkich i miejsce przed rzeczownikiem. | place, after be and look, order of several, bored or boring, very or absolutely (good, excellent) |
| `comparatives-and-superlatives` | Comparatives and Superlatives / stopniowanie | A2 | Większy, największy i tak samo duży: porównywanie. | -er and more, the -est and most, irregular, as … as, than, much bigger, the more … the more |
| `adverbs` | Adverbs / przysłówki | A2 | Jak coś robisz: quickly, well, hard. | -ly, good or well, hard or hardly, comparing adverbs |
| `adverb-position` | Adverb Position / miejsce przysłówka w zdaniu | A2 | Gdzie stoją always, often, probably i yesterday. | frequency, manner, time, still, already, yet |
| `too-enough-so-such` | too, enough, so, such / „za bardzo”, „wystarczająco”, „tak” | B1 | Za dużo, w sam raz i tak bardzo, że… | place of enough, so or such, so … that, quite and rather, What a …! and How …! |

**7. `prepositions`, `Przyimki`**: `Małe słowa, które mówią kiedy, gdzie i dokąd.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `prepositions-of-time` | Prepositions of Time / przyimki czasu | A1 | at, on, in: godziny, dni, miesiące i lata. | no preposition (next week), for, since, during, by or until |
| `prepositions-of-place-and-movement` | Prepositions of Place and Movement / przyimki miejsca i ruchu | A1 | Gdzie coś jest i dokąd idziesz: at, on, in, to, into. | at, on, in for places, to or no to (go home), across, through, by car |
| `dependent-prepositions` | Dependent Prepositions / przyimki po czasownikach i przymiotnikach | B1 | Stałe pary typu depend on, good at, listen to. | pairs that differ from Polish, preposition plus -ing, like or as, by or with for how something is done |

**8. `verb-forms`, `Formy czasownika`**: `Najważniejsze czasowniki i formy poza czasami.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `be-and-have-got` | be, have got / „być” i „mieć” | A1 | Dwa podstawowe czasowniki we wszystkich formach. | all forms, have or have got, be for age and feelings (I am 20, I am cold) |
| `imperatives` | Imperatives / tryb rozkazujący | A1 | Polecenia, prośby i propozycje: Sit down, Don't go, Let's eat. | don't, let's, let me, making it polite |
| `be-going-to` | be going to / plany i zamiary | A2 | Co zamierzasz zrobić i co zaraz się stanie. | all forms, was going to, Present Continuous for arrangements, Present Simple for timetables |
| `irregular-verbs` | Irregular Verbs / czasowniki nieregularne | A2 | Trzy formy czasownika, pogrupowane według wzorów. | how the 3 forms are used, full list of about 150 by pattern (see *Full word lists*) |
| `gerunds-and-infinitives` | Gerunds and Infinitives / -ing czy bezokolicznik? | A2 | enjoy doing, want to do i make someone do. | which verbs take which, stop doing or stop to do, make and let, want someone to do, I saw him cross or crossing |
| `used-to` | used to / dawne zwyczaje | B1 | Co robiło się kiedyś i do czego się przywykło. | used to, would for habits, be used to, get used to |
| `stative-verbs` | Stative Verbs / czasowniki statyczne | B1 | Czasowniki, których zwykle nie używamy z -ing: know, like, want. | groups, verbs with two meanings (think, have, see) |
| `phrasal-verbs` | Phrasal Verbs / czasowniki frazowe | B1 | Czasownik i małe słowo, które zmienia jego znaczenie. | splitting (turn it off), no split, full list of about 100 by particle (see *Full word lists*) |

**9. `modal-verbs`, `Czasowniki modalne`**: `Mogę, muszę, powinienem i na pewno.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `can-could-be-able-to` | can, could, be able to / umiejętności i możliwości | A1 | Co umiesz i co możesz zrobić, teraz i dawniej. | no -s and no to after modals, could or was able to, future with be able to |
| `requests-offers-permission` | can I, could you, would you / prośby, propozycje i pozwolenie | A2 | Jak uprzejmie prosić, proponować i pytać o zgodę. | may I, shall I, would you like, would you mind, be allowed to |
| `must-and-have-to` | must, have to / obowiązek i zakaz | A2 | Musisz, nie musisz i nie wolno: trzy różne rzeczy. | must or have to, mustn't or don't have to, had to, need to, needn't |
| `should-and-had-better` | should, had better / rady | A2 | Co warto zrobić, a czego lepiej nie robić. | should, ought to, had better, be supposed to |
| `may-might-must-cant` | may, might, must, can't / przypuszczenia | B1 | Może, na pewno tak i na pewno nie. | may, might, could, must and can't for guessing now |
| `modals-in-the-past` | should have, must have / modalne o przeszłości | B2 | Trzeba było, na pewno było, mogło być. | should, could, must, can't, might, needn't plus have done |

**10. `words-and-spelling`, `Słowa i pisownia`**: `Liczby, znaki i budowa słów.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `numbers-dates-and-time` | Numbers, Dates and Time / liczby, daty i godziny | A1 | Jak czytać liczby, daty, lata, ceny i godziny. | cardinal and ordinal, years, half past, decimal point and comma, hundred without -s |
| `punctuation-and-capitals` | Punctuation and Capitals / interpunkcja i wielkie litery | A2 | Przecinki, apostrofy i wielkie litery inaczej niż po polsku. | days, months, nationalities and I with capitals, no comma before that, apostrophe, quotation marks |
| `word-formation` | Word Formation / tworzenie słów | B2 | Przedrostki i końcówki: un-, -less, -ness, -able. | negative prefixes, endings for nouns, adjectives and verbs, compound nouns |

**11. `conditionals`, `Tryby warunkowe i życzenia`**: `Co by było, gdyby.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `zero-conditional` | Zero Conditional / zerowy tryb warunkowy | A2 | Jeśli coś zawsze działa tak samo: fakty i reguły. | if or when, comma rule |
| `first-conditional` | First Conditional / pierwszy tryb warunkowy | A2 | Jeśli coś się stanie: realna przyszłość. | no will after if, modals and imperatives, unless, as long as, in case |
| `second-conditional` | Second Conditional / drugi tryb warunkowy | B1 | Gdyby było inaczej: sytuacje wyobrażone teraz. | past form with present meaning, If I were you, could and might |
| `third-conditional` | Third Conditional / trzeci tryb warunkowy | B2 | Gdyby wtedy było inaczej: przeszłość, której nie zmienisz. | had done, would have done, could have, might have |
| `wish-and-if-only` | I wish, if only / życzenia i żale | B2 | Chciałbym, żeby było inaczej: teraz i w przeszłości. | past, past perfect, would for annoyance, wish or hope |
| `mixed-conditionals` | Mixed Conditionals / mieszane tryby warunkowe | C1 | Przeszła przyczyna i skutek teraz, albo odwrotnie. | both mixes |

**12. `passive`, `Strona bierna`**: `Gdy ważne jest, co zrobiono, a nie kto.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `passive-voice` | Passive Voice / strona bierna: podstawy | B1 | Coś jest robione albo zostało zrobione. | present and past simple, by, when to use it, Polish forms with „się” and „-no” |
| `passive-tenses-and-modals` | Passive: Tenses and Modals / strona bierna w innych czasach | B2 | Strona bierna w pozostałych czasach i po can, must, should. | continuous, perfect, modals, two objects (I was given), It is said that, He is said to, get |
| `have-something-done` | have something done / gdy ktoś robi coś dla ciebie | B2 | Nie robisz tego sam: I had my hair cut. | have and get, tenses, bad events (had my phone stolen) |

**13. `reported-speech`, `Mowa zależna`**: `Jak powtórzyć, co ktoś powiedział.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `reported-statements` | Reported Statements / powtarzanie zdań | B1 | Powiedział, że…: co się zmienia w zdaniu. | say or tell, tense shift, when there is no shift, time and place words, would as the future seen from the past |
| `reported-questions-and-requests` | Reported Questions and Requests / powtarzanie pytań i próśb | B1 | Zapytał, czy… i poprosił, żebym… | statement word order, if, ask and tell someone to, suggest, promise, admit |

**14. `clauses`, `Zdania złożone`**: `Jak łączyć zdania w dłuższą całość.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `linking-words` | and, but, because, so / podstawowe spójniki | A1 | Najprostsze sposoby na połączenie dwóch zdań. | and, but, or, because, so, also, too |
| `time-clauses` | when, while, before, after / zdania czasowe | A2 | Kiedy coś się stanie: bez will po when i before. | no will, as soon as, until, by the time, while |
| `relative-clauses` | Relative Clauses / zdania względne | A2 | who, which, that: „który” po angielsku. | leaving out that, where, whose, commas or no commas, which about a whole sentence |
| `contrast-reason-and-purpose` | although, because of, so that / kontrast, przyczyna i cel | B2 | Chociaż, z powodu i po to, żeby. | although, even though, despite, however, whereas; because of, due to, as, since, therefore, as a result; to, in order to, so that; both … and, either … or, neither … nor |

**15. `advanced-grammar`, `Gramatyka zaawansowana`**: `Trudniejsze konstrukcje z książek, wiadomości i pism.`

| Id | Title / subtitle | Level | Summary | Must cover |
|---|---|---|---|---|
| `its-time-and-id-rather` | it's time, I'd rather / „czas, żeby”, „wolałbym” | B2 | Forma przeszła, która mówi o teraźniejszości. | it's time, I'd rather, I'd sooner, as if |
| `emphasis-and-ellipsis` | Emphasis and Ellipsis / podkreślanie i pomijanie słów | B2 | I do like it oraz I hope so: mocniej i krócej. | do for emphasis, leaving out verbs, so and not (I hope not), to on its own |
| `inversion` | Inversion / inwersja | C1 | Never have I seen…: odwrócony szyk dla efektu. | negative openers, not only, Had I known, Should you need |
| `cleft-sentences` | Cleft Sentences / zdania rozszczepione | C1 | It was Anna who called: jak wskazać to, co ważne. | it clefts, what clefts, the reason why, all I want |
| `participle-clauses` | Participle Clauses / skrócone zdania z imiesłowem | C1 | Walking home, I met Tom: dwa zdania w jednym. | -ing, past participle, having done, shortened relative clauses, same subject rule |
| `subjunctive` | Subjunctive / tryb łączący | C1 | I suggest that he go: formalne prośby i zalecenia. | suggest, insist, recommend, it is essential that, should instead, fixed phrases |

Count: 12 + 4 + 6 + 4 + 3 + 4 + 5 + 3 + 8 + 6 + 3 + 6 + 3 + 2 + 4 + 6 = 79.

### Who writes what

| Scope feature | Categories | Lessons to write |
|---|---|---|
| 13. Verb forms | `verb-forms`, `modal-verbs` | 14 |
| 14. Conditionals, passive and reported speech | `conditionals`, `passive`, `reported-speech` | 11 |
| 15. Nouns, articles and quantifiers | `nouns-and-articles`, `quantifiers` | 7 (6 new, plus the `articles` rewrite) |
| 16. Pronouns, adjectives, adverbs and prepositions | `pronouns`, `adjectives-and-adverbs`, `prepositions` | 12 |
| 17. Sentences and clauses | `sentences-and-questions`, `clauses` | 10 |
| 18. Advanced structures | `advanced-grammar` | 6 |
| 19. Words and spelling (new) | `words-and-spelling` | 3 |

Feature 12 writes no lessons, only catalog entries.

### Lesson template

For every lesson outside `tenses` and `tense-guide` (those keep specs 0004, 0007 and 0008, though `tense-guide` lessons do show a level):

1. First section `Najważniejsze`: opens with a `text` block (the key point in 1 to 3 sentences) and holds at least one `examples` block.
2. Then 2 to 5 sections that fit the topic, with free Polish titles. If the topic has a form to build, the first of them is `Budowa` with a `formula` or a `table`.
3. Last section `Typowe błędy`: at least 2 `mistake` blocks, aimed at what Polish speakers get wrong.
4. Table cells hold at most 40 characters, and no table scrolls sideways at default text size on a 375 point iPhone (343 points of space, the same check as spec 0008).
5. At least one `related` topic. Existing rules (3 to 5 examples per block, `review: 'draft'` until you check it) still apply.

The checker is `findTemplateProblems(lesson)` in `test-fixtures/topic-template.ts`. It covers points 1, 2 (the section count only), 3, 4 and 5, returns a list of messages, and is tested with good and bad fixtures. Whether a topic needs `Budowa` is judged when you review the lesson, not by a test. `__tests__/lessons/topic-template.test.ts` picks the lessons: it walks `listCategories()` except `tenses` and `tense-guide`, takes each category's written topics, and runs the checker on each. `articles` is the one named exception until feature 15 rewrites it and removes the exception.

**Full word lists** (`irregular-verbs`, `phrasal-verbs`): rules first, then the list as captioned tables, one per pattern or particle, at most 25 rows each (a bigger group splits into two tables). A section may hold several tables, so the 2 to 5 section limit still holds. Always 2 columns, so nothing scrolls:
- Irregular verbs: `Formy` (`sing, sang, sung`) and `Po polsku`, grouped by pattern, about 150 verbs.
- Phrasal verbs: `Czasownik` (`turn off`) and `Po polsku`, grouped by particle (up, out, off and so on), about 100 verbs.

### Key invariants

- The catalog is the only place that names topics and categories. Home and the category page hold no topic or category list, except the icon map.
- Topic ids never change once a lesson ships. The 62 new ids are safe to rename only until their lesson is written.
- Counts, ranges and the muted state are worked out on every render, never stored.
- `grammar-map` imports only `@/features/lessons`, `@/features/progress`, `@/ui/*`, React, React Native, `expo-router` and its own files.
- Nothing throws on a bad route param or missing data.

**Security model**: none needed. One learner, no accounts, no network, nothing new saved.

### Critical test scenarios

- Catalog: the pinned id list, the titles and levels match *Topic list*, and the real content has no validator problems, verifies **AC-1**, **AC-2**
- Validator: one failing fixture per new rule, verifies **AC-2**
- Home: 15 cards in order, no topic card in `Inne tematy`, and the section is gone when only `tenses` exists, verifies **AC-3**
- Category card: count with some learned, singular and plural wording, single level and range, and the muted state with none written, verifies **AC-4**, **AC-5**, **AC-11**
- Category page: opens from a card, lists topics in order, and an unwritten topic opens its not written page, verifies **AC-6**, **AC-7**
- Unchanged cards: the start card, tense tiles, `Zobacz też` and the picker result keep their current labels and show no level, verifies **AC-7**
- Lesson page: the level chip on written and unwritten topics, none on tenses, verifies **AC-8**
- Bad params: unknown, missing, array, `constructor`, `__proto__`, verifies **AC-9**
- Flow: mark a lesson learned from a category page, go back, and both the page and the home card count it; with every tense learned, next is `choosing-a-tense`, and the next order is the new one, verifies **AC-10**
- Import rules: `grammar-map` imports only what is allowed, and `lessons` and `progress` never import it, verifies **AC-3**

## Build plan

Tracer Bullet: first one category all the way from the catalog to its page, then the full list, then the details.

1. Thin thread. Make `summary` required on `Category`, add `CategoryId`, `getCategory` and the generic category id. Merge `comparisons` into `tense-guide`, in the new order. Create `src/features/grammar-map` with `CategoryList`, `CategoryCard` (icon, title, summary, count line), `CategoryScreen` and `openCategory`, the route `src/app/category/[id].tsx` and its `Stack.Screen` with an empty title. Extract `NotFoundPage` from `lesson-screen.tsx`. Replace `OtherTopics` on home and move `learnedCountLine` to the progress feature. Run it in the simulator, satisfies **AC-3**, **AC-4**, **AC-6**, **AC-9**
2. Update the tests and fixtures this breaks, satisfies **AC-1**, **AC-3**, **AC-10**:
   - `test-fixtures/starter-lessons.ts`: filter by an allow list (the `tenses` and `nouns-and-articles` categories, and only `articles` outside the tenses), and export `getCategory`.
   - `catalog.test.ts`: the category list, the id list, and the order inside `tense-guide`.
   - `home-screen.test.tsx`, `home-guide.test.tsx`, `learned-flow.test.tsx`: they look for topic cards (`Przedimki…`, the comparisons) and category headings on home. Look for category cards there, and for topic cards on the category page. The 15 card test uses the real catalog, so it belongs in `home-guide.test.tsx`, not in the two files on the starter fixture.
   - `comparisons-not-written.test.tsx`: start from `/category/tense-guide` and add the route; the card's label gains its level and summary.
   - `comparisons.test.ts`: list the three pair ids in the file instead of reading the old category.
   - Every fixture that builds a `Category` without a `summary`: `catalog`, `get-lesson`, `get-lesson-example`, `validate-content` and `drafts-and-extensibility` tests.
   - New: a grammar map import test, and the `category/[id]` route under the real layout.
3. Levels: `LEVELS`, `Level`, `Topic.level`, the three validator rules with fixtures (the good fixtures in `validate-content.test.ts` and `drafts-and-extensibility.test.ts` need a level too), levels on the five existing topics outside the tenses, `levelRange`, the range chip on category cards, `showLevel` on `TopicCard`, and the level chip on the lesson page, satisfies **AC-2**, **AC-4**, **AC-7**, **AC-8**
4. The full catalog: all 16 categories and 79 topics from *Topic list*, the complete `CATEGORY_ICONS`, the muted card state, and the new pinned lists in `catalog.test.ts`, satisfies **AC-1**, **AC-2**, **AC-5**
5. Accessibility labels for both cards, with tests that all other cards read as before, satisfies **AC-7**, **AC-11**
6. The lesson template checker, its fixtures and `topic-template.test.ts`, satisfies **AC-13**
7. Record the new parts and the category page in `docs/design.md`, and check that scope features 13 to 19 match *Who writes what*, satisfies **AC-12**, **AC-14**
8. On the iPhone, release build, airplane mode: light, dark, the largest text size, VoiceOver on both cards, marks kept from the version installed before, satisfies **AC-10**, **AC-11**, **AC-12**
9. Your Polish copy and level check of the catalog and labels, satisfies **AC-15**

## Consequences

**Positive**:
- "Done" is now countable: 79 topics, each owned by one feature.
- Features 13 to 19 are content only. Each lesson is one data file plus one entry.
- Home stays a fixed length, however many lessons you add.

**Negative / tradeoffs**:
- Lessons outside the tenses, articles and comparisons included, are one tap further from home than today.
- At first, 13 of the 15 cards are grey, so home looks mostly unfinished until features 13 to 19 fill it.
- 62 lessons is a lot to write and check. The full word lists alone are about 250 rows for you to review.
- The word list pages are long and draw every row at once. This should be fine for text, but it is not measured yet.
- At the largest text size a few long words break in the middle on category cards. You accepted this on 2026-12-17, as an exception to **AC-12**.
- Levels are judgment calls. A textbook may put a topic one level away.
- The topic list rests on judgment, not on a check against a published syllabus (you chose no web check).

**Neutral**:
- No new library, no saved data change, no native rebuild beyond the usual one.
- Spec 0008 said the comparisons have their own `Porównania` category, in an order that put Present Perfect second. This spec replaces both points. The rest of spec 0008 stands.
- Spec 0005's `Inne tematy` (topic cards under category headings) is replaced by category cards.
- The `articles` title stays Polish (`Przedimki a / an / the`) until feature 15.

## Follow-up

- [x] Feature 15: rewrite `articles` to the template, retitle it `a, an, the` with the subtitle `przedimki`, and remove it from the template exceptions.
- [x] Feature 13: after `irregular-verbs` is in, scroll it on the iPhone in a release build. If it stutters, take it to `/architect` before writing `phrasal-verbs`.
- [x] Feature 13: `stative-verbs` and the timetable part of `be-going-to` cover the deferred "Present Simple B1 extras" in the scope, so that line can go once they are written.
- [x] Features 13 and 16 are the largest (14 and 12 lessons). Splitting them per category with `/scope` would give you smaller batches to check. Closed without a split: both shipped whole, each built and checked in per category milestones.
- [ ] Search (deferred in the scope) is worth another look once most lessons are written.
- [x] `/sync` after the build: update the lessons and home `AGENTS.md`, and add one for `grammar-map`.

## Rationale

Context, options and reasoning: see [rationale.md](rationale.md).
