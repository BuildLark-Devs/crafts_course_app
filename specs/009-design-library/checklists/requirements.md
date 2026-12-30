# Specification Quality Checklist: Design library by occasion

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-12-30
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

## Re-validation after clarification, 2026-12-30

Five questions were asked and answered. **16/16 → 16/16**: no item changed state, but two were
passing for weaker reasons before and are now passing properly.

- **Requirements are testable and unambiguous** was passing with a noted reservation: FR-021 was a
  MAY, which is a requirement nobody can test. Clarification settled it as a MUST, user story 5 moved
  from P3 to P2, and no normative MAY remains anywhere in the specification.
- **No implementation details leak into specification** held, but clarification found something
  worse than a leak: **FR-009 was in breach of the constitution.** Principle VI requires every
  decoration to be labelled with the material it is made of, and FR-009 listed the craft instead.
  The model distinguishes them — fondant is a craft, fondant paste and gel colour are materials — so
  the requirement would have been unmet while appearing met. FR-009 now names materials and FR-009a
  forbids the substitution.

Two gaps were found that never reached a question, because each had one defensible answer and the
five slots went to decisions with real alternatives. Both are recorded in Assumptions and marked as
decided rather than asked, so the maintainer can overrule either without reading code: **the library
is reached from the localised home page**, and **designs are listed in course order**. Had neither
been written down, both would have been settled silently during implementation.

## Notes

Two items failed on the first pass and were fixed rather than argued away.

**Scope is clearly bounded** failed: the specification had no Out of Scope section at all. The
boundaries existed only in the request that produced it, which is not where a reader looks. A section
was added naming the later specs, the content this feature does not author, and four things a reader
would reasonably assume were included — search, sorting, a saved filter and a page per design — each
with why it is not.

**Dependencies and assumptions identified** failed: assumptions were thorough but dependencies were
mentioned only in passing. A section was added, and writing it surfaced something the roadmap gets
wrong: it names 002, 005 and 008, but this feature also reaches a lesson's address and reads the
stored progress record, so **004 and 007 are depended upon in fact**. That is recorded in the
specification rather than left for the plan to discover.

Three judgements worth stating, since each could be read as a failure of the first or last item:

- **SC-012** names the gates and the dependency list, which is an implementation detail by the strict
  reading. It is kept because every specification from 001 onwards carries the same criterion, and a
  reader of this repository would find its absence stranger than its presence.
- **SC-010** is marked in the specification itself as a person's judgement that no gate establishes.
  That is not a measurability failure; it is FR-031 being obeyed, and specs 005, 007 and 008 all do
  the same.
- **FR-021** is a MAY, which weakens its testability. It is deliberate: user story 5 is the only one
  that can be cut, and the requirement is written so that cutting it leaves nothing dangling. The
  invariant that matters either way — that nothing is written to the stored record — is FR-022 and
  SC-009, both unconditional.

One thing a reader should not mistake for an oversight: the specification declares **six pictures and
$0.06** against the roadmap's forty-five and $0.45, and requires both the roadmap and the budget file
to be corrected. That is a deliberate contradiction of a committed artefact, argued in the
specification's opening section, and it is the single most important thing for the maintainer to
agree or reject before planning begins.
