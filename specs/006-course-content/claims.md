# Claims register

**Branch**: `006-course-content` · Checked structurally by `scripts/check-claims.mjs`, in `npm run lint`.

Every verifiable claim the opening unit makes, recorded once, with where it appears, whether it is
safety-critical, what backs it and what was done when nothing did.

**This file never reaches a learner.** It is the maintainer's review surface (FR-014). Nothing in
`src/` imports it and no page renders it.

## Tiers

| Tier | What it means |
| --- | --- |
| `measured` | A manufacturer specification, a standards body, a food-safety publication, or peer-reviewed work |
| `corroborated` | Two independent craft or trade publications that agree and share no source |
| `unsupported` | One blog, one forum answer, or craft consensus nobody tested |

An `unsupported` row must say in `resolution` what was done about it: dropped, or rewritten as
something the learner can observe. A `safety` = `yes` row may never be `unsupported` (check 10).

## Columns

`id` · `claim` · `where` (`lesson:<id>#<position>` or `decoration:<id>`) · `safety` (`yes`/`no`) ·
`tier` · `source` · `checked` (ISO date) · `resolution`

<!-- CLAIMS TABLE -->

| id | claim | where | safety | tier | source | checked | resolution |
| --- | --- | --- | --- | --- | --- | --- | --- |

<!-- END CLAIMS TABLE -->
