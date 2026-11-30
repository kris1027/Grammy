# 0008. Common pairs compared: rationale

The decision record behind [index.md](index.md).

## Context

The learner keeps mixing up a few pairs of forms: Present Simple and Present Continuous, Present Perfect and Past Simple, and will and be going to. Each pair already has a short `X czy Y?` section at the end of one or both tense lessons (one intro line, a 2 or 3 row table of full sentences, one tip). That is enough as a reminder, but it is hidden at the end of a long lesson, it covers only the most basic contrast, and it says little about the traps Polish speakers fall into.

The app is a one learner, offline iPhone app in Polish, lessons only, with no quizzes. Content lives in a typed, bundled catalog (spec 0002). One lesson route renders every topic (spec 0004), home lists every non tense category in `Inne tematy` with no code change (spec 0005), and learned marks and resume work by topic id (spec 0006). Spec 0007 showed that a new kind of lesson (the tense guide) fits as a plain catalog topic in a new category.

The phone screen is the hard constraint. The scope says the comparisons must be "easy to read on a phone". Tables size each column by its longest word and scroll sideways when the columns do not fit, so two columns of full English sentences scroll at larger text sizes, and side by side is exactly what a comparison wants.

Without a decision, each pair would be written ad hoc: different section names, different depth, and tables that may or may not fit, with no test to tell.

## Options considered

### Option 1: Three comparison lessons in the existing content model (chosen)

Each pair becomes its own catalog topic in a new `Porównania` category, with a lesson built only from existing block types and a fixed 5 section template. Tables stay short and full sentences go in `examples` blocks. A unit test checks the template and that each table fits a 375 point screen.

**Pros**:
- Zero new code paths: route, views, learned marks, resume and home already handle it.
- One learned mark per pair, so progress is granular.
- The template test makes later pairs cheap and consistent.

**Cons**:
- Side by side is limited to what a 2 column table of short cells can show; full sentences are stacked, not next to each other.
- Overlaps with the existing `X czy Y?` sections.

### Option 2: One lesson with three sections

A single `Pary czasów` lesson with one section per pair.

**Pros**:
- One topic, one file, the shortest `Inne tematy`.

**Cons**:
- A very long page, and the section template would have to flatten three ideas into one numbering.
- One learned mark for three distinct ideas; no way to link straight to one pair.

### Option 3: A new `compare` block type

A dedicated block that shows two labelled cards side by side and stacks them at large text, used inside comparison lessons.

**Pros**:
- The best phone reading experience: real side by side full sentences that reflow at large text.
- Reusable for later pairs.

**Cons**:
- Touches the model, the validator, `collectStrings`, a new view, `design.md` and their tests, for three lessons.
- Side by side cards at 375 points leave about 160 points per side, which is tight for English sentences anyway.

### Option 4: A dedicated comparison screen

A new route with its own layout, outside the lesson model.

**Pros**:
- Full control over the visual design.

**Cons**:
- A new route, screen and tests, plus manual wiring for learned marks and resume, all of which the lesson route already gives for free.
- Content outside the lesson model cannot be checked by `validateContent`.

## Rationale

The force that matters most is that the app already renders any lesson well and handles new topics with no code. The real problem is content quality and phone readability, not a missing screen. Option 1 spends the effort there: a fixed template so all three read the same way, a depth rule (core uses plus one key extra) so the pages stay A1 to A2 sized, and a measurable fit rule backed by the same width math `SketchTable` uses, so "easy to read on a phone" is a test, not a hope.

Option 3 is the honest runner up. It would look nicer, but it costs model, validator, view and design system changes for three lessons, and at 375 points two cards side by side are cramped anyway. Short table cells plus stacked examples get most of the benefit for none of that cost. If a later pair truly needs three sides or a richer layout, the follow up in `index.md` points back here.

Keeping the old `X czy Y?` sections and linking out costs some overlap, but it keeps the 8 section tense template intact and keeps the quick reminder where the learner already is. The extra links in `related` and in the guide were your explicit choice, to make the comparisons hard to miss.
