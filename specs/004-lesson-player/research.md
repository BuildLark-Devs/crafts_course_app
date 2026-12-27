# Research: Lesson player

**Feature**: 004-lesson-player · **Date**: 2026-12-26

Seven decisions. The second is the one that matters most, and the seventh is the one where the
honest answer is that a gate cannot prove what the requirement asks.

## D1 · What the engine does

**Decision.** The engine gets every pure question about position and progress through a lesson. The
UI gets everything about appearance and announcement. The app gets addresses.

| Question | Layer |
| --- | --- |
| Which step is at position 3? Is there a next? A previous? How many are there? | `engine` |
| What does "complete" mean? | `engine` |
| In what order are a step's parts read? | `engine` (decision D2) |
| Which lessons exist, in course order, with their step counts? | `engine` |
| What does a step look like, and what is announced when it changes? | `ui` |
| What address is a step at, and which addresses get built? | `app` |

**Rationale.** This is the first specification in which `src/engine` stops being a seven-line stub,
so spec 002's rule that the engine names no craft stops holding vacuously. The split above is what
makes that rule worth having: navigating a lesson is teaching logic and is identical for fondant and
for cold porcelain, while an address is a property of this website and a touch target is a property
of a phone.

The engine stays pure and imports only `core`, which rule R2 already enforces. It imports no React:
a function that returns which step comes next has no reason to know what a component is, and keeping
it out means these decisions can be tested without rendering anything.

**Making the craft-free test non-vacuous.** `tests/unit/engine-craft-free.test.ts` has been scanning
an empty directory and passing. Scanning real code is necessary but not sufficient: the test would
go back to passing vacuously the day somebody empties the engine. It therefore gains a guard of the
kind `tests/built` already uses, asserting that the engine exports the functions this plan names and
that there is a meaningful amount of source to scan. A test that cannot fail is not a test.

**Alternatives considered.** Putting navigation in the components, where it would be written once per
screen and be untestable without rendering. Putting address resolution in the engine, which would
teach it about this website.

## D2 · A precaution cannot be rendered after its instruction

**Decision.** The UI is never handed a step. It is handed an **ordered list of blocks** produced by
the engine, and a precaution block, when there is one, is always first. There is no exported
component that renders an instruction, and no component receives `step.precaution` and
`step.instruction` as separate things it could arrange.

**Rationale.** FR-005 is principle VI's actual obligation. Specs 002 and 003 made the data correct:
a hazardous step cannot omit its precaution, and cannot carry it in one language only. Neither of
them put it on a screen, and this is the first feature that can place it wrongly. A warning shown
after the instruction, or folded behind "read more", is a warning the learner meets after the cut.

The project's habit is to make the wrong thing unrepresentable rather than to forbid it, as research
D2 did in spec 002 and again in spec 003. Here that means removing the arrangement decision from the
place where it would be made. A renderer that loops over `blocks` cannot put the second block first
without reordering the array, and the array comes from a pure function with its own tests.

**What is enforced by construction**: the order of the blocks, and the absence of any way to render
an instruction alone.

**What still needs a test**, stated so the guarantee is not overclaimed:

- that the renderer loops rather than sorts, which is checked by asserting the rendered order;
- that the precaution is not hidden: no `details`, no collapsed state, no `aria-hidden`;
- that the precaution is announced before the instruction;
- and the decisive one, cheap and route-independent: **in the built HTML of every step page, the
  precaution's text appears at a lower byte offset than the instruction's.** Every step is
  pre-rendered, so this covers FR-006's "by every route" without enumerating routes.

**Alternatives considered.** Handing the UI the step and testing the output: the convention this
decision exists to avoid. Enforcing order with CSS, which would put a safety guarantee in a
stylesheet, where a later change could silently undo it.

## D3 · Alternative text, and making an image without it unrepresentable

**Decision.** `Step.image` changes from `string` to an object with a required asset and required
localised alternative text:

| Field | Required | Notes |
| --- | --- | --- |
| `asset` | required | Identifier of the asset, as before |
| `alt` | required | `LocalisedText`. What the image shows, in both languages |

**Rationale.** FR-021 needs somewhere to put the text and the model has nowhere. A required field on
a required object is the smallest change that makes an image without alternative text impossible to
write, and it needs no discriminated union: the union in `Step` exists because `precaution` is
required only when a hazard is declared, which is a conditional obligation. "An image has
alternative text" is not conditional.

**What this costs.** Almost nothing, which is the point of doing it now. No step in the seed course
or the fixture currently has an image at all, so no existing content changes. One step in each gains
one, pointing at a committed placeholder asset, so that the slot is exercised rather than merely
typed.

| What | Change |
| --- | --- |
| `src/core/content/step.ts` | `image?: string` becomes `image?: StepImage` |
| `src/core/validation/rules/structure.ts` | `R-EMPTY-TEXT` also checks `alt`; `R-EMPTY-ASSET` also checks a step's asset |
| `src/content/course.ts`, `tests/fixtures/sample-course.ts` | One step each gains an image |
| `tests/types/unrepresentable.ts` | One assertion: an image without `alt` does not compile |

