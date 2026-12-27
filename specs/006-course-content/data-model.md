# Data model: First real unit of content

**Branch**: `006-course-content` · **Date**: 2026-12-27

This specification adds **no type to `core`**. Every entity below already exists; what changes is
what `src/content` declares, plus one message key and one derived warning. That is the measure of
whether specs 002 to 004 got the model right.

## What changes, by file

| File | Change |
| --- | --- |
| `src/content/catalogue/items.ts` | Materials grow from 2 to 6, including the first `edible: false`. Tools grow from 2 to about 8. Crafts and occasions unchanged |
| `src/content/catalogue/decorations.ts` | 1 decoration becomes 10 |
| `src/content/course.ts` | Becomes the unit assembly only; the placeholder lesson is gone |
| `src/content/course/lesson-*.ts` | **New.** One module per lesson, six of them |
| `src/content/messages/en.ts`, `es.ts` | One new key, `safety.chokingHazard` |
| `src/core/i18n/keys.ts` | `safety.chokingHazard` added to `MESSAGE_KEYS` |
| `src/ui/MaterialsView.tsx`, `StepView.tsx` | Render the derived warning for an inedible decoration. No new component |
| `src/content/assets.ts` | Regenerated: 68 real assets, placeholder removed |
| `src/core/content/step.ts`, `src/content/catalogue/items.ts` | Two comment corrections (research, final section) |

## Materials

Six, where there were two. The first inedible material in shipped content.

| id | en / es | `edible` | Why it is declared |
| --- | --- | --- | --- |
| `fondant-paste` | Fondant paste / Pasta de fondant | `true` | Already declared |
| `cornstarch` | Cornstarch / Maicena | `true` | Already declared. Dusting, and an ingredient of cold porcelain |
| `cold-porcelain-paste` | Cold porcelain / Porcelanicrón | **`false`** | What lessons 3 to 6 use |
| `white-glue` | White PVA glue / Cola blanca | **`false`** | An ingredient of the paste, and why the paste is not food |
| `mineral-oil` | Mineral oil / Aceite mineral | **`false`** | An ingredient |
| `lemon-juice` | Lemon juice / Zumo de limón | `true` | An ingredient. Edible in itself, which is the point of declaring edibility per material |

**The rule this makes visible**: edibility belongs to a material and to a decoration, and is never
inferred along a recipe. Two of cold porcelain's four ingredients are food; the paste is not. A model
that derived the whole from its parts would get this exactly wrong, and would get it wrong in the
direction that hurts somebody.

## Decorations

Ten, where there was one. Lessons 1 and 2 produce one each; lessons 3 to 6 produce two, one per craft.

| id | craft | `edible` | Produced by |
| --- | --- | --- | --- |
| `fondant-disc` | fondant | `true` | Lesson 1 (already declared) |
| `cold-porcelain-disc` | cold-porcelain | `false` | Lesson 2 |
| `fondant-colour-strip` | fondant | `true` | Lesson 3 |
| `porcelain-colour-strip` | cold-porcelain | `false` | Lesson 3 |
| `fondant-cut-flower` | fondant | `true` | Lesson 4 |
| `porcelain-cut-flower` | cold-porcelain | `false` | Lesson 4 |
| `fondant-shape-set` | fondant | `true` | Lesson 5 |
| `porcelain-shape-set` | cold-porcelain | `false` | Lesson 5 |
| `fondant-figure` | fondant | `true` | Lesson 6 |
| `porcelain-figure` | cold-porcelain | `false` | Lesson 6 |

The pairs are the design, not duplication: the same object in two materials, with opposite
edibility, shown together. Research D8 explains why that is worth ten rows.

## The derived warning

No new field. For any decoration where `edible` is `false`, the interface shows, in order:

1. `safety.notEdible` — already exists in both catalogues.
2. `safety.chokingHazard` — **new**, one key, both catalogues: small dried pieces are a choking
   hazard.
3. `safety.keepFromFood` — already exists: keep away from food and out of reach of small children.

Three facts, three keys, no sentence assembled from fragments, nothing an author can forget to set.
Research D1 explains why this is a derivation rather than a `Hazard` member or a boolean.

## Hazards in this unit

| Hazard | Where | Precaution required by |
| --- | --- | --- |
| `heat` | Lesson 2, if the paste is cooked | the type: `HazardousStep` |
| `blade` | Lesson 4, and any trimming step | the type |
| `wire` | nowhere in this unit | — |

`wire` goes unused, which is correct: a closed taxonomy is not an obligation to use every member.
Choking is deliberately **not** here; see research D1.

## The claim

Lives only in `specs/006-course-content/claims.md`. Never in `src/content`, never in the built site.

| Field | Meaning |
| --- | --- |
| `id` | `C01`…, unique, stable |
| `claim` | The assertion as a learner meets it, in English |
| `where` | `lesson-id#step-position`, or `lesson-id#materials`, or `decoration:<id>` |
| `safety` | `yes` when the claim is safety-critical as FR-011 defines it, else `no` |
| `tier` | `measured`, `corroborated`, or `unsupported` |
| `source` | URL, or `—` when the tier is `unsupported` |
| `checked` | ISO date the source was last read, or `—` |
| `resolution` | Required when `tier` is `unsupported`: `dropped`, or how it was rewritten |

At most fifty rows (FR-015). `scripts/check-claims.mjs` enforces the structure and the references;
see `contracts/claims.md` for exactly what it does and does not establish.

## Validation rules this unit exercises

Rules already built, which real content runs for the first time at this scale:

| Rule | What it will catch here |
| --- | --- |
| `R-UNKNOWN-ASSET` | A step naming an image that was not generated |
| `R-EMPTY-TEXT` | A half of any localised text left blank |
| `R-HAZARD-NO-PRECAUTION` | Fires per locale; the type catches it first |
| Edibility of a substitution | An inedible material offered for an edible one: unrepresentable |
| Step positions contiguous | Forty-eight steps across six lessons, by hand |
| `imagery:check` | Sixty-eight assets against the ledger and the disk |

## What no rule catches

Whether an instruction is correct. Whether an image shows what its text says. Whether the Spanish
carries the same warning as the English. Whether a source says what a claim says it says. All four
are the maintainer's, and the plan's deviations table says so.
