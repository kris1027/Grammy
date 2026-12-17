# Verify: Full grammar map · spec 0009 · updated 2026-12-17
_Steps derived from spec 0009 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual (on the iPhone, release build)
- [x] Before installing: note which lessons are marked learned and which lesson `Kontynuuj` or `Następna lekcja` shows. Install over the old version: the same marks are there → AC-10
- [x] Home: everything above `Inne tematy` looks as before, and the map count still counts only the 12 tenses → AC-3
- [x] `Inne tematy` shows 15 category cards in the spec's order, from `Wybór czasu i porównania` to `Gramatyka zaawansowana`, and no topic cards → AC-1, AC-3
- [x] `Wybór czasu i porównania` shows its icon, `A2 do B1`, its summary and `Nauczone: n z 4 gotowych lekcji`; `Rzeczowniki i przedimki` uses the singular, `z 1 gotowej lekcji` → AC-4
- [x] `Zaimki` has a grey icon, title and arrow, reads `Lekcje jeszcze niegotowe`, and still opens → AC-5
- [x] Open `Wybór czasu i porównania`: title, summary, count line, then 4 cards in order, with `will czy going to?` before `Present Perfect czy Past Simple?`; each opens its lesson → AC-1, AC-6
- [x] Open `Przymiotniki i przysłówki`: 5 cards from `A1` to `B1`, each with a level chip, summary and `Lekcja jeszcze niegotowa`; tapping one opens `Ta lekcja jeszcze nie powstała.` → AC-2, AC-6, AC-7
- [x] `Zobacz też` cards, tense tiles, the start card and the tense picker result show no level → AC-7
- [x] `Przedimki a / an / the` shows `Poziom A1` before `Wersja robocza`; an unwritten topic shows its level too; `Present Simple` shows none → AC-8
- [x] Open `grammy://category/nope`: `Nie znaleziono kategorii`, and the link goes home → AC-9
- [x] From `Rzeczowniki i przedimki` open the articles lesson, mark it learned and go back twice: the page and then the home card both count it at once; unmark it and both go down → AC-10
- [x] Mark `Present Simple czy Continuous?` learned: home offers `will czy going to?` as `Następna lekcja` (when it is not learned yet) → AC-10
- [x] VoiceOver on a category card: one element, a link, read as title, `poziom … do …`, count line or `lekcje jeszcze niegotowe`, summary → AC-11
- [x] VoiceOver on a topic card in a category: title, subtitle, `poziom …`, `lekcja jeszcze niegotowa`, summary, and `nauczone` when learned → AC-11
- [x] Home, a category page and a lesson top in light and dark → AC-12
- [x] The same at the largest text size: text wraps, nothing is cut off or overlaps (a few long words break in the middle on category cards, accepted on 2026-12-17) → AC-12
- [x] The same in airplane mode → AC-12
- [x] Read all the new Polish text and levels in `src/features/lessons/content/catalog.ts` and the labels in `src/features/grammar-map/grammar-map-copy.ts`, and fix what you want changed → AC-15

## Commands
- [x] `pnpm lint && pnpm format:check && pnpm typecheck` → clean
- [x] `pnpm test` → all pass → AC-1 to AC-11, AC-13
- [x] Scope features 13 to 19 name the same categories and lesson counts as *Who writes what* → AC-14

## Already seen on the iPhone 17 simulator during the build (release build, 2026-12-17)
Category cards and a category page in light, the cards, a category page and the articles lesson in dark at the largest text size, the not found page, the spoken labels, and a mark made from a category page that stayed after a restart. Not covered there: VoiceOver itself, airplane mode, and marks kept from the version you have installed now.

## Acceptance criteria coverage
AC-1, AC-2: catalog and validator tests, plus the card steps · AC-3 to AC-9: UI steps and tests · AC-10: the marks, flow and next lesson steps · AC-11: VoiceOver steps and label tests · AC-12: light, dark, largest text and airplane steps · AC-13: `topic-template.test.ts` · AC-14: the scope check · AC-15: your copy check