**Alternatives considered.** A parallel `imageAlt?: LocalisedText` field, which would let the two
drift apart and would make "image without alt" representable. Reusing `Template.asset`'s shape,
which carries no alternative text because a printable template is not shown inline.

## D4 · Addresses

**Decision.**

| Page | Address |
| --- | --- |
| A lesson's materials | `/{locale}/lesson/{lessonId}` |
| A step | `/{locale}/lesson/{lessonId}/step/{position}` |

The unit does not appear. `R-UNIQUE-ID` makes identifiers unique within their kind, so a lesson
identifier is unique across the course, and an address that embedded the unit would break the day a
lesson moved between units, which spec 006 will do while authoring the real curriculum. A learner's
bookmark should survive the curriculum being reorganised.

`generateStaticParams` enumerates from the content: every lesson for the materials pages, and every
`(lesson, position)` pair for the steps, each crossed with both locales. SC-010's formula is then
something the build can be checked against rather than a hope.

The path segments `lesson` and `step` stay English, like the identifiers beside them. A reviewer may
reasonably ask about this: principle II is about strings a learner reads, and a path segment here is
an identifier rather than prose. If that is wrong it is cheap to revisit before spec 006 fills the
course with addresses.

**Alternatives considered.** `/{locale}/{unitId}/{lessonId}/{position}`, rejected above. A query
string for the step, which would make a step not a page and break pre-rendering.

## D5 · The learner's own state

**Decision.** `src/ui/lesson-progress.ts`, beside `src/ui/locale-choice.ts` and following it
exactly: one key per lesson, every read and write wrapped, and a refused read treated as simply no
progress.

Stored per lesson: the position last seen, and whether the end was reached.

**Rationale.** It is the same kind of thing as the language choice: a preference belonging to the
learner's device, with no account, that the constitution requires to work locally first. The
precedent exists and is three weeks old; following it is better than inventing a second pattern for
the same problem.

One key per lesson rather than one record of all lessons, so that "each lesson remembers its own
place" is literally true and two lessons open at once cannot overwrite each other.

Why `ui` and not `engine`: the engine is pure and knows nothing about devices. Why not `app`: the
switcher already put a device preference in `ui`, and a learner's state is not composition.

**Alternatives considered.** A single record under one key, which invites a read-modify-write race.
Session storage, which would lose a learner's place the moment they closed the tab, which is exactly
the case FR-014 exists for.

## D6 · Keeping the screen awake

**Decision.** The Screen Wake Lock API, feature-detected, with no dependency. Off unless the learner
asks. Released when the lesson is left or the component unmounts. Re-acquired when the page becomes
visible again, because browsers drop the lock when a tab is hidden and a learner who said "stay
awake" means it after they glance at a message.

If the API is absent, or the request is refused, the learner is told the option is unavailable
rather than shown a control that lies. That is FR-017's second half, and it is the part that is easy
to skip.

**Rationale.** It is the platform, it needs nothing installed, and the constitution puts the platform
first. The whole of it is a request, a release and a visibility listener.

**Alternatives considered.** A looping silent video, the old trick for keeping a screen on. It works
and it is a hack that spends battery, cannot be feature-detected honestly, and would have to be
explained to every future reader of the code.

## D7 · Styling, and what cannot be proved

**Decision.** Plain CSS: one global stylesheet for the reset and for custom properties, and CSS
Modules for components. Both are built into Next.js and need no dependency. The minimum touch size
is a custom property, declared once, so the number in FR-004 exists in exactly one place.

**Rationale.** There is no styling in this repository at all, so this is the first chance to pick
badly. The smallest thing that works is also the one with no supply chain, no build step of its own
and nothing to learn.

**How 44 by 44 pixels is verified, honestly.** It is not measured, and it cannot be in the gates as
they stand. The test environment is jsdom, which does no layout: `getBoundingClientRect` returns
zeros for everything, so a test that claimed to measure a button would be asserting nothing. What
the gates do instead is two halves that are each meaningful and together are not a measurement:

- every interactive element in the player carries the shared class that sets the minimum, asserted
  in the component tests;
- that class sets `min-width` and `min-height` to at least the declared minimum, asserted by reading
  the stylesheet.

An element could still be shrunk by a later rule elsewhere, and the gates would not notice. So the
quickstart carries a manual check in a real browser at 375 pixels, and this paragraph exists so that
nobody reads SC-004 as proved by CI. Measuring it properly needs a real browser in CI, which was
rejected for SC-009 in spec 003 for the same reason: a fast machine would pass what a slow one
fails, and one assertion is not worth a browser.

**Alternatives considered.** Tailwind or any utility framework: a dependency, and a large one, for a
site with four pages. Styled-components or any runtime CSS-in-JS: a dependency that also ships a
runtime to a static site. Inline styles: no media queries, no pseudo-classes, and the minimum size
would be repeated at every call site.
