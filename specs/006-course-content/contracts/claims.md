# Contract: the claims register and its check

**Branch**: `006-course-content`

## C1 · The register's shape

`specs/006-course-content/claims.md` holds exactly one markdown table. Columns, in this order:

```text
| id | claim | where | safety | tier | source | checked | resolution |
```

- `id` — `C` followed by two digits. Unique within the register and never reused.
- `claim` — one sentence, the assertion as a learner meets it, in English.
- `where` — one of `<lesson-id>#<step-position>`, `<lesson-id>#materials`, or
  `decoration:<decoration-id>`.
- `safety` — `yes` or `no`. `yes` when the claim is safety-critical as FR-011 defines it:
  whether something may be eaten, whether it may be given to or left with a child, anything about
  heat, blades or wire, and any storage or reuse advice whose being wrong could make somebody ill.
- `tier` — `measured`, `corroborated` or `unsupported`, as FR-009 defines them.
- `source` — a URL, or `—`.
- `checked` — `YYYY-MM-DD`, or `—`.
- `resolution` — `—`, or, for an `unsupported` row, what was done about it.

## C2 · What `scripts/check-claims.mjs` enforces

It runs inside `npm run lint`. It needs no build, no network and no credential.

| # | It fails when | Requirement |
| --- | --- | --- |
| 1 | The table is missing, or a row does not parse into eight columns | FR-007 |
| 2 | Two rows share an `id` | FR-007 (once) |
| 3 | A `where` names a lesson that does not exist in the shipped content | FR-007 |
| 4 | A `where` names a step position outside that lesson's range | FR-007 |
| 5 | A `where` names a decoration that is not declared | FR-007 |
| 6 | A `measured` or `corroborated` row has no `source` or no `checked` date | FR-007 |
| 7 | An `unsupported` row has an empty `resolution` | FR-010 |
| 8 | The table holds more than fifty rows | FR-015 |
| 9 | A digit appears in learner-facing prose at a location no row points at | FR-007 |
| 10 | A row with `safety` = `yes` has tier `unsupported` | **FR-011** |

It prints which lessons, steps and decorations it resolved against, and how many rows it checked, so
a run that examined nothing cannot read like a run that passed — the lesson spec 005 learned when
`out/` was absent.

## C3 · What it establishes

**Found during implementation, and worth stating here rather than discovering twice.** The check
resolves a location against the *files* in `src/content/course`, not against the assembled course,
because Node's type stripping cannot import `src/content` from a script. So a row may point at a
lesson module that exists on disk and is not in the published course, and the check will accept it.
What it does catch is the reverse and the commoner mistake: a location naming a lesson, a step
position or a decoration that does not exist at all. Importing the bundle would close the gap and
would mean either a build step before `lint` or a new dependency, and the plan forbids the second.

That no safety-critical claim ships unsupported — check 10, which is the one check here that
enforces a requirement rather than a shape; that every recorded claim points at content that exists; that a sourced claim has a source and a
date; that an unsupported claim left a trail saying what was done about it; and that the register is
small enough to read in one sitting.

## C4 · What it does not establish, and cannot

**It does not compare a claim with the content.** Row and sentence are both prose, and comparing them
for agreement is reading. A row could say "keeps for two weeks" while the step says two months, and
check 3 would still pass, because the step exists.

**It cannot see a claim that was never recorded.** This is the register's real hole. Check 9 narrows
it — a digit in an instruction is nearly always a claim, so an unrecorded duration or quantity is
caught — but **it catches digits only**. "Leave it overnight", "about a handful", "until it feels
cool" pass untouched, and so does any claim with no number in it at all, such as a statement that
something is safe to do.

**It knows nothing about whether a source supports its claim.** `source` is a URL the check never
fetches. A row citing a page that says the opposite passes every check here.

These three are read by the maintainer, and the pull request is laid out to make that reading as
cheap as possible (research D10). This contract states them so that a green `lint` is not mistaken
for a verified unit.

---

# Contract: imagery for this unit

## C5 · Prompts are written before the run

`specs/006-course-content/prompts.md` holds one row per asset identifier: the asset id, the lesson
and step it belongs to, and the prompt. Written before generating, so the run is reproducible and a
reviewer can read sixty-eight prompts without reading sixty-eight ledger lines.

The ledger records the prompt again after the fact (spec 005), which gives a cross-check: a prompt in
the ledger that is not in this file means something was generated outside the plan.

## C6 · One picture, three texts, none derived from another

| Text | Reader | Lives in |
| --- | --- | --- |
| Instruction | A learner doing the step | `src/content`, both locales |
| Prompt | The generator | `prompts.md` and the ledger, English only |
| Alternative text | A learner who cannot see the image | `src/content`, both locales |

The prompt carries a fixed style preamble so sixty-eight pictures look like one course. Research D6
says why none of the three is derived from another.

## C7 · Two batches

1. Lesson 1's eight step images. Stop. The maintainer accepts or rejects the style.
2. Everything else: forty step images for lessons 2 to 6, six covers, and the eight the lesson
   player's sample lesson needed and never generated.

A rejected style costs eight cents at step 1 and sixty-eight at step 2. The spec 005 pipeline refuses
a run over the declared budget, so a second attempt would need the budget raised in two files with a
reviewer watching — which is the system working, and a reason not to need it.

## C8 · What no check covers

That an image shows the step it illustrates. `imagery:check` confirms the file exists, is declared,
is in the ledger, and is in a format that ships. It never looks at the picture. FR-031 states this in
the requirement itself, and the maintainer checks it at review.
