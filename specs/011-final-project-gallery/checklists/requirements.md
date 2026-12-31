# Specification Quality Checklist: Final project and personal gallery

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-12-30
**Feature**: [spec.md](../spec.md)

## Content Quality

- [x] No implementation details (languages, frameworks, APIs)
- [x] Focused on user value and business needs
- [x] Written for non-technical stakeholders
- [x] All mandatory sections completed

## Requirement Completeness

- [x] No [NEEDS CLARIFICATION] markers remain
- [x] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] Success criteria are technology-agnostic (no implementation details)
- [x] All acceptance scenarios are defined
- [x] Edge cases are identified
- [x] Scope is clearly bounded
- [x] Dependencies and assumptions identified

## Feature Readiness

- [x] All functional requirements have clear acceptance criteria
- [x] User scenarios cover primary flows
- [x] Feature meets measurable outcomes defined in Success Criteria
- [x] No implementation details leak into specification

## Notes

16 of 16. Two items were unchecked on the first pass and were fixed by changing the specification
rather than by arguing for a tick; what was changed is recorded below, along with four things the
maintainer should agree to or refuse before `/speckit-plan`.

### What the first pass found, and what was changed

**"No implementation details" and "Success criteria are technology-agnostic" both failed**, on the
same four lines. FR-016 read *"A learner's photograph MUST NOT occupy `localStorage`"* and SC-014
and SC-021 named the same facility and then cookies, headers and query strings. A requirement that
names the place rather than the constraint is also a weaker requirement: it says nothing about a
browser that changes its quota model, and nothing about a third place nobody has thought of.

FR-016 now states the obligation — adding photographs must not be able to stop progress being
recorded, and they must not share that record's storage budget however full the gallery becomes —
and carries the measurement as its stated reason in italics. FR-017 says "a store intended for files
of their size" rather than naming one. SC-014 is now an outcome a person can check by filling the
gallery and then using the course. SC-021 names the kinds of place a value travels, not the four
examples.

The **Context** section still names modules, line numbers, error names and file sizes, deliberately,
as every specification since 006 has. It is labelled as verified facts rather than requirements, and
a requirement grounded in a measurement has to be able to say what was measured. The requirements
themselves are now free of it.

### Four things that needed the maintainer's agreement — all four answered

Answered in the clarification session of 2026-12-31 and recorded in the specification's own
`## Clarifications` section. **Two were answered against this specification's recommendation**, and
both are written up with what they cost rather than quietly adopted.

1. **Where a photograph lives (FR-016, FR-017). → `localStorage`, beside the progress record.**
   The first draft refused that store on measured grounds and asked for one meant for files, which
   would have been this project's first asynchronous storage and its first store outside spec 007's
   module. The maintainer kept the simpler store with the measurement in front of them. **It is
   still the decision the whole specification rests on**, and what it costs is now written into
   FR-016 as a declared ceiling, into FR-016a as a reported refusal, and into FR-019 as a photograph
   reduced rather than kept whole. Also rejected, as before: keeping nothing, which makes "see what
   they have made" false, and keeping photographs for the current visit only, which makes a gallery
   a slideshow.

2. **Five images becomes one (Assumptions). → Five stands.** The first draft proposed one picture
   and $0.01, moving four and $0.04 to a new roadmap entry as spec 009 moved 39 and $0.39 to entry
   013, on the reasoning that six eight-step lessons already photograph the stages fifty-four times
   over. The maintainer judged a worked example of a whole project to be a different thing from a
   step of one lesson and kept all five. **Nothing moves**: the roadmap row, `imagery/budgets.json`
   and the total of 140 and $1.40 are all untouched, where the alternative would have edited two of
   the three. FR-002a and FR-002b were added to give the other four somewhere to attach and to keep
   their subjects in front of the maintainer before a prompt exists.

3. **A learner may write captions (FR-031 to FR-034). → Yes, and the course always describes.**
   Captions stay: it remains the only place in the whole course where a learner's own words reach
   the interface, in one language by definition, checkable by no gate. What changed is what a
   caption is *for*. The first draft used it as the photograph's description wherever one existed,
   which made *"finally!"* the only thing a learner using a screen reader was given. The course now
   supplies every description from its own catalogue and the caption is shown beside it, so a
   learner using a screen reader gets both — never less, and more wherever a caption was written.
   Refusing captions altogether was offered and declined.

4. **Clearing all progress destroys the photographs (FR-022). → Yes, confirmed beforehand.** It is
   the only thing in the course that cannot be done again: a step number can be walked a second
   time, a photograph cannot be retaken. The specification requires the confirmation to say so beforehand. Sparing them is the
   alternative, and it means a learner who asked to be forgotten is not.

**What each answer was.** (1) Photographs are kept in `localStorage` beside the progress record,
not in a store meant for files. (2) Five images and $0.05 stand as the roadmap declares them: the
finished project and four worked examples. (3) Captions stay, and the course supplies every
description itself. (4) Clearing all progress takes the photographs, with the confirmation saying so
first.

**Answer (1) forced a fifth question, and that one changed a requirement.** Base64 expansion was then
measured on a real course file at **1.3334**, which makes a 5 MB phone photograph **6.67 MB of
characters** — past Safari's documented ceiling on its own. The first draft forbade resizing and
refused anything oversized, which in the chosen store would have refused nearly every phone
photograph. FR-019 now requires the course to reduce a photograph and to say so beforehand, and
FR-016's obligation became a declared ceiling rather than a separation. FR-016a was added because
spec 007's writer swallows a refusal and this feature's must not.

**One finding of the session's own, not asked for.** FR-034 made a learner's caption the
photograph's description wherever they wrote one, and the honest table already admitted a caption
reading *"finally!"* describes nothing. Always supplying the course's description and showing the
caption beside it gives a learner using a screen reader both, never less — strictly better and with
no conditional. Offered as an option, chosen, and FR-034 rewritten.

**Three gaps closed without a question**, each recorded as an assumption rather than passed to the
plan: what the gallery shows a learner who has added nothing, whether removing one photograph is
confirmed first, and whether FR-008 and SC-006 stay in this branch. All three had a defensible
default and none changes the size of the work.

### Two consequences that arrived with the answers

Neither was visible before the session, and both are now rows in the honest table rather than
discoveries for the implementation.

**Reducing a photograph re-encodes it, and re-encoding discards embedded metadata** — an orientation
flag, a location, a capture time. FR-026 said the feature reads and strips nothing and therefore
removes nothing; the second half stopped being true the moment reduction was required. It now
records the loss as a consequence rather than claiming a protection, and the orientation edge case
says a photograph the camera marked as rotated may appear rotated.

**Which stage each of the four worked examples shows is still nobody's decision.** FR-002b puts it
in front of the maintainer before any prompt exists, on spec 010's precedent, where twelve pictures
were nearly commissioned against subjects nobody had named.
