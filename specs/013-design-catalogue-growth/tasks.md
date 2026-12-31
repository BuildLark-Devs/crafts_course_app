# Tasks: Design catalogue growth

**Branch**: `013-design-catalogue-growth` | **Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

**182 pictures, $1.82 shipped, about 215 generations and $2.15 spent.** The money stop is **T021**,
and it is before the content rather than after it. Nothing generates until it returns a yes.

**Commit one commit per phase**, not per task. Run `npm run check` at the end of every phase and
`npm run check:built` where a task says so. Never open the next phase on a red gate, and never commit
on one: if a gate is red after a commit, amend.

**Why the order is what it is.** `R-UNKNOWN-ASSET` fails the build when content names an asset the
manifest does not declare, and `src/content/assets.ts` is generated from the disk and the ledger by
`npm run imagery:check -- --write`. So a lesson committed before its eleven pictures exist is a red
build. Each of phases 4 to 8 therefore **generates that unit's pictures first, writes its content
second and commits once**. Spec 006 recorded the safe order in `src/content/course.ts` itself —
content first, then the asset, then the manifest — and recorded that both other orders fail loudly.
**Placeholder assets are forbidden**: spec 008 recorded that the old origin inference could not tell a
shipped drawing from a test placeholder, which is why `imagery/origins.json` exists.

---

## Phase 1 · The vocabulary

Four occasions, two materials, three tools — declared before the lessons that use them, which is safe
because **a warning stops nothing**.

- [X] T001 Add the four new occasions to `src/content/catalogue/items.ts`, verbatim from
  data-model.md §1: `christening` (Christening / Bautizo), `christmas` (Christmas / Navidad),
  `baby-shower` (Baby shower / Baby shower), `graduation` (Graduation / Graduación), keeping
  `birthday` and `wedding` untouched and the array in that order. **`Baby shower` is identical in
  both halves and is still stated twice**, exactly as `Fondant` is: inferring a translation from a
  match would make a forgotten field look finished (spec 003, FR-005). `DeclaredOccasionId` derives
  from the array and must not be written out by hand.
- [X] T002 **DEFERRED by deviation 5** — the two new materials do **not** land here. `floral-wire`
  and `acrylic-paint` are declared in phase 8, in the same commit as the lessons that use them.
  Attempted here first and the gate went red: `tests/integration/real-content.test.ts` asserts the
  real content has no errors **and no warnings**, and five `W-UNUSED-DEFINITION` warnings failed it.
  The verbatim declarations, the edibility and the comment about the wire move to T070a.
- [X] T003 **DEFERRED by deviation 5** — the three new tools do **not** land here either.
  `foam-pad` and `leaf-cutter` are declared in phase 4, `scissors` in phase 5, each in the commit
  that first uses it. Same finding as T002.
- [X] T004 **The finding behind deviation 5, and it must be reported as a finding and not as a
  precaution taken.** Reading `src/core/validation/guard.ts` establishes that `assertContentValid`
  throws **only** on an error and that warnings "never stop anything (contract C5)" — which is true,
  and from which the plan drew the wrong conclusion. Running `npm run check` with all nine
  declarations in place printed:

  ```text
  AssertionError: content: W-UNUSED-DEFINITION  (×5)
  Tests  1 failed | 942 passed (943)
  ```

  A warning stops nothing at **build** time and stops everything at **gate** time, and the gate is
  what nobody can skip. Record both halves, and record that the same run **proves the asymmetry this
  specification relies on**: six occasions, four of them referenced by nothing, produce **zero**
  warnings, because `W-UNUSED-DEFINITION` has never walked occasions. That is why FR-011's floor
  could never have been a warning and had to be `tests/unit/catalogue-coverage.test.ts`.
- [X] T005 **Refusal 3 (C2)** — name an occasion in a decoration that `OCCASIONS` does not declare.
  Confirm this is a **compile error inside `src/content`**, not a diagnostic, because
  `AuthoredDecoration` narrows `occasions` to the declared union (research D1 of spec 002). Report the
  exact `tsc` message, restore, and re-run the type check.
- [X] T006 Run `npm run check`, confirm exit 0, and record the unit-test count and duration against
  the baseline of 943 tests and 19,826 ms.
- [X] T007 Commit phase 1 as one commit, saying in the message that the vocabulary lands before the
  lessons that use it and that the resulting `W-UNUSED-DEFINITION` warnings are expected and harmless
  because warnings never stop anything.

---

## Phase 2 · The design frozen, and all 182 prompts

No code. The maintainer cannot approve a number; they can approve 182 described pictures.

- [X] T008 Create `specs/013-design-catalogue-growth/prompts.md` with the fixed preamble quoted
  **verbatim from `imagery/ledger.jsonl`**, where it was read rather than invented: "Soft, even
  daylight from the upper left. Matte pale-grey work surface, shallow depth of field. Overhead
  three-quarter view. Muted, natural colour. No text, no watermarks, no brand marks. One subject,
  centred, filling roughly two thirds of the frame. Nothing else in shot. Square frame." State that
  the seventy-seven pictures that ship are consistent because every one of them began with those
  sentences, so consistency across 182 is a matter of **not deviating** rather than of judgement, and
  the one thing that varies — the subject sentence — is what the maintainer reviews at T021.
