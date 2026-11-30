# Verify: Common pairs compared · spec 0008 · updated 2026-11-30
_Steps derived from spec 0008 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual (on the iPhone, release build)
- [ ] Home, `Inne tematy`: the `Porównania` heading sits between `Wybór czasu` and `Rzeczowniki i przedimki`, with `Present Simple czy Continuous?`, `Present Perfect czy Past Simple?`, `will czy going to?` in that order, each with its summary → AC-1, AC-2
- [ ] Open each comparison: 5 numbered sections `Najważniejsza różnica`, `<A>: kiedy?`, `<B>: kiedy?`, `Pułapki`, `Słowa sygnałowe`, and the `Wersja robocza` (draft) chip → AC-3, AC-15
- [ ] In each lesson the first table and the `Słowa sygnałowe` table show both columns with no sideways scroll at the default text size → AC-4, AC-8, AC-10
- [ ] `Present Continuous: kiedy?` has the stative verbs tip; `Present Perfect: kiedy?` the just / already / yet tip; `Past Simple: kiedy?` the finished time tip; `going to: kiedy?` opens with the `Budowa` formula and ends with the evidence tip, then the Present Continuous tip → AC-5, AC-6, AC-9
- [ ] Each `Pułapki` shows 2 to 4 mistakes, none repeating the guide's `Pułapki dla Polaków` → AC-7
- [ ] `Zobacz też` in each comparison shows its two lessons (pair 3: Future Simple, Present Continuous) and opens them → AC-11
- [ ] In `present-simple`, `present-continuous`, `present-perfect`, `past-simple`, `future-simple`: the last section ends with `Więcej przykładów i pułapek: <pair title>.`, the link opens the comparison, and `Zobacz też` ends with the comparison card → AC-11
- [ ] In `Jak wybrać czas?`: the `Yesterday I have seen him.` note links pair 2, the `I am knowing him for years.` note links pair 1, the going to tip in `Słowa sygnałowe` links pair 3 → AC-11
- [ ] Mark a comparison learned, go home: the count still reads `Nauczone: n z 12`; open `choosing-a-tense` and mark it learned: `Następna lekcja` offers `Present Simple czy Continuous?`; leave a comparison open: `Kontynuuj` shows it → AC-12
- [ ] Light and dark, and the largest Dynamic Type size: text readable, AA contrast, tables may scroll sideways with the hint → AC-10, AC-14
- [ ] VoiceOver on one example and one mistake: the English is read in an English voice → AC-14
- [ ] Grammar check of the three lessons, the three topic summaries, the 5 link lines and the 3 guide note edits with the spec 0004 *Grammar checklist*; fix, then set `review: 'checked'` in the three files → AC-15

## Value sourcing
- [ ] `Porównania` heading and position come from `categories` order (move it in `catalog.ts` and the heading moves) → AC-1, AC-2
- [ ] Link labels show the linked topic's title, not the raw id → AC-11
- [ ] Section numbers come from position (1 to 5), never stored → AC-3
- [ ] Learned mark on a comparison survives an app restart (progress value, spec 0006) → AC-12

## Commands
- [ ] `pnpm test` → all pass, including `__tests__/lessons/comparisons.test.ts` (template, cell cap, table fit at 343 points, links) and `comparisons-not-written.test.tsx` → AC-3 to AC-13
- [ ] `pnpm typecheck` and `pnpm lint` → clean → AC-13

## Acceptance-criteria coverage
- AC-1, AC-2: first manual step, `catalog.test.ts`, `home-guide.test.tsx` · AC-3 to AC-8: manual steps 2 to 5, `comparisons.test.ts` · AC-9: step 4, `comparisons.test.ts` · AC-10: step 3 and the fit test · AC-11: steps 6 to 8, `comparisons.test.ts` · AC-12: step 9, `home-guide.test.tsx` · AC-13: `comparisons-not-written.test.tsx`, `content.test.ts` · AC-14: steps 10 and 11 · AC-15: last manual step
