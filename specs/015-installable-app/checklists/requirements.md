# Specification Quality Checklist: Installable application

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-12-31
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

**16 of 16 passing, from 13 of 16.** The three that failed all had the same cause — FR-007, FR-016
and FR-028 each carried a `[NEEDS CLARIFICATION]` marker — and all three were answered on
2026-12-31. The answers are recorded in `## Clarifications` and applied where they belong rather
than appended as a list.

| Was open | Answer | Where it landed |
| --- | --- | --- |
| **FR-007** | One manifest per locale | FR-007, FR-007a, FR-007b; **amends FR-003**, which now requires two distinct identities; SC-013 and SC-014 |
| **FR-016** | Standalone, no browser chrome | FR-016; **makes FR-017 load-bearing** rather than tidy |
| **FR-028** | Fix the two layout titles and stop | FR-028, FR-028a; a title per page named in Out of scope |

Two more were found and answered in the same session, neither of which had been marked:

| Found | Answer | Where it landed |
| --- | --- | --- |
| What the icon actually shows | The five-petal blossom **and** the cutter | FR-008a, FR-012a, honest row 21 |
| The first offline launch | Leave it failing and promise nothing | FR-022a |

**Two things here are not tidy and must not be tidied.**

The icon answer is the one option that was **flagged as risky before it was chosen**: two
overlapping shapes are what loses definition first at the size a home screen draws an icon. The
maintainer chose it knowing that. FR-011 was therefore left exactly as it was, FR-012a requires the
icon to be seen at that size before it ships, and honest row 21 says a pair of eyes is the check.
If the two elements cannot both be legible, the specification says so and the decision goes back.

**Row 19 of the honest table must not be softened.** Whether an installed course is something a
learner keeps on their home screen cannot be established by a gate **or by a person**: there are no
learners, no analytics and no telemetry. It is a belief with its reasoning and must never become a
claim the build appears to make.

This file was not limited to toggling three boxes, because the Notes said the three markers were
open and told a reader to run `/speckit-clarify`. Leaving that in place would have been a false
record rather than a small diff.
