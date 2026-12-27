# Specification Quality Checklist: Reference imagery pipeline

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

Sixteen of sixteen pass. Three things were decided during validation rather than left to the plan,
because each would otherwise have been settled by whoever implemented it.

**The provider is named and the tool is not an abstraction over providers.** Naming Higgsfield in
the assumptions edges towards implementation detail, and leaving it out would have been worse: a
specification that says "an image provider" invites a plugin layer for a project with one account,
one maintainer and one provider. The requirements themselves name no provider, no endpoint and no
transport; the assumption records which one exists and that generalising it is work nobody asked
for.

**Two maintainer decisions were put to the maintainer rather than assumed**, since both are theirs
and neither has a defensible default:

- The prototype's gallery is retired without replacement (FR-028). A review surface would have to be
  an interface that never reaches the published output, which is another guarantee to keep for a
  convenience nobody has yet needed.
- Only the optimised file is committed (FR-017). Keeping the provider's originals would let the
  maintainer re-optimise without paying again, at the price of possibly hundreds of megabytes in a
  history git never forgets. Regeneration costs about a cent an image and the ledger holds the
  prompt.

**One requirement is about something that is currently true by accident**, and that is deliberate.
FR-009 to FR-012 say the published output contains no credential and no way to generate. Today that
holds because nobody wrote the code, which is not the same as it being prevented. These are
requirements rather than observations precisely because the difference is the whole point of the
feature.

### One thing a reviewer should weigh

SC-003 says a learner cannot cause a generation request "because the shipped output contains nothing
that could make one". That is an argument from absence, and absence is what the gates can actually
check: no endpoint, no credential, no import path. It is not a behavioural test of a learner
clicking things, and it should not be read as one. The plan should say so where it says what each
gate refuses, as spec 004 did with the touch targets.
