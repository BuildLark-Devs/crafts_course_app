# Research: Design catalogue growth

**Phase 0.** Every decision below was taken by reading the repository, not by recalling it. Where a
figure appears it was measured on branch `main` at `3312587`.

---

## D1 · Where a design's difficulty comes from

**Decision**: from the **easiest lesson that produces it**, derived by `designEntries` in
`src/engine/designs.ts`. A decoration has no `difficulty` field and must not gain one.

**Rationale**: read from the code. The engine walks the units in course order, records every lesson
that produces each decoration, and keeps the easiest difficulty among them with `compareDifficulty`.
Its own comment says why: *a `difficulty` field on the decoration would be a second opinion that can
drift from the lesson's, and the learner's question — can I make this — is answered yes if any route
is within reach.*

**What this means for FR-013a**: *every declared difficulty is served by at least one design* is
satisfied by a **lesson's** `difficulty`, never by anything in the catalogue. So at least one new
lesson must be `advanced`, and none of the decorations it produces may also be produced by an easier
lesson — otherwise the easier route wins and the design is not advanced. In this plan each new
decoration is produced by exactly one lesson, so the question does not arise, but it is why the
coverage test derives difficulty through `designEntries` rather than reading lesson difficulties
directly.

**Alternatives considered**: adding `Decoration.difficulty` — refused, and would in any case be a
content-model change the spec puts out of scope.

---

## D2 · The ordering problem, and why the money stop comes first

**Decision**: **pictures before content, per unit.** Each of phases 4 to 8 generates that unit's
pictures, then writes its lessons and decorations, then commits once.

**Rationale**: `R-UNKNOWN-ASSET` fails the build when content names an asset the manifest does not
declare, and `src/content/assets.ts` is generated from the disk and the ledger by
`npm run imagery:check -- --write`. A lesson committed before its eleven pictures exist is a red
build. Spec 006 recorded the safe order in `src/content/course.ts` itself — *content first, then the
asset, then the manifest* — and recorded that both other orders fail loudly.

**The consequence is uncomfortable and is stated rather than worked around**: the maintainer's yes
to about $2.15 is needed **before** most of this feature exists, so the yes is given against the
plan's tables and the 182 prompts rather than against finished content. That is why phase 2 freezes
the design and writes every prompt before phase 3 asks for the money, and why the prompts are a
committed artefact and not a scratch file.

**Alternatives considered**:

- *Placeholder assets, replaced after generation.* Refused. Spec 008 recorded that the old origin
  inference "could not tell a shipped drawing from a test placeholder", which is the reason
  `imagery/origins.json` exists at all. Reintroducing placeholders would reintroduce exactly the
  confusion that file was created to end.
- *One generation of all 182 up front, then five content phases.* Workable, and rejected for a
  smaller reason: generating 182 pictures before any of the content exists means a discard found in
  unit 6 is a discard found after everything was paid for. Per unit, a prompt that is not working is
  discovered after 36 pictures rather than after 182.
- *Content behind a feature flag.* There is no such mechanism in this project and inventing one for
  content would be a worse change than the ordering it avoided.

---

## D3 · The unit structure

**Decision**: **five new units**, giving six in all.

| # | Id | English | Spanish | Difficulty | Lessons |
| ---: | --- | --- | --- | --- | ---: |
| 1 | `the-two-pastes` | The two pastes | Las dos pastas | beginner | 6 *(existing)* |
| 2 | `flowers-and-leaves` | Flowers and leaves | Flores y hojas | beginner | 3 |
| 3 | `letters-bows-and-signs` | Letters, bows and small signs | Letras, lazos y carteles | beginner | 3 |
| 4 | `keepsakes-in-cold-porcelain` | Keepsakes in cold porcelain | Recuerdos en porcelanicrón | beginner | 3 |
| 5 | `pieces-for-christmas` | Pieces for Christmas | Piezas para Navidad | beginner | 2 |
| 6 | `wire-and-relief` | Wire and relief | Alambre y relieve | advanced | 2 |

**Rationale**: the course has exactly one unit. `celebration-set`, further down `course.ts`, is the
final project and not a second unit — that was checked rather than assumed. A unit titled *The two
pastes* describes conditioning fondant, cooking cold porcelain, colour, cutting, the five shapes and
a figure; it does not describe a mortarboard or a sprig of holly, and filing them there would make
the course page say something false to a learner. The spec's Out of Scope forbade a new unit, which
is deviation 1 in the plan.

