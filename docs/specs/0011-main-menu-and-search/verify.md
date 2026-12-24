# Verify: Main menu and search · spec 0011 · updated 2026-12-24
_Steps derived from spec 0011 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

Install a fresh build first (`pnpm expo prebuild -p ios`, then the Release install), because the app language is a native change.

## UI / manual

Tabs:

- [ ] Launch the app → `Start` is open, with four tabs: `Start`, `Czasy`, `Tematy`, and `Szukaj` set apart        → AC-1, AC-2
- [ ] Scroll a long lesson down → the bar is there and shrinks; the last row scrolls clear of it, with no extra empty band        → AC-1, AC-7
- [ ] Open a lesson in `Czasy`, scroll, visit `Tematy`, come back → same lesson, same place; Back returns to the map; tapping the open tab goes to its first page        → AC-2
- [ ] `Start` → title, start card, intro with `Jak to działa?`, picker card, nothing else; the picker opens inside `Start`        → AC-3
- [ ] Mark a lesson as learned → the check and the counts on `Czasy`, `Tematy` and `Szukaj` all follow        → AC-3, AC-4, AC-5, AC-9
- [ ] `Czasy` → `Mapa czasów`, the count line and three time frames of tiles        → AC-4
- [ ] `Tematy` → 15 rows in one card, each with icon, name, count and chevron; a row opens its category page        → AC-5
- [ ] Look at the bar in light and dark → the selected tab is orange, the others are not        → AC-6
- [ ] With `Tematy` open, open `grammy:///lesson/nope` and tap `Wróć do strony głównej` → the first page of `Start`; `Tematy` no longer holds the not found page. Repeat with the picker open in `Start`        → AC-8
- [ ] Close the app fully, open `grammy:///lesson/articles` → it opens in `Start`, and Back shows the start page        → AC-8
- [ ] With the app open on `Czasy`, open the same link → it opens in `Czasy`        → AC-8

Search:

- [ ] Open `Szukaj` → cursor in the field, keyboard up, all lessons under category titles; scrolling hides the keyboard; the last row clears the field        → AC-9
- [ ] With the keyboard up, tap a row once → the lesson opens        → AC-9
- [ ] Type `past perfect`, `a`, `przedimki`, `bought` → first result is Past Perfect, `a, an, the`, `a, an, the`, Irregular Verbs        → AC-10, AC-12
- [ ] Type `went` → a row shows its category, level and `pasuje: went`        → AC-10, AC-13
- [ ] Type two words in either order → the same lessons        → AC-11
- [ ] Type `xyz` with a category open in `Tematy` → `Brak wyników dla „xyz”.`; the link opens the first page of `Tematy`        → AC-14
- [ ] Type a word, open a lesson, go Back, then visit another tab and return → the text and results stay; cancel clears both; a full restart starts empty        → AC-15
- [ ] Read `src/features/lessons/content/keywords.ts` → the words for all 79 lessons are right        → AC-16

On your iPhone:

- [ ] VoiceOver on `Tematy` and `Szukaj` → each row is one link read as the spec says; half a second after typing you hear `Wyniki: <n>` or `Brak wyników`        → AC-17
- [ ] Light, dark, largest text and Bold Text on every page → nothing clips, overlaps or scrolls sideways        → AC-18
- [ ] Set the iPhone to another language → the search tab, clear and cancel still use Polish        → AC-19
- [ ] Turn on airplane mode → everything still works        → AC-20

## Commands

- [ ] `pnpm test` → all pass        → AC-2 to AC-6, AC-8 to AC-17
- [ ] `pnpm typecheck && pnpm lint` → no errors        → AC-16
- [ ] `git diff main --stat -- src/features/lessons/content src/features/progress package.json pnpm-lock.yaml` → only the new `keywords.ts`        → AC-20

## Acceptance-criteria coverage

- AC-1 to AC-8: tabs · AC-9 to AC-16: search · AC-17 to AC-19: iPhone · AC-20: airplane mode, commands
