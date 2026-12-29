# Grammy design system

source: spec [0010](specs/0010-readable-native-redesign/index.md), tabs and search from spec [0011](specs/0011-main-menu-and-search/index.md), the start page, shadow and motion from spec [0012](specs/0012-daily-learning-start-page/index.md) · tokens live in [`src/ui/theme.ts`](../src/ui/theme.ts)

## Character

A calm native iPhone app, close to Apple's own. Light mode is a light grey page with white cards, dark mode is a black page with dark grey cards. The iPhone's own font is used everywhere, so text stays crisp, fully Polish, and follows your text size and Bold Text settings. Cards are softly rounded and, in light mode, sit on a soft shadow. There are no outlines. Drawings and movement are small and always say something: when a tense happens, how far you got, that a press worked. Orange is the one accent, and it always means something (see *The orange rule*).

## Build mandate

- Every screen assembles the shared parts in `src/ui` and the lesson views in `src/features/lessons`. A screen never invents a colour, font size, font weight, spacing or fixed size.
- Styles use `StyleSheet.create` with theme values. For colours that change with light and dark, build styles with `createThemedStyles((theme) => StyleSheet.create({...}))` at module level and pick them with `useThemedStyles(themed)` inside the component. For a one off value, `useTheme()` returns the whole theme.
- Both schemes are first class. Check every new part in light and dark on the iPhone, on the real screens that use it.
- All visible text and accessibility labels are Polish.

## The orange rule

Orange (`accent`, `accentSoft`, `accentText`) appears only on:

- links and highlights in text
- section numbers in a lesson
- the logo on the start page
- the lesson card on the start page, with its small capital heading and its arrow
- the streak's flame, once today's goal is reached
- the goal ring and the progress bar
- the timelines of the tenses
- the heading and the gap of the quick questions
- the chosen answer and the result card in the tense picker
- `IconTile`
- the tip card and its light bulb
- the learned button while the lesson is not learned
- the header back button
- the time frame icons on the tense map
- the selected tab in the tab bar
- the cursor in the search field

Nothing else is orange: not dots, chevrons, separators, chips, signs in a formula, or a table header. If a new screen needs orange, first ask what it tells the learner.

## Tokens

The values below match `src/ui/theme.ts`. If you change one there, change it here too.

### Colours

Same keys in both schemes.

| Key | Use | Light | Dark |
|---|---|---|---|
| `page` | Screen background, header, splash | `#F2F2F7` | `#000000` |
| `card` | Cards, tables, examples, chips on the page | `#FFFFFF` | `#1C1C1E` |
| `fill` | Table header row, chips inside a card, muted icon tiles | `#F2F2F7` | `#2C2C2E` |
| `divider` | Hairlines between rows (decorative) | `#E3E3E8` | `#38383A` |
| `ink` | Main text | `#1C1C1E` | `#F2F2F7` |
| `inkMuted` | Polish lines, subtitles, captions, notes, dots, chevrons | `#4A4A50` | `#B8B8BE` |
| `accent` | Orange fill: icon tiles, learned button | `#F5A524` | `#F0A83A` |
| `onAccent` | Text and icons on `accent` | `#1C1C1E` | `#000000` |
| `accentText` | Links, highlights, section numbers, eyebrow, back button | `#7A3000` | `#FFB25C` |
| `accentSoft` | Lesson card on the start page, tip card, picker choice and result | `#FFEBD2` | `#35250F` |
| `accentStroke` | Drawn shapes: timeline wave, goal ring, progress bar, lit flame | `#A35600` | `#F0A83A` |
| `accentTrack` | What those shapes run on (decorative) | `#F1D9B4` | `#5A4320` |
| `successSoft` | Learned button once learned, a right answer | `#E2F2E5` | `#12301A` |
| `errorSoft` | A wrong answer | `#FBE3E1` | `#3A1715` |
| `error` | Mistake: wrong icon and label | `#C62828` | `#FF8A80` |
| `success` | Mistake: right icon and label, learned checks | `#1E7B34` | `#7BD88F` |

### The contrast rule