- [X] T009 [P] Write the 42 prompts for unit 2 in `prompts.md`: 3 covers, 24 step photographs, 6
  comparison pictures, 9 decoration pictures. Each names its asset identifier and, for a comparison
  pair, says which of the two shows the fault named in data-model.md §5.
- [X] T010 [P] Write the 42 prompts for unit 3 in `prompts.md`, on the same terms.
- [X] T011 [P] Write the 42 prompts for unit 4 in `prompts.md`, on the same terms.
- [X] T012 [P] Write the 28 prompts for unit 5 in `prompts.md`, on the same terms.
- [X] T013 [P] Write the 28 prompts for unit 6 in `prompts.md`, on the same terms. The three wired
  pieces are **fondant and inedible**, and their prompts must show the wire where a learner would see
  it, because a picture that hides the wire contradicts the decoration's own edibility.
- [X] T014 Count the prompts in `prompts.md` and assert the arithmetic in the file itself:
  42 + 42 + 42 + 28 + 28 = **182**, being 13 × 11 inside the lessons plus 39 catalogue pictures, where
  eleven per lesson is one cover, eight step photographs and two comparison pictures. A prompt with no
  asset identifier, or an asset identifier with no prompt, is a defect found here rather than after
  the spend.
- [X] T015 Run `npm run check` and confirm exit 0 — documentation only, so nothing should move.
- [X] T016 Commit phase 2 as one commit, saying that every prompt is written before any money is
  spent because a prompt no human read before it was paid for is a prompt nobody approved.

---

## Phase 3 · The money stop

- [X] T017 Change `imagery/budgets.json` for `"013"` from `{"images": 39, "usd": 0.39}` to
  `{"images": 182, "usd": 1.82}`. The constitution requires the figure to be declared **before**
  implementation, so it lands here rather than at the end.
- [X] T018 Change the `013 · Design catalogue growth` row of the budget table in `docs/ROADMAP.md`
  from `| 39 | $0.39 |` to `| 182 | $1.82 |`, and update the `**Total**` row from `140` and `$1.40`
  to **`283`** and **`$2.83`** **by hand** — `check-imagery-budgets.mjs` matches three-digit rows
  only, so the total is invisible to it. Also update the entry's own `**Imagery**` line and the
  roughly-half-again note, which goes from about $2.10 to about **$4.25** across the roadmap.
- [X] T019 Run `npm run check` and confirm `check-imagery-budgets.mjs` passes with the two files
  agreeing at 182.
- [X] T020 Commit phase 3's declaration as one commit, before anything is generated.
- [ ] T021 **THE MONEY STOP.** Quote to the maintainer: **182 pictures ship, $1.82**; at this
  project's recorded discard rate — ninety-one ledger entries for seventy-seven shipped photographs,
  about eighteen per cent — **roughly 215 generations and about $2.15 spent**. Point at `prompts.md`
  so the yes is given against described pictures. **Generate nothing until an explicit yes.**
  `imagery:generate` quotes the cost itself and spends only on confirmation, and that control is not
  touched here.

---

## Phase 4 · Unit 2, Flowers and leaves *(US1, US2, US3)*

**Goal**: the library gains nine fondant designs — roses, blossoms, leaves — and the wedding occasion
rises from one design to a set.

**Independent test**: open `/en/designs` and `/es/designs` and find nine new designs, each linking to
one of three new lessons whose steps make it.

- [X] T022 [US1] Generate unit 2's **42** pictures with `npm run imagery:generate`, in the order
  `prompts.md` lists them. Record the cost actually quoted and actually spent, and every discard, in
  the phase's commit message.
- [X] T023 [US1] Declare each new asset's origin in `imagery/origins.json` and regenerate the manifest
  with `npm run imagery:check -- --write`. The manifest **refuses an asset nobody declared**, which is
  spec 008's rule and the reason placeholders are impossible here.
- [X] T024 [US1] **Refusal 4 (C2)** — name a picture in one new step that the manifest does not
  declare. The build must fail with `R-UNKNOWN-ASSET`. **This is the refusal that explains the phase
  order**: it is the failure that would greet every commit if content landed before its pictures.
  Report the message, restore, re-run.
- [X] T025 [US1] **Refusal 5 (C2)** — delete one generated picture from `public/assets` without
  regenerating the manifest. `imagery:check` must **report** it as declared where there is no file and
  must **not fail**, because FR-023 of spec 005 made a missing image cheap on purpose: deleting a
  picture that turned out wrong must stay cheap, and what was paid for was paid for. Report both the
  message and the exit code, restore.
