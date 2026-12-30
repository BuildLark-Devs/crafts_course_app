# Contract: the design library

What this feature promises, in terms a test can hold it to. C1 to C7, with the refusals each implies.

## C1 — `designEntries(course, catalogue)`

Takes a `Course` and a `Catalogue`, both from `src/core/content`. Returns `readonly DesignEntry[]`.

- Every decoration some lesson produces appears **exactly once**.
- The order is course order by the earliest producing lesson.
- `difficulty` is the easiest among the producing lessons.
- `lessonIds` holds every producing lesson, earliest first.
- `templateIds` holds every template bound to that decoration, possibly none.
- A decoration no lesson produces **does not appear**, and that is why C2 exists.

Takes no `ContentBundle`: the bundle is the validator's vocabulary and carries a manifest this
function has no use for (research D2).

## C2 — The count guard

For the shipped catalogue, `designEntries(COURSE, CATALOGUE).length` equals
`CATALOGUE.decorations.length`.

This is not a restatement of C1. The engine silently omits a decoration nothing produces, so without
this assertion a rule that stopped firing would leave the library quietly short and every other test
would still pass. It is the same guard spec 008 added before asserting an order, for the same reason.

## C3 — `R-DECORATION-NOT-PRODUCED`

**Refusal 1.** A decoration no lesson's `produces` names is reported, at severity error, naming the
decoration and saying that a learner cannot make what nothing teaches.

**Refusal 2.** A decoration that *is* produced is not reported, so the rule cannot pass by reporting
everything.

## C4 — The picture

**Refusal 3.** A decoration without an `image` does not compile.

**Refusal 4.** An `image` whose `asset` names nothing in the manifest fails `R-UNKNOWN-ASSET`.

**Refusal 5.** An `image` with a blank `alt` in either locale fails `R-EMPTY-TEXT`, per locale.

**Refusal 6.** A picture on disk that nothing declares, or a declaration whose origin nobody wrote,
fails `imagery:check` — spec 005's and spec 008's machinery, unchanged.

The six share one aspect ratio. That is asserted, and the assertion says in its own words that it is
necessary and not sufficient: what is in the frame is in the honest table.

## C5 — The addresses

- `/{locale}/designs` exists in both locales and lists every design.
- `/{locale}/designs/occasion/{occasionId}` exists for **exactly** the occasions at least one
  decoration declares, in both locales.

**Refusal 7.** An occasion the catalogue declares but no decoration references is **not** built and is
**not** offered as a filter value. Tested against a fixture, because today every declared occasion is
referenced and a test over the real catalogue would examine nothing (research D4).

## C6 — The built page

Asserted on the bytes in `out/`, in both locales:

- Every design's name appears on the library page.
- Every inedible design's page carries the choking warning; **no edible design's does.** The test
  first establishes that both kinds are present, or it would be asserting over an empty set.
- The static HTML contains **no filter control**, because the controls render only after mount
  (research D6). This is the load-bearing half of FR-017: a control in the built bytes is a control a
  learner without scripts can click.
- Every design states its materials. A page that named a craft and no material would satisfy a reader
  and breach principle VI.

## C7 — The stored record

**Refusal 8.** Nothing this feature adds writes to `crafts-course.progress.v2`. Spec 007's test that
scans the stored bytes for anything resembling a date, an epoch or a field named for a clock is left
untouched and must keep passing.

The made mark is derived in `src/app` from spec 007's reader and passed in as a plain set. `src/ui`
reads no content and no storage.
