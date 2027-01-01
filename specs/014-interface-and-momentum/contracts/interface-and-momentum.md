# Contract: Interface and momentum

What this feature guarantees, and the numbered refusals that prove each guarantee is load-bearing.
A refusal breaks the guarantee, confirms the failure happens where this contract promises, restores
from a backup copy, and **reports what it printed**.

## C1 — The navigation reaches everywhere except a step

**Guarantees.** A navigation control is present on every localised page except the 304 step pages
and the entry address, carrying four destinations, each at least 44 × 44 pixels, and never before
the skip link in the tab order.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 1 | Render the navigation on the step page | The built assertion naming the step pages that now carry it |
| 2 | Remove it from one of the seven pages that must have it | The built count naming the page that lacks it |
| 3 | Put the navigation before the skip link in the layout | The accessibility assertion that the skip link is first |
| 4 | Point a destination at an address that is not built | The built assertion naming the dead target |

## C2 — The momentum layer stores nothing

**Guarantees.** No key, no field, no record is added. Every figure derives from specs 007, 010 and
011, whose stored shapes and tests are byte-identical.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 5 | Write any value to a new storage key | The storage-keys test naming **the key that is not declared**, which spec 012 made fail with the key rather than a count |
| 6 | Make any figure decrease when nothing is done | The monotonicity assertion naming the figure |
| 7 | Add a clock to anything stored | `progress-store`, which scans the stored bytes for a date, an epoch or a field named for one |

## C3 — A figure is never wrong, even briefly

**Guarantees.** No figure derived from the device appears in the pre-rendered markup. A figure not
yet known renders as nothing, never as zero.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 8 | Render a counter at build time | The built assertion naming the page whose markup carries a figure |
| 9 | Render zero as the initial value | The assertion that the element is absent, not empty |

## C4 — Nothing is urgent and nothing is lost

**Guarantees.** No streak, no countdown, no deadline, no expiring opportunity. A finished unit is a
permanent quiet state. The interface says nothing it could not still mean on the hundredth visit.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 10 | Introduce a streak counter | The assertion scanning the interface for a figure that falls through inactivity |
| 11 | Make the finished state dismissible | The assertion that it is derived from the record alone and has no dismissal |

## C5 — The addresses hold

**Guarantees.** 401 built pages become 403. Every address that existed still exists. The page
formula is untouched.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 12 | Move the final project's address | `built-pages` or the accessibility walk, naming the missing page |
| 13 | Put the workshop under the lesson subtree | `built-pages`, because its walk would then count it and the formula would be wrong |

## C6 — Nothing moved that a learner depends on

**Guarantees.** No precaution moves. The gallery's record is untouched by its page moving. The
checkpoint still never grades.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 14 | Reorder a step's blocks while restyling | `precaution-order`, at byte offsets in both locales |
| 15 | Change the gallery's stored shape while moving its page | `gallery-store`, with a non-empty diff |

## C7 — The build is honest about itself

**Guarantees.** No motion exists. No dependency is added. Both budgets hold. Nothing ships pointing
at an unbuilt destination.

| # | Refusal | Must fail with |
| --- | --- | --- |
| 16 | Add a `transition` to any stylesheet | The motion count, comments stripped, naming the file |
| 17 | Add any package to `package.json` | `git diff --stat main -- package.json package-lock.json` being non-empty |
| 18 | Push a step page over its budget | `check-budgets`, naming the page and the figure |
| 19 | Ship a control for *create your own designs* | The assertion that no such control is in the markup |

## What this contract cannot promise

Row 2 of the plan's honest table, restated because it belongs here too: **whether any of this keeps
a learner from abandoning the course is not established by this contract, by a gate, or by a
person.** There are no learners, no analytics and no telemetry. Every guarantee above is about what
the build contains, never about what it achieves.
