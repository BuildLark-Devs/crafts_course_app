# Implementation Plan: Learner progress

**Branch**: `007-learner-progress` · **Spec**: [spec.md](spec.md) · **Date**: 2026-12-27
**Image budget**: none. Nothing here can spend.

## Summary

Thirty requirements, and one of them is the spec: **nothing deletes a learner's record of their own
work except the learner.** Everything else — per-step completion, the summaries, the reset, the
message when storage will not work — is the feature that makes that promise worth having.

The design turns on one decision. The shape version goes in the **key's name**, not only in its
value, so a reader only ever opens a key it owns and never has to decide what to do with a record it
cannot parse. See [research.md](research.md) D1.

## Technical Context

| | |
| --- | --- |
| Language | TypeScript 7.1.2, strict, `noUncheckedIndexedAccess` |
| Runtime | Node 22.22.2 floor; the site is fully pre-rendered, no server at runtime |
| Storage | the browser's own `localStorage` and `storage` event. No dependency |
| New dependencies | **none**, and none is needed (FR-029) |
| Images | none |
| Baselines, this branch before any change | `check` 13111 ms · `check:built` 6361 ms |

## Constitution Check

| Principle | How this spec meets it |
| --- | --- |
| I · Content-engine separation | The engine gains completion arithmetic and no knowledge of which lessons exist; `summariseLessons` is handed the list, once per unit and once for the course. Only `src/app` reads `src/content` |
| II · English codebase, bilingual interface | Eleven new keys, both locales, each a whole sentence. The two counts are parameterised single sentences, never assembled (research D9) |
| III · Spec-driven, one PR per spec | One branch, one pull request, phases below |
| IV · Tested before merge | Both gates green at every phase; the nine store behaviours of contract C2 each get a test |
| V · Secrets never enter the repository | Nothing here touches a credential. The new absence check asserts the dependency list, which is how a telemetry package would otherwise arrive |
| VI · Honest and safe instruction | FR-021 and research D6: the reset states a fact and uses no countdown, no deadline and no suggestion that waiting costs anything. FR-015: an empty indicator reads as *not started*, never as falling behind |

No violation. Nothing here needs an amendment.

## Phases

Each leaves both gates green. The order is set by two things spec 006 learned: a phase that declares
what nothing uses yet trips `W-UNUSED-DEFINITION`, and a check that refuses to pass when it resolved
nothing cannot join `lint` before the thing it checks exists.

| # | Story | What lands | Why here |
| --- | --- | --- | --- |
| 1 | — | Baselines; `scripts/check-no-exfiltration.mjs` written, proved against `src/` as it stands, and wired into `lint` | It examines `src/` and `package.json`, which already exist, so unlike spec 006's claims check it can join `lint` on day one — and it then guards every phase after it |
| 2 | US2 | The store: the v2 key, the reader that leaves foreign keys alone, read-merge-write, the migration, the `storage` listener. Contract C2's nine behaviours | The guarantee before anything that depends on it. No component yet, so no surface change |
| 3 | US1 | `LessonProgress` reshaped; `openingView` consults `finished`; `FinishLesson`; resume end to end | Resume is the goal; it needs the store and nothing else |
| 4 | US3 | `lessonSummary`, `summariseLessons`, `ProgressSummary`, wired per unit and for the course on the course page and per lesson on the materials page (FR-013, FR-014) | Needs phase 3's shape |
| 5 | US4 | `ClearProgress`, both scopes, the second confirmation | Last of the behaviour, because a reset of a thing that does not record anything is untestable |
| 6 | US5 | The storage-unavailable message and its once-per-load flag | Smallest, and it touches the step page which phase 3 already changed |
| 7 | — | `player-surface.test.ts` updated once, deliberately; timings against the baselines; the quickstart's manual scenarios run by hand | The surface list changes once, at the end, so the diff shows all three components together |

## What the gates will not catch

Carried here because the specification requires them to be stated rather than covered by a test that
appears to check them.

| | Why no gate can | Who |
| --- | --- | --- |
| A real second tab | jsdom has no second browsing context. The tests drive two store instances over one fake storage and dispatch the `storage` event by hand, which proves the merge and not the browser | Maintainer, quickstart §4 |
| A real private window | The tests make the fake storage throw. That a given browser throws in the same place is an assumption | Maintainer, quickstart §6 |
| That the confirmation reads as unhurried | It is prose, in two languages | Maintainer |
| That *Not started* does not read as failure | Also prose | Maintainer |
| That progress is never sent | The check is an argument from absence over this project's own code. It says nothing about Next.js, a future dependency, an extension or the host | Nobody. Recorded in contract C6 |
| **That a sentence is not assembled from two *translated* strings** | `check-no-hardcoded-text.mjs` refuses a hardcoded literal — proved: `src\ui\ProgressSummary.tsx:65 user-facing text "Nothing done yet" is not resolved through the i18n layer` — and passes a JSX line joining two resolved strings, which was also proved. Spec 003's plan already recorded this as the half it cannot see; task T055 expected otherwise and was wrong | The maintainer, reading the JSX. The structural defence is that a plural sentence takes its numbers as parameters, which `count` now carries |
| The remaining two-tab window | Microseconds between a read and its store. `localStorage` has no compare-and-swap | Recorded in research D3 |

