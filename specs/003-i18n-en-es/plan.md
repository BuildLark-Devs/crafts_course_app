# Implementation Plan: Internationalisation, English and Spanish

**Branch**: `003-i18n-en-es` · **Date**: 2026-12-26 · **Spec**: [spec.md](spec.md)

**Input**: Feature specification at `specs/003-i18n-en-es/spec.md`

## Summary

Every page is built twice, once per locale, under an address that states which. Every interface
string comes from one of two catalogues that must hold the same keys. Every user-facing text field
of course content carries both languages, so a half-translated lesson does not compile.

The resolver is handed one catalogue and cannot reach the other, which is how FR-007's no-fallback
rule stops being a convention. That is what keeps a Spanish reader from meeting an English warning
before a step with a blade.

No internationalisation library: the platform's `Intl` already does the part that is hard, and the
three things such libraries exist for are the three things this specification forbids or does not
need.

## Technical Context

| Aspect | Value |
| --- | --- |
| Language | TypeScript 7.1.2, strict, `noUncheckedIndexedAccess` |
| New dependencies | **None.** `Intl` is the platform. See research D1 |
| Routing | A `[locale]` segment with `generateStaticParams`; Next.js's own i18n routing does nothing under `output: 'export'` |
| Testing | Vitest, plus assertions over the built `out/` directory for SC-008 and SC-009 |
| New gate | `scripts/check-no-hardcoded-text.mjs` in the lint gate, since Biome has no such rule |
| Persistence | The learner's device. No account, consistent with the constitution |
| Performance goal | The gates stay inside the 120 s of spec 001's SC-003 |

No unknowns remain. All seven questions the specification deferred are settled in
[research.md](research.md).

## Constitution Check

| Principle | Status | How |
| --- | --- | --- |
| I · Content-Engine Separation | Pass | The engine reads text through a function and a locale it is given; it carries no wording and branches on no locale (FR-020, contract C3) |
| II · English Codebase, Bilingual Interface | **Pass, and this is the specification that makes it true** | Both catalogues complete by type and test, runtime switching, choice persisted, and a gate that fails on a hardcoded string. The deviation plan 002 recorded ends here |
| III · Spec-Driven Delivery, One PR per Spec | Pass | One branch, one pull request, reviewed before spec 004 begins |
| IV · Tested Before Merge | Pass | Completeness, blankness, routing and built-output assertions all in the gates |
| V · Secrets Never Enter the Repository | Pass | Nothing here touches credentials |
| VI · Honest and Safe Instruction | **Pass, strengthened** | A precaution in one language only does not compile. No code path can show a Spanish reader an English warning, because the resolver cannot reach the English catalogue |

### What the Constitution Check found

Principle II's last clause is the one worth quoting: *a change that introduces a user-facing string
in only one locale MUST NOT be merged*. Until now that has been a review obligation. This
specification makes it a compile error for content and a type error for the interface, which is the
difference between a rule and a guarantee.

The meeting of principles II and VI needed stating and is now stated in FR-008: safety text is
subject to the completeness and no-fallback rules without exception. The usual i18n practice of
falling back to a base locale would satisfy principle II's letter and break principle VI entirely,
because the page would look complete while showing a warning in a language the reader does not read.

### Deviations

| Deviation | Why | Expires |
| --- | --- | --- |
| None | The one deviation this project carried, untranslated placeholder text from plan 002, ends with this feature | — |

## Project Structure

### Documentation (this feature)

```text
specs/003-i18n-en-es/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/
│   └── requirements.md
└── contracts/
    ├── i18n.md
    └── catalogue-keys.md
```

### Source code

```text
src/
├── core/
│   ├── i18n/             # Locale, LocalisedText, MESSAGE_KEYS, the resolver
│   ├── content/          # fifteen text fields change type; no entity added or removed
│   └── validation/       # R-EMPTY-TEXT learns about locales. No other rule changes
├── engine/               # unchanged
├── content/
│   ├── catalogue/        # every name becomes a pair
│   ├── messages/         # the two interface catalogues
│   └── course.ts         # every string becomes a pair
├── ui/
│   └── LanguageSwitcher  # given both locales and where they lead; decides nothing
└── app/
    ├── (entry)/          # the one address with no locale. Carries no course text
    └── (localised)/
        └── [locale]/     # every page, built once per locale

scripts/
└── check-no-hardcoded-text.mjs

tests/
├── fixtures/             # rewritten: every string becomes a pair
└── unit/ and integration/
```

