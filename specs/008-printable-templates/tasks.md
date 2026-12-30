# Tasks: Printable templates

**Branch**: `008-printable-templates` · **Spec**: [spec.md](spec.md) · **Plan**: [plan.md](plan.md)
**Design**: [research.md](research.md) D1–D10 · [data-model.md](data-model.md) ·
[contracts/template-sheet.md](contracts/template-sheet.md) C1–C7 · [quickstart.md](quickstart.md)

Seven phases. Each leaves `npm run check` and `npm run check:built` green and is one commit.
Baselines on this branch: **check 14,117 ms · check:built 7,318 ms**.

**The constraint table, quoted from data-model.md, binding on every task that touches it**:
`widthMm`, `heightMm` integers **> 0**; `widthMm` **≤ 184**; `heightMm` **≤ 254**; the asset's origin
is **`drawn`**; `figures` every half present and non-blank.

---

## Phase 1: Setup and the declared origin (no story)

**Goal**: a drawing can have an honest origin. Nothing after this works without it.

- [X] T001 Record the baselines by running `npm run check` and `npm run check:built` on a clean tree and noting both durations in `specs/008-printable-templates/plan.md` if they differ from 14,117 ms and 7,318 ms
- [X] T002 Add `'drawn'` to `AssetOrigin` in `src/core/content/asset.ts`, so it reads `'generated' | 'drawn' | 'fixture'`, and rewrite the comment to state what each means: `generated` is produced by the imagery tool and requires a ledger entry; `drawn` is made by hand, costs nothing, ships to learners and must NOT have a ledger entry; `fixture` exists only for tests
- [X] T003 Stop inferring origin in `tools/imagery/manifest.ts`: replace the line that derives it from the ledger — "an asset the ledger paid for is `generated`, and one it did not is a `fixture`" — with a declaration the generator reads, and check the ledger against that declaration rather than consulting it for one. Say in the comment that the inference could not tell a shipped drawing from a test placeholder
- [X] T004 Declare the existing fifty-four entries in `src/content/assets.ts` as the `generated` they already are, and regenerate with `npm run imagery:check -- --write` so the committed file and the generator agree field by field
- [X] T005 Run `npm run check` and confirm `imagery:check` passes with origin declared rather than inferred, reporting the module and dependency counts `depcruise` printed

**Checkpoint**: both gates green, fifty-four entries unchanged in meaning, one word added to a union.

---

## Phase 2 (US1): A learner makes a piece the right size — P1

**Goal**: four templates exist, are valid, are drawn in millimetres, and a learner can find them on
the materials page. **This is the MVP.** Everything is declared and used inside this phase, because
spec 006 learned that a phase declaring what nothing uses trips `W-UNUSED-DEFINITION`.

**Independently testable**: open a lesson's materials page; the template is listed, says which kind
it is, and the file on disk measures what the declaration says.

### The entity and its rules

