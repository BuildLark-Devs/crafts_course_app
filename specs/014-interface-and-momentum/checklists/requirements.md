# Specification Quality Checklist: Interface and momentum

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
- [ ] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] Success criteria are technology-agnostic (no implementation details)
- [x] All acceptance scenarios are defined
- [x] Edge cases are identified
- [ ] Scope is clearly bounded
- [x] Dependencies and assumptions identified

## Feature Readiness

- [ ] All functional requirements have clear acceptance criteria
- [x] User scenarios cover primary flows
- [x] Feature meets measurable outcomes defined in Success Criteria
- [x] No implementation details leak into specification

## Notes

**12 of 16 items pass.** All four unchecked items trace to the same three markers, exactly as spec
013's first draft did, and all four will close together when those three are settled:

- **FR-008** — whether the navigation appears on a **step** page. A step page's whole purpose is the
  control that advances it, and a persistent bar competes for the same thumb. Present everywhere,
  hidden on steps, or present but recessive are three different courses to work through on a phone.
- **FR-021** — how a milestone stops being shown. **This is the one found by writing the
  specification**, not inherited from the brief: "fires and then goes away" requires remembering it
  was seen, and remembering is new stored state that FR-016 forbids. The options are to repeat it,
  to turn it into a permanent quiet state, or to amend FR-016 explicitly and accept one new value.
  The contradiction is stated rather than resolved by quietly adding a key.
- **FR-025** — whether the personal destination becomes an address of its own. It lives inside the
  final project page today, which is what made it invisible; moving it adds two built pages and
  changes an address spec 011 shipped, which breaks any bookmark a learner has.

*Scope is clearly bounded* is unchecked because of FR-021 and FR-025 specifically: Out of Scope
excludes changes to the stored shapes "except as FR-021 may force", and FR-027 preserves every
address "except where FR-025 is decided otherwise". Both are conditional edges, and a conditional
edge is not a bounded scope. Settling the two markers removes both conditions.

**What stays unverifiable is unverifiable by nature**, and is stated in the fifteen-row honest table
rather than worked around. Row 2 is the sharpest and deserves repeating here: **whether this
methodology actually keeps anybody from abandoning the course cannot be established by a gate or by
a person.** There are no learners, no analytics and no telemetry, and this project collects none. It
is recorded as a belief with its reasoning — not as a measured outcome, and not as a claim the build
appears to make. Row 1 is its companion: no gate can see whether the interface is good-looking.