**A unit's difficulty is stated by the author, not computed** — the type says so. The convention
taken here is **the easiest lesson in the unit**, matching `designEntries`' answer to the same
question for designs, so that a learner reading *beginner* on a unit knows there is a way in. Unit 6
is `advanced` because both of its lessons are.

**Alternatives considered**: one unit of nineteen lessons, which makes the course page a flat list
and loses the only structure the course has; and units by occasion, refused because a unit is a
teaching progression and an occasion is a filter — a learner who wants a rose should not have to
know which celebration somebody filed it under.

---

## D4 · Which vocabulary must be declared

**Decision**: four occasions, two materials, three tools. Nothing else.

**Occasions**: `christening`, `christmas`, `baby-shower`, `graduation`, each with both halves —
Bautizo, Navidad, Baby shower, Graduación.

**Materials**, each with its edibility, which is the field that carries principle VI:

| Id | English | Spanish | Edible |
| --- | --- | --- | --- |
| `floral-wire` | Floral wire | Alambre de floristería | **false** |
| `acrylic-paint` | Acrylic paint | Pintura acrílica | **false** |

**Tools**: `foam-pad` (Foam pad / Almohadilla de gomaespuma), `scissors` (Scissors / Tijeras),
`leaf-cutter` (Leaf cutter / Cortador de hoja).

**Rationale**: each is needed by a named lesson and none is decorative.
`W-UNUSED-DEFINITION` walks materials, tools and templates and would warn about any that no lesson
references — it does **not** walk occasions, which is why FR-011's floor needed a test rather than a
warning.

### D4a · Corrected by running the check: only the occasions may land early

**This decision originally read that all nine declarations could land in phase 1**, because
`assertContentValid` throws only when a diagnostic is an error and its own comment says warnings
"never stop anything (contract C5)". That reading of `src/core/validation/guard.ts` was correct and
**the conclusion drawn from it was wrong**, which T001 to T004 discovered by running the gate rather
than by reasoning about it.

`tests/integration/real-content.test.ts` carries a second assertion — *has no warnings either, so the
catalogue has not drifted from the course* — and it fails on a warning. So a warning stops nothing at
**build** time and stops everything at **gate** time, and the gate is what nobody can skip. The run
printed five, one per undeclared-but-unused definition:

```text
AssertionError: content: W-UNUSED-DEFINITION  (×5)
Tests  1 failed | 942 passed (943)
```

**The correction**: phase 1 declares **the four occasions only**, and each material and tool lands in
the phase whose lessons use it — `foam-pad` and `leaf-cutter` in phase 4, `scissors` in phase 5,
`floral-wire` and `acrylic-paint` in phase 8. Confirmed green at six occasions and no new materials
or tools.

**And the asymmetry this specification already relied on is now proven rather than argued.** Six
occasions, four of them referenced by nothing, produce **zero** warnings; two materials and three
tools produce five. `W-UNUSED-DEFINITION` has never walked occasions, which is exactly why FR-011's
floor needed `tests/unit/catalogue-coverage.test.ts` and could never have been a warning.

`tests/integration/real-content.test.ts` therefore joins the must-not-change table as its **twelfth**
entry.

**The wire has a consequence that is the point rather than a nuisance**: `floral-wire` is inedible,
so the three decorations of the wired lesson are `edible: false` **even though they are fondant**.
`R-EDIBLE-FROM-INEDIBLE` would fail the build if they claimed otherwise. A learner is told that a
wired fondant spray is not to be eaten, which is exactly what principle VI exists to say.

**Alternatives considered**: using water or lemon juice as the glue for the wire — rejected because
it is the wire itself, not the fixing, that makes the piece inedible; and adding a `wire-cutter`
tool — rejected because `scissors` do the job in the step that needs it and an unused tool is a
warning.

---

## D5 · The thirty-nine pieces, and the three floors

**Decision**: the table in [data-model.md](./data-model.md), arrived at by working backwards from
the floors rather than forwards from a list of nice pieces.

**Rationale**: the floors are the binding constraint. Six occasions at five or more, both crafts at
ten or more, every difficulty served, and exactly thirty-nine — a set chosen for charm first would
have left Christmas with two and cold porcelain with four. Working from the floors gives:

- **Seven fondant lessons** (21 pieces) and **six cold-porcelain lessons** (18), taking fondant to 26
  of 45 and cold porcelain to 19. Cold porcelain had **one design in the whole library**, which made
  half the craft filter answer almost nothing.
- **Two advanced lessons**, giving six advanced designs where there were none, so the difficulty
  filter stops having a value that returns the empty result.