Every colour pair a part can draw is listed in `CONTRAST_PAIRS`, and Jest checks each one in both schemes against `MIN_CONTRAST`:

| Kind | Minimum | What it covers |
|---|---|---|
| `text` | 7:1 | Everything you read |
| `status` | 4.5:1 | Only the labels `Błędnie` and `Poprawnie`, on `card` |
| `graphic` | 4.5:1 | Icons, checks, chevrons, the symbol on an icon tile, drawn shapes |

A new pair means a new entry. Text colours are the keys in `TEXT_COLOR_KEYS`, and each needs a `text` or `status` pair. The orange fill itself is only about 2:1 on white, so an orange shape is never the only signal: its content carries the contrast.

### Spacing, radius, border

- Spacing: `xs 4`, `sm 8`, `md 12`, `lg 16`, `xl 24`, `xxl 32`
- Radius: `sm 8` (icon tile), `md 14` (tables, buttons), `lg 20` (cards), `pill 999` (chips)
- Border: `hairline` only, always in `divider`. No other border.
- Shadow: one, `shadow.card`, drawn only by `Card`: `0 2px 10px rgba(60, 40, 20, 0.06)` in light, none in dark.

Where the spacing goes:

- `xxl` between lesson sections and picker questions
- `xl` between the time frames of the tense map, and between the groups of the full lesson list
- `lg` between the cards of the start page, between the blocks of a section, and from a screen's title block to the next item
- `md` from a section title (with its count line, if any) to its first block, and between cards in a list
- `sm` from a title to its subtitle and chips, between tense tiles, and from a group title to its list
- A list row has `lg` at the sides, `md` above and below
- Page: `lg` on the sides, `xl` at the bottom

### Sizes

`iconTile 28`, `icon 20`, `check 18` (learned check, symbol inside a tile), `dot 6`, `logo 56` (the bubble in the start page header, fixed at every text size), `flame 20` (the streak), `ring 56` and `ringStroke 7` (the goal ring), `bar 8` (the progress bar), `timeline 32` (height of a tense timeline), `timelineDot 14` and `timelineTick 14` (its dots and the mark of now), `timelineLine 2` and `timelineStroke 3` (its line, and its wave and dashes), `minColumn 64` (table column floor before font scale), `maxTitleScale 1.5`, `maxGraphicScale 2`, `minTouch 44` (minimum height of anything you can press; a standalone text link gets it from `TextLink`), `gridMaxFontScale 1.2` (at or above this text size the tense map shows one tile per row; lower it if a tile word breaks on the device), `rowStackFontScale 1.5` (at or above this text size a card with an `IconTile` stacks it above the text, and a plain `ListRow` moves its chevron under it; ask `useStackedRows()` in `src/ui`).

Table columns are sized by their longest word, not a flat minimum. `columnMinWidths` in `table.tsx` estimates each word from letter width classes (narrow `0.3`, regular `0.56`, capitals `0.7`, round capitals `0.78`, `m w` `0.86`, `M W` `0.98` em, calibrated against SF Pro semibold and rounded up), adds cell padding and the hairline, and never goes below `minColumn × fontScale`. The estimate leans wide on purpose: when unsure, a table scrolls instead of breaking a word. Pass `plain` when the cells are not plain strings.

### Type scale

System font only: no style names a font family. Points before Dynamic Type (the iPhone text size setting).

| Token | Weight | Size / line height | Use | Max scale |
|---|---|---|---|---|
| `largeTitle` | bold | 34 / 41 | Screen title (`Heading` level 1) | 1.5 |
| `title` | bold | 22 / 28 | Section title (level 2) | 1.5 |
| `headline` | semibold | 17 / 22 | Card title (level 3), answer name, header title | 1.5 |
| `body` | regular | 17 / 24 | Lesson text, list items, mistake sentences | full |
| `strong` | semibold | 17 / 24 | Bold spans, buttons, section numbers (capped at 1.5) | full |
| `example` | medium | 17 / 24 | English example line | full |
| `callout` | regular | 16 / 21 | Table cells, formula chips | full |
| `subhead` | regular | 15 / 20 | Polish lines, card subtitles and summaries, mistake note | full |
| `caption` | regular | 13 / 18 | Table caption, notes, count lines, eyebrow, level chips | full |