- [X] T006 [US1] Create `src/core/content/template.ts` with `Template` as a discriminated union per data-model.md: `{ kind: 'outline', id, decoration, widthMm, heightMm, asset }` and `{ kind: 'size-guide', id, decoration, widthMm, heightMm, asset, figures: readonly [LocalisedText, ...LocalisedText[]] }`. **No field may hold the sentence telling a learner what to do with the sheet** — comment that it comes from the kind out of the message catalogue, so a size guide cannot be labelled *cut around this*
- [X] T007 [US1] Export `Template` from `src/core/index.ts` and add `templates: readonly Template[]` as a **required** field of `ContentBundle`, following spec 005's lesson that an optional manifest let the asset rule pass by examining nothing
- [X] T008 [US1] Add `template?: EntityId` to `Step` in `src/core/content/step.ts`, with a comment that most steps leave it empty exactly as most leave `image`, `precaution` and `tip`, and that a step still knows nothing about decorations
- [X] T009 [P] [US1] Add `R-NONPOSITIVE-SIZE` to `src/core/validation/rules/numbers.ts`, in the style of `R-NONPOSITIVE-QUANTITY`: `widthMm` and `heightMm` must be **integers greater than zero**, naming the template and the offending field
- [X] T010 [P] [US1] Add `R-TEMPLATE-TOO-LARGE` to `src/core/validation/rules/numbers.ts`: `widthMm` at most **184**, `heightMm` at most **254**. The message must name the template, the value found and the limit, and say that 184 × 254 mm is the common printable area of A4 and US Letter at a 12.7 mm margin
- [X] T011 [P] [US1] Add `R-TEMPLATE-NOT-DRAWN` to `src/core/validation/rules/assets.ts`: a template's asset must have origin `drawn`. Name the template, the asset and the origin found
- [X] T012 [US1] Add `R-TEMPLATE-NOT-FOR-LESSON` to `src/core/validation/rules/references.ts`: a step naming a template whose decoration its lesson does not produce is refused. Comment that the type system cannot see this mismatch and no reader would notice it
- [X] T013 [US1] Add assertions to `tests/types/unrepresentable.ts` for what the type now forbids: a size guide with an empty `figures` tuple, and an outline carrying `figures`. These are `@ts-expect-error` assertions, not suppressions — if one stops being an error, something unsafe became representable

### The four drawings

- [X] T014 [P] [US1] Draw the outline for `fondant-disc` as `public/assets/line-art/fondant-disc.svg`: `width="<n>mm" height="<m>mm" viewBox="0 0 <n> <m>"` so one user unit is one millimetre, a closed line to cut along, the 100 × 100 square, the text `100 mm` and no other word, black and `none` only
- [X] T015 [P] [US1] Draw the outline for `porcelain-disc` as `public/assets/line-art/porcelain-disc.svg`, same contract as T014
- [X] T016 [P] [US1] Draw the outline for `fondant-cut-flower` as `public/assets/line-art/fondant-cut-flower.svg`, same contract as T014. This is the one a blade actually follows, so the line must be a single closed path rather than overlapping strokes
- [X] T017 [US1] Draw the **size guide** for `fondant-shape-set` as `public/assets/line-art/fondant-shape-set.svg`: five silhouettes — a ball, a teardrop, a log, a disc and a cone — to hold a rolled piece against, each far enough apart in size to be told apart, plus the square and the label. **Not a line to cut around**: these shapes are rolled between the palms
- [X] T018 [US1] Declare the four assets in `src/content/assets.ts` with `kind: 'line-art'`, `format: 'svg'` and `origin: 'drawn'`, by running `npm run imagery:check -- --write`, and confirm none of the four acquires a ledger entry

### The declarations and the file contract

- [X] T019 [US1] Create `src/content/templates.ts` declaring the four templates `as const satisfies readonly Template[]`: three `outline`s and one `size-guide` whose `figures` name the ball, teardrop, log, disc and cone in both locales. Every `widthMm` and `heightMm` must match its file exactly
- [X] T020 [US1] Wire `templates` into the bundle in `src/content/index.ts` and into validation at module scope from `src/app/content.ts`, since a validation step nothing imports is never in the build graph and validates nothing
- [X] T021 [US1] Create `tests/unit/template-files.test.ts` asserting contract C1 and C2 on the **bytes** of every file a template names: `width="<widthMm>mm"`, `height="<heightMm>mm"`, `viewBox="0 0 <widthMm> <heightMm>"`, a 100 × 100 rectangle, the text `100 mm`, and no colour other than black or `none`. A failure must name the declaration, the file's three values and **which of them disagreed** — a message saying only "mismatch" leaves the author guessing which of three numbers to change
- [X] T022 [US1] Comment in `tests/unit/template-files.test.ts` why this lives in a test rather than a script: the comparison needs `src/content` and the filesystem at once, a script under `scripts/` cannot import content because Node's type stripping resolves specifiers literally, and a tool under `tools/` may import `src/core` only by rule R8

