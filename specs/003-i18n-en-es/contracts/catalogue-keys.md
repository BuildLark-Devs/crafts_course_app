# Contract: message keys and what may be a key

**Feature**: 003-i18n-en-es

## Naming

A key is lowercase, dot-separated, and names where the string is used and what it says:
`switcher.changeLanguage`, `lesson.materialsHeading`, `safety.notEdible`.

Keys are stable. Renaming one is a change to both catalogues in the same commit, which the type
system enforces for the missing half and the completeness test for the extra half.

## What must be a key

Every string a learner can read that does not come from course content. Headings, labels, buttons,
the switcher, error text, and **every label that states a safety fact**.

## Safety keys

These are subject to FR-008: they may never be missing and may never be substituted from the other
locale.

| Key | What it states |
| --- | --- |
| `safety.edible` | That a decoration may be eaten |
| `safety.notEdible` | That a decoration must not be eaten |
| `safety.keepFromFood` | That a piece must be kept away from food and from small children |
| `safety.precautionHeading` | The heading above a step's precaution, which precedes the step |
| `hazard.heat`, `hazard.blade`, `hazard.wire` | What a step involves |

A decoration's edibility is a boolean in the model and a sentence on the page. The boolean cannot be
omitted, by spec 002; the sentence cannot be missing or borrowed from the other language, by this
specification. Both halves of the same obligation.

## What must not be a key

- Anything in the codebase: identifiers, comments, commit messages, diagnostics. Principle II keeps
  those in English, and a validator diagnostic is read by an author, not a learner.
- Half a sentence. A key is a whole translatable unit (FR-009).
- A sentence with a value spliced around it. The value goes **inside** the sentence (FR-010).
