# Quickstart: First real unit of content

**Branch**: `006-course-content`

How to check this unit is what it claims to be. Sections 1 to 7 cost nothing and need no credential.
Section 8 spends money and is the only one that does.

## 1 · The gates

```bash
npm run check
npm run check:built
```

Lint, format, types, tests; then build and read `out/`. `lint` now also runs
`node scripts/check-claims.mjs`.

**Expected**: both pass. `check-claims` prints how many rows it checked and which lessons, steps and
decorations it resolved against.

## 2 · Nothing is a placeholder

```bash
grep -rn "placeholder" src/content/
```

**Expected**: no match. The placeholder unit, lesson, decoration and asset are gone (FR-032, FR-033).

```bash
npm run imagery:check
```

**Expected**: passes, with sixty-eight assets declared, present and in the ledger.

## 3 · Every step has an image and both halves of its text

The gates cover this; `R-UNKNOWN-ASSET` fails the build for a step naming an asset that is not
declared, and `R-EMPTY-TEXT` fails for a blank half.

To see it fail, point a step at an asset that does not exist and run `npm run build`.

**Expected**: the build fails naming the asset, the step and what is declared.

## 4 · An inedible decoration carries all three warnings

Open any lesson that produces a cold-porcelain decoration, in each language:

- `/es/lesson/porcelain-colour-strip-lesson`
- `/en/lesson/porcelain-colour-strip-lesson`

**Expected**: beside the decoration, three sentences in this order — not edible, small dried pieces
are a choking hazard, keep away from food and from small children. Nothing describes the material as
safe or harmless (FR-018).

**Also expected**: the fondant pair of the same object, on the same page, says *edible*. That
contrast is the unit's main teaching and is why ten decorations exist rather than five.

## 5 · The precaution comes before the instruction

Open the cooked step of lesson 2 and the cutting step of lesson 4, in both languages.

**Expected**: the hazard, then the precaution, then the image, then the instruction. Four gates
already check this ordering, including at byte offsets in every built page; this is the human look.

## 6 · The claims register

Open `specs/006-course-content/claims.md`.

**Expected**: at most fifty rows. For each, the claim, where it appears, its tier, its source and the
date checked. For every `unsupported` row, a resolution saying what was done.

Read it before reading anything else. An error here is a safety failure; an error in the prose is a
typo.

**What it does not prove**: that a row's sentence matches the content's sentence, that a source
supports its claim, or that an unrecorded claim exists. `contracts/claims.md` §C4 is explicit about
all three, and they are the maintainer's to check.

## 7 · The two languages, side by side

The pull request body carries every safety string's English and Spanish halves on the same screen.

**Expected**: each pair says the same thing with the same force. A precaution that lost its force in
translation is a precaution that failed, and only a reader of both would notice.

**Stated plainly**: the author of this unit wrote both halves, so no check the author runs on their
own translation means anything. This one rests on the maintainer (research D7).

## 8 · Generating the imagery — *this spends money*

Batch one, eight images, about $0.08:

```bash
npm run imagery:generate -- --spec 006 --asset fondant-conditioning-01 --prompt "<from prompts.md>" --count 1
```

It quotes before spending and anything but an explicit `y` declines. Repeat for each of lesson 1's
eight steps, then **stop and look at them together**.

**Expected**: one consistent visual treatment, and each picture showing its step.

Batch two, sixty images, about $0.60, only after batch one is accepted.

**Expected afterwards**: `npm run imagery:check` shows `006` with sixty-eight images and $0.68
against its declared budget, and nothing reported.

## 9 · Recommended review order

1. The claims register.
2. The safety strings, both halves together.
3. The images against their steps.
4. The prose.

A reviewer who starts at the 1,700-line diff will be tired before reaching what matters. The
specification's own warning about lesson five is the reason this order is written down.


---

## What this spec established, and what it did not

Written after implementation, to match the plan's deviations table rather than to restate it.

### Established

- Every number a learner meets in the six lessons has a row in `claims.md` pointing at it, and the
  check resolves each row against a lesson, a step position or a decoration that exists. Twelve rows,
  against a limit of fifty.
- A claim marked safety-critical is never `unsupported`. Check 10 is the only one of the ten that
  enforces a requirement rather than a shape, and FR-011 was unenforceable before the register gained
  the `safety` column, because nothing marked which claims it governed.
- An inedible decoration carries all three warnings, derived from `edible: false` and not declared
  beside it, in both languages, before the first step as well as beside the finished object.
- The six lessons name forty-six assets and every one is declared, present and in the ledger charged
  to spec 006.

### Not established, and no gate can

- **That a source says what a row says it says.** Both are prose. Twelve rows were checked by hand
  against the sources named in them; a thirteenth could be invented and the gate would pass it.
- **That a row's claim is the sentence the learner reads.** Check 9 proves a number has a row
  pointing at its location, not that the row describes that number.
- **That an instruction is correct**, or that following it produces what the lesson says it will.
- **That an image shows its step.** Fifty-four images were generated from prompts derived from the
  alternative text; each was judged by eye against the step it belongs to, and nothing repeats that.
- **That the Spanish carries the same force as the English.** `safety-strings.md` puts the safety
  strings side by side for exactly this reason, and only a reader of both can judge it.
- **That the register resolves against the published course.** It resolves against the *files* in
  `src/content/course`, because Node's type stripping cannot import `src/content` from a script. A
  row pointing at a lesson module not in the course would be accepted. See contracts/claims.md C3.

### Gate timings

| Gate | Baseline (T001) | After |
| --- | --- | --- |
| `npm run check` | 11,415 ms | ~13,000 ms |
| `npm run check:built` | 3,949 ms | ~6,100 ms |

The built gate grew most, which is expected: it builds a six-lesson course of forty-eight steps in
two locales where it used to build one lesson of three.
