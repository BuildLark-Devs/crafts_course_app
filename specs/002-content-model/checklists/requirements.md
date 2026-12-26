# Specification Quality Checklist: Core content model and engine contracts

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

Status: 16 of 16 pass. Two defects were found during the first validation pass and corrected before
this checklist was marked.

**FR-021 was not testable.** It originally read that content must not express anything "the
presentation layer would have to guess about", which states an intention rather than a rule a build
could check. It was replaced with a checkable one: every optional field must have a stated meaning
when absent. The intention survives; the hand-waving does not.

**SC-008 duplicated SC-002.** Both asked whether a reader unfamiliar with the validator could act on
its output. SC-008 was removed and SC-002 was sharpened to carry the measurement, so the criterion is
counted once.

**Amended during planning, 2026-12-26.** The Constitution Check at the start of `/speckit-plan`
found that this specification was thinner than the constitution requires, in four places. The
constitution governs, so the specification was corrected rather than the gate waived:

- Estimated working time was optional (FR-017). The constitution requires every lesson to declare
  one. Now required.
- Principle VI requires a precaution to come before a step involving heat, blades or wire. Prose
  cannot enforce placement, so steps now declare their hazards as data and a declared hazard without
  a precaution fails the build (FR-022, FR-023).
- Principle VI requires material substitutions to be stated explicitly and never implied. The model
  now carries them, and rejects a substitution that changes edibility: offering cold porcelain in
  place of fondant is exactly the swap that must never pass (FR-024).
- The constitution requires decorations to be filterable by occasion. The browsing belongs to spec
  009, but the field belongs to the decoration, so it is modelled now (FR-025).

This took the specification from 21 requirements to 25, and from ten entities to eleven.

Two observations carried forward to planning rather than resolved here, since both are design
decisions rather than specification gaps:

- FR-013 requires that crafts be declared as content. This rules out a closed list of crafts in the
  shared vocabulary, which is the obvious implementation and the wrong one. The plan must say how
  the vocabulary describes a craft without enumerating the crafts.
- FR-011 and FR-009 place edibility on the material and require the decoration to restate it. The
  plan must decide whether the decoration's declaration is checked against its materials at build
  time only, or made unrepresentable when inconsistent. The specification requires the former; the
  latter would be stronger if it is achievable without contorting the model.

Terminology note: this specification uses "shared vocabulary" where the constitution and spec 001
say `src/core`, and "engine" as the constitution defines it. The intent is that a reader who has not
read the layer rules can still follow the requirements.
