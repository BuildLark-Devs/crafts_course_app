# Specification Quality Checklist: Accessibility, performance and offline

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-12-31
**Feature**: [spec.md](../spec.md)

## Content Quality

- [x] No implementation details (languages, frameworks, APIs)
- [x] Focused on user value and business needs
- [x] Written for non-technical stakeholders
- [x] All mandatory sections completed

## Requirement Completeness

- [ ] No [NEEDS CLARIFICATION] markers remain
- [x] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] Success criteria are technology-agnostic (no implementation details)
- [x] All acceptance scenarios are defined
- [x] Edge cases are identified
- [x] Scope is clearly bounded
- [x] Dependencies and assumptions identified

## Feature Readiness

- [ ] All functional requirements have clear acceptance criteria
- [x] User scenarios cover primary flows
- [x] Feature meets measurable outcomes defined in Success Criteria
- [x] No implementation details leak into specification

## Notes

**14 of 16 pass. The two that do not are the same two questions, and they are deliberate.**

FR-023 and FR-028 carry `[NEEDS CLARIFICATION]` markers, which fails *no markers remain* and, because
those two requirements have no acceptance criteria until they are answered, also fails *all
functional requirements have clear acceptance criteria*. Both are scope questions that no reasonable
default settles, which is the one case the command reserves markers for:

1. **FR-023 — is offline in scope, and in what form?** The research changed the question rather than
   answering it. The expected obstacle was that the check refusing network code in the application's
   own source would refuse what offline needs. It would — but the directory a static site puts such a
   file in is examined by **nothing at all**, so offline could be added today and no gate would see
   it. That makes offline *possible* and makes the protection *hollow*, which are different problems
   with different answers. Guessing here would set or drop a whole third of the roadmap's stated
   scope for this entry.
2. **FR-028 — may a tool be added that can see a rendered page?** The gates cannot see one, so a large
   part of an accessibility audit cannot be repeated by the build. A tool would close much of that
   gap and would be the first dependency added for a reason other than building the thing. The
   project's standing rule is to stop and say so rather than add one, and that is what this marker
   does.

**Everything else was decided rather than asked**, with what was rejected recorded beside it in
Assumptions: the borders at 1.35:1 are decorative; a dark scheme is out of scope; lazy loading
affects two page kinds and not a lesson step; explicit dimensions stay.

**Resolve both in `/speckit-clarify` before `/speckit-plan`.** They are scope questions, and
answering them after planning would invalidate the plan.
