# Quickstart: validating the content model

**Feature**: 002-content-model

How to check that this feature does what it claims. Each section names the success criterion it
settles. Run from the repository root on branch `002-content-model`.

## 0 · Prerequisites

```bash
npm ci
npm run check
```

All four gates pass before any of the checks below mean anything.

## 1 · The fixture exercises the whole model — SC-006

```bash
npm run test -- content-fixture
```

The test inventories `tests/fixtures/` and asserts that all eleven entity types appear. It fails if
an entity is added to the model and not to the fixture, which is the drift this guards against.

Read the fixture as well as the test. It should be legible as a small course: one unit, two or three
lessons, an edible decoration and an inedible one, a step with a hazard, a lesson with a
substitution.

## 2 · Every invalid case fails, and says why — SC-001, SC-002

```bash
npm run test -- content-validation
```

One case per row of [contracts/validation-rules.md](contracts/validation-rules.md). Each takes the
valid fixture, introduces exactly one defect, and asserts the rule fires and the message names the
items the contract requires.

Then read the output of a failure yourself:

```bash
npm run test -- content-validation --reporter=verbose
```

SC-002 is a judgement, not an assertion: the question is whether someone who has not read the
validator could fix the content from the message alone. If a message quotes array indices instead of
identifiers, or names a rule without naming the item, it fails this check regardless of what the
test says.

## 3 · The build refuses malformed content — FR-003

```bash
npm run build
```

Passes on valid content. Then break it on purpose:

```bash
# in src/content, point a lesson at a material that does not exist
npm run build
```

The build must fail during page generation with the diagnostic, not succeed and publish. Restore the
content afterwards.

This is the check that matters most, because it is the one a hurried contributor cannot skip: the
test gate can be skipped locally, but nothing publishes without a build.

## 4 · The safety rules cannot be defeated — SC-003, SC-007

Four attempts, all of which must fail:

1. Mark a cold porcelain decoration `edible: true`. Build fails with `R-EDIBLE-FROM-INEDIBLE`.
2. Offer cold porcelain as a substitute for fondant. Build fails with `R-SUBSTITUTE-EDIBILITY`.
3. Give a step `hazards: ['heat']` and delete its precaution. This must fail to **typecheck**, not
   merely to validate:

   ```bash
   npm run typecheck
   ```

4. Delete the `edible` field from a material. Also a typecheck failure, not a validation one.

Attempts 3 and 4 failing at the type level rather than the validator level is the point of research
decision D2. If either one only fails validation, the model has drifted from the plan.

## 5 · A third craft is content only — SC-004

Add a craft with one material and one decoration, in `src/content` alone. Then:

```bash
npm run check
git status --short
```

The gates pass and `git status` shows changes under `src/content` only. Any change under `src/core`
or `src/engine` means FR-013 is not actually satisfied, whatever the types say.

## 6 · The engine names no craft — SC-005

```bash
npm run test -- engine-craft-free
```

The test reads every declared craft, occasion, material, tool and decoration name out of the
catalogue and fails if any appears in `src/core`, `src/engine` or `src/ui`. Reading the names
rather than listing them means adding a craft extends the check by itself.

A plain grep will find matches, and they are not violations: the layer stubs explain in their
comments that the engine must not know about fondant or cold porcelain. The test strips comments
before searching, and SC-005 says why: no layer above content may carry a craft name in its
**code**, and explaining a rule is not breaking it.

## 7 · Validation is not slow — SC-008

```bash
npm run check
```

Compare against the 4.1 seconds measured for spec 001. Validation may add up to 5 seconds; the whole
gate run must stay inside the 2 minutes SC-003 of spec 001 allows.

## 8 · The layers still hold

```bash
npm run lint
```

dependency-cruiser must still report no violations. In particular `tests/fixtures` imports `src/core`
and nothing else, and no layer but `src/app` imports `src/content`.
