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

- [ ] No [NEEDS CLARIFICATION] markers remain
- [ ] Requirements are testable and unambiguous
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

**13 of 16 passing. The three that do not all have the same cause**: FR-007, FR-016 and FR-028
carry a `[NEEDS CLARIFICATION]` marker each, and a requirement nobody has answered yet is neither
unambiguous nor has an acceptance criterion. They were left open deliberately rather than guessed,
because each has real alternatives with different costs and no safe default:

| Marker | What is open | Why it was not guessed |
| --- | --- | --- |
| **FR-007** | The installed application's name, in a bilingual course that shows **one** label under one icon | The two root documents exist precisely because the document language must match the text. Choosing English silently would undo that decision outside the specification that made it |
| **FR-016** | The display mode | One mode makes it feel like an application and removes the back button a learner leans on; another keeps a minimal chrome that one platform honours and the other ignores. The cost lands on the step page, which carries no section navigation |
| **FR-028** | Whether the untranslated page title found here is fixed here | It is a real defect on every built page in both languages, and it is also scope this specification did not set out to take |

Resolve them with `/speckit-clarify` before `/speckit-plan`.

**Row 19 of the honest table must not be softened.** Whether an installed course is something a
learner keeps on their home screen cannot be established by a gate **or by a person**: there are no
learners, no analytics and no telemetry. It is a belief with its reasoning and must never become a
claim the build appears to make.