## Shared parts (`src/ui`)

One file each, named exports.

| Part | What it is |
|---|---|
| `Screen` | Safe area root on `page`, `lg` side padding, `xl` bottom padding, scrolls by default. A scrolling page adds no bottom safe area, because iOS insets it for the tab bar, which the content scrolls behind. Under a native header pass `edges={UNDER_HEADER_EDGES}`. `onScroll` and `scrollEventThrottle` (default 16) go straight to the `ScrollView`, and so do `onScrollEndDrag`, `onMomentumScrollEnd`, `onContentSizeChange`, `keyboardDismissMode`, `keyboardShouldPersistTaps` and `automaticallyAdjustKeyboardInsets` |
| `Heading` | Levels 1 to 3, `role="heading"`, capped at 1.5 times. Optional `tone` (a text colour key) and `accessibilityLabel`. `look="eyebrow"` draws it as small orange capitals above a card title, scaling fully; VoiceOver still gets the words as written. `look="title"` draws any level in `title` |
| `AppText` | `body`, `strong`, `headline`, `example` and `callout` in `ink`; `muted` (body size), `subhead` and `caption` in `inkMuted`. `tone` picks another text colour key. `headline` is for a title that is not a heading (an answer name) and is capped like one |
| `Card` | `card` fill, radius `lg`, the card shadow, padding `lg`, inner gap `md`. `variant="accent"` fills `accentSoft`. `fill` grows the card to its parent, so cards side by side match heights. `flush` drops the padding and gap, for rows whose dividers reach the edges. `pill` is a low round card in one row, for the streak |
| `ProgressRing` | A ring that fills from the top, with short text in the middle and a Polish `label`. Grows up to 2 times |
| `ProgressBar` | A flat bar, `accentStroke` on `accentTrack`. Decorative: say the numbers in text |
| `PressableScale` | A `Pressable` that shrinks to 0.96 while pressed. Everything you press uses it, except links inside a sentence. With Reduce Motion it fades to 0.6 instead |
| `Appear` | A block that slides in once when its page opens. See *Motion* |
| `OpeningMotion`, `ReactionMotion`, `LoopingMotion` | Play one named move from `src/ui/motion.ts`: when the page opens, after something you did, or again and again |
| `TipCard` | An `accent` `Card` with a `lightbulb.fill` read as `Wskazówka`. Not grouped, so VoiceOver reaches each link in it |
| `SectionNumber` | The number before a section title: `strong` in `accentText`, capped at 1.5 times, no circle |
| `Chip` | A pill with no outline. `surface="page"` fills it with `card`, `surface="card"` with `fill`, so it always differs from what is behind it. `size` is `callout` or `caption`. The corner radius is half of one line, so a chip that wraps at large text keeps its text inside |
| `Table` | Rounded container on `card`, header row on `fill`, hairlines between rows and columns, no outer border. The caption sits below. When the columns need more than the space, it scrolls sideways and shows `Przesuń w bok, aby zobaczyć więcej →` under the caption |
| `IconTile` | An SF Symbol on a rounded square: `accent` is `onAccent` on `accent`, `muted` is `inkMuted` on `fill`. Always decorative |
| `IconRow` | The inside of a card with an `IconTile`: tile, text, then an optional `trailing` part such as a chevron. At `rowStackFontScale` and above the tile and `trailing` move above the text |
| `ListCard` | The grouped list: a flush `Card` around `ListRow`s, with a hairline between them |
| `ListRow` | One pressable row, `role="link"`, at least `minTouch` tall. The title is `body` and not a heading, so it scales fully; extra `lines` are `caption`. Optional `icon` (an `IconTile` through `IconRow`), `muted` (grey title and tile), `learned` (the green check), and always a chevron. At `rowStackFontScale` and above a row with no icon moves the check and chevron under the text, so a long word gets the whole width. The caller gives the whole `accessibilityLabel`, learned state included |
| `LearnedMark` | The green check of a learned lesson, on `ListRow` and `TopicCard`. Decorative: the row or card says `nauczone` in its label |
| `Icon` | An SF Symbol (`expo-symbols`), tinted from the theme, decorative unless given a Polish `label` |
| `TextLink` | A standalone underlined `accentText` link, at least `minTouch` tall. The `role="link"` sits on a pressable view, because iOS reads a lone `Text` with that role as static text. Links inside a paragraph stay nested `Text` (see Inline markup) |

