# Specification Quality Checklist: Interface surfaces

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

## What each item was judged against

| Item | What made it pass, and what was changed to get there |
| --- | --- |
| No implementation details | No language, framework or library is named in any requirement. **Three places were changed to get here**: FR-023, SC-005 and one acceptance scenario each said *JavaScript*, and now say *executable payload*, which is both language-neutral and what the budget check actually measures. The test environment is named twice in the honest table, which is a statement about **what a gate can see**, not an instruction about how to build anything |
| Written for non-technical stakeholders | The requirements are. The honest table is not, and is not meant to be: it exists so that a reader of this project knows which claims a machine checks and which a person must. That convention is eight specifications old |
| Requirements are testable and unambiguous | Several are aesthetic — FR-001's *visible but quiet edge*, FR-002's tints — and no sentence can make an appearance precise. They are disambiguated by a reference rather than by prose: **the five approved mockups ship in the repository**, and the specification says in its opening that where it and a mockup disagree, the mockup is right. The honest table then says, row by row, that a person is the verifier for each of these |
| Success criteria are measurable | SC-005, SC-006, SC-007, SC-008, SC-010, SC-011, SC-012 and SC-013 are figures or absences a gate reports. SC-001, SC-014 and SC-015 are judgements, and each names who makes it |
| Success criteria are technology-agnostic | True after the change above. SC-006 speaks of *ceilings* and SC-005 of *executable payload* rather than naming what the payload is written in |
| Edge cases are identified | Eleven, and **four of them are defects that would ship looking correct**: a chip row that overflows with no visible scrollbar, two columns at 320 px, a caption longer than its tile, and a ring that flashes before the record is read |
| Scope is clearly bounded | Eight exclusions, and five refusal requirements (FR-043 to FR-047) that say no rather than *not now* |
| No implementation details leak | The one deliberate exception is FR-031, which requires that a real file chooser stay underneath the gallery's new appearance. That is a platform capability and a correctness constraint — nothing else can open a device's picture library — not a choice of technology |

## Notes

- **Zero `[NEEDS CLARIFICATION]` markers, and that is a claim worth checking rather than a boast.**
  Every decision the brief asked for was settled by reading the five approved mockups, the live
  deployment, or the code — not by choosing a default. The one question that looked like a
  clarification, *where does the mockups' minute figure come from*, was answered by reading the
  content: `estimatedMinutes` is authored per lesson and spec 014 already prorates it. So no
  requirement here invents a duration, and one that would have been wrong was never written.
- **One decision was deliberately left to the plan**: whether a ring is drawn as vector artwork or
  by the stylesheet. FR-006 to FR-011 say what a ring must show, must announce and must not do;
  how it is drawn is a plan decision with no user-visible consequence, and putting it here would
  be the implementation detail the first checklist item forbids.
- **The honest table has twenty-six rows**, the longest in this project — 012 had twenty-two, 013
  seventeen, 014 nineteen and 015 nineteen. That is proportionate rather than padded: this is a
  specification almost entirely about appearance, and appearance is the one thing no gate in this
  repository can see. It was twenty-four before the clarification session added two.
- **Re-validated after clarification on 2026-12-31, and still 16/16 with no marker toggled.** Five
  questions were asked and answered and the maintainer added a sixth item unprompted. Four answers
  confirmed what the specification already said; **one overturned a recommendation** and added a
  page per unit, which is recorded as an amendment in the specification itself rather than absorbed
  — it changes the built page count from 403 to 415, narrows FR-045 and changes one existing test.
  The specification grew from 49 requirements to 63 and from 15 success criteria to 17.
