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

16 of 16. Forty-one requirements, fourteen success criteria, five user stories, nine edge cases.

**Three decisions need the maintainer's agreement or refusal before planning.** Each is recorded in
Assumptions with what was rejected, and each would change the size of the work if answered the other
way.

1. **Nothing is stored, and the roadmap entry is corrected (FR-030).** The roadmap says a checkpoint
   contributes to progress. Storing an answer means a new key by name, a migration and merge rules for
   something with no sensible merge, and it would keep the one thing FR-019 forbids the course to
   reason about. The cost is real: a learner who reloads loses their answers. **This deliberately
   contradicts a committed artefact.** If the maintainer wants answers remembered, this becomes a
   substantially larger specification.
2. **Twelve new pictures and $0.12 (FR-035 to FR-038).** The figure matches what
   `imagery/budgets.json` and the roadmap's table already declare, so nothing moves — but it was
   arrived at by checking the content, not by accepting the number. Every existing photograph shows the
   correct state and none shows a fault, so a comparison needs a matched pair made for it. Reusing a
   step photograph as the right half would cost $0.06 and compare two different framings.
3. **A checkpoint is required of every lesson (FR-001).** This breaks the build until all six exist,
   exactly as spec 006's cover and spec 009's picture did, and it means every future lesson needs one
   before it can ship.

**Two things that look contradictory and are not.** FR-030 edits `docs/ROADMAP.md`; FR-038 leaves its
budget table and `imagery/budgets.json` alone. The edit is to the entry's prose about progress, not to
its numbers.

**What no gate will establish**, carried into the plan's honest table: whether a question is a fair
check of its step, whether a comparison's pictures show the fault they claim and are a matched pair
(SC-013, already marked a person's judgement), whether a reason explains rather than asserts, and
whether the Spanish carries the same care as the English.