## Two gaps the coverage walk found

Recorded rather than quietly filled, because both were absences in the design and not missing labels.

| | What was missing | What it is now |
| --- | --- | --- |
| **FR-002** | The plan decided what *finishing a lesson* means and never decided what *completing a step* means. A requirement forbidding completion-by-display had nothing opposite it | Research **D5a**: a step is completed when the learner activates the control that leaves it. The rejected alternative — completing a step on arrival at the next — is the same event from the other side and breaks on the last step, which is where spec 004 had to invent `reachedEnd` |
| **FR-013** | It asks for a figure **per unit and** for the whole course. `courseSummary` could only count a flat list, so half the requirement had no design | One function, `summariseLessons`, called once per unit and once with every lesson. Two functions could disagree; one cannot |

## A third gap, found while walking the task list

| | What was missing | What it is now |
| --- | --- | --- |
| **FR-006** | Nothing would have noticed a timestamp being added. The decision not to record one is the spec's single privacy decision, and it existed only as a sentence in the assumptions | Task T031: a test asserting the stored record holds no field containing a time. A future convenience that wanted one would now have to delete a test that says why, which is the point |

## Two things implementation changed about this plan

Recorded here rather than quietly done, because both alter what the plan said would happen.

**`FinishLesson` became `StepAdvance`, and the count of new components is unchanged.**
`StepNavigation` renders its onward control as a link in a built page, so recording a completion when
a learner leaves a step needs something that runs in the browser. Research D5 had already placed the
finish control "where the next-step control would be", and implementation found that those are the
same control wearing two faces: on any step but the last it moves the learner on, and on the last one
it is how they say they are done. One component, named for what it does. Two would have been two
components that are never both present, each needing to know about the other's absence.

**The surface test is updated in the phase that adds each component, not once in phase 7.**
The plan accepted a red window from phase 3 to phase 7 on the grounds that one diff showing three
components together reads better. That is true and it is worth less than the rule every spec here has
followed: no phase ends on a red gate and no commit is made on one. The test exists so that somebody
looks when the shared surface grows, and looking three times is more faithful to that than looking
once. It failed for real when `StepAdvance` landed — `expected [ 'KeepAwakeToggle', …(7) ] to deeply
equal [ 'KeepAwakeToggle', …(6) ]`, naming the addition — and it will fail again in phases 4 and 5.
T080 in phase 7 becomes the check that the final list is complete and still load-bearing.

## A fourth component, where the plan named three

`StorageNotice`. It tells a learner, once, that this browser cannot save their place, and it renders
nothing at all until a write has actually failed, so somebody whose browser works never learns the
message exists.

It is not folded into `StepVisit`, which would have kept the count at three, because `StepVisit`
renders nothing by contract and `player-surface.test.ts` leans on that in the argument it makes about
not exposing a component that renders an instruction alone. Changing that contract to save a line in
a plan would be the wrong trade. It also reports something about the browser rather than about the
step, and it takes no lesson and no position for that reason.

So this spec adds four: `StepAdvance`, `ProgressSummary`, `ClearProgress` and `StorageNotice`. The
surface test failed four times, each in the phase that caused it, and was looked at each time.

## What the real browser found, and what it cost

Running quickstart §1 to §5 by hand confirmed the migration, the byte guarantee, resume, finishing,
two real tabs and the reset. It also found one thing no gate could.

**Research D7 was wrong about this application.** It reasoned that a module-level flag was enough to
say something once, because moving between steps is a client-side transition. This course navigates
with plain anchors: a marker set on `window` was gone after one click on *next*. With storage
genuinely blocked, the notice would have appeared on every single step — exactly what FR-025 exists
to prevent. The fact is now kept in `sessionStorage`, D7's objection to which is answered in the
table there rather than dropped: it covers an exhausted quota and cannot cover storage being
disabled outright, and the second case is recorded rather than hidden.

**Scenario §6 could not be run in a real browser**, and the reason is the same fact: a JavaScript
override of `setItem` does not survive the page load that every step causes, so blocking storage
needs the browser's own settings. Both branches have tests. The confirmation is the maintainer's,
and quickstart §6 says so.

## Artifacts

| File | What |
| --- | --- |
| [research.md](research.md) | D1 to D10, the decisions and what each costs |
| [data-model.md](data-model.md) | the stored shape, the layer table, what a reset removes |
| [contracts/progress-store.md](contracts/progress-store.md) | C1 to C6, the store's promises and the nine behaviours |
| [quickstart.md](quickstart.md) | eight scenarios, and what no command can show |
