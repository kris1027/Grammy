# Verify: How to choose a tense · spec 0007 · updated 2026-11-29
_Steps derived from spec 0007 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual
- [ ] Open home → a plain card `Nie wiesz, który czas wybrać?` / `Odpowiedz na dwa pytania.` with a signpost icon sits between the intro bubble and `Mapa czasów`, with no chevron → AC-1
- [ ] Tap it → the picker opens under a native header `Jak wybrać czas?`, and `Wstecz` goes back home → AC-1
- [ ] On the picker: intro line, the `Jak to działa?` link, question 1 with `Teraźniejszość`, `Przeszłość`, `Przyszłość` (each with its hint), question 2 with `Fakt`, `W trakcie`, `Już zrobione`, `Trwa aż do momentu` (each with Simple / Continuous / Perfect / Perfect Continuous, a line and an example). Nothing is selected → AC-2
- [ ] Before both answers → the muted line `Odpowiedz na oba pytania, a pokażę pasujący czas.` → AC-4
- [ ] Tap `Przeszłość`, then `W trakcie` → the result shows an accent `Past Continuous` card with its summary, then `At eight o’clock I was having breakfast.` → AC-3
- [ ] Tap the result card → the Past Continuous lesson opens → AC-3
- [ ] Try the aspect first, then the time → the result shows. Change the time → the card swaps at once → AC-2, AC-4
- [ ] Try several of the 12 pairs (at least one per time and one per aspect) → each shows the tense in that slot of the home map → AC-3
- [ ] Mark a tense as learned, come back and pick it → the result card shows `Nauczone` → AC-3
- [ ] Each time the result tense appears or changes → the screen scrolls so the result block is in view, not hidden under the header → AC-5
- [ ] Turn on Reduce Motion (Settings › Accessibility › Motion) → the scroll jumps with no animation → AC-5
- [ ] With VoiceOver: tap an answer → it reads the answer and "selected" first, then `Pasuje: <tense>` in full. Each group is read with its question → AC-5, AC-11
- [ ] Tap `Jak to działa?` → the `Jak wybrać czas?` lesson opens → AC-6
- [ ] Home `Inne tematy` → `Wybór czasu` with `Jak wybrać czas?`, above `Rzeczowniki i przedimki` → AC-7
- [ ] Open the guide lesson → 6 sections in order: `Dwa pytania`, `Pytanie 1: kiedy?`, `Pytanie 2: jak na to patrzysz?`, `Wszystkie 12 czasów`, `Pułapki dla Polaków`, `Słowa sygnałowe`. Every tense link in the 12 row table opens its lesson → AC-7
- [ ] At the end of the guide → the learned button works. Open it and go home → `Kontynuuj` shows it → AC-8
- [ ] With all 12 tenses learned and Future Perfect Continuous last → home shows `Następna lekcja: Jak wybrać czas?`. The count line still says `z 12` → AC-8
- [ ] Pick a pair, go back home, open the picker again → nothing is selected → AC-9
- [ ] At the largest Dynamic Type size (Accessibility sizes on) → nothing is cut off on the picker, the home card or the guide lesson. Both light and dark look right and readable → AC-11
- [ ] Read the guide lesson and every picker and home card string with the spec 0004 *Grammar checklist*, fix anything wrong, then set `review: 'checked'` in `choosing-a-tense.ts` → AC-12

## Value sourcing
- [ ] Question 1 names match the home map time frame headings (`TENSE_TIME_LABELS`), in the same order → AC-2
- [ ] The `Kiedy` and `Jak` columns in `Wszystkie 12 czasów` match the picker names → AC-7
- [ ] The result example is the first sentence of the tense lesson's first section (check 2 tenses) → AC-3
- [ ] The learned mark on the result follows the mark you set in the lesson (set it, then clear it) → AC-3
- [ ] The scroll lands with a small gap above `Pasujący czas`, also near the bottom of the page → AC-5

## Commands
- [ ] `pnpm typecheck` → no errors → all
- [ ] `pnpm lint` and `pnpm format:check` → clean → all
- [ ] `pnpm test` → all pass, including `__tests__/tense-picker/` → AC-1 to AC-11

## Acceptance-criteria coverage
- AC-1 home card, header · AC-2 picker layout, order free · AC-3 pairs, result card, example, learned · AC-4 incomplete, change · AC-5 scroll, Reduce Motion, VoiceOver · AC-6 `Jak to działa?` · AC-7 `Inne tematy`, 6 sections, links · AC-8 learned button, `Kontynuuj`, next, count · AC-9 fresh state · AC-10 covered by Jest (empty slot, no example, missing guide) · AC-11 Dynamic Type, light and dark, VoiceOver · AC-12 grammar check