- Occasion counts of 12, 18, 16, 11, 12 and 13, every one of them above five.

**The multi-occasion allowance is what makes six occasions affordable.** A rose leaf suits a wedding
and Christmas; a name plaque suits a birthday, a graduation, a christening and a baby shower. FR-012a
forbids stretching that to reach a floor, and nothing can check it — row 6 of the honest table.

**Alternatives considered**: thirteen pieces per occasion with no overlap, which needs 78 designs;
and three occasions instead of six, which the maintainer declined.

---

## D6 · Eight steps per lesson

**Decision**: eight, matching the six lessons that exist.

**Rationale**: the model requires only one step, and eight is a pattern **nobody ever decided** — it
is what spec 006 happened to author six times. It is kept for two reasons that are not tradition: a
lesson teaching three related pieces genuinely needs roughly that many steps to work each of them and
finish them together, and the budget rests on eleven pictures per lesson, which assumes eight. A
variable step count would make the figure a range, and the constitution requires a figure.

**Alternatives considered**: shorter lessons for smaller pieces, recorded in the spec's Assumptions
as refused for exactly that reason.

---

## D7 · The checkpoints

**Decision**: three questions per lesson — two text, one comparison — matching the six that exist.
Thirty-nine new questions, thirteen of them comparisons, twenty-six comparison pictures.

**Rationale**: `R-CHECKPOINT-TOO-LONG` allows at most three and `R-CHECKPOINT-NO-COMPARISON`
requires exactly one comparison, so three questions with one comparison is the richest legal
checkpoint, and it is what the existing lessons do. Each question names a step its own lesson has
(`R-QUESTION-STEP-UNKNOWN`), every option carries a reason in both languages, and the answer names
one of its own options.

**Spec 010's finding is honoured in advance.** That specification discovered, after choosing, that
every one of its candidate faults overlapped a text question already written, so a learner met the
same fault twice in two lessons — and it recorded that the maintainer was told before choosing.
Here the comparison fault for each lesson is chosen in `data-model.md` **before** any prompt is
written, and each one is checked against that lesson's two text questions in the same table, so the
overlap is visible at the point of choosing rather than afterwards.

**A note on hazards**: spec 010 recorded that none of its eighteen questions named a hazardous step,
so FR-022 of that specification had nothing to bite on. **Five** of the thirteen new lessons declare
one — L4, L5, L6 and L7 a blade, L12 wire — and one of the thirty-nine questions, L12’s comparison,
names a hazardous step. So unlike spec 010 this specification does have such a question, and
data-model.md records that its options must not restate the precaution: a precaution is not a quiz.

---

## D8 · The 182 prompts, and how consistency survives at that number

**Decision**: a fixed preamble, verified against the ledger, plus one subject sentence per picture,
all 182 written into `prompts.md` in phase 2 before any money is spent.

**The preamble, read from `imagery/ledger.jsonl` rather than invented**: *Soft, even daylight from
the upper left. Matte pale-grey work surface, shallow depth of field. Overhead three-quarter view.
Muted, natural colour. No text, no watermarks, no brand marks. One subject, centred, filling roughly
two thirds of the frame. Nothing else in shot. Square frame.*

**Rationale**: the seventy-seven pictures that ship are consistent because every one of them began
with those sentences. Consistency across 182 is therefore a matter of not deviating rather than of
judgement, and the one thing that varies — the subject sentence — is what the maintainer reviews.
Writing all 182 before the money stop means the maintainer approves a set of described pictures
rather than a number.

**What is reviewed and when**: the prompts at phase 3, before any spend; the pictures of each unit at
the end of its phase, before the next begins. A picture that is wrong is discarded, which is what the
eighteen per cent in the budget is for.

**Alternatives considered**: generating from a template at run time — refused, because a prompt that
no human read before it was paid for is a prompt nobody approved; and a looser preamble to get
variety — refused, because the variety would be in the lighting rather than in the pieces.

---

## D9 · The printable sheet

**Decision**: **one**, `fondant-letter-template`, an outline sheet for the cut letters, bound to
`fondant-initial`.

**Rationale**: FR-013c gives no quota and asks only where a lesson genuinely works to a printed
shape. A letter cut freehand looks freehand, which is the whole reason spec 008 exists. Everything
else in the thirteen is either rolled between the palms, cut against a measured square the learner
rules themselves, or shaped from a ball — none of which a sheet improves.

