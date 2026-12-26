# Specification Quality Checklist: Internationalisation, English and Spanish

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

Status: 16 of 16 pass, after one contradiction found in the first validation pass was resolved.

**FR-011, FR-016 and FR-017 could not all three be satisfied as first written.** FR-011 forbids
deciding the locale at request time, because there is no server. FR-016 required a first-time
visitor to be given the language their browser prefers. FR-017 forbids showing text in one language
and replacing it with the other. Taken together those said: decide on the device, but never let the
learner see the decision happen.

They are now reconcilable, because FR-016 is confined to the single address that states no locale,
and that address is forbidden from showing course text while it decides. Every other address carries
its own locale and decides nothing. The resolution is recorded as an edge case as well as in the
requirement, because the reasoning is the part a reader needs.

Three decisions taken rather than deferred, each recorded in Assumptions where a reviewer can
overrule them:

- **Spanish is the default.** The constitution's own rationale for principle II says the learners
  are Spanish speakers. Defaulting to English would make most learners act before they can read.
- **No regional variants.** One Spanish, not es-CO and es-ES, although the vocabulary of sugar craft
  is regional and the course is written in Colombia. Splitting before there is content to split
  doubles the work for nothing.
- **No fallback between locales, for any string.** This is stronger than usual i18n practice, and
  it is deliberate. Completeness is guaranteed at build time, so a fallback can only ever hide a
  defect, and for a precaution before a step involving a blade it would hide it in the way that
  matters most. FR-007 and FR-008 state it; a reviewer who disagrees should say so now rather than
  after the player is built on it.

One item carried to planning rather than settled here: FR-009 forbids assembling a sentence from
separately translated fragments, and FR-002 requires the gates to catch a hardcoded string. Whether
the second check can also catch the first is a question for the plan; the specification states the
rule either way.