### Where a learner meets it

- [X] T023 [US1] Create `src/ui/TemplateSheet.tsx`: renders the drawing at its declared millimetres, what to do with it, and the controls. It takes **plain values only** — resolved strings and the asset path — because `src/ui` may not read `src/content` and `Messages` holds functions that cannot cross a client boundary
- [X] T024 [US1] Create `src/ui/template.module.css` for the on-screen presentation, leaving every print rule to phase 3
- [X] T025 [US1] List the template on the materials page in `src/app/(localised)/[locale]/lesson/[lessonId]/page.tsx`, beside the tools, resolving the kind's sentence in `src/app` and passing it down
- [X] T026 [US1] **Update the component list in `tests/unit/player-surface.test.ts` from eleven names to twelve, adding `TemplateSheet`.** That test fails until this is done and **that failure is the whole reason it exists**: it makes somebody look when the shared surface grows. Loosening the assertion instead of updating its list would destroy the only thing it does. Spec 007 settled the convention of updating it in the phase that adds the component
- [X] T027 [US1] Add the kind sentences to `MESSAGE_KEYS` and both catalogues: `template.heading`, `template.outlineUse` ("Cut along the line."), `template.sizeGuideUse` ("Hold each piece against its outline until it matches.") in `src/core/i18n/keys.ts`, `src/content/messages/en.ts` and `src/content/messages/es.ts`

### The refusals, made to fail

- [X] T028 [US1] Break the `viewBox` of one template file, run `npm run check`, confirm `tests/unit/template-files.test.ts` fails naming the declaration, all three file values and which disagreed, restore, and record what it printed
- [X] T029 [P] [US1] Remove the 100 × 100 square from one file, confirm the file test fails, restore, record what it printed
- [X] T030 [P] [US1] Add a colour other than black or `none` to one file, confirm the file test fails, restore, record what it printed
- [X] T031 [P] [US1] Widen a template to 200 mm, confirm `R-TEMPLATE-TOO-LARGE` names the template, the 200 and the 184 mm limit, restore, record what it printed
- [X] T032 [P] [US1] Set a `widthMm` to 0 and then to -5, confirm `R-NONPOSITIVE-SIZE` fires both times, restore, record what it printed
- [X] T033 [P] [US1] Change a template's asset to one whose origin is `generated`, confirm `R-TEMPLATE-NOT-DRAWN` names the template, the asset and the origin, restore, record what it printed
- [X] T034 [P] [US1] Point a template at a decoration that does not exist, confirm `R-DANGLING-REF` fires, restore, record what it printed
- [X] T035 [US1] **Give a drawn asset a ledger entry** and confirm `imagery:check` refuses it; then **remove a generated asset's ledger entry** and confirm it is still refused. Both, so the third origin is shown not to have loosened what was already there. Restore both and record what each printed

**Checkpoint**: both gates green. Four templates exist, are valid, and are listed where a learner
gathers their tools. Nothing yet prints.

---

## Phase 3 (US2): A learner finds out their printer lies — P1

**Goal**: the sheet can be printed, and printing it settles whether it is right.

**Independently testable**: print one template on A4, measure the square with a ruler.

