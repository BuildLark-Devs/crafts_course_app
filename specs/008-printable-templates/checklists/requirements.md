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

Three things found while validating, and what was done:

1. **A type name had leaked into the context section**, describing how pictures are stored rather
   than what a learner needs. Replaced with plain description: this course cannot currently hold a
   physical size.

2. **One success criterion is checked by a person and says so.** SC-008, that a template is legible
   printed in black and white, is settled by printing one. That is not a weakness to be papered
   over with a test that appears to check it — FR-029 requires the plan to carry a table of what the
   build cannot establish, and this spec will need a larger one than usual. "This line is sixty
   millimetres on paper" is not something any gate here can measure.

3. **No clarification markers were needed, but one decision deserves the maintainer's eye before
   planning: four templates, not six.** `fondant-colour-strip` is about colour rather than shape and
   `fondant-figure` is modelled in three dimensions, so a flat outline of either would look like
   help without being it. If the maintainer wants a template for the figure anyway — a size guide
   for its parts rather than an outline of the whole — that is a different entity and is cheaper to
   decide now than after the model is built around cutting around an outline.
