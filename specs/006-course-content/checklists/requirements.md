# Specification Quality Checklist: First real unit of content

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-12-26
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

Two items were failing on the first pass and were fixed rather than argued away.

**"Reviewable in one sitting" was not measurable.** FR-015 and SC-008 both leaned on a number that
lived only in the Assumptions section, which makes a requirement unenforceable: a reviewer cannot
fail something whose threshold is a footnote. Both now name fifty claims, and the assumption
explains why fifty rather than forty or eighty.

**Three requirements are judgements, deliberately.** FR-024 (each language reads as its own text),
FR-028 (the images share a visual treatment) and FR-031 (no image contradicts its step) cannot be
checked mechanically. They are testable — a person can test them, and the acceptance scenarios say
how — but no gate will ever enforce them. FR-031 states this in the requirement itself rather than
leaving a reader to discover it, and the Assumptions section says plainly that no gate reads an
image or a sentence for truth. Writing a check that appeared to cover them would be worse than
admitting they are human work.

**One thing this checklist cannot assess.** Whether the craft content is correct is outside any
checklist. The specification's answer is the claims register: it does not make the content true, it
makes it checkable, and the maintainer is the one who checks.