## Motion

Every move lives in `src/ui/motion.ts`, and a screen only names one. No screen writes its own animation.

- The normal style of a part is its finished look. A move that starts away from it, such as a fade in, also names that look as its end and holds it (`both`). Without that, a slow launch can leave the part hidden.
- `Appear` goes around a whole block that sits directly on the page: a title block, a card, a list, a section. Never around a row or a tile. It fades in and rises 22 points in 0.6 s, 0.05 s after the one before. Only the first 6 items of a page move.
- An entrance plays once, when you first see the page. It does not repeat when you come back to a tab, scroll or type, and a block added later is simply there. `PageMotionProvider` in the tab stack's `_layout.tsx` tells every page when that is.
- Endless moves run only on `Start`, while you see it. Beside text you read they stop within 5 seconds.
- With Reduce Motion on, nothing moves and everything is visible at once, also when you turn it on while the app runs.

## Lesson views (`src/features/lessons/views`)

Exported from the lessons door: `BlockView`, `SectionView`, `InlineText`, `plainText`, `TopicCard`, `TenseTimeline`.

| Block | Look |
|---|---|
| `text` | `InlineText` in `body` |
| `table` | `Table`; header in `callout` semibold, cells in `callout`, caption below in `caption` |
| `examples` | One flush `Card`, one row per example split by a hairline: English in `example`, Polish in `subhead`, the note in `caption`. No dots |
| `tip` | `TipCard` with the text in `body` |
| `formula` | Optional label in `caption`, parts as `Chip`s joined by an `inkMuted` `+` or `=`, wrapping; read as `Wzór, <label>: a plus b` |
| `mistake` | `Card` with `xmark.circle.fill` and `Błędnie` over the wrong sentence, `checkmark.circle.fill` and `Poprawnie` over the right one, both sentences in `body` with no strike line, the note in `subhead` under a hairline. Each row is two VoiceOver elements: the Polish label, then the English sentence in an English voice; the icons are hidden (spec 0004) |
| `list` | Small `inkMuted` dot plus `InlineText` in `body` |

English voice: `InlineText` takes `language="en"`, which sets `accessibilityLanguage="en-US"` on the whole paragraph (links inside included). Only `Example.en`, `Mistake.wrong` and `Mistake.right` use it; tables and formulas stay Polish.

Inline markup: `**bold**` is semibold `ink` (in muted text too), `==highlight==` is semibold `accentText` with no background, `[[topic]]` links are underlined `accentText` (or `inkMuted` when the lesson is not written yet), have `role="link"` and call `onOpenTopic(id)` when given. The underline is what tells a link from a highlight. Every accessibility label built from lesson text goes through `plainText()`.

Numbered section: `SectionView` with `number` puts a `SectionNumber` (hidden from VoiceOver) on the baseline of the level 2 heading (`sm` gap, the title wraps), and the heading reads as `<number>. <title>`. Numbers come from the section's position.

`TenseTimeline` (spec 0012): one small drawing per tense. A wave is an action in progress, a dot one event, a dashed line joins a past event to its result, and a small tick with `teraz` above it is now. The English labels are normal text below, so they grow and wrap, and the bold one belongs to the moving dot. The drawing is hidden from VoiceOver; the card around it says the timeline's Polish `spoken` line.

`TopicCard`: a `PressableScale` around a `Card` (`accent` or `plain`), with a level 3 heading, the subtitle in `subhead`, an optional `summary` in `subhead`, and a `chevron.right` in `inkMuted`. One element, `role="link"`, labelled `<title>, <subtitle>`. An id not in the catalog renders nothing.

