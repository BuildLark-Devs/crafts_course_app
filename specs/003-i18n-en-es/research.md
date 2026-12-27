# Research: Internationalisation, English and Spanish

**Feature**: 003-i18n-en-es · **Date**: 2026-12-26

Seven decisions, all of which the specification deliberately left here.

## D1 · A library, or the platform

**Decision.** No internationalisation library. A thin resolver in `src/core/i18n`, over the
platform's own `Intl` APIs.

**Rationale.** The constitution's ordering is platform, then package, then bespoke. This is not a
case of choosing bespoke over a package; it is a case of the platform already covering the work.

`Intl.PluralRules` knows that Spanish and English pluralise differently. `Intl.NumberFormat` knows
how each writes a quantity. Both ship in Node 22 and in every browser this site targets. What is
left on top of them is selecting a string from a catalogue and putting values into it, which is
roughly a hundred lines.

What the libraries are built for, this specification forbids or does not have:

| What a library gives | Why not here |
| --- | --- |
| Negotiating locale at request time | There is no request time. The site is pre-rendered (FR-011) |
| Falling back to another locale | Forbidden outright by FR-007, and the reason story 3 exists |
| Loading catalogues lazily | Two small catalogues, both already in the page |
| Plural and number formatting | `Intl` does this, and it is the platform |

This is the second specification in a row to decline a package, which is a pattern worth naming
rather than repeating by reflex. The spec 002 argument was that a schema library solves runtime
parsing of untrusted input, which this project does not do. This one is different in kind: the work
is not being written from scratch, it is being delegated to `Intl`.

**What would reverse it.** A third locale, gendered strings, or any need for full ICU message
syntax. Any of those makes a library's message format worth its weight, and the resolver is small
enough to throw away.

**Alternatives considered.** `next-intl` is the strongest candidate and genuinely good: it supports
the App Router with static export and typed messages. It was refused on the balance above rather
than on any fault, and a reviewer who disagrees should say so before spec 004 builds on this.

## D2 · Making the absence of a fallback structural

**Decision.** The resolver is handed one locale's catalogue and nothing else. It never receives the
other, so it cannot consult it. A fallback is not forbidden by convention; it is out of scope.

**Rationale.** FR-007 is the requirement that protects constitution principle VI once translation
exists. A rule written as "do not fall back" survives until somebody adds a sensible-looking
`?? english[key]` to fix a blank on a page. Handing the resolver a single catalogue removes the
expression that line would need.

The catalogue type is total: `Record<MessageKey, string>`, every key present. So there is no
missing-key branch for a fallback to live in either. Looking a key up cannot fail.

**Refined during implementation.** Something has to map a locale to a catalogue, and that something
necessarily names both. "No code path anywhere in `src` can reach both catalogues" turned out to be
impossible rather than merely difficult, so the guarantee is stated as what is achievable and worth
having: **exactly one module** makes that choice, it is named in the test, it hands out one
catalogue per call and never the pair, and nothing that looks a message up can see both. The
selection happens once per page, before any key is resolved.

`tests/unit/no-locale-fallback.test.ts` enforces all four parts, and was shown not to be vacuous by
making a second module reach both catalogues: it failed, naming `src/app/content.ts`.

**Alternatives considered.** A resolver taking both catalogues with a documented rule against using
the second: the convention this decision exists to avoid. A resolver that throws on a missing key:
better, but it defends at runtime against something the type system can refuse outright.

## D3 · Catalogue completeness, symmetrically

**Decision.** A single ordered list of message keys, `MESSAGE_KEYS`, is the authority. Both
catalogues are checked against it, in both directions, and neither is checked against the other.

- The type system catches a **missing** key: each catalogue is declared
  `satisfies Record<MessageKey, string>`, where `MessageKey` is derived from `MESSAGE_KEYS`.
- A test asserts that both catalogues have exactly the key set of `MESSAGE_KEYS`.

**Corrected during implementation.** This decision originally said that an extra key is permitted by
`satisfies` and caught only by the test. That is wrong for a catalogue written as an object literal:
TypeScript's excess property check rejects it outright, with
`TS2353: Object literal may only specify known properties`. Both halves of completeness are
therefore caught by the type gate as the catalogues are written today.

The test is kept, and is worth keeping, for what the type gate does not cover: a key introduced by a
spread or any value that is not a fresh object literal, where excess property checking does not
apply; a key declared twice in `MESSAGE_KEYS`; and a translation that is present but blank, which no
type can see. It also states the symmetry in a form a reader can check, which a type error reported
at one file does not.

**Rationale.** FR-001 says the two locales are symmetric. Deriving the key union from the English
catalogue, which is the ordinary way to do this, would quietly make English authoritative: a key
added only to Spanish would be an error, and a key dropped from Spanish an error, but a key that
exists only in English would be the definition of correct. A third thing both answer to is the only
arrangement that treats them equally.