- [X] T036 [US2] Add the print rules to `src/app/global.css`: `@page { size: auto; margin: 12.7mm }`. **`size: auto` and never a named paper size** — naming A4 makes the browser scale a Letter sheet to fit it, which is precisely the failure this spec exists to avoid. Comment that
- [X] T037 [US2] In the same stylesheet, hide everything that is not the sheet when printing, and render the drawing at `width: <widthMm>mm; height: <heightMm>mm` taken from the declaration — **never at a percentage of a container**, which is how a drawing silently becomes the size of its box
- [X] T038 [US2] Add the remaining scale keys to `MESSAGE_KEYS` and both catalogues: `template.print`, `template.beforePrinting` ("Printers usually resize what they print."), `template.checkSquare`, `template.doNotMeasureOnSheet` ("Measure against a ruler, never against anything printed on the sheet."), `template.ifWrong`
- [X] T039 [US2] Write `template.checkSquare` as **one translatable unit with two parameters** — the millimetres and the inches — never assembled from `100`, `mm`, `which is`, `3.94` and `inches`, which do not divide the same way in Spanish. Use the `count`-free `t(key, values)` path; no pluralisation is needed because the number is fixed at one hundred
- [X] T040 [US2] Render the before-and-after wording in `src/ui/TemplateSheet.tsx`: the resize warning before the print control, and the measuring instruction with the square's true size, each as its own element
- [X] T041 [US2] Confirm in `src/ui/TemplateSheet.tsx` that **nothing is withheld** from a learner who has not measured: no confirmation control, no disabled state, nothing recorded. FR-020 — a box ticked without measuring turns a real check into a formality
- [X] T042 [US2] Add `tests/built/template-print.test.ts` asserting on the built CSS in `out/` that `@page` carries `size: auto` and a `12.7mm` margin, that no paper size is named anywhere, and that the drawing's width is expressed in `mm` and not in `%`
- [X] T043 [P] [US2] Blank the `es` half of one new message, confirm the catalogue test fails naming that key and the locale, restore, record what it printed
- [X] T044 [P] [US2] Add a hardcoded user-facing literal to `src/ui/TemplateSheet.tsx`, confirm `scripts/check-no-hardcoded-text.mjs` names the file, the line and the string, restore, record what it printed
- [X] T045 [US2] Assemble `template.checkSquare` from two translated strings joined in JSX, run `npm run check`, and **expect it to PASS** — spec 003's plan records that `check-no-hardcoded-text.mjs` cannot see this half, and spec 007 confirmed it for real. Restore the single unit, and record in `plan.md`'s table that this is the maintainer's eye and not a gate. **Do not write a task or a comment claiming the script catches it**
- [X] T046 [US2] Set `@page { size: A4 }` on purpose, confirm `tests/built/template-print.test.ts` fails, restore, record what it printed

**Checkpoint**: both gates green. A sheet prints at true scale and says how to find out whether it did.

---

## Phase 4 (US1): The template inside the step — P1

**Goal**: a learner already working does not have to go back. This phase touches the ordered blocks
spec 004 fixed, so it is the most delicate in the spec.

- [X] T047 [US1] **Before editing anything**, run `npm run check:built` and confirm `tests/built/precaution-order.test.ts` passes, recording that it did. This is the reference point for T052
- [X] T048 [US1] Add `{ readonly kind: 'template'; readonly template: Template }` to the `StepBlock` union in `src/engine/blocks.ts`
- [X] T049 [US1] Push the template block in `stepBlocks` **after the image and before the instruction**, so the order becomes hazards, precaution, image, template, instruction, tip. Comment that this follows the precaution, which is the ordering this course protects
- [X] T050 [P] [US1] Update `tests/unit/step-blocks.test.ts` to assert the new six-kind sequence, keeping the existing assertion that the precaution precedes the instruction
- [X] T051 [P] [US1] Update `tests/unit/step-view.test.tsx` to render the template block, including its position in the rendered view and in the accessibility tree
- [X] T052 [US1] Render the template block in the step page at `src/app/(localised)/[locale]/lesson/[lessonId]/step/[position]/page.tsx`, resolving the strings and the asset path in `src/app` and passing plain values to `TemplateSheet`
- [X] T053 [US1] Run `npm run check:built` and confirm **`tests/built/precaution-order.test.ts` passes untouched**. It reads byte offsets in every built step page in both locales; inserting a block between the precaution and the instruction moves neither. **If it fails, the template went above the precaution and the fix is `stepBlocks`, never the test**
- [X] T054 [US1] Move the template block **above the precaution** in `stepBlocks` on purpose, run `npm run check:built`, confirm `tests/built/precaution-order.test.ts` fails and record exactly what it printed, then put the block back and confirm it passes again. This proves the check is load-bearing rather than assumed — spec 004 put the precaution's position under four checks so that this one cannot be argued with
- [X] T055 [P] [US1] Point a step at a template whose decoration its lesson does not produce, confirm `R-TEMPLATE-NOT-FOR-LESSON` fires, restore, record what it printed

