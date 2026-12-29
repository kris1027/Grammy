# 0010. Readable redesign: a calm native iPhone look with one orange accent

**Date**: 2026-12-22
**Status**: Accepted
**Amended**: 2026-12-25 by [0012](../0012-daily-learning-start-page/index.md): cards have radius 20 and, in light mode, one soft shadow (AC-5 and *Key invariants*), and orange has a few more uses
**Supersedes**: [0003](../0003-design-system-ui-foundation/index.md)

## Summary

Grammy is hard to read today. The reason is not one colour: every element has a thick dark outline and a shadow, headings are hand written, orange is everywhere, and lessons read as dense blocks. This spec replaces the sketch look of spec 0003 with a calm look that follows Apple's own apps: a light grey page with white cards, a black page with dark grey cards at night, the iPhone's own font everywhere, and orange only on things you can press or that carry meaning. All text reaches a 7:1 contrast ratio (how strongly text stands out from its background), and lesson text itself does not change.

## Requirements

**User stories**:
- As the learner, I want lessons that are calm and easy to read, so that I can focus on the grammar instead of the decoration.
- As the learner, I want light and dark mode to both be comfortable for long reading, following my iPhone setting.
- As the learner, I want important things (links, my current lesson, the right and wrong sentence) to stand out, and nothing else to compete with them.
- As the builder of later features, I want shared parts whose names and looks match each other, so that a new screen only assembles them.