- [X] T026 [US1] Add unit 2's nine decorations to `src/content/catalogue/decorations.ts`, verbatim
  from data-model.md §3: `fondant-rolled-rose` (Rolled rose / Rosa enrollada, L1 step 6, edible, W B),
  `fondant-rosebud` (Rosebud / Capullo de rosa, L1 step 4, edible, W S), `fondant-rose-leaf` (Rose leaf
  / Hoja de rosa, L1 step 8, edible, W X), `fondant-five-petal-blossom` (Five-petal blossom / Flor de
  cinco pétalos, L2 step 5, edible, W C S), `fondant-filler-blossom` (Filler blossom / Flor pequeña de
  relleno, L2 step 6, edible, W C), `fondant-blossom-cluster` (Blossom cluster / Ramillete de flores,
  L2 step 8, edible, W C), `fondant-pointed-leaf` (Pointed leaf / Hoja apuntada, L3 step 4, edible,
  W X), `fondant-veined-leaf` (Veined round leaf / Hoja redonda con nervaduras, L3 step 6, edible,
  W X), `fondant-tendril` (Curled tendril / Zarcillo rizado, L3 step 8, edible, W B). Every one
  declares its craft, at least one material, at least one occasion, its edibility and a picture with
  alternative text in both halves.
- [X] T026a [US1] Add `foam-pad` (Foam pad / Almohadilla de gomaespuma) and `leaf-cutter` (Leaf
  cutter / Cortador de hoja) to `src/content/catalogue/items.ts`, verbatim from data-model.md §1,
  **in this commit and not earlier** — deviation 5. L1, L2 and L3 use the pad and L3 uses the cutter,
  so the declaration and its first use land together and
  `tests/integration/real-content.test.ts` stays green.