- Not written: the title turns `inkMuted` and a `caption` line says `Lekcja jeszcze niegotowa` (also in the label).
- `learned`: a `LearnedMark` (a `check` size `checkmark.circle.fill` in `success`) at the end of the title row, and `, nauczone` at the end of the label. The word is not drawn.
- `showLevel` (spec 0009, only the category page): a `Chip` with the bare level under the subtitle, and the label `<title>, <subtitle>, poziom <level>, lekcja jeszcze niegotowa, <summary>`, leaving out parts that do not apply.
- `layout="tile"` (spec 0005): no chevron, and it fills its cell's height, for grids where two tiles share a row.

## Screens

Start (`/`, spec 0012): no native header. From top to bottom, `lg` apart:

- The header: the logo (hidden from VoiceOver), `Cześć!` as the level 1 heading in `title` with a line under it in `subhead`, and the streak in a `pill` card with a grey or orange flame. At `rowStackFontScale` and above the greeting moves under the other two.
- The lesson card: an `accent` `Card` with the eyebrow `Zacznij tutaj`, `Kontynuuj` or `Następna lekcja`, the title and subtitle beside a round `accent` arrow, the timeline of a tense, and a `ProgressBar` with `3 z 8` once you have read a section. VoiceOver gets the eyebrow, then one link that says it all. A tap anywhere opens the lesson. With every lesson learned, `Wszystkie lekcje nauczone!` in `body`, centred, replaces it.
- The goal card: `ProgressRing` with `8/15`, beside the goal in `headline` and what is left in `subhead`. Stacked at large text.
- The quick questions, only when a learned lesson has some: a `Card` with an eyebrow, three sentences in `strong` with an underlined gap, and the options as buttons on `fill` with radius `md`. Buttons share a line when they fit, and go under each other at `rowStackFontScale` and above. A right answer turns `successSoft`, a wrong one `errorSoft`, both with a mark on the corner. One line in `subhead` below says how you are doing.

Tense map (`/tenses`): no native header. `Mapa czasów` as `largeTitle`, the count line in `caption`, the intro as plain `InlineText` on the page with a `Jak to działa?` `TextLink` below, then three time frame blocks. Each is a row of a decorative icon in `accentText` (present `smallcircle.filled.circle`, past `arrow.left.circle`, future `arrow.right.circle`) and a level 3 heading, then its four tenses as plain tiles in two rows of two. At `gridMaxFontScale` and above each tile gets its own row. Last comes the guide card (`Card` with an `IconRow`), which opens the tense picker.

Topics (`/topics`): no native header. `Tematy` as `largeTitle`, then one `ListCard` with a row per non tense category: icon tile, name and count line. No summary and no level, those are on the category page. With no written lesson the row is `muted` and the line reads `Lekcje jeszcze niegotowe`; it still opens. Labelled `<title>, <count line>`. Icons live in `CATEGORY_ICONS`, so a new category fails `pnpm typecheck` until it has one.

Search (`/search`): the native header with the title `Szukaj`, and the system search field (placeholder `Szukaj lekcji`, text in `ink`, cursor in `accentText`). The header stays solid and stays visible while you type, so the list always starts below it. With nothing typed: every lesson as a one line row, in one `ListCard` per category under a level 3 heading. With results: one `ListCard` and no headings, each row with `<category> · <level>` (only the category for a tense) and, when a hidden keyword matched, `pasuje: <word>`. With none: `Brak wyników dla „<text>”.` in `body` and a `Przeglądaj tematy` `TextLink`. Rows are labelled `<title>, <category>, poziom <level>, pasuje: <word>, nauczone`, leaving out what does not apply.

Category page (`/category/[id]`): under the native header, whose title stays empty. Title, summary in `body`, count line in `caption`, then one plain `TopicCard` per topic with its level and summary. An unknown id shows `Nie znaleziono kategorii`.

Lesson page (`/lesson/[id]`): title, Polish name in `subhead`, a wrapping row of chips (`Poziom A1`, no chip on tenses; `Wersja robocza` while draft), the summary in a plain `Card`, the timeline in a `Card` (tenses only), the numbered sections, the learned button, then `Zobacz też` with plain `TopicCard`s. The header title stays empty until the top scrolls under the header. A not written topic shows the top, the summary and `Ta lekcja jeszcze nie powstała.` in `muted`; an unknown id shows `Nie znaleziono lekcji` and a `Wróć do strony głównej` link (`NotFoundPage`, shared with the category page).