**Checkpoint**: both gates green, and the byte-offset order check untouched.

---

## Phase 5 (US3): Ink is not food — P2

**Goal**: a learner putting paste on paper is told to put something between.

- [X] T056 [US3] Add `safety.inkNotFood` ("Printed ink is not food.") and `safety.useBarrier` ("Put baking paper or a plastic sleeve over the sheet before you put paste on it.") to `src/core/i18n/keys.ts` and both catalogues. **Two sentences, two keys, two elements** — spec 006 learned for real that warning sentences joined by literals are refused
- [X] T057 [US3] Derive the statement in `src/app` from the decoration's `edible` flag, following spec 006's precedent where the choking warning was derived rather than authored, and pass the resolved strings or nothing at all to `TemplateSheet` — `src/ui` may not read content
- [X] T058 [US3] Render both sentences as separate elements in `src/ui/TemplateSheet.tsx`, and confirm `safety.useBarrier` **names** what a barrier is rather than leaving a learner to deduce it (FR-030)
- [X] T059 [US3] Add `tests/unit/template-barrier.test.tsx` asserting that an edible decoration's template shows both sentences and an inedible one shows neither, and that the statement is never written into a template declaration by hand
- [X] T060 [US3] Flip one decoration's `edible` to `false`, confirm the barrier statement disappears from its template's page, restore, and record what changed — proving the derivation is load-bearing

**Checkpoint**: both gates green. A new edible decoration cannot acquire a template without the warning.

---

## Phase 6 (US4): Getting the file — P3

**Goal**: one artifact, two routes.

- [X] T061 [US4] Add `template.download` ("Get the file") to `src/core/i18n/keys.ts` and both catalogues
- [X] T062 [US4] Add the download link to `src/ui/TemplateSheet.tsx`, pointing at **the same file path the page prints**, so FR-035 is true because there is one drawing rather than two kept in step
- [X] T063 [US4] Add a test to `tests/unit/template-files.test.ts` or a sibling asserting that the printed route and the download link resolve to **one path** per template, by comparing the two values the page produces
- [X] T064 [US4] Point the download link at a different path on purpose, confirm the test fails, restore, record what it printed

**Checkpoint**: both gates green. The file a learner downloads carries the square, because the square
is in the file.

---

## Phase 7 (US5): A learner has a black-and-white printer — P2, then polish

**Goal**: the sheet works on the printer most people own, and everything a person must look at is in
one place. The plan pairs user story 5 with polish because legibility is a property of the four
drawings rather than new behaviour, and the only way to establish it is to print one.

**Independently testable**: print one outline and the size guide on a monochrome printer.

### Black and white (US5)

- [X] T065 [US5] Assert in `tests/unit/template-files.test.ts` that no template file declares a
  colour other than black or `none`, so nothing a template draws can depend on colour (FR-032). T030
  already breaks this; this task is the positive half that names FR-032 in the assertion
- [X] T066 [US5] Assert in `tests/unit/template-barrier.test.tsx` or a sibling that **an outline and a
  size guide are told apart by what the sheet and the page say** — the kind sentence from the
  catalogue — and never by a colour, a stroke style or anything else a monochrome printer flattens
  (FR-032)
- [X] T067 [US5] Run quickstart §8: print one outline and the size guide on a **monochrome printer in
  draft quality**, confirm every line is visible and the five silhouettes are tellable apart. This is
  the only way SC-008 can be established — jsdom does no printing. Record what you saw, and if a
  silhouette is lost, redraw it in place

### Polish (no story)

