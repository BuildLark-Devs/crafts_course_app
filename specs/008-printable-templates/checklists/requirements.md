# Specification Quality Checklist: Printable templates

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-12-30
**Feature**: [spec.md](../spec.md)

## Content Quality

- [X] No implementation details (languages, frameworks, APIs)
- [X] Focused on user value and business needs
- [X] Written for non-technical stakeholders
- [X] All mandatory sections completed

## Requirement Completeness

- [X] No [NEEDS CLARIFICATION] markers remain
- [X] Requirements are testable and unambiguous
- [X] Success criteria are measurable
- [X] Success criteria are technology-agnostic (no implementation details)
- [X] All acceptance scenarios are defined
- [X] Edge cases are identified
- [X] Scope is clearly bounded
- [X] Dependencies and assumptions identified

## Feature Readiness

- [X] All functional requirements have clear acceptance criteria
- [X] User scenarios cover primary flows
- [X] Feature meets measurable outcomes defined in Success Criteria
- [X] No implementation details leak into specification

## Notes

Re-validated 2026-12-30 after five clarifications. Still 16/16, and the spec is materially different.

**One answer corrected a factual error in the spec rather than filling a gap.** The first draft said
all four templated decorations were "flat and cut around an outline". The five basic shapes are a
ball, a teardrop, a log, a disc and a cone, rolled between the palms — reading the lesson showed it.
So a template is now two things, an outline or a size guide, and it declares which. That reshaped
user story 1, the key entities, nine requirements and an assumption.

**One answer widened the spec.** A template now appears both on the materials page and inside the
step, which means it joins the ordered blocks spec 004 fixed and checks in four places. FR-023 puts
it after the image and before the instruction — after the precaution, which is the ordering that
matters — and FR-024 requires its position to be checked the same way. The plan should expect this
to be the most delicate part of the work, because the gate that protects a warning before a blade is
the one being extended.

**Three items still rest on a person, and the spec says so.** SC-003 is settled with a ruler, SC-008
by printing on a domestic printer, and SC-004 by reading every new string in both languages. FR-040
requires the plan to carry a table of what the build cannot establish; this spec will need a longer
one than any before it, because nothing here can measure a hundred millimetres of paper.
