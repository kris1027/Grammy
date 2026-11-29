# 0007. How to choose a tense: rationale

## Context

English has 12 tenses and Polish has 3, so a Polish learner meets a choice that their own language never asks them to make. The home screen already explains the idea in its intro: every tense joins **when** something happens (present, past, future) with **how** you see it (fact, in progress, already done, lasting up to a moment). The map shows the 12 as a 3×4 grid. What is still missing is help with the moment of choosing: you have a sentence in mind and need to find which of the 12 fits.

The forces are these. The scope says lessons only, with no exercises or quizzes, so the guide must help you choose without testing you. All content is AI drafted and checked by one person, so every new sentence costs checking time, and a sentence that already passed a check is worth reusing. The app is offline, Polish only, and built from a small set of shared parts (spec 0003). The content model (spec 0002) was designed so that topics which link lessons together, this one included, fit without new screens. The guide must also work at the largest Dynamic Type size on a phone and with VoiceOver.

If you don't decide, the learner keeps two partial answers: an intro that names the two questions but doesn't let you answer them, and a map that shows all 12 but leaves the choosing to you. The scope's done line, "follow both questions to the matching tenses and open their lessons", isn't met by either one.

## Options considered

### Option 1: Guide lesson only

A normal lesson topic built from the existing blocks: text on the two questions, a table of all 12 with `[[links]]`, traps and signal words.

**Pros**:
- No new code at all. Content only, checked by the existing validator.
- Works as reference reading, and it has the learned mark and resume for free.

**Cons**:
- You still do the choosing in your head. It mostly repeats the home intro and the map.
- "Follow both questions" turns into reading two tables, not answering them.

### Option 2: Two question picker only

A screen with two radio questions that shows the one matching tense and opens its lesson.

**Pros**:
- It actually does the choosing: 2 taps, 1 answer.
- Derived from the existing grid, so it can't disagree with the catalog.

**Cons**:
- No room for the why: traps from Polish, signal words and the full list don't fit a picker.
- New code (a screen, a route, answer cards) for one feature.

### Option 3: Both (chosen)

The picker for the act of choosing, plus a guide lesson for the method, the traps and the signal words. They're linked one way, from the picker to the lesson.

**Pros**:
- Each form does what it's good at: the picker answers "which one now", and the lesson builds the skill to choose without it.
- The lesson reuses the content model with no model change. The picker reuses the grid and the checked lesson examples.

**Cons**:
- The most content to write and check, and two places that explain the same two questions.
- The most code of the three options, though still no new library.

## Rationale

You chose both, and the forces support it. The scope rules out quizzes but not tools for choosing, and a picker is the only option that meets the done line literally (follow both questions, reach the tense, open its lesson). The lesson then covers what a picker can't: the traps that come from Polish (`od` with Present Perfect, no `will` after `when`), which matter most to this learner, and the signal words. Spec 0002 already anticipated a linking topic like this, so the lesson costs no model change.

The design keeps the checking cost low where it can. The result example comes from each lesson's first `Kiedy używamy` example, which you've already checked, rather than 12 new sentences. Question 2 uses only 4 fixed present examples, so the comparison is between views, not tenses. The picker reads `getTenseGrid()` and never copies the tense list, so it can't drift from the catalog. Nothing is saved, so the storage door (spec 0006) stays untouched.

Smaller calls follow the same lines. Both questions sit on one screen, answerable in any order, because changing an answer is then a single tap, not a step back. The result scrolls into view and is announced, because at large text sizes it would otherwise land off screen. The answer cards use radio semantics, so VoiceOver reads one choice per question and its state. The lesson's 12 tense table uses 3 columns instead of a 3×4 grid because four columns of long tense names don't fit a phone. The picker links to the lesson and not back, because lesson links can only target topics, and widening that would change spec 0002 for one link.