## What this does to spec 002, stated plainly

The largest change spec 002's work has taken, and small enough to be worth doing properly:

| What | Extent |
| --- | --- |
| Fifteen text fields in `src/core/content`, across the ten entities that carry user-facing text | Type changes. No entity added or removed |
| `R-EMPTY-TEXT` and `R-HAZARD-NO-PRECAUTION` | Both become per-locale. The plan first named only the first; the compiler found that the hazard rule reads `precaution.trim()`, which makes it the one this feature most had to revisit. The other fourteen error rules and the warning are untouched |
| `src/content`, `tests/fixtures` | Every string becomes a pair. Rewritten, both are small |
| Three test files | Read a text field and must now read a locale of one |
| `src/app/page.tsx` | Becomes the locale-resolving root; the placeholder moves under `[locale]` |

Untouched: the validator's entry point and guard, the diagnostic format and its tests, the
taxonomies, the layer rules R1 to R6, the authoring types' narrowing of identifiers, and every
convergence test from phase 8.

## Complexity Tracking

| Item | Simpler alternative rejected | Why |
| --- | --- | --- |
| No i18n library | `next-intl` | Research D1. The platform covers plurals and numbers; the library's three strengths are things this spec forbids or lacks. Close enough that a reviewer may overrule it |
| A resolver that cannot see the other catalogue | A resolver taking both, with a rule against using the second | That rule lasts until somebody adds `?? en[key]` to fix a blank. Removing the expression is stronger than forbidding it |
| `MESSAGE_KEYS` as a third authority | Deriving keys from the English catalogue | Deriving makes English authoritative, against FR-001. A key present only in English would be the definition of correct |
| `LocalisedText` with two named fields | `Record<Locale, string>` | A map reads as though a locale could be absent and invites a third key |
| One content tree with localised leaves | Separate content files per locale | Duplicating the tree lets a lesson gain a step in one language and not the other, with nothing to notice |
| A bespoke hardcoded-text check | Reinstating ESLint for `i18next/no-literal-string` | Biome has no such rule, verified. One rule is not worth returning the toolchain spec 001 replaced |

### What the hardcoded-text check does not cover

FR-009 forbids assembling a sentence from separately translated fragments. `scripts/check-no-hardcoded-text.mjs`
catches the half that is visible in one expression: a translation call concatenated with anything,
and two translation calls separated only by a literal in adjacent JSX expressions. It caught the
second of those in this feature's own first draft of the localised page.

It cannot catch a sentence assembled across variables or helper functions, because it is a regular
expression and not a type checker. That half stays a review obligation, and this paragraph exists so
the gate is not read as covering more than it does.

The check also trades precision for having no dependency: it recognises a text node by requiring the
run to be made only of characters prose uses. A first draft without that restriction reported
TypeScript generics as user-facing text.

### Why two route groups

Next.js allows exactly one `<html>` element per tree, and FR-018 requires the document language to
be the language of the text on the page. A single root layout cannot vary it, and setting it from
the browser after the page has appeared is the flash FR-017 forbids. Two root layouts, each
declaring its own language in the file that is built, is what satisfies both; route groups are how
Next.js expresses that, and they do not appear in any address.

## Measurements

Taken rather than estimated, so the cost this feature adds is a figure and not an impression.

| When | `npm run check` | Note |
| --- | --- | --- |
| Baseline, before any change (T002) | 6,107 ms | Spec 002 as merged: 59 modules, 92 tests |
| After this feature (T072) | 6561 ms | 16 test files, 130 tests |
| The new built-output gate (T072) | 3744 ms | `npm run check:built`: a build plus 8 assertions over `out/` |

Spec 001's SC-003 allows 120 s for the whole run. Both gates together take about 10.3 s, so there is
a wide margin. The figure is recorded because an unmeasured claim about speed is worth nothing, not
because it is close.

SC-008 allows validation to add at most 5 s. What this feature added to `npm run check` is 454 ms,
on 38 more tests; the separate built-output gate costs 3.7 s, almost all of it the build itself,
which was not previously run by CI at all.

## Post-design Constitution Check

Unchanged. No dependency, no credential, no runtime, no craft knowledge and now no wording in the
engine. The project carries no outstanding deviation once this feature lands.