Spec 008's rules govern it unchanged: one user unit is one millimetre, so the file declares
`width="<n>mm"`, `height="<m>mm"` and a matching unitless `viewBox`; the 100 mm measuring square is
drawn into the file so the copy a learner downloads carries it; the drawing stays inside 184 × 254
mm; and `tests/unit/template-files.test.ts` gains a case, which is the only non-empty diff among the
protected tests and is declared as deviation 2.

**It is drawn, not generated**, so it costs nothing and is declared `drawn` in
`imagery/origins.json`, joining the four that are there.

**Alternatives considered**: a sheet for the mortarboard — refused, it is a square with a stated
size and the lesson says the size; and no sheet at all — refused, because then the one case that
genuinely needs one would be the one case without one.

---

## D10 · Checking the three floors without adding a validation rule

**Decision**: one new unit test, `tests/unit/catalogue-coverage.test.ts`, reading the real content
through `designEntries`.

**Rationale**: the spec forbids a new validation rule the content does not need, and a floor of five
designs per occasion is a judgement about *this* catalogue rather than a property of the model.
Encoded as `R-OCCASION-UNDERSERVED` it would become an error the next specification has to argue
with the moment a seventh occasion is added for two designs. As a test it fails in the same place
and is as easy to find, and changing it is an explicit decision rather than a loosened rule.

The test asserts three things and **names the value that is short**, never a count: the occasion
with fewer than five designs, the difficulty with none, the craft with fewer than ten. It derives
difficulty through `designEntries` for the reason in D1.

**It also closes the one row of the honest table that nothing else could**: `W-UNUSED-DEFINITION`
walks materials, tools and templates and has never walked occasions, so an occasion nothing
references has been invisible since spec 009 and simply gets no page.

**Alternatives considered**: three rules, as above; and a script under `scripts/`, refused because
Node's type stripping resolves specifiers literally so a script there cannot import `src/content` —
the same wall spec 008 hit when it put the template size check in a test.

---

## D11 · The 6.63 MB figure, and where it is written

**Decision**: re-measure the whole built course after phase 8 and rewrite the figure in **every
place that states it**, keeping the decision it supports unchanged.

**Rationale**: FR-018. Spec 012 chose to store everything a learner visits with no ceiling and no
eviction, and gave one reason: the course is finite at 6.63 MB, unlike spec 011's unbounded gallery.
Finiteness still holds — a catalogue of forty-five is as finite as one of six — but the figure that
made it comfortable stops being true, and a reader who finds 6.63 MB next to a 16 MB course has no
way to tell which is wrong.

Phase 9 greps for the figure and rewrites each occurrence with the measured one. The places expected
are spec 012's `plan.md`, the offline section of `CLAUDE.md`, and the header comment of
`public/sw.js` — and the grep is what establishes the list, because a figure quoted somewhere nobody
remembered is exactly the failure this is correcting.

**`public/sw.js`'s executable content does not change**, only its comment, so
`tests/built/offline.test.ts` passes untouched: it reads the fetch ordering, the `response.ok` guard
and the key list, not the prose. Spec 012 also recorded that **every check in this project which
counts occurrences strips comments first**, after prose was counted as code three times in one
specification, so a changed comment cannot move a count.

**Alternatives considered**: a ceiling and an eviction policy, both refused on the record in FR-018a,
and both unobservable here because no gate in this project runs the service worker.

---

## D12 · What the growth costs the gates

**Decision**: measure and report; budget nothing.

**Baselines at the end of spec 012**: `npm run check` 19,826 ms, exit 0, 943 unit tests across 66
files, 223 modules and 828 dependencies cruised; `npm run check:built` 7,474 ms, exit 0, 196 built
tests over 133 pages.

**Expected after**: 401 published pages, being `2 × (1 + 2 × 19 + 152) = 382` localised pages plus
the library's two, six occasion pages, the project's two, the entry address and the framework's own
two. Roughly three times the pages, so roughly three times the built check — a figure to report
rather than a target to meet.

**The one thing worth saying in advance**: a gate too slow to run is a gate that stops being run. If
`check:built` passes a point where that is a real risk, phase 9 says so with the measurement instead
of absorbing it quietly. Spec 012 narrowed a requirement on exactly that principle — *no reduction
was attempted, because the only way to make that number fall would be to change what is measured*.

**Spec 012's budgets need no edit.** The 650 KB code budget is unaffected because content does not
enter the bundle; the 780 KB per-step limit holds as long as the new photographs stay in the
24-to-118 KB band the existing seventy-seven occupy, and `scripts/check-budgets.mjs` finds the step
page by walking `out/` rather than by a hard-coded path.
