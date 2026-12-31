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

## Notes

**16 of 16 pass** after the clarification session of 2026-12-31. The two that failed were the two
`[NEEDS CLARIFICATION]` markers and the acceptance criteria they blocked; both are now answered and
recorded in the requirements rather than appended as a list.

**FR-023 — offline is in scope, at its widest reading**: every visited lesson, its steps, its
printable templates and its photographs. The maintainer chose this against the recommendation to
defer it, which is recorded here because the recommendation was wrong about the obstacle. Two things
were checked rather than assumed before the answer was integrated:

- **The constitution does not forbid it.** Its words are "no **server-side** execution to serve a
  lesson"; `CLAUDE.md` paraphrases that as "no request-time code", which is looser than the rule it
  describes. Offline runs on the learner's device and serves bytes pre-rendered at build time, so
  both the pre-rendering requirement and the no-server requirement hold. `CLAUDE.md` is the document
  that must be corrected, per its own governance clause.
- **The cost was measured, not guessed**: 6.63 MB for the whole course in both languages, about
  757 KB for one lesson in one language, plus 628 KB of shared code stored once.

**FR-028 — a tool may be run by hand and must not be installed or gated.** A gate reporting
"accessible" because a tool did not complain is the unverifiable claim the constitution forbids, and
it would shrink the honest table by rows nothing had begun to check.

**Three questions were asked that the markers did not name**, and all three changed the specification:

1. **The budget had no figure.** Measuring one step page found **606 KB of code** against a **56 KB**
   photograph — nine times the content, in a pre-rendered course navigating by plain anchors. The
   budgets are now 650 KB for the code and 700 KB for a step, photographs deliberately outside both
   so spec 013's thirty-nine images break nothing, and FR-013a states that the code is the problem.
2. **A stale lesson is a safety question here.** This course declares hazards and the precaution
   precedes the instruction by design, so FR-024 makes "an online learner reading a superseded
   precaution" unrepresentable rather than unlikely: the stored copy is used only with no connection.
3. **The reset does not remove stored lessons** (FR-025a). Spec 011 put the photographs in because
   they are the learner's and cannot be retaken; a stored lesson is a copy anyone may fetch again.

**Two things were resolved without asking**, because the repository settled them:

- **FR-022's extraction happens here.** The accessor imports nothing, so a module holding only it is
  a leaf all three may import; the cycle spec 011 described was between the reset and the clearers,
  which this does not touch. The fallback — carrying the honest-table row forward again — is recorded
  as rejected rather than silently dropped.
- **FR-003's skip link gets a message key in both catalogues.** Adding a key uses the
  internationalisation layer; it does not change it. Spec 011 added twenty-three under identical
  out-of-scope wording.

Ready for `/speckit-plan`.