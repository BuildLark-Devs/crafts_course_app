# Specification Quality Checklist: Practice checkpoints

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

16 of 16, unchanged by the clarification session. **Fifty requirements, eighteen success criteria**,
five user stories, twelve edge cases — up from 41 and 14, because storing what a learner answered
turned out to be wanted and brought its own rules with it.

**Five questions were asked and answered on 2026-12-30.** Three of them reversed or sharpened what the
specification had decided on its own:

1. **Answers are stored after all.** The specification had decided to store nothing and to correct the
   roadmap; the maintainer chose to keep the roadmap's promise. FR-030 to FR-031a now describe a
   record of its own, holding per lesson only the identifiers of the questions answered correctly.
   **A wrong answer is kept nowhere**, which is both the shape that merges by union — spec 007's
   read-merge-write rule, so two tabs cannot lose each other's work — and the only shape incapable of
   describing how somebody failed.
2. **It is a record of its own, not a version 3 of spec 007's.** So spec 007's record keeps its key,
   its shape and its content, there is nothing to migrate because there is no earlier shape, and the
   clearing of all progress must take this record with it. The literal key name is deliberately not in
   the specification: spec 007 kept its own out too.
3. **The maintainer names the fault each comparison shows, before any prompt is written.** FR-036a and
   the shortlist beside it. Spec 009 established that a picture of the wrong thing passes every
   automated check there is, so the subject is settled by a person in advance.

The other two confirmed what was written: a checkpoint is required of every lesson, and each holds one
to three questions chosen per lesson by what that lesson needs — now FR-003a, so that the number is an
authoring decision and not one somebody makes silently during implementation.

**One decision was made rather than asked**, and the maintainer may still reject it at plan review:
FR-034, that the answer and the reasons are reachable before answering as well as after. It follows
spec 008, which withholds nothing from a learner who has not measured. Hiding them until an answer is
chosen would be theatre, since the reasons are in the page the browser was sent either way.

**What no gate will establish**, carried into the plan's honest table: whether a question is a fair
check of its step, whether a comparison's pictures show the fault they claim and are a matched pair
(SC-013, already marked a person's judgement), whether a reason explains rather than asserts, and
whether the Spanish carries the same care as the English.