- [X] T027 [P] [US3] Write `src/content/course/rolled-rose.ts`: fondant, **intermediate**, 35 minutes,
  no hazard, tools rolling-pin, foam-pad, palette-knife, smoother; eight steps; produces the three
  pieces named above; a checkpoint of three questions, of which exactly one is the comparison **a rose
  rolled too loose, so the centre gapes** (data-model.md §5, which records that it overlaps neither of
  that lesson's text questions). The Spanish is authored as Spanish, not translated.
- [X] T028 [P] [US3] Write `src/content/course/five-petal-blossoms.ts`: fondant, **beginner**, 25
  minutes, no hazard, tools rolling-pin, flower-cutter, foam-pad, ball-tool; eight steps; its three
  pieces; comparison **petals left thick at the rim, so they look stamped**.
- [X] T029 [P] [US3] Write `src/content/course/leaves-and-tendrils.ts`: fondant, **beginner**, 25
  minutes, no hazard, tools rolling-pin, leaf-cutter, veining-tool, foam-pad; eight steps; its three
  pieces; comparison **a leaf veined after it dried, so the lines crack**.
- [X] T030 [US1] Add unit 2 to `src/content/course.ts`: `flowers-and-leaves`, "Flowers and leaves" /
  "Flores y hojas", **beginner** — a unit's difficulty is stated by the author and the convention here
  is **its easiest lesson**, matching how `designEntries` answers the same question for a design, so
  that a learner reading *beginner* knows there is a way in (research D3). Its summary carries both
  halves.
- [X] T031 [US1] Run `npm run check`; exit 0.
- [X] T032 [US1] Run `npm run check:built`; exit 0. Record the page count, which should be
  `2 × (1 + 2 × 9 + 72) = 182` localised pages at this point.
- [X] T033 [US1] Commit phase 4 as one commit, naming the pictures generated, the cost, and any
  discard.

---

## Phase 5 · Unit 3, Letters, bows and small signs *(US1, US2, US3)*

**Goal**: nine more fondant designs, and the graduation occasion goes from nothing to a set of six.
Also the one printable sheet.

**Independent test**: filter the library by graduation and find six designs; print the letter sheet
and cut an initial to size.

- [X] T034 [US1] Generate unit 3's **42** pictures; record cost and discards.
- [X] T035 [US1] Declare origins and regenerate the manifest.
- [X] T036 [US1] Add unit 3's nine decorations verbatim from data-model.md §3: `fondant-initial`
  (Cut initial / Inicial recortada, L4 step 4, B G S), `fondant-number` (Cut number / Número
  recortado, L4 step 6, B G), `fondant-name-plaque` (Name plaque / Cartel con nombre, L4 step 8,
  B G C S), `fondant-mortarboard` (Mortarboard cap / Birrete, L5 step 5, G),
  `fondant-diploma-scroll` (Diploma scroll / Diploma enrollado, L5 step 6, G), `fondant-tassel`
  (Tassel / Borla, L5 step 8, G), `fondant-flat-bow` (Flat bow / Lazo plano, L6 step 4, B S G),
  `fondant-looped-bow` (Looped bow / Lazo de lazadas, L6 step 6, W S), `fondant-ribbon-band` (Ribbon
  band / Cinta de borde, L6 step 8, W B G) — all edible, all fondant.
- [X] T036a [US1] Add `scissors` (Scissors / Tijeras) to `src/content/catalogue/items.ts`, in this
  commit and not earlier — deviation 5. L5 uses it here and L10 uses it again in phase 7.
- [X] T037 [P] [US3] Write `src/content/course/cut-letters-and-numbers.ts`: fondant, **beginner**, 30
  minutes, **hazard `blade`** on the cutting steps, each carrying its `precaution` **in both
  languages**, tools rolling-pin, craft-knife, palette-knife, smoother; eight steps; its three pieces;
  `templates: ['fondant-letter-template']`; comparison **a letter cut while soft, so the strokes
  spread**.
- [X] T038 [P] [US3] Write `src/content/course/graduation-set.ts`: fondant, **intermediate**, 40
  minutes, **hazard `blade`**, tools rolling-pin, craft-knife, scissors, small-brush; eight steps; its
  three pieces; comparison **a mortarboard pressed down, so the square bows**.
- [X] T039 [P] [US3] Write `src/content/course/bows-and-bands.ts`: fondant, **intermediate**, 35
  minutes, **hazard `blade`**, tools rolling-pin, craft-knife, toothpick, smoother; eight steps; its
  three pieces; comparison **a bow tied before the loops dried, so it sags flat**.
- [X] T040 [US1] Draw `public/assets/line-art/letter-template.svg` under spec 008's rules, which are
  not negotiable here: **one user unit is one millimetre**, so the file declares `width="124mm"`,
  `height="160mm"` and `viewBox="0 0 124 160"` — break any of the three and
  `tests/unit/template-files.test.ts` names the declaration, all three file values and which
  disagreed, in one assertion. The **100 mm measuring square** with its locale-neutral `100 mm` label
  is drawn **into** the file, because composed at print time it would be missing from the copy a
  learner downloads, which FR-035 of spec 008 forbids. The drawing stays inside **184 × 254 mm**.
- [X] T041 [US1] Add `fondant-letter-template` to `src/content/catalogue/templates.ts`: kind
  `outline`, decoration `fondant-initial`, 124 × 160 mm, asset `letter-template`; and declare its
  origin in `imagery/origins.json` as **`drawn`**, which `R-TEMPLATE-NOT-DRAWN` requires and which is
  also why it costs nothing.
- [X] T042 [US1] Add the case for the new sheet to `tests/unit/template-files.test.ts`. **This is the
  only non-empty diff among the eleven protected tests**, and it is deviation 2 in plan.md rather than
  an oversight.
- [X] T043 [US3] **Refusal 8 (C4)** — remove the `precaution` from one of L4's blade steps. Confirm
  it is a **compile error**, not a diagnostic: `HazardousStep` requires it. Report the message,
  restore.
- [X] T044 [US3] **Refusal 9 (C4)** — blank the Spanish half of one precaution.
  `R-HAZARD-NO-PRECAUTION` must fire **for `es`** and name the step. A Spanish reader must never meet
  an English warning before a blade. Report, restore.
- [X] T045 [US1] Add unit 3 to `src/content/course.ts`: `letters-bows-and-signs`, "Letters, bows and
  small signs" / "Letras, lazos y carteles", **beginner**.
- [X] T046 [US1] Run `npm run check`; exit 0.
- [X] T047 [US1] Run `npm run check:built`; exit 0.
- [X] T048 [US1] Commit phase 5 as one commit.

---

## Phase 6 · Unit 4, Keepsakes in cold porcelain *(US1, US2, US3)*

**Goal**: nine cold-porcelain designs, taking that craft from one design to ten and bringing
christening and baby shower above their floors.

**Independent test**: filter by cold porcelain and find ten designs where there was one.

- [ ] T049 [US1] Generate unit 4's **42** pictures; record cost and discards.
- [ ] T050 [US1] Declare origins and regenerate the manifest.
- [ ] T051 [US1] Add unit 4's nine decorations verbatim from data-model.md §3: `porcelain-plain-tile`
  (Plain keepsake tile / Placa lisa de recuerdo, L7 step 4, C S G), `porcelain-initial-tile` (Initial
  tile / Placa con inicial, L7 step 6, C S G), `porcelain-bordered-tile` (Bordered tile / Placa con
  borde, L7 step 8, C W G), `porcelain-baby-bootie` (Baby bootie / Patuco, L8 step 5, S C),
  `porcelain-baby-bonnet` (Baby bonnet / Gorrito de bebé, L8 step 7, S C), `porcelain-pacifier`
  (Pacifier / Chupete, L8 step 8, S), `porcelain-cross` (Small cross / Cruz pequeña, L9 step 4, C),
  `porcelain-dove` (Dove / Paloma, L9 step 6, C W), `porcelain-open-book` (Open book / Libro abierto,
  L9 step 8, C G) — **every one `edible: false`**, because cold porcelain is not food.
- [ ] T052 [P] [US3] Write `src/content/course/porcelain-name-tiles.ts`: cold-porcelain,
  **beginner**, 30 minutes, **hazard `blade`**, tools rolling-pin, craft-knife, smoother,
  veining-tool; eight steps; its three pieces; comparison **a tile cut on one pass, so the edge
  drags**.
- [ ] T053 [P] [US3] Write `src/content/course/porcelain-baby-booties.ts`: cold-porcelain,
  **intermediate**, 45 minutes, no hazard, tools ball-tool, palette-knife, small-brush, toothpick;
  eight steps; its three pieces; comparison **a bootie joined before the sole set, so it slumps**.
- [ ] T054 [P] [US3] Write `src/content/course/porcelain-christening-pieces.ts`: cold-porcelain,
  **intermediate**, 40 minutes, no hazard, tools rolling-pin, palette-knife, veining-tool,
  small-brush; eight steps; its three pieces; comparison **a cross joined end to end, so the arms
  crack apart**.
- [ ] T055 [US1] Add unit 4 to `src/content/course.ts`: `keepsakes-in-cold-porcelain`, "Keepsakes in
  cold porcelain" / "Recuerdos en porcelanicrón", **beginner**.
- [ ] T056 [US1] Run `npm run check`; exit 0.
- [ ] T057 [US1] Run `npm run check:built`; exit 0.
- [ ] T058 [US1] Commit phase 6 as one commit.

---

## Phase 7 · Unit 5, Pieces for Christmas *(US1, US2, US3)*

**Goal**: six designs for the one occasion that still has none.

**Independent test**: filter by Christmas and find a set rather than an empty result.

- [ ] T059 [US1] Generate unit 5's **28** pictures; record cost and discards.
- [ ] T060 [US1] Declare origins and regenerate the manifest.
- [ ] T061 [US1] Add unit 5's six decorations verbatim from data-model.md §3:
  `porcelain-holly-sprig` (Holly sprig / Ramita de acebo, L10 step 5, X), `porcelain-pine-sprig`
  (Pine sprig / Ramita de pino, L10 step 6, X), `porcelain-pinecone` (Pinecone / Piña, L10 step 8, X),
  `porcelain-snowman` (Snowman / Muñeco de nieve, L11 step 5, X), `porcelain-star` (Star / Estrella,
  L11 step 6, X G), `porcelain-bell` (Bell / Campana, L11 step 8, X W) — all `edible: false`.
- [ ] T062 [P] [US3] Write `src/content/course/porcelain-christmas-greens.ts`: cold-porcelain,
  **beginner**, 30 minutes, no hazard, tools rolling-pin, leaf-cutter, veining-tool, scissors; eight
  steps; its three pieces; comparison **berries fixed on dry paste, so they sit proud and fall**.
- [ ] T063 [P] [US3] Write `src/content/course/porcelain-christmas-figures.ts`: cold-porcelain,
  **intermediate**, 40 minutes, no hazard, tools ball-tool, palette-knife, toothpick, small-brush;
  eight steps; its three pieces; comparison **a snowman stacked too wet, so the body spreads**.
- [ ] T064 [US1] Add unit 5 to `src/content/course.ts`: `pieces-for-christmas`, "Pieces for Christmas"
  / "Piezas para Navidad", **beginner**.
- [ ] T065 [US1] Run `npm run check`; exit 0.
- [ ] T066 [US1] Run `npm run check:built`; exit 0.
- [ ] T067 [US1] Commit phase 7 as one commit.

---

## Phase 8 · Unit 6, Wire and relief *(US1, US3)*

**Goal**: the first advanced lessons the course has ever had, and six advanced designs where the
difficulty filter returned nothing.

**Independent test**: filter the library by advanced and find six designs.

- [ ] T068 [US1] Generate unit 6's **28** pictures; record cost and discards.
- [ ] T069 [US1] Declare origins and regenerate the manifest.
- [ ] T070 [US1] Add unit 6's six decorations verbatim from data-model.md §3:
  `fondant-wired-blossom` (Wired blossom / Flor con alambre, L12 step 4, W C, **`edible: false`**),
  `fondant-wired-leaf` (Wired leaf / Hoja con alambre, L12 step 6, W X, **`edible: false`**),
  `fondant-bound-spray` (Bound spray / Ramo atado, L12 step 8, W, **`edible: false`**),
  `porcelain-hanging-ornament` (Hanging ornament / Adorno colgante, L13 step 5, X C, not edible),
  `porcelain-pressed-relief` (Pressed relief panel / Panel en relieve, L13 step 7, C W, not edible),
  `porcelain-painted-keepsake` (Painted keepsake / Recuerdo pintado, L13 step 8, C S, not edible).
  **The first three are fondant and are inedible because of the wire, not because of the paste** —
  write that in a comment, because it is the single most likely place in this specification for
  somebody to "fix" a value that is already right.
- [ ] T070a [US1] Add the two materials to `src/content/catalogue/items.ts`, verbatim from
  data-model.md §1 and **in this commit** — deviation 5: `floral-wire` (Floral wire / Alambre de
  floristería, **`edible: false`**) and `acrylic-paint` (Acrylic paint / Pintura acrílica,
  **`edible: false`**). Write the comment beside `floral-wire` saying that it is why three
  **fondant** decorations are inedible — edibility is declared on the material and restated by the
  decoration, `R-EDIBLE-FROM-INEDIBLE` fails the build if a wired piece claims otherwise, and a
  careless author will reach for `true` because the paste is fondant. The comment exists for that
  author.
- [ ] T071 [US3] Write `src/content/course/wired-flower-spray.ts`: fondant, **advanced**, 60 minutes,
  **hazard `wire`** with its `precaution` in both languages, materials including `floral-wire`, tools
  foam-pad, leaf-cutter, ball-tool, small-brush; eight steps; its three pieces. It earns `advanced`
  because it is the only lesson that puts a material **through** a piece rather than beside it, and a
  learner who gets the wire wrong has a spray that falls apart and a piece that can no longer be
  eaten.
- [ ] T072 [US3] Write L12's comparison question — **wire pushed through the face of a petal, so it
  shows** — and confirm it is **the first question in this project to name a hazardous step**. Spec
  010 recorded that none of its eighteen questions named one, so its FR-022 had nothing to bite on.
  **The options MUST NOT restate the precaution**: a precaution is not a quiz, and a learner who gets
  the question wrong has not thereby been warned less.
- [ ] T073 [US3] Write `src/content/course/porcelain-relief-keepsake.ts`: cold-porcelain,
  **advanced**, 55 minutes, no hazard, materials including `acrylic-paint`, tools rolling-pin,
  veining-tool, small-brush, palette-knife; eight steps; its three pieces; comparison **paint on paste
  that was still damp, so the colour lifts**. It earns `advanced` because it is the first thing in
  this course judged on a surface rather than on a shape.
- [ ] T074 [US1] **Refusal 6 (C3)** — set `edible: true` on `fondant-wired-blossom`. The build must
  fail **naming the decoration and `floral-wire`**. This is **not a hypothetical here**: three fondant
  decorations are inedible solely because of the wire, and the paste being fondant is exactly what
  will make somebody reach for `true`. Report the message, restore.
- [ ] T075 [US1] **Refusal 7 (C3)** — set `edible: false` on an ordinary fondant piece such as
  `fondant-rolled-rose`. This must be **ACCEPTED**, and the task must **report that it was accepted**.
  An author may be more cautious than the materials require, never less; a check that refuses caution
  is the check somebody loosens the first time they have a legitimate reason. Restore.
- [ ] T076 [US1] Add unit 6 to `src/content/course.ts`: `wire-and-relief`, "Wire and relief" /
  "Alambre y relieve", **advanced** — both of its lessons are.
- [ ] T077 [US1] Run `npm run check`; exit 0.
- [ ] T078 [US1] Run `npm run check:built`; exit 0, with **382** localised pages and **401** published
  pages.
- [ ] T079 [US1] Commit phase 8 as one commit.

---

## Phase 9 · The floors, the refusals, the measurements and the records

- [ ] T080 Write `tests/unit/catalogue-coverage.test.ts`, reading the real content through
  `designEntries`, asserting exactly three things and **naming the value that is short** rather than a
  count: every declared occasion is served by at least **five** designs; every declared difficulty is
  served by at least **one**; no craft is served by fewer than **ten**. Derive difficulty through
  `designEntries`, never from lesson difficulties directly, for the reason in research D1. Say in the
  test's own body that three validation rules were refused instead: a floor of five is a judgement
  about this catalogue, not a property of the model, and as a rule it would become the next
  specification's argument.
- [ ] T081 **Refusal 10 (C5)** — remove `christmas` from enough decorations to leave it with four. The
  test must fail **naming `christmas` and the number four**. Report, restore.
- [ ] T082 **Refusal 11 (C5)** — change L12 and L13 from `advanced` to `intermediate`. The test must
  fail naming **`advanced`** as the difficulty no design serves. Say in the report that **this is the
  state the course is in on `main`**: four lessons beginner, two intermediate, none advanced, so a
  learner who filters by advanced is shown the empty result. That is the defect FR-013a closes.
  Report, restore.
- [ ] T083 **Refusal 12 (C5)** — remove enough cold-porcelain decorations to leave nine. The test must
  fail naming the craft and the count. Report, restore.
- [ ] T084 **Refusal 13 (C5)**, both halves — declare a seventh occasion that no design serves. Report
  **that `W-UNUSED-DEFINITION` stayed silent**, because its three loops walk materials, tools and
  templates and have never walked occasions, **and** that the coverage test is what failed. The
  warning's silence is the finding, not the absence of one: it is why FR-011 needed a test rather than
  a rule. Restore.
- [ ] T085 **Refusal 1 (C1)** — remove one new decoration from its lesson's `produces` while leaving it
  in the catalogue. `R-DECORATION-NOT-PRODUCED` must fail naming **that decoration**, with *a learner
  cannot make what nothing teaches*. Report, restore.
- [ ] T086 **Refusal 2 (C1)** — add a decoration the catalogue declares and no lesson names. Same rule,
  same failure. Note in the report that this is the most likely real mistake in this specification,
  because the catalogue file is the shortest and the most tempting to fill first. Restore.
- [ ] T087 **Refusal 14 (C6)** — remove `R-DECORATION-NOT-PRODUCED` from the rule list. Validation must
  pass and `tests/unit/design-entries.test.ts` must **fail at forty-five**, exactly as it would have at
  six. Report, restore. **Do not leave the rule list edited.**
- [ ] T088 **Refusal 15 (C6)**, both halves — first move one new lesson from unit 2 to unit 3 and
  confirm `tests/built/built-pages.test.ts` **still passes**, because the formula counts lessons and
  steps and not units; then move a lesson's address and confirm it **fails**. The first half proves no
  existing address moved; the second proves the formula is still load-bearing. A guard another
  assertion subsumes can never be shown to be load-bearing — spec 011 learned that from its T054.
  Restore both.
- [ ] T089 **Refusal 16 (C6)** — add a component to `src/ui/index.ts` and watch
  `tests/unit/player-surface.test.ts` fail at twenty-one. This specification must leave it at twenty.
  Report, restore.
- [ ] T090 **Refusal 17 (C7)** — run
  `git diff --stat main -- src/core src/engine src/ui src/app scripts tools` and confirm it is
  **empty**. Not "reviewed as unchanged": empty. If it is not, either the content model needed
  something after all — a finding worth more than this specification — or something was edited that did
  not need to be. Paste the output, empty or not.
- [ ] T091 **Refusal 18 (C7)** — confirm `package.json`'s `dependencies`, `devDependencies` and
  `overrides` are byte-identical to `main`. Spec 012 could not achieve an empty `package.json` diff
  because it wired in three gate scripts; this specification adds none, so the **whole file** should be
  identical. Report whether it is.
- [ ] T092 **Refusal 19 (C7)** — set `imagery/budgets.json` to 182 and leave the `docs/ROADMAP.md` row
  at 39. `check-imagery-budgets.mjs` must fail **naming the specification and the file that lacks it**.
  Restore, and report separately that the `**Total**` row was updated and checked **by hand**, because
  the check matches three-digit rows only and nothing else looks at the total.
- [ ] T093 [P] Confirm `tests/unit/optional-fields-documented.test.ts` has an empty
  `git diff --stat`. No field is added to `src/core/content` — **the sixth consecutive specification
  for which that is true**.
- [ ] T094 [P] Confirm `tests/built/built-pages.test.ts` has an empty diff. Its
  `2 × (1 + 2 × lessons + steps)` is derived from the content, so growth moves the number from 122 to
  **382** and leaves the assertion alone. A diff here would mean an address moved.
- [ ] T095 [P] Confirm `tests/unit/progress-store.test.ts` has an empty diff: spec 007's record is out
  of scope.
- [ ] T096 [P] Confirm `tests/unit/checkpoint-answers.test.ts` has an empty diff: thirty-nine new
  questions are new identifiers in an existing shape, and spec 010's record is out of scope.
- [ ] T097 [P] Confirm `tests/unit/gallery-store.test.ts` has an empty diff: spec 011's gallery is out
  of scope.
- [ ] T098 [P] Confirm `tests/built/precaution-order.test.ts` has an empty diff. Nothing reorders a
  block; the new hazardous steps are new instances of a guarantee already checked at four points.
- [ ] T099 [P] Confirm `tests/built/accessibility.test.ts` has an empty diff **and is green over 401
  pages instead of 133**. It walks every page, so the growth is the test.
- [ ] T100 [P] Confirm `tests/built/offline.test.ts` has an empty diff. Only the worker's **comment**
  changes in T104; the test reads the fetch ordering, the `response.ok` guard and the key list, not the
  prose — and every check in this project that counts occurrences strips comments first, which spec 012
  made true after prose was counted as code three times in one specification.
- [ ] T101 [P] Confirm `tests/unit/design-entries.test.ts` has an empty diff and passes at forty-five.
  **If it fails, `R-DECORATION-NOT-PRODUCED` stopped firing.**
- [ ] T102 [P] Confirm `tests/unit/design-occasions.test.ts` has an empty diff. It uses a fixture
  because spec 009 found that every declared occasion was referenced, so a test against the real
  content would have examined nothing — **and that is still true after this specification**, which is
  worth stating rather than rediscovering.
- [ ] T103 [P] Confirm `tests/unit/player-surface.test.ts` has an empty diff at twenty components.
- [ ] T103a [P] Confirm `tests/integration/real-content.test.ts` has an empty diff and is green —
  **the twelfth protected test, added by deviation 5**. It asserts the real content has no errors
  *and no warnings*, which is what forced every material and tool into the commit that first uses it.
- [ ] T104 Re-measure the stored course and rewrite the figure everywhere it appears. Run
  `npm run build`, then `du -sh out` and `du -sh public/assets`, and `grep -rn "6.63"` across the
  repository — **the grep is what establishes the list**, because a figure quoted somewhere nobody
  remembered is exactly the failure being corrected. Rewrite each occurrence with the measured one; the
  places expected are spec 012's `plan.md`, the offline section of `CLAUDE.md` and the header comment of
  `public/sw.js`. **The worker's executable content does not change.** Keep the decision it supports —
  unbounded, no ceiling, no eviction — and restate the reasoning against the new figure rather than
  leaving it resting on one that is no longer true.
- [ ] T105 Add a "Design catalogue growth" section to `CLAUDE.md` in the style of the existing ones:
  that a decoration taught by its own lesson costs twelve pictures and the roadmap's thirty-nine was a
  count of pictures mistaken for a count of decorations; that `Lesson.produces` being a list makes one
  picture per decoration reachable and that route is refused because the rule cannot tell teaching from
  listing; that a design's difficulty is **derived from the easiest producing lesson** and never
  declared; that `W-UNUSED-DEFINITION` has never walked occasions, which is why the floors are a test;
  that three fondant decorations are inedible because of the wire; and that the unit structure changed
  because one unit titled *The two pastes* cannot hold a lesson on holly.
- [ ] T106 Record every deviation in `plan.md` and close the honest table, adding any row found by
  running a check rather than by reasoning — spec 009 found two of its nine that way and the quickstarts
  of 010, 011 and 012 each found a real defect every gate had passed.
- [ ] T107 Strike spec 009's T089 from `docs/PENDING-REVIEW.md`, saying how it was settled, and add
  this specification's own by-hand tasks to the register in the same three kinds.
- [ ] T108 Measure both gates and the page count and **report rather than meet a target**:
  `npm run check` against 19,826 ms and 943 tests, `npm run check:built` against 7,474 ms and 196
  tests, and the page count against 133. **Say plainly if `check:built` has become slow enough that
  somebody will stop running it** — a gate too slow to run has stopped protecting anything, and spec 012
  set the precedent by narrowing a requirement rather than changing what was measured.
- [ ] T109 Commit phase 9 as one commit.

---

## Phase 10 · What only a person can do

Every one of these is a quickstart scenario and none is covered by a gate. **Stop and hand over here.**

- [ ] T110 Read all **104 new steps** in both languages and answer, per lesson: would somebody
  following these steps end up with the piece, and where is each of the three pieces made?
  `data-model.md` §3 names a step for each. **A lesson that fails either question is rewritten before
  the pull request, not noted for later.**
- [ ] T111 Look at all **182 pictures** against their alternative text, their stage, and the
  seventy-seven that already ship. A picture of a beautiful rose where a rosebud was asked for passes
  every automated check there is. Accept or discard each by name.
- [ ] T112 Open all **six occasion pages** in both languages and judge whether each reads as a set.
  **A design on the wrong page is removed even if that takes the occasion below five**, and then the
  occasion gets another design that genuinely belongs. FR-012a is a rule for a person.
- [ ] T113 Look at **forty-five designs** as one list at 375 px and answer, **with a number**, whether
  one list is still the right answer. FR-021 says the decision is reopened by whichever specification
  grows the catalogue, and this is that specification.
- [ ] T114 Filter **all eleven values** — two crafts, three difficulties, six occasions — and confirm
  each returns designs: **advanced now returns six** where it returned nothing, and **cold porcelain
  nineteen** where it returned one. Then select a pair no design answers and confirm the library says
  plainly that nothing matches.
- [ ] T115 Work both advanced lessons, or read them against `simple-figure`, and judge whether
  **`advanced` is a word the content earns**. A gate sees only the string.
- [ ] T116 Print the letter sheet on **A4 and on US Letter**, measure the square with a ruler —
  **100 mm on both** — cut a letter against the outline, and confirm the printed page carries only the
  sheet. Spec 012 found that the first print rule hid `main` and would have produced a blank page while
  every gate stayed green.
- [ ] T117 Re-measure the stored course, then fill a **real phone**, turn on **aeroplane mode** — not
  the browser's offline toggle, which spec 012 recorded is not the same thing — and walk a visited
  lesson's eight steps, its checkpoint and its template. **Then decide**: is a learner with a nearly
  full phone worse off under an unbounded store than under a ceiling? **If yes, FR-018a was wrong and
  is reversed rather than defended.**
- [ ] T118 At 375 px in both languages, tab through a new lesson page, a new step page, a new
  checkpoint and the library: every indicator visible, every control at least 44 × 44 px, the skip link
  reaching `main`.
- [ ] T119 Record both gate durations and the page count, and answer the question in T108 as a person
  rather than as a figure.
- [ ] T120 Open the pull request, listing what was done, what was spent against what was quoted, and
  every judgement from T110 to T119.

---

## Dependencies

```text
Phase 1 (vocabulary)
   └─> Phase 2 (design frozen, 182 prompts)
          └─> Phase 3 (budget declared, THE MONEY STOP)
                 └─> Phase 4 ─┬─> Phase 5 ─┬─> Phase 6 ─┬─> Phase 7 ─┬─> Phase 8
                              │            │            │            │
                              └────────────┴────────────┴────────────┴─> Phase 9
                                                                            └─> Phase 10
```

Phases 4 to 8 are **sequential by necessity**, not by preference: each regenerates
`src/content/assets.ts`, each edits `src/content/course.ts` and
`src/content/catalogue/decorations.ts`, and each must leave a green build at its own commit. Within a
phase the three lesson files are genuinely parallel and are marked `[P]`.

## Parallel opportunities

| Phase | Parallel | Why |
| ---: | --- | --- |
| 1 | T002, T003 | Different declarations in one file; apply in either order |
| 2 | T009 to T013 | Five independent sections of `prompts.md` |
| 4 | T027, T028, T029 | Three new lesson files, no shared edit |
| 5 | T037, T038, T039 | Three new lesson files |
| 6 | T052, T053, T054 | Three new lesson files |
| 7 | T062, T063 | Two new lesson files |
| 9 | T093 to T103 | Eleven independent `git diff --stat` checks |

## Implementation strategy

**The MVP is phase 4.** Nine designs, three lessons and one new unit is a library that has visibly
grown and a course that still builds; every later phase repeats the same shape. If the work had to
stop anywhere, it would stop at the end of a unit phase, with the budget, the roadmap and the
catalogue all agreeing — never between generating pictures and writing the content that names them,
which is the one state in which the build is red.

**The money stop is not a formality.** It is the only point in this specification where a decision
cannot be undone by editing a file.

**Total: 120 tasks.** US1 carries the growth (phases 4 to 8), US2 the occasion floors, US3 the
lessons a learner walks. Phases 1 to 3 and 9 to 10 carry no story label.
