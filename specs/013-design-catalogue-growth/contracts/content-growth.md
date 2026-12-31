# Contract: what content growth must not break

**Seven guarantees, each with the numbered refusals that prove it is load-bearing.** A refusal is
run by breaking the guarantee on purpose, watching the named check fail, restoring, and recording
what it printed. A guarantee with no refusal is a sentence; a guarantee whose refusal passes is a
check that examines nothing.

---

## C1 · A decoration nothing teaches cannot ship

`R-DECORATION-NOT-PRODUCED` walks every lesson's `produces` into a set and reports any catalogue
decoration outside it, as an **error**.

- **Refusal 1** — remove one new decoration from its lesson's `produces` while leaving it in the
  catalogue. The build must fail naming **that decoration**, with the message *a learner cannot make
  what nothing teaches*.
- **Refusal 2** — add a decoration to the catalogue that no lesson names at all. Same rule, same
  failure. This is the most likely real mistake in this specification, because the catalogue file is
  the shortest and the most tempting to fill first.

**What this does not establish**, and FR-004 and FR-005 exist because of it: that the lesson's steps
*teach* the piece. The rule sees a list. Row 2 of the honest table.

---

## C2 · Every reference resolves and every asset is declared

`R-DANGLING-REF` covers lessons, decorations, materials, tools, templates and checklist entries;
`R-UNKNOWN-ASSET` covers every picture.

- **Refusal 3** — name an occasion in a decoration that `OCCASIONS` does not declare. This must be a
  **compile error inside `src/content`**, not a diagnostic, because `AuthoredDecoration` narrows
  `occasions` to the declared union. Report which it was.
- **Refusal 4** — name a picture in a new step that the manifest does not declare. The build must
  fail with `R-UNKNOWN-ASSET`. **This is the refusal that explains the phase order**: it is the
  failure that would greet every commit if content landed before its pictures.
- **Refusal 5** — delete one generated picture from `public/assets` without regenerating the
  manifest. `imagery:check` must report it as *declared at … where there is no file*, and must
  **report rather than fail**, because FR-023 of spec 005 made a missing image cheap on purpose:
  deleting a picture that turned out wrong must stay cheap, and what was paid for was paid for.

---

## C3 · Nothing edible is made of something inedible

`R-EDIBLE-FROM-INEDIBLE` crosses the decoration's `edible` with its materials' own declarations.

- **Refusal 6** — set `edible: true` on `fondant-wired-blossom`. The build must fail naming the
  decoration and `floral-wire`. **This is not a hypothetical in this specification**: three fondant
  decorations are inedible solely because of the wire, and a careless author would reach for `true`
  because the paste is fondant.
- **Refusal 7** — set `edible: false` on an ordinary fondant piece. This must be **accepted**, and
  the task must report that it was accepted. An author may be more cautious than the materials
  require, never less, and a check that refuses caution is a check somebody will loosen.

---

## C4 · A hazardous step carries its precaution, in both languages, before the instruction

The type makes a hazardous step without a precaution unrepresentable; `R-HAZARD-NO-PRECAUTION` fires
per locale for a blank half; `stepBlocks` fixes the order; `tests/built/precaution-order.test.ts`
checks it at byte offsets in both locales.

- **Refusal 8** — remove the `precaution` from one of L4's blade steps. **Compile error**, not a
  diagnostic. Five of the thirteen new lessons declare a hazard, so this is exercised by real content
  rather than by a fixture.
- **Refusal 9** — blank the Spanish half of one precaution. `R-HAZARD-NO-PRECAUTION` must fire for
  `es` and name the step. A Spanish reader must never meet an English warning before a blade.

---

## C5 · The three floors hold

`tests/unit/catalogue-coverage.test.ts`, and nothing else in this project.

- **Refusal 10** — remove `christmas` from enough decorations to leave it with four. The test must
  fail **naming `christmas` and the number four**, not reporting that a floor was breached.
- **Refusal 11** — change L12 and L13 from `advanced` to `intermediate`. The test must fail naming
  `advanced` as the difficulty no design serves. This is the state the course is in **today**, which
  is why FR-013a exists.
- **Refusal 12** — remove enough cold-porcelain decorations to leave nine. The test must fail naming
  the craft and the count.
- **Refusal 13** — declare a seventh occasion that no design serves. **`W-UNUSED-DEFINITION` must
  stay silent** — its three loops walk materials, tools and templates and have never walked
  occasions — and the coverage test must be what fails. Report both halves: the warning's silence is
  the finding, and it is the reason this test exists rather than a rule.

---

## C6 · The library and the player are unchanged in behaviour

- **Refusal 14** — `tests/unit/design-entries.test.ts` asserts that the number of entries equals the
  number of decorations. Break `R-DECORATION-NOT-PRODUCED` by removing it from the rule list; the
  build must pass validation and **that test must fail at forty-five**, exactly as it would have at
  six. It is the guard against the engine silently omitting a design.
- **Refusal 15** — `tests/built/built-pages.test.ts` must pass **untouched** at 382 localised pages.
  Move one new lesson from unit 2 to unit 3 and it must still pass, because the formula counts
  lessons and steps and not units. Then move a lesson's address and watch it fail. The first half is
  what proves no existing address moved; the second is what proves the formula is still load-bearing.
- **Refusal 16** — `tests/unit/player-surface.test.ts` lists twenty exported components. Nothing here
  adds one. Add a component and watch it fail; this specification must leave it at twenty.

---

## C7 · Nothing outside `src/content` and the content-adjacent records is edited

The strongest claim in the plan, and the cheapest to check.

- **Refusal 17** — `git diff --stat main -- src/core src/engine src/ui src/app scripts tools` must be
  **empty** at the end of the branch. Not "reviewed as unchanged": empty. If it is not, either the
  content model needed something after all — which is a finding worth more than this specification —
  or something was edited that did not need to be.
- **Refusal 18** — `package.json`'s `dependencies`, `devDependencies` and `overrides` must be
  byte-identical to `main`. Spec 012 could not achieve an empty `package.json` diff because it wired
  in three gate scripts; this specification adds no script, so the whole file should be identical.
  Report whether it is.
- **Refusal 19** — `imagery/budgets.json` and the `docs/ROADMAP.md` table must move together. Change
  the budget file to 182 and leave the roadmap at 39; `check-imagery-budgets.mjs` must fail **naming
  the specification and the file that lacks it**. It matches three-digit rows only, so the
  `**Total**` row is invisible to it and is kept by hand — report that the total was updated by hand
  and checked by a person, because nothing else checks it.

---

## What no refusal can reach

Listed so that the absence is a statement rather than a gap.

| Guarantee | Why no refusal exists |
| --- | --- |
| The steps teach the pieces | There is nothing to break. The claim lives in prose and in a reader |
| The pictures show what they say | The build sees a file, an origin and two alternative texts |
| The Spanish reads as Spanish | Both halves being present is all a type or a rule can see |
| The stored copy should stay unbounded | **No gate in this project runs the service worker.** jsdom has no Cache Storage and no network, so nothing here executes `public/sw.js` at all |
| Forty-five designs read as a library | A count is not distinctness |

Five guarantees, five absences, and each one is a row in the plan's honest table rather than a test
that appears to cover it.