- [X] T068 **Re-read the four drawings asking the question the plan raises**: a flower drawn at half scale inside a correct `viewBox` passes every automated check here, so confirm by eye and by measurement that each drawing is drawn to the size it claims. A drawing that passes every check and still looks wrong is replaced in place, because nothing in the model depends on what the lines look like
- [X] T069 Run quickstart §1 by hand against `npm run dev`: the template is listed on the materials page and shown in the step, after the image and before the instruction. Record what you saw
- [X] T070 Run quickstart §2: print the flower outline on **A4**, measure the square with a ruler, then print the same template on **US Letter** and measure again. Record both measurements. This is the only way SC-002 and SC-003 can be established
- [X] T071 Run quickstart §3: download one file, open it alone, confirm the square is there labelled `100 mm`. Record what you saw
- [X] T072 Run quickstart §4: confirm nothing on the size guide's page or sheet suggests cutting, and that there is no field an author could write *cut* into. Record what you saw
- [X] T073 Run quickstart §5: confirm the edible decoration's page carries both safety sentences and an inedible one carries neither. Record what you saw
- [X] T074 Read every new string in both languages and confirm the Spanish carries the same care as the English, especially `template.doNotMeasureOnSheet`, whose whole point is a trap a careless translation would lose. Record that you did
- [X] T075 Add a **Printable templates** section to `CLAUDE.md` in the style of the existing ones, recording: one user unit is one millimetre and everything follows from it; `svgDimensions` discards units and must not be widened; the size check is a test, not a script, and why; the square is in the file and its label is locale-neutral; no field holds the verb; the template block sits after the image and `tests/built/precaution-order.test.ts` must pass untouched; and 184 × 254 mm with where the number comes from
- [X] T076 Record every deviation from this plan in `specs/008-printable-templates/plan.md`, in the style of specs 005 to 007, including anything found in the position of T045 — something a gate appears to establish and does not
- [X] T077 Measure both gates against the baselines of 14,117 ms and 7,318 ms, confirm the dependency list is unchanged at exactly `next`, `react`, `react-dom`, and record both numbers
- [X] T078 Mark every task `[X]`, confirm 11/11 success criteria are addressed or recorded as a person's judgement, and open the pull request

---

## Dependencies

```text
Phase 1 (origin)  →  Phase 2 (US1: entity, drawings, materials page)  →  Phase 3 (US2: printing)
                                                                    ↘
                                                                      Phase 4 (US1: the step block)
Phase 3 ──────────────────────────────────────────────────────────→  Phase 4
Phase 2 → Phase 5 (US3: ink and food) → Phase 6 (US4: download) → Phase 7 (US5 + polish)
```

Phase 4 needs phase 3 because the block renders a sheet that must already print correctly. Phases 5
and 6 need only phase 2 and could run in either order; they are sequenced by priority.

## Parallel opportunities

- **T009, T010, T011** — three rules, two files, no shared state (T009 and T010 share `numbers.ts`, so run them in sequence; T011 is independent)
- **T014, T015, T016** — three outlines, three files
- **T029 to T034** — six refusals, each restoring before the next
- **T043, T044** — two i18n refusals in different checks
- **T050, T051** — two order checks in different test files

## Implementation strategy

**MVP is phases 1 and 2**: four valid templates listed where a learner gathers their tools, with the
file contract enforced on the bytes. Phase 3 makes them printable, which is what they are for; stopping
before it would ship a sheet nobody can trust.

Commit each phase as one commit. Never open the next phase on a red gate, and never commit on one —
amend rather than leaving the branch with a failing commit.

## What no task here can establish

Six rows of [plan.md](plan.md)'s table, carried forward: that a printed square measures 100 mm (T070),
that two physical sheets match (T070), that a drawing is drawn to the size it claims inside a correct
box (T068), that five silhouettes are tellable apart on a draft mono print (T067), that the Spanish
carries the same care (T074), and that a learner will not cut around a size guide anyway — which
nobody checks, and which is recorded rather than tested.
