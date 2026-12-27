# Implementation Plan: First real unit of content

**Branch**: `006-course-content` · **Spec**: [spec.md](spec.md) · **Date**: 2026-12-27

## Summary

Author the opening unit — six lessons, forty-eight steps, two languages — and prove the content model
by using it rather than by testing it. The model gains **no new type**. What it gains is the first
inedible material in shipped content, ten decorations whose edibility is the lesson, one message key,
and a register that makes every claim about the world checkable by a person.

## Technical Context

| | |
| --- | --- |
| **Language** | TypeScript 7.1.2, strict, `noUncheckedIndexedAccess` |
| **Runtime floor** | Node 22.22.2 |
| **New dependency** | **None.** No decision here needed one |
| **New types in `core`** | **None.** One message key is added to `MESSAGE_KEYS` |
| **New components in `src/ui`** | **None**, deliberately (research D3) |
| **New scripts** | `scripts/check-claims.mjs`, run inside `lint` |
| **Content volume** | ~48 steps, ~1,700 lines, split one module per lesson |
| **Imagery** | 68 images, $0.68, already declared in `imagery/budgets.json`, generated in two batches |
| **Gate baseline (T001)** | `npm run check` **11,415 ms**; `npm run check:built` **3,949 ms** |

## Constitution Check

| Principle | Status |
| --- | --- |
| I · Content-engine separation | **Pass.** Everything new is content. `core` gains one message key and no type; the engine is untouched |
| II · English codebase, bilingual interface | **Pass.** Spanish authored first, English as its own text; all code, comments and commits in English |
| III · Spec-driven, one PR per spec | **Pass.** One branch, one pull request |
| IV · Tested before merge | **Pass**, with a limit this plan states four times: no test reads prose for truth |
| V · Secrets never in the repository | **Pass.** The run reads `.env` through the spec 005 tool; nothing is committed |
| VI · Honest and safe instruction | **The subject of the spec.** Edibility derived, not declared; three warnings per inedible decoration; hazards typed |
| Image budget declared before implementation | **Pass.** 68 / $0.68, already in `imagery/budgets.json` |
| Dependencies justified | **Pass.** None added |

## Phases

1. **Vocabulary.** Materials from 2 to 6, including the first `edible: false`; tools; the ten
   decorations. The two comment corrections. Nothing references them yet.
2. **The derived warning.** `safety.chokingHazard` in `MESSAGE_KEYS` and both catalogues; the three
   warnings rendered for an inedible decoration in the existing views. No new component.
3. **The register and its check.** `claims.md` and `scripts/check-claims.mjs`, wired into `lint`,
   **before** the content it governs, so the content is written against a live gate.
4. **Lessons 1 and 2.** The two material-specific lessons, including the `heat` hazard and the first
   inedible decoration end to end. Batch one of the imagery, eight images, then stop for the style.
5. **Lessons 3 to 6.** The four either-material lessons, each producing a pair. Batch two of the
   imagery.
6. **The placeholder leaves.** Content first, then the asset, then the manifest (research D9).
7. **Documentation and the pull request**, laid out for the review order in research D10.

Phase 3 before phases 4 and 5 is the same discipline as spec 005's phase 3: build the guard before
the thing it guards.

## Deviations and limits

| Deviation | Why it stands |
| --- | --- |
| **No gate reads prose for truth.** The register makes claims checkable, not true. A row can disagree with its step and every check still passes | Comparing two sentences for agreement is reading. Nothing here does that, and a check that appeared to would be worse than none |
| **A claim never recorded is invisible to the check.** Check 9 scans learner-facing prose for digits and fails on an unreferenced one, which catches an unrecorded duration or quantity — **digits only** | "Leave it overnight" and "safe to handle" pass untouched. Narrowing the hole is worth doing; closing it is not possible without reading |
| **The check never fetches a source.** A row citing a page that says the opposite passes | Fetching would prove the page exists, not that it supports the claim. The maintainer reads the sources |
| **No gate checks an image against its step.** `imagery:check` never looks at the picture | FR-031 says so in the requirement itself. A beautiful wrong picture teaches the wrong thing convincingly, and only a person catches it |
| **The author cannot verify their own translation.** FR-025 rests entirely on the maintainer | A back-translation by whoever wrote the text is circular. The pull request's job is to put both halves on one screen |
| **The register's check joins `lint` in phase 5, not phase 4.** It refuses to pass when it resolved no content, so while the course modules do not exist it fails by design | That refusal is the point — spec 005's `out/ NOT SCANNED` lesson — so the check is written and proved in phase 4 against a temporary tree, where each of its ten failures was made to fire one at a time, and wired into `lint` in the commit that brings the content it checks |
| **Phase 2 cannot be independently green, and the phases merged.** Declaring the vocabulary before any lesson uses it makes spec 002's `W-UNUSED-DEFINITION` fire ten times, and `tests/integration/real-content.test.ts` asserts the shipped content has no warnings | The rule is right: vocabulary with no consumer *is* drift, which is what it was written to say. So the declarations ride with the lessons that use them instead of landing in a phase of their own. Found by committing phase 2 and watching the gate go red; the commit was undone rather than the rule weakened |
| **The choking warning covers inedible decorations only** | Derived from `edible: false`, so it cannot be forgotten. A small hard *edible* piece is food; that case is a lesson tip and nothing enforces it (research D1) |

## Out of scope

Learner progress beyond spec 004 — spec 007. Printable templates — spec 008. Any unit beyond this
one. Any change to the layer rules, the i18n resolver, or the imagery pipeline beyond declaring this
spec's assets.

## Artifacts

- [research.md](research.md) — D1 to D10, and two corrections
- [data-model.md](data-model.md) — what changes, by file; materials, decorations, the claim
- [contracts/claims.md](contracts/claims.md) — C1 to C8: the register's check, and what it cannot do
- [quickstart.md](quickstart.md) — nine scenarios; only §8 spends money