Learned button (spec 0006): at least `minTouch` tall, radius `md`, text in `strong`. Not learned: `accent` fill, `circle` and text in `onAccent`. Learned: `successSoft` fill, `checkmark.circle.fill` in `success`, text in `ink`.

Tense picker (`/choose-tense`, spec 0007): the intro with its link, then two questions as level 2 headings over radio cards. An open answer is a plain `Card`; the chosen one is `accent` with a `checkmark.circle.fill` in `accentText`. The result is an `accent` `TopicCard` with its summary, and one `examples` block under it.

## Key invariants

- Every colour, size, weight and spacing value comes from `src/ui/theme.ts`. Jest scans fail on a hex colour, a font family, a shadow outside `Card`, a border other than the hairline, or a font size or weight set outside the type scale.
- `accent` is a fill only, never text. Orange text uses `accentText`.
- Meaning never comes from colour alone: mistakes carry an icon and a label, links are underlined, a chosen answer has a check.
- `src/ui` imports nothing from `src/features`. Lesson knowledge (markup, catalog) stays in `src/features/lessons/views`.
- The theme follows the iPhone setting only. There is no in app switch and nothing is saved.
- No network and no bundled font. SF Pro and SF Symbols are built into iOS.

## Tab bar

`src/app/_layout.tsx` draws the native tab bar: `Start` (`house`), `Czasy` (`arrow.left.and.right.circle`, the past and future arrows of the tense map in one), `Tematy` (`square.grid.2x2`) and `Szukaj` (the system search tab, set apart at the end). It is on every page, lessons included, and shrinks as you scroll down (iOS 26 and later). The selected tab is `accentText`, the others are set to `inkMuted`. On iOS 26 and later the system draws the others in its own glass colour instead (near black in light, near white in dark), and that is accepted. Its look is Apple's: don't draw a custom bar.

## Navigation header

`src/app/(start,tenses,topics,search)/_layout.tsx` is the one stack every tab uses. It gives the native header the `page` background, no shadow line, a `headline` title in `ink` and a back button labelled `Wstecz`. It also sets `headerTintColor` to `accentText`. If iOS shows its own back label instead, accept it and note it here. A lesson or category link that starts the app opens in `Start` (`src/app/+native-intent.ts`).

**Known iOS limit (iOS 26 and later):** the back button sits in a Liquid Glass capsule, and iOS draws its chevron and label in the system vibrant colour (near black in light mode, near white in dark mode). It ignores the tint. The tint does reach the navigation bar (checked in the running app on iOS 27.2), but the glass button doesn't use it. We keep the native look on purpose. Don't opt out of glass or draw a custom back button just to make it orange. Spec 0010 AC-6 records this.

## App icon and splash

The icon is still the orange speech bubble with a dark outline and a hand drawn `G`, the one drawn piece left from the first design (a calmer icon is on the deferred list). It is SVG paths made for this app (`assets/expo.icon/Assets/grammy-bubble.svg`). `assets/images/icon.png` is the 1024 px fallback. The splash and the start page show the bubble on the `page` colour in light and dark; `app.json` repeats those two values, and Jest checks they match the theme.

To redraw: edit the SVG, then render the PNGs with `pnpm dlx @resvg/resvg-js-cli --fit-width 1024 <in>.svg <out>.png` (not `qlmanage`, which paints a white background), and rebuild the app.

## Adding a new part

1. Check the parts above first; most screens only assemble them.
2. Add one `kebab-case` file in `src/ui` with a named export. Take every value from the theme through `createThemedStyles`.
3. If it draws a new colour pair, add it to `CONTRAST_PAIRS`; if it uses a new text colour, add it to `TEXT_COLOR_KEYS`. If it is orange, check it against *The orange rule*.
4. Give interactive and heading elements a `role` and a Polish label, and let text scale (cap only titles and graphics).
5. Add a screen test in `__tests__/` for light and dark, and add the part to this file.
