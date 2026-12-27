# Data Model: Internationalisation, English and Spanish

**Feature**: 003-i18n-en-es · **Date**: 2026-12-26

Four new types, fifteen changed fields, one extended rule. No entity is added to or removed from the
eleven that spec 002 defined.

## New types, in `src/core/i18n`

### Locale

| Field | Required | Notes |
| --- | --- | --- |
| `code` | required | `en` or `es`. A closed set of exactly two (FR-001) |
| `name` | required | The language's name in its own language: "English", "Español" |
| `documentLanguage` | required | What the page declares to assistive technology (FR-018) |

Spanish is the default, as the specification assumes and records.

### LocalisedText

| Field | Required | Notes |
| --- | --- | --- |
| `en` | required | Never empty. An empty translation is a forgotten one (FR-004) |
| `es` | required | Same |

Two named required fields rather than a map keyed by locale. A map reads as though a locale could be
absent, and invites a third key; two fields say what is meant (research D4).

A missing translation in authored content is therefore a compile error, not a diagnostic. Blankness
is what the validator still has to catch, because a type cannot see inside a string.

### MessageKey and the catalogues

`MESSAGE_KEYS` is an ordered list, declared once. `MessageKey` is the union derived from it.

Both a missing key and an extra one fail the type gate, the second by TypeScript's excess property
check on the object literal. Research D3 first claimed `satisfies` permitted extras; it does not, and
the implementation proved it.

| Name | What |
| --- | --- |
| `MESSAGE_KEYS` | Every interface string's key, in one place, as the authority both locales answer to |
| `MessageKey` | The union derived from that list |
| `Catalogue` | `Record<MessageKey, string>`: total, so a lookup cannot fail |

Neither catalogue derives its keys from the other (FR-001, research D3).

## Changed fields

Fifteen text fields across ten entities change from `string` to `LocalisedText`. Everything else in
spec 002's model is untouched.

The count was stated as eleven when this document was written, which was the number of *entities* in
spec 002 rather than the number of text fields. The implementation exposed the slip; the number is
fifteen, and `Quantity` and `LessonMaterial` carry no user-facing text at all.

| Entity | Field |
| --- | --- |
| Course | `title`, `description` |
| Unit | `title`, `summary` |
| Lesson | `title`, `objective` |
| Step | `instruction`, `precaution`, `tip` |
| Craft, Occasion, Material, Tool, Template, Decoration | `name` |

`Step.precaution` is the one that carries constitution principle VI. Because it is required whenever
a step declares a hazard, and because `LocalisedText` requires both locales, a hazardous step with a
precaution in one language only does not compile. That is the whole point of story 3: the safety
rule and the translation rule meet in the type, not in a review.

Fields that do **not** change, and why:

| Field | Why it stays as it is |
| --- | --- |
| every `id` | An identifier is not user-facing. It is the author's handle and appears in diagnostics |
| `Template.asset` | Names a file, not a sentence. Spec 008 decides whether assets differ by locale |
| `Step.image` | Same |
| `edible`, `hazards`, `difficulty`, `UnitOfMeasure` | Structured values. Their **labels** are interface strings and live in the catalogues |

That last row is the one worth stating out loud. A decoration's edibility is a boolean in the model
and a sentence on the page. The sentence is a message key, so it is covered by catalogue
completeness, and FR-008 makes it safety text: it may not fall back and it may not be missing.

## Extended rule

| Id | Severity | Change |
| --- | --- | --- |
| `R-EMPTY-TEXT` | error | Now checks each locale of a `LocalisedText`, and names which locale is blank |
| `R-HAZARD-NO-PRECAUTION` | error | Now fires per locale: a precaution blank in one language is as serious as one absent from both |

No rule is added. No rule is removed.

This document first said that only `R-EMPTY-TEXT` changes, because no other rule reads the inside of
a text field. That was wrong, and the compiler found it: `R-HAZARD-NO-PRECAUTION` reads
`precaution.trim()`, which is exactly what makes it the rule this feature most had to revisit. A
precaution present but blank in Spanish leaves a Spanish reader with nothing before a blade, and
FR-007 forbids showing them the English one. The other fourteen error rules and the one warning are
untouched.

## The language choice

| What | Where it lives | Notes |
| --- | --- | --- |
| The locale being read | The address | The address wins over any stored choice (FR-015) |
| The stored choice | The learner's device | Read only at the root, written when the switcher is used (FR-014) |

There is no account, consistent with the constitution keeping learner state local. The stored choice
is a hint for the root address and nothing else; every other page already knows its locale.

## Relationships

```text
MESSAGE_KEYS ──> MessageKey ──> Catalogue(en)      Locale ──> the address of every page
                           └──> Catalogue(es)

Course/Unit/Lesson/Step/catalogue entries ──> LocalisedText { en, es }
```

Nothing in `engine` branches on a locale. A locale is a value passed in, exactly as a craft
identifier is (FR-020).
