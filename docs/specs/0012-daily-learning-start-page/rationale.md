# 0012. Rationale: daily learning on the start page

The decision record for [index.md](index.md). `/develop` does not need it.

## Context

All 79 lessons are written, and since feature 22 `Start` holds only the logo and one card. Nothing on it changes from day to day, so nothing invites you back. You drew a new `Start` screen with a streak, a daily goal, lesson progress, a timeline and quick questions.

The app saves only learned marks and the last lesson. It has no question content, no time tracking and no animation. Two recorded decisions stood against the design: lessons only (scope) and no shadows or drawn decoration (spec 0010). The app is offline, for one learner, and every text pair must reach 7:1 contrast.

## What you decided (2026-12-25)

- Questions for the 12 tenses first, shown from your last learned lesson, not the one you are reading. If it has none, the newest learned lesson that does. With none at all, the block is hidden.
- Three questions a day. A wrong answer shows a hint and lets you try again.
- A day joins the streak only at 15 minutes. The flame is grey until then.
- The goal is fixed at 15 minutes and counts the whole app on screen.
- Lesson progress is the number of sections you scrolled past.
- The full look everywhere: shadows, entrances, press motion, and timelines in the 12 tense lessons.
- Both libraries, Reanimated and SVG.

## Options considered

### Option 1: Extend the one saved record, with shared motion parts

One saved record with new optional fields, plain content files beside the lessons, two libraries, and three motion parts in `src/ui`.

**Pros**:
- Storage keeps its one door, and one read at launch still fills the first frame.
- Motion can be switched off in one place.

**Cons**:
- The record is rewritten every 15 seconds while the app is open.
- A larger change to the look than `Start` alone.

### Option 2: SQLite tables for days, answers and progress

**Pros**:
- A full history, ready for statistics later.

**Cons**:
- A schema and migrations for a handful of values, and no screen shows a history.

### Option 3: No new libraries

React Native's own `Animated`, a bar in place of the ring and plain shapes for the timeline.

**Pros**:
- No native change.

**Cons**:
- No wave and no ring, which are the heart of the design. You chose the libraries.

## Rationale

The data is small and always read together, so one record is simpler than tables, and checking each field on its own keeps one bad value from costing you your learned marks. Saving the streak as a count and a date is enough for the one number shown.

The daily values get their own context because they change every 15 seconds, while 79 lesson rows depend on the learned marks.

Endless motion beside text makes reading harder, so timelines stop in lessons and keep moving only on `Start`. Reanimated already comes with Expo Router, so its real cost is small.

## Cross check (2026-12-25)

A second model (Sonnet) read the draft before the build and found 14 gaps. You chose to apply all the fixes. The ones that changed the design:

- The record stays at version 1. A version bump would have made an older build read it as empty and overwrite your marks.
- The visible bottom of a lesson comes from the window and the safe area, because the scroll event leaves out the tab bar.
- Lasting and daily values are separate states, because one shared state would redraw every lesson row on each tick.
- Entrances wait for the first focus, because all four tabs load at launch.
- The canvas is saved beside the spec, and all Polish text is written down.