**Acceptance criteria**:
- **AC-1**: `src/ui/theme.ts` exports `themes.light` and `themes.dark` with exactly these colour keys and values (see *Feature design*, Colour tokens): `page`, `card`, `fill`, `divider`, `ink`, `inkMuted`, `accent`, `onAccent`, `accentText`, `accentSoft`, `successSoft`, `error`, `success`. The keys `paper`, `surface`, `outline` and `shadow`, the `border.width` of 2, and `shadowOffset` no longer exist. The existing Jest scan still finds no hex colour literal in `src/` outside `theme.ts`.
- **AC-2**: `CONTRAST_PAIRS` has three kinds, checked by Jest in both schemes: `text` at least 7:1, `status` at least 4.5:1 (only the `error` and `success` labels `Błędnie` and `Poprawnie`), and `graphic` at least 4.5:1 (icons, checkmarks, chevrons, the icon on a tile). The word `Nauczone` is no longer drawn in green (see AC-15), so `status` covers only the two mistake labels. Every key in `TEXT_COLOR_KEYS` has at least one `text` or `status` pair, and every pair the screens draw is listed (table in *Feature design*).
- **AC-3**: Patrick Hand is gone: `assets/fonts/PatrickHand-Regular.ttf`, `assets/fonts/OFL.txt` and `src/ui/fonts.ts` are deleted, the `expo-font` plugin entry leaves `app.json`, and a Jest scan finds no `fontFamily` in `src/`. Every text uses the system font (SF Pro), so the iPhone's Bold Text setting and Polish letters work with no extra code.
- **AC-4**: The type scale is the one in *Feature design*, Type scale. Body text, tables, examples and captions scale fully with Dynamic Type (the iPhone text size setting); `largeTitle` and `title` stop growing at 1.5 times; icons, tiles and checkmarks at 2 times. At the largest accessibility text size no screen clips or overlaps text or scrolls sideways; only a table that cannot fit scrolls sideways and shows its existing hint. The column width rule of spec 0003 (no word broken in the middle) still holds, with letter widths measured again for the new table font if needed.
- **AC-5** (amended by spec 0012: `Card` has radius 20 and the one soft shadow): `src/ui` exports these shared parts, each themed for light and dark, with no outline and no shadow anywhere: `Screen` (on `page`), `Heading` (levels 1 to 3 in the system font, bold for levels 1 and 2 and semibold for level 3, `role="heading"`), `AppText` (variants `body` and `callout` and `strong` in `ink`; `muted` (body size), `subhead` and `caption` in `inkMuted`; `tone` still overrides), `Card` (radius 14, padding 16, inner gap 12, variants `plain` on `card` and `accent` on `accentSoft`), `TipCard`, `SectionNumber`, `Chip` (a pill with no outline; prop `surface`: `'page'` draws it on `card`, `'card'` draws it on `fill`, so it always differs from what is behind it; prop `size`: `'callout'` or `'caption'`), `Table`, `IconTile` (an SF Symbol on a rounded square, radius 8, size 28: variant `accent` is `onAccent` on `accent`, variant `muted` is `inkMuted` on `fill` for a category with no written lesson), `Icon` and `TextLink`. Chevrons (`chevron.right`) are `inkMuted` everywhere. The names `SketchCard`, `SketchTable`, `SpeechBubble` and `NumberBadge` appear nowhere in `src/` or `__tests__/`.
- **AC-6**: The navigation header uses the system font (`headline`) in `ink`, the `page` colour behind it, no shadow, and `headerTintColor` set to `accentText` (iOS 26 may draw the glass back button in its own colour; that is accepted and noted in `docs/design.md`). The React Navigation theme maps `primary` to `accentText`, `background` and `card` to `page`, `text` to `ink`, `border` to `divider` and `notification` to `accent`. The title shows in the header only after you scroll past the screen title, as today. The splash background is `#F2F2F7` in light and `#000000` in dark, with the same icon images.
- **AC-7**: A lesson section heading is the `SectionNumber` (the number in `accentText`, `strong` weight, capped at 1.5 times) followed by the section title in `title` (bold, 22 points), with no filled circle. Screen readers read it the same way as before (spec 0004).
- **AC-8**: In `InlineText`, `**bold**` is semibold `ink`, `==highlight==` is semibold `accentText` with no background, and `[[topic]]` links are `accentText`, underlined, with `role="link"`. A link to a topic with no written lesson is `inkMuted`, underlined and still pressable.
- **AC-9**: An `examples` block is one `Card` with one row per example, rows split by a hairline in `divider`, no bullet dots. Each row shows the English line in `body` at medium weight in `ink` (English voice, as today), the Polish line in `subhead` `inkMuted`, and the note (if any) in `caption` `inkMuted`, not italic.
- **AC-10**: A `list` block shows `body` text with small `inkMuted` dots, not orange.
- **AC-11**: A `table` block sits in a rounded container (radius 14) on `card`, the header row on `fill` in semibold, hairline `divider` lines between rows and between columns, and no outer border. Under the table come its caption (`caption` `inkMuted`), then the sideways scroll hint when the table scrolls. The column width maths uses the hairline instead of `border.thin` and adds no outer border width (`border` becomes `{ hairline: StyleSheet.hairlineWidth }`).
- **AC-12**: A `tip` block is a `TipCard`: `accentSoft` fill, radius 14, a `lightbulb.fill` icon in `accentText` read as `Wskazówka`, the text in `ink`; no tail, stripe or outline. Every topic link in a tip stays reachable by VoiceOver on its own.
- **AC-13**: A `formula` block shows its parts as `Chip`s (`surface="page"`, `size="callout"`), with the `+` and `=` signs in `inkMuted`. Its label and screen reader text are unchanged.
- **AC-14**: A `mistake` block is a `Card`: an `xmark.circle.fill` icon and the label `Błędnie` in `error`, the wrong sentence in `body` `ink` with no strike line; a `checkmark.circle.fill` icon and the label `Poprawnie` in `success`, the right sentence in `body` `ink`; the note (if any) under a hairline `divider` in `subhead` `inkMuted`. Screen readers read it as today (spec 0004, AC-9).
- **AC-15**: Home shows, in order: the `largeTitle` screen title; the start card (`Zacznij tutaj`, `Kontynuuj` or `Następna lekcja`, chosen as today) as a `Card` `accent` holding: the eyebrow (still a level 2 heading for VoiceOver, drawn as `caption` semibold `accentText` with `textTransform: 'uppercase'`, so its text and spoken label are unchanged), the lesson title in `headline`, the Polish name in `subhead`, the learned check when learned, and a chevron, with no summary line; the intro as plain `InlineText` `body` on the page (no card, no map icon), now exactly `Angielski ma **12 czasów**. Każdy mówi, **kiedy** coś się dzieje i **jak** na to patrzysz.`, followed on its own line by a `TextLink` `Jak to działa?` that opens `choosing-a-tense`; the guide card as a `Card` with an `IconTile` (`signpost.right`), its title in `headline` and its line in `subhead`; the tense map; and `Inne tematy`. Tense tiles are plain `Card`s in the same 2×2 blocks (one per row at or above `gridMaxFontScale`), and a learned tile shows a small `checkmark.circle.fill` in `success` (size 18) in its top right corner. The word `Nauczone` is no longer drawn anywhere (the `LEARNED_CAPTION` text goes); the VoiceOver label still ends in `, nauczone` as today.
- **AC-16**: Category cards (on home) and the topic cards on a category page are `Card`s with an `IconTile` (category cards only; `muted` when the category has no written lesson), the title in `headline` (`inkMuted` when not written, as today), the summary in `subhead`, the count line or `not written` caption in `caption`, and a chevron. The level label (`A1` to `C1`, or a range on category cards) is a `Chip` (`surface="card"`, `size="caption"`). Learned topics show the same check as the tense tiles, at the end of the title row. At or above a font scale of `rowStackFontScale` (1.5) a card row stacks its `IconTile` above the text, so long Polish titles never break inside a word.
- **AC-17**: In the tense picker, an answer you have not chosen is a plain `Card`; the chosen answer is a `Card` on `accentSoft` with a `checkmark.circle.fill` in `accentText` on the right. The radio role and checked state are unchanged. Answer names use `headline` (replacing `typeScale.heading`), the aspect name `caption`, the line `body`, the English example `body` weight 500, the Polish line `subhead`. The result card is a `Card` `accent`; the example under it stays where it is today, drawn with the new parts.
- **AC-18**: The learned button at the end of a lesson is at least 44 points tall with radius 14. Not learned: `accent` fill, the `circle` icon and the text in `onAccent`, text `strong`. Learned: `successSoft` fill, a `checkmark.circle.fill` in `success` and the text in `ink`. Its wording, pressing behaviour and saved progress are unchanged.
- **AC-19**: Orange (`accent`, `accentSoft`, `accentText`) appears only on: links and highlights, section numbers, the start card, the picker's chosen answer and result card, `IconTile`, the tip card and its icon, the learned button (not learned), the header back button and the time frame icons on the tense map. Nothing else (dots, stripes, separators, chip outlines) is orange. `docs/design.md` lists this rule.
- **AC-20**: `docs/design.md` is rewritten for this system (character, tokens, type scale, shared parts, block look, the orange rule, the contrast rule) (spec 0003's status already reads `Superseded by 0010`, set when this spec was written).
- **AC-21**: No lesson content changes: `git diff main --stat -- src/features/lessons/content/` is empty at `/check verify` (only home copy in `src/features/home/home-copy.ts` changes). On the iPhone, every screen (home, a lesson with every block type, a category page, the picker, a not found page) is checked in light, dark, the largest text size, Bold Text on and VoiceOver, and you check the new home intro wording, and that links (underlined) and highlights (not underlined) are easy to tell apart.
- **AC-22**: The lesson page top shows the title (`largeTitle`), the Polish name (`subhead`), the `Poziom` and draft chips (`surface="page"`, `size="caption"`), and the summary in a plain `Card` in `body` `ink` (no longer an orange card). `Zobacz też` is a level 2 heading followed by plain topic cards. The not found and not written pages use the same parts (`largeTitle`, `muted` text).
- **AC-23**: Every remaining text uses the style in *Feature design*, Text style map, and spacing follows *Feature design*, Spacing. No screen sets its own font size or weight.

## Decision

**Chosen option**: Option 2: Calm native restyle with fixed, tested colour tokens.

Restyle the existing shared parts and lesson views in place to an Apple style look (grey page and white cards, black page and dark grey cards, system font, no outlines or shadows, one orange accent used only for meaning), keep our own hex tokens so Jest proves every text pair reaches 7:1, remove Patrick Hand, and rename the sketch parts to plain names.

**Implementation skills**: `expo-native-ui` (`expo/skills`, `.claude/skills/expo-native-ui/`) · `expo-router` (`expo/skills`, `.claude/skills/expo-router/`) · `react-native-testing` (`callstack/react-native-testing-library`, `.claude/skills/react-native-testing/`)

## Rationale

Reasoning and options: see [rationale.md](rationale.md).

## Feature design

There is no data model, API or stored value in this feature. Saved progress (spec 0006) is untouched.

### Colour tokens

Same keys in both schemes. `divider` is decorative and has no contrast check.

| Key | Use | Light | Dark |
|---|---|---|---|
| `page` | Screen background, header | `#F2F2F7` | `#000000` |
| `card` | Cards, tables, examples, chips on the page | `#FFFFFF` | `#1C1C1E` |
| `fill` | Table header row, chips inside a card | `#F2F2F7` | `#2C2C2E` |
| `divider` | Hairlines between rows | `#E3E3E8` | `#38383A` |
| `ink` | Main text | `#1C1C1E` | `#F2F2F7` |
| `inkMuted` | Polish lines, subtitles, captions, notes, list dots | `#4A4A50` | `#B8B8BE` |
| `accent` | Orange fill: icon tiles, learned button | `#F5A524` | `#F0A83A` |
| `onAccent` | Text and icons on `accent` | `#1C1C1E` | `#000000` |
| `accentText` | Links, highlights, section numbers, eyebrows, back button | `#7A3000` | `#FFB25C` |
| `accentSoft` | Start card, tip card, picker choice and result | `#FFEBD2` | `#35250F` |
| `successSoft` | Learned button, learned state | `#E2F2E5` | `#12301A` |
| `error` | Mistake: wrong icon and label | `#C62828` | `#FF8A80` |
| `success` | Mistake: right icon and label, learned checks | `#1E7B34` | `#7BD88F` |

### Contrast pairs

Measured while writing this spec (lowest value of the two schemes). Jest enforces the minimum. The orange fill itself against white is about 2:1, so tile and button edges are soft; that is accepted because their contents pass and the shapes are not the only signal.

| Kind (min) | Foreground on background | Lowest ratio |
|---|---|---|
| `text` (7:1) | `ink` on `page`, `card`, `fill`, `accentSoft`, `successSoft` | 12.5 |
| `text` (7:1) | `inkMuted` on `page`, `card`, `fill`, `accentSoft`, `successSoft` | 7.06 |
| `text` (7:1) | `accentText` on `page`, `card`, `fill`, `accentSoft` | 7.81 |
| `text` (7:1) | `onAccent` on `accent` | 8.34 |
| `status` (4.5:1) | `error`, `success` on `card` | 5.33 |
| `graphic` (4.5:1) | `success` on `card`, `accentSoft`, `successSoft`; `error` on `card`; `accentText` on `accentSoft`, `page`; `onAccent` on `accent`; `inkMuted` on `card`, `accentSoft`, `fill` (chevrons, muted tiles) | 4.59 |

### Type scale

System font only (no `fontFamily`). Points before Dynamic Type, close to Apple's default sizes, with a taller line for long reading.

| Token | Weight | Size / line height | Use | Max scale |
|---|---|---|---|---|
| `largeTitle` | bold | 34 / 41 | Screen title (`Heading` level 1) | 1.5 |
| `title` | bold | 22 / 28 | Section title (level 2), home section titles | 1.5 |
| `headline` | semibold | 17 / 22 | Card titles (level 3), answer names, header title | 1.5 |
| `body` | regular | 17 / 24 | Lesson text, list items, mistake sentences | full |
| `strong` | semibold | 17 / 24 | Bold spans, buttons, section numbers (capped 1.5 in `SectionNumber`) | full |
| `callout` | regular | 16 / 21 | Table cells, chips | full |
| `subhead` | regular | 15 / 20 | Polish lines, card summaries, mistake note | full |
| `caption` | regular | 13 / 18 | Table caption, notes, eyebrow (caps), level chips | full |

The English example line is `body` at weight 500. All titles, card titles and section numbers stop at 1.5 times, so a card title never grows past a section title.

### Text style map

| Text | Style |
|---|---|
| Screen titles (home, lesson, category, not found) | `largeTitle` |
| Home section titles (`Mapa czasów`, `Inne tematy`), picker questions, `Zobacz też`, `Pasujący czas` | `title` |
| Time frame labels on the tense map | `headline`, with the time frame icon in `accentText` |
| Card titles, answer names, guide card title | `headline` |
| Lesson subtitle, card subtitles and summaries, Polish lines, guide card line, picker time hints | `subhead` |
| Category page summary, picker intro, home intro, lesson summary | `body` |
| Learned count lines (map, category page and card), level chips, `not written` caption, aspect names, table captions, scroll hint, example notes | `caption` |
| Table cells, formula chips | `callout` |

### Spacing

- Scale stays: `xs 4`, `sm 8`, `md 12`, `lg 16`, `xl 24`, `xxl 32`.
- Between lesson sections and home sections: `xxl`. Between blocks inside a section: `lg` (as today). Section heading to its first block: `md`. Screen title to the next item: `sm` (subtitle, chips) then `lg`.
- `Card`: padding `lg`, inner gap `md`. Example rows: padding `md` top and bottom, `lg` left and right. Cards in a list: `md` apart. Tense tiles: `sm` gap.
- Page side padding `lg`, bottom `xl` (`Screen`, as today).

### Radius and sizes

- Radius: `sm 8` (icon tile), `md 14` (cards, tables, buttons), `pill 999` (chips, capped at half of a one line chip so a chip that wraps at large text does not cut its text).
- Hairline: `StyleSheet.hairlineWidth` in `divider`. No other borders.
- Sizes: `iconTile 28`, `icon 20`, `check 18`, `dot 6`, `minColumn 64`, `maxTitleScale 1.5`, `maxGraphicScale 2`, `minTouch 44`, `gridMaxFontScale 1.2`, `rowStackFontScale 1.5`. Gone: `badge`, `stripe`, `tail`, `tailInset`.

### Parts and renames

| Today | After | Change |
|---|---|---|
| `SketchCard` | `Card` | No outline, no shadow, radius 14 |
| `SketchTable` | `Table` | Rounded container, `fill` header, hairline rows |
| `SpeechBubble` | `TipCard` | `accentSoft` fill, icon, no tail or stripe |
| `NumberBadge` | `SectionNumber` | Plain `accentText` number, no circle |
| `Chip` | `Chip` | Pill on `fill` or `card`, no outline |
| (none) | `IconTile` | SF Symbol in `onAccent` on an `accent` rounded square |
| `BulletDot` | `BulletDot` | 6 point `inkMuted` dot |

File names follow: `card.tsx`, `table.tsx`, `tip-card.tsx`, `section-number.tsx`, `icon-tile.tsx`.

### Value sourcing

| Action | Value shown | Source |
|---|---|---|
| Home intro | The two sentences and `Jak to działa?` | `INTRO` (rewritten) and a new `INTRO_LINK` label in `src/features/home/home-copy.ts` |
| Home intro link | Target topic | the `choosing-a-tense` topic id in `content/catalog.ts` (spec 0007) |
| Start card | Eyebrow, title, Polish name | `startBlockFor` (spec 0006) and the catalog, unchanged |
| Learned checks | Learned or not | `useProgress` (spec 0006), unchanged |
| Every colour, size, weight | Token value | `src/ui/theme.ts` (this spec) |

### Key invariants

- No colour literal outside `theme.ts`, no `fontFamily` anywhere, no `borderWidth` other than the hairline, no `boxShadow` (amended by spec 0012: only in `theme.ts` and `card.tsx`).
- Every text colour pair a part can draw is in `CONTRAST_PAIRS`.
- Orange only where AC-19 allows it.
- Lesson content files are not edited.

### Security model

Not applicable: no data, no network, no permissions.

### Configuration required

None. `app.json` changes only the splash colours and drops the `expo-font` plugin entry.

### Critical test scenarios

- Contrast: every pair passes its kind's minimum in light and dark, and a `TEXT_COLOR_KEYS` entry with no pair fails, verifies **AC-2**.
- Token shape: both schemes have the same 13 keys and none of the old ones, verifies **AC-1**.
- Scans: no hex outside `theme.ts`, no `fontFamily`, no `boxShadow`, and no old part names in `src/` or `__tests__/` (the scan builds the names from pieces or skips its own file), verifies **AC-1**, **AC-3**, **AC-5**.
- Old assertions to replace, not delete blindly: the line through style on the wrong sentence, the highlight background, the italic note, the 600 weight English line, `number-badge` test IDs, the intro `getByLabelText` on home, the `expo-font` plugin and splash colour checks in `__tests__/app-config.test.ts`, the `LEARNED_CAPTION` text checks, and the orange on `paper` contrast checks, verifies **AC-1** to **AC-18**.
- Block views: each of the 7 block types renders with the new parts (examples as rows with no dots, mistake with no strike style, highlight with no background), verifies **AC-8** to **AC-14**.
- Home: the new intro text and its link open `choosing-a-tense`; a learned tile shows the check, verifies **AC-15**.
- Picker: the chosen answer has the checkmark and `checked` state, verifies **AC-17**.
- Learned button: both states render their fill and text and toggle as before, verifies **AC-18**.
- Content guard (a `/check verify` step, not Jest): `git diff main --stat -- src/features/lessons/content/` is empty, verifies **AC-21**.

## Build plan

Tracer Bullet: the first slice swaps the tokens under every screen at once, so the whole app runs end to end in the new colours from the start. Later slices thicken one part or screen at a time, each checked on the phone.

1. **Thin thread, new tokens everywhere.** Replace the colour keys and values in `theme.ts`, map every current usage to the new keys (outline and shadow simply removed), switch `CONTRAST_PAIRS` to the three kinds and the new minimums, update the token and contrast tests. Run on the simulator in light and dark. Satisfies **AC-1**, **AC-2**.
2. **System font.** New type scale and caps, `Heading` and the header title on the system font, the navigation theme mapping, remove Patrick Hand files, `fonts.ts` and the plugin (keep the `expo-font` package if `pnpm why expo-font` shows another package needs it), add the `fontFamily` scan, update the splash colours, check the table column widths. The splash and plugin changes need a fresh `pnpm expo prebuild` and a new install on the phone. Satisfies **AC-3**, **AC-4**, **AC-6**.
3. **Shared parts, renamed and restyled.** `Card`, `Table`, `TipCard`, `SectionNumber`, `Chip`, `IconTile`, `BulletDot`, plus the old name scan and the part tests. Satisfies **AC-5**.
4. **The lesson page.** The page top and summary, section headings, inline markup, examples as rows, lists, tables, tips, formulas and mistakes, `Zobacz też`, the not found and not written pages; read Present Perfect top to bottom on the phone. Satisfies **AC-7** to **AC-14**, **AC-22**, **AC-23**.
5. **Learned button.** Both states. Satisfies **AC-18**.
6. **Home.** Start card, the new intro and link, guide card, tense tiles with the learned check, `LEARNED_CAPTION` removed. Satisfies **AC-15**, **AC-23**.
7. **Category pages and the picker.** Including the row stacking at large text. Satisfies **AC-16**, **AC-17**, **AC-23**.
8. **Docs.** Rewrite `docs/design.md`, review every screen against the orange rule. Satisfies **AC-19**, **AC-20**.
9. **On the iPhone.** Light, dark, largest text, Bold Text, VoiceOver on every screen, the content guard, and your check of the home intro. Satisfies **AC-21**.

## Migration plan

**Strategy**: no data migration. One feature branch, merged once; slice 1 changes every screen's colours in one step, so `main` never holds half old, half new tokens.
**Phases**: the 9 build slices above, each a commit on the branch.
**Rollback**: revert the merge commit. Saved progress is not touched, so nothing on the phone needs undoing.
**Risks**: a missed usage of a removed token (caught by `pnpm typecheck`); table columns sized for the old font (caught by the column width tests and the phone check); orange creeping back in later work (the rule in `docs/design.md`).

## Consequences

**Positive**:
- Lessons read like Apple's own apps: calmer, with clear hierarchy and text that stands out at 7:1.
- Fewer custom pieces: no bundled font, no tail, stripe or shadow drawing code.
- Native accessibility settings (Bold Text, text size) work fully, since every text uses the system font.

**Negative / tradeoffs**:
- Grammy loses its hand drawn character; it looks more like a standard iOS app.
- Every screen and most tests change at once; the branch is large even though it is sliced.
- Fixed hex tokens do not follow the iPhone's Increase Contrast setting or the elevated dark background in sheets (Grammy has no sheets today).
- The app icon and splash keep the old speech bubble style, which is now the only hand drawn piece.

**Neutral**:
- Spec 0003 becomes history; specs 0004 to 0009 still describe behaviour, but their look notes now follow this spec.

## Follow-up

- [ ] Consider support for the iPhone's Increase Contrast setting (a third, higher contrast token set) if 7:1 ever feels too soft.
- [ ] Consider a refreshed app icon to match the calmer look.
- [ ] If the redesign makes lessons readable but long, revisit the deferred *Jump to section* idea from spec 0004.
