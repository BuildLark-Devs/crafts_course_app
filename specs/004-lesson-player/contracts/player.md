# Contract: the lesson player

**Feature**: 004-lesson-player

## C1 · What `engine` exports

- `lessonOutlines(course)`: every lesson in course order, with its unit and step count.
- `findLesson(course, lessonId)`: the lesson, or nothing.
- `stepPosition(lesson, position)`: the position with its `previous`, `next` and `total`, or nothing
  when the lesson has no step there.
- `stepBlocks(step)`: the ordered blocks a learner reads.
- `isComplete(position, total)`: what reaching the end means.
- `openingView(progress, total)`: materials or a step, from what the learner's device remembers.

The engine MUST NOT:

- name any craft, material, occasion or decoration, as spec 002 requires and as a test now actually
  checks against real code;
- import React, or anything that renders;
- know what an address looks like;
- read or write storage.

## C2 · The ordering contract

`stepBlocks` returns blocks in the order of the table in [data-model.md](../data-model.md). The
contract is the order itself:

- a `precaution` block, when there is one, precedes the `instruction` block, always;
- a `hazards` block, when there is one, precedes the `precaution`;
- a `tip` block, when there is one, follows the `instruction` and is never of kind `precaution`.

A consumer renders the list in order. It is given no way to ask for an instruction alone, which is
what makes FR-005 structural rather than a convention (research D2).

## C3 · What `ui` provides

- A step view that loops over blocks and renders each by kind. No block kind is omitted, and none is
  collapsed, hidden or placed behind an action.
- A materials view: materials with quantities, substitutes shown as substitutes for the material
  they replace, tools, templates, estimated time and difficulty.
- Navigation controls, each at least the declared minimum touch size, with no control rendered where
  there is nowhere to go.
- A live announcement when the step changes, carrying the new step's position.
- The keep-awake control, which reports when the device will not honour it.

`ui` may not import `content`, so every string it shows is either passed in, already resolved from
one catalogue, or read from content it was handed.

## C4 · What `app` does

- Builds a materials page per lesson and a step page per step, in both locales, from
  `generateStaticParams` over the content (FR-024, SC-010).
- Owns every address, and is the only layer that knows their shape.
- Links every lesson from the course page by name (FR-025).
- Passes the learner's locale down; the player never chooses one.

## C5 · What the gates enforce

| Gate | What it catches |
| --- | --- |
| Types | A step image without alternative text, or with it in one locale only |
| Lint | A user-facing string not resolved through the i18n layer; the engine importing anything but `core` |
| Tests | A rendered step whose precaution is not before its instruction, or is hidden; a navigation control that leads nowhere; an engine with nothing in it |
| Built output | A step page whose precaution's text appears after its instruction's in the file; a page count that does not match SC-010's formula |

What the gates do **not** catch, and the plan says so where it is stated: the actual rendered size of
a touch target. jsdom does no layout, so the minimum is checked as a class and a stylesheet rule
rather than measured (research D7).

## What is enforced by construction, and what by test

Recorded during implementation (T046), because the distinction is the whole of research D2 and is
easy to overstate.

**By construction.** `StepView` takes `blocks`, never a step. It therefore has no precaution and
no instruction to arrange, and a page cannot pass it the two separately. `src/ui/index.ts` exports
exactly three components, none of which renders an instruction, a precaution or a hazard on its own,
so there is no second path to the same screen. The order itself is produced by `stepBlocks` and
the view loops over the array rather than sorting or filtering it.

**By test.** That the view does not undo the order it was given; that the precaution is not
collapsed, hidden or behind a control; that it precedes the instruction in the accessibility tree
and not only in the DOM; and that in the built HTML of every step page in both locales its text
appears at a lower byte offset than the instruction's.

**Confirmed able to fail.** With the blocks reversed in `src/engine/blocks.ts`, the engine ordering
test failed three assertions, the view test failed two, and the built-output check failed naming the
page and the offsets: `out\es\lesson\fondant-disc-lesson\step\3.html delivers the instruction
before the precaution, so a learner meets the warning after the cut: expected 1356 to be less than
1293`, and the same for `en`. An ordering test that cannot fail is the failure mode this design
exists to avoid, so it was made to fail on purpose before being trusted.
