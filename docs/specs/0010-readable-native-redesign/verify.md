# Verify: Readable redesign · spec 0010 · updated 2026-12-22
_Steps derived from spec 0010 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

Install a fresh build first (`pnpm expo prebuild -p ios --clean`, then the Release install), because the splash and the font removal are native changes.

## UI / manual

Do the first group in light and again in dark.

- [ ] Launch the app → the splash is light grey (light) or black (dark) with the same icon, no flash of cream        → AC-6
- [ ] Home → title, orange start card with a small capital heading and no summary, two sentence intro on the page, guide card with an icon tile, tense map, `Inne tematy`; no outline or shadow anywhere        → AC-5, AC-15
- [ ] Tap `Jak to działa?` on home → the lesson `Jak wybrać czas?` opens (`choosing-a-tense`)        → AC-15
- [ ] Tap the start card on its heading, then on its title → both open the lesson        → AC-15
- [ ] Open Present Perfect and read to the end → plain orange section numbers, examples as rows with hairlines and no dots, grey list dots, table header fill and caption below, orange tip card, grey `+` in formulas, no strike line on the wrong sentence        → AC-7 to AC-14, AC-22
- [ ] Scroll a lesson → its title shows in the header only after the page title is gone        → AC-6
- [ ] Open a lesson with links and highlights (`choosing-a-tense`) → links are underlined, highlights are not, and you can tell them apart        → AC-8, AC-21
- [ ] Tap `Oznacz jako nauczone` → orange turns to soft green with `Nauczone`; home shows one more green check and a count one higher; tap again → both go back        → AC-15, AC-18
- [ ] Open a category → level chips differ from the card behind them, chevrons are grey        → AC-16
- [ ] Picker: choose `Przeszłość` and `W trakcie` → each chosen answer turns soft orange with a check, the result is Past Continuous with one example below        → AC-17
- [ ] Open `grammy:///lesson/nope` and `grammy:///category/nope` → large title, and a link back home        → AC-22
- [ ] Look for orange on every screen → only where `docs/design.md`, *The orange rule*, allows it        → AC-19

Then once each:

- [ ] Largest accessibility text size, every screen → nothing clips, overlaps or makes the page scroll sideways; a wide table scrolls and shows its hint; category cards stack the icon tile above the text        → AC-4, AC-16
- [ ] Bold Text on → all text gets heavier, Polish letters stay correct        → AC-3
- [ ] VoiceOver on home → `Zacznij tutaj` or `Kontynuuj` is read as a heading in normal words (not spelled out), then the card as a link, and a double tap opens it; learned tiles end in `nauczone`        → AC-15
- [ ] VoiceOver in a lesson → `1. Kiedy używamy` as one heading, the tip as `Wskazówka` then its text and links, a mistake as the label then the English sentence        → AC-7, AC-12, AC-14
- [ ] Read the new home intro → the Polish wording is right        → AC-21

## Commands

- [ ] `pnpm test` → all pass (tokens, 7:1 contrast, no stray colours, fonts, shadows or old part names)        → AC-1, AC-2, AC-3, AC-5, AC-23
- [ ] `pnpm typecheck && pnpm lint` → no errors        → AC-1, AC-5
- [ ] `git diff main --stat -- src/features/lessons/content/` → empty        → AC-21
- [ ] Compare `docs/design.md` with `src/ui/theme.ts` → same values        → AC-20

## Acceptance-criteria coverage

- AC-1, AC-2, AC-3, AC-5, AC-20, AC-23: commands · AC-4: largest text · AC-6: launch, header scroll · AC-7 to AC-14, AC-22: lesson reading, not found, VoiceOver · AC-15, AC-18: home, learned button · AC-16: category, largest text · AC-17: picker · AC-19: orange check · AC-21: content guard, intro, links
