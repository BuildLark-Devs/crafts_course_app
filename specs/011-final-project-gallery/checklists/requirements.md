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

### Four things that need the maintainer's agreement or refusal

Each changes the size of the work, and none of them is a detail the plan can settle quietly.

1. **Where a photograph lives (FR-016, FR-017).** This specification refuses `localStorage` on
   measured grounds and asks for a store meant for files. That means this project's first
   asynchronous storage, its first store outside spec 007's module, and its first code that accepts
   bytes from the learner — the repository has no `FileReader`, no file input and no second store
   anywhere today. The alternatives are smaller and worse: keeping nothing, which makes "see what
   they have made" false, or keeping photographs for the current visit only, which makes a gallery a
   slideshow. **This is the decision the whole specification rests on.**

2. **Five images becomes one (Assumptions).** The roadmap and `imagery/budgets.json` both declare 5
   and $0.05. Checked against the content, one is needed: a photograph of the finished project. The
   other four and $0.04 move to a new roadmap entry rather than being deleted, exactly as spec 009
   moved 39 and $0.39 to entry 013, and the total stays 140 and $1.40. If the maintainer wants
   worked examples of intermediate stages, the figure goes back up and so does the content phase.

3. **A learner may write captions (FR-031 to FR-034).** It is the only place in the whole course
   where a learner's own words reach the interface, and it brings the only text no gate can check: a
   caption has one language by definition, cannot be translated, and `A caption reading "finally!"
   satisfies every gate and describes nothing to somebody who cannot see the picture` — which is a
   row in the honest table rather than a problem to be solved. Refusing captions is a defensible
   smaller specification.

4. **Clearing all progress destroys the photographs (FR-022).** It is the only thing in the course
   that cannot be done again: a step number can be walked a second time, a photograph cannot be
   retaken. The specification requires the confirmation to say so beforehand. Sparing them is the
   alternative, and it means a learner who asked to be forgotten is not.

### One thing found while writing this that is not a decision

The course's `description` has read *"Placeholder description. The first real unit arrives with spec
006"* since spec 002, in both languages, and six specifications have shipped past it. This is the
first specification since 002 to touch `Course` at all, so FR-008 replaces it. If the maintainer
would rather it stayed out of this branch, FR-008 and SC-006 come out together.