`MESSAGE_KEYS` also gives a runtime list, which the type alone would not, and the completeness test
needs one.

## D4 · What happens to spec 002's content model

**Decision.** Every user-facing text field becomes `LocalisedText`, a value with a required `en` and
a required `es`. The eleven entities keep their shape; fifteen of their fields change type, across
the ten of them that carry user-facing text. (This document first said eleven fields, which was the
number of entities rather than of fields; the implementation exposed the slip.)

A missing translation in authored content is therefore a **compile error**, not a diagnostic, on the
same terms as a missing edibility in spec 002. The validator extends rather than changes: the
existing `R-EMPTY-TEXT` rule learns to look at both locales instead of at one string.

**What this breaks, stated plainly.** This is the largest change spec 002's work has taken:

| What | Extent |
| --- | --- |
| `src/core/content/*.ts` | Fifteen text fields change type. No entity is added or removed |
| `src/core/validation/rules/structure.ts` | `R-EMPTY-TEXT` checks each locale. Other rules untouched |
| `src/content/` | Every string in the catalogue and the seed course becomes a pair. Rewritten |
| `tests/fixtures/sample-course.ts` | Same. Rewritten |
| `tests/unit/engine-craft-free.test.ts` | Reads `item.name`, now an object. Must search both locales |
| `tests/unit/content-validation.test.ts` | The text cases set a string. Must set a pair |
| `src/app/page.tsx` | Renders the course title. Must render it for a locale |

Four of the other rule files, the guard, the diagnostic format, the taxonomies and the layer rules
are untouched. The convergence tests from phase 8 are untouched.

**Alternatives considered.** Separate content files per locale, which is what the roadmap's wording
suggested. Rejected: it duplicates the whole structure of the course to vary its leaves, so a lesson
could gain a step in one language and not the other, and nothing in the model would notice. Keeping
one tree and localising the leaves makes that unrepresentable.

A locale-keyed map, `Record<Locale, string>`, was also considered and rejected for the reason in D3:
`Record` with a two-member union is total, but a map invites a third key and reads as though a
locale could be absent. Two named required fields say what is meant.

## D5 · Catching a hardcoded string

**Decision.** A purpose-written check at `scripts/check-no-hardcoded-text.mjs`, run by the lint
gate, following the precedent `scripts/check-no-secrets.mjs` set in spec 001.

**Rationale.** Biome has no such rule. This was verified rather than assumed: `useI18n`,
`noLiteralStrings`, `noHardcodedText` and `useTranslation` are all unrecognised options in Biome
2.6.12. The alternative is reinstalling ESLint for one rule, which would bring back the toolchain
spec 001 deliberately replaced, for `i18next/no-literal-string` alone.

The check flags text nodes in JSX under `src/ui` and `src/app` that are not a translation call, with
an allowance for punctuation and for whitespace.

**On FR-009, honestly.** The same check catches the obvious half of it: a translation call
concatenated with anything, and two translation calls adjacent in one text node. It cannot catch a
sentence assembled across variables or helper functions. That half stays a review obligation, and
the plan says so rather than implying the gate covers it.

**Alternatives considered.** A Vitest test doing the same scan: equivalent, but a lint concern reads
better in the lint gate, and `check-no-secrets.mjs` already established where such a script lives.

## D6 · Routing without a server

**Decision.** A `[locale]` segment: every page lives under `/en/…` or `/es/…`, with
`generateStaticParams` returning both locales so each page is built twice. The one address without a
locale, the root, carries no course text at all: it reads the stored choice, then the browser's
preference, and sends the learner on, with a plain two-language chooser for anyone without
scripting.

**Rationale.** Next.js's built-in `i18n` routing is a server feature and does nothing under
`output: 'export'`. The `[locale]` segment is what remains, and it satisfies FR-012 for free: the
address states the locale, so a shared link carries the language.

The root is the only place where FR-016 and FR-017 could collide, which is why the specification
confines the resolution there. Carrying no course text means there is nothing to show in the wrong
language while it decides.

## D7 · Testing that no page changes language after it appears

**Decision.** Assert it against the built output rather than in a browser: for each locale, each
pre-rendered page's HTML already contains that locale's text and none of the other's; and the root's
HTML contains no course text in either.

**Rationale.** SC-009 is about a flash, which is awkward to observe and easy to assert falsely. What
causes the flash is text arriving after the first paint, and in a pre-rendered site that is
visible in the file: if the right words are already in the HTML, there is nothing for client code to
replace. Checking the artefact is both stricter and cheaper than watching for a flicker.

**Alternatives considered.** Driving a browser and watching for a change. Rejected: it needs a
browser in CI for one assertion, and a fast machine would pass a page a slow one fails.
