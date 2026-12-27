# Quickstart: validating the lesson player

**Feature**: 004-lesson-player

Each section names the criterion it settles. Run from the repository root on branch
`004-lesson-player`.

## 0 · Prerequisites

```bash
npm ci
npm run check
```

## 1 · A precaution is never behind its instruction — SC-002, SC-003

```bash
npm run test -- step-blocks
```

The engine must put a precaution before an instruction, and hazards before the precaution. Then the
rendered order:

```bash
npm run test -- step-view
```

Then the decisive one, over what was actually built:

```bash
npm run check:built
```

That reads every step page and compares byte offsets: the precaution's text must appear before the
instruction's in the file. Because every step is pre-rendered, this settles FR-006's "by every
route" without enumerating routes.

Now break it on purpose. In the engine, reverse the two blocks and run `npm run test -- step-blocks`:
it must fail. If it passes, the ordering has moved somewhere else and the guarantee has gone with it.

## 2 · An image cannot exist without alternative text — FR-021

```bash
# in src/content/course.ts, delete the alt from the step that has an image
npm run typecheck
```

Must fail. Then blank one locale of it and run `npm run test` instead: `R-EMPTY-TEXT` must name the
field and the locale.

## 3 · The engine knows no craft, and the check is not vacuous — SC-008

```bash
npm run test -- engine-craft-free
```

Then empty `src/engine` and run it again. It must **fail**, not pass: the test now asserts that the
engine exports what the plan says it does. Before this feature it scanned an empty directory and
passed, which is the failure mode this guard exists for.

## 4 · Every step is a page, in both languages — SC-007, SC-010

```bash
npm run build
npm run test:built
```

The page count must equal `2 × (1 + L + S)`; see [contracts/addresses.md](contracts/addresses.md).
Adding a step to the seed course and rebuilding must change the count by two.

## 5 · A learner keeps their place — SC-006

```bash
npm run test -- lesson-progress
```

Then by hand, because the unit tests do not close a browser:

```bash
npm run dev
```

Open a lesson, go to a middle step, close the browser, reopen it and open the lesson: it must open
on that step. Open a second lesson, leave it on a different step, and confirm each remembers its own.
Then finish a lesson and reopen it: it must open at the materials, not at the last step.

## 6 · Materials before the first step — SC-005

```bash
npm run test -- materials-view
```

Every material, quantity, substitution, tool and template in the lesson's content must appear. A
substitute must be shown as a substitute for the material it replaces, never as its own requirement.
A material that is not edible must say so.

## 7 · Touch targets — SC-004, and what this does not prove

```bash
npm run test -- touch-targets
```

This asserts that every interactive element carries the shared class, and that the class sets the
minimum. **It does not measure anything.** jsdom does no layout, so nothing in the gates can
(research D7).

So measure it by hand, once:

```bash
npm run dev
```

With the viewport at 375 pixels wide, inspect each control in the player and confirm it is at least
44 by 44. Work through the whole sample lesson with one finger, without zooming and without
scrolling sideways, which is SC-001.

## 8 · The screen stays awake, or says it cannot — FR-017

With `npm run dev` running, open a lesson and turn the option on. Leave the phone or the browser
untouched past its sleep timeout: the screen stays on. Turn it off, or leave the lesson, and normal
sleeping resumes.

Then test the unhappy path, which is the half that gets skipped. In the browser console:

```javascript
delete navigator.wakeLock;
```

Reload, open a lesson, and turn the option on. The learner must be told it is unavailable, not shown
a control that claims to be on.

## 9 · A screen reader reads it in the right order — SC-009

With a screen reader, move from a safe step to a hazardous one. The step and its position must be
announced, and the precaution must be read before the instruction. This is the same guarantee as
section 1, heard rather than measured, and it is worth hearing once.
