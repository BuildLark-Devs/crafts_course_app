# Tasks: Design library by occasion

**Branch**: `009-design-library` | **Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)
**Design**: [research.md](./research.md) · [data-model.md](./data-model.md) ·
[contracts/design-library.md](./contracts/design-library.md) · [quickstart.md](./quickstart.md)

## Format: `[ID] [P?] [Story] Description`

`[P]` marks a task that touches files no other incomplete task touches. `[US1]` to `[US5]` map to the
specification's user stories. Setup, foundational and polish tasks carry no story label.

## Path Conventions

Paths are repository-relative. `src/core` imports nothing, `src/engine` imports `core`, `src/ui`
imports `core` and `engine` but never `content`, and `src/app` is the only importer of `src/content`.

## The money, and the one place it stops

This feature needs **six images at $0.01 each: $0.06.** Phase 3 writes the prompts, corrects the
budget, and **stops**. Nothing is generated until the maintainer answers. The credential is read by
the authoring tool through Node's own `--env-file`; it is never seen, printed, logged or committed.

---

## Phase 1: The rule that makes the promise real

No story. Lands first because every later phase rests on the guarantee that a listed design can be
made.

- [X] T001 Read [research.md](./research.md) D3 and confirm by reading `src/core/validation/rules/usage.ts` that `W-UNUSED-DEFINITION` collects used **materials, tools and templates** only, and that decorations appear in none of its three loops — the fact the whole phase rests on
- [X] T002 Add `R-DECORATION-NOT-PRODUCED` to `src/core/validation/rules/references.ts`, severity **error**, in the style of the twenty-two rules across the eight files under `src/core/validation/rules/`. It fires once per decoration that no lesson's `produces` names, and its message names the decoration and says that a learner cannot make what nothing teaches
- [X] T003 Comment in `src/core/validation/rules/references.ts` why this is a new rule rather than an extension of `W-UNUSED-DEFINITION`: that rule does not cover decorations at all, and it is a **warning** where FR-006 requires a refusal, so extending it could not satisfy the requirement whatever else it did. `references.ts` rather than `structure.ts` because this is a relationship between the course and the catalogue, exactly like `R-TEMPLATE-NOT-FOR-LESSON` which already lives there
- [X] T004 Register the rule wherever `src/core/validation` assembles its rule list, and confirm `npm run check` is green with the real content, which already satisfies it — all six decorations are produced
- [X] T005 Add fixture tests to `tests/unit/content-validation.test.ts` for contract C3 **refusal 1**: a decoration no lesson produces is reported, at severity error, naming the decoration
- [X] T006 [P] Add the C3 **refusal 2** test: a decoration that **is** produced is not reported, so the rule cannot pass by reporting everything. A rule that fires on every input is indistinguishable from a rule that fires on the right one until somebody asks
- [X] T007 Break it on purpose: remove one lesson's `produces` entry in `tests/fixtures/sample-course.ts`, run `npm run check`, confirm the failure names that decoration and says what it says, restore, and **record what it printed** in this file
- [X] T008 Run `npm run check` and `npm run check:built`. Both green before phase 2 opens

---

## Phase 2: The engine

No story. Nothing imports it yet, which is safe: an unused *function* is not an unused *definition*, because `W-UNUSED-DEFINITION` reads the catalogue, not the code.

- [X] T009 Create `src/engine/designs.ts` with `DesignEntry` per [data-model.md](./data-model.md): `decoration` (the `Decoration` itself — the interface needs five of its fields), `difficulty`, `lessonIds` and `templateIds`
- [X] T010 Implement `designEntries(course: Course, catalogue: Catalogue): readonly DesignEntry[]`. **Two named arguments, not a `ContentBundle`** — research D2: the bundle is declared in `src/core/validation/types.ts`, exists to be validated, and carries an asset manifest this function has no use for
- [X] T011 Implement the **single walk** that yields two things at once: walking the lessons in course order and appending each produced decoration the first time it is seen gives FR-008a's ordering for free, and the same walk accumulates every producing lesson so FR-005's easiest difficulty is a `compareDifficulty` reduction over what was collected. A second short pass turns the index into entries
- [X] T012 Attach `templateIds` by scanning `catalogue.templates` for templates whose `decoration` is this decoration — research D7. The lookup runs **from the decoration**, not from `Lesson.templates`, which would answer a different question: which sheets a lesson offers, not which sheets exist for a design
- [X] T013 Export `DesignEntry` and `designEntries` from `src/engine/index.ts`
- [X] T014 Comment in `src/engine/designs.ts` that a decoration no lesson produces **never enters the index and is silently omitted**, that this is the vacuous-pass shape specs 005 and 008 were bitten by, and that T016 is what keeps it visible
- [X] T015 [P] Create `tests/unit/design-entries.test.ts` asserting contract C1 against the fixture: every produced decoration appears **exactly once**, in course order by earliest producing lesson, with the easiest difficulty, every producing lesson in `lessonIds` earliest first, and `templateIds` possibly empty
- [X] T016 Add contract C2's **count guard** to `tests/unit/design-entries.test.ts`: for the shipped catalogue, `designEntries(COURSE, CATALOGUE).length` equals `CATALOGUE.decorations.length`. Say in the test's own words that this is not a restatement of C1 — the engine omits silently, so without this a rule that stopped firing would leave the library quietly short while every other test still passed. **The same guard spec 008 added before asserting an order, for the same reason**
- [X] T017 Prove T016 is load-bearing: **remove `R-DECORATION-NOT-PRODUCED` from the rule list**, add a decoration nothing produces to the real catalogue, run `npm run check`, confirm the count test fails and says how many it expected, restore both, and record what it printed
- [X] T018 [P] Add a fixture test for two lessons producing one decoration: it appears **once**, takes the position of the earliest, carries the **easiest** difficulty, and lists both lesson identifiers
- [X] T019 Run `npm run check` and `npm run check:built`. Both green

---

## Phase 3: The budget, and the stop

No story. **This phase ends by stopping.**

- [ ] T020 Correct `imagery/budgets.json`: `009` becomes 6 images and $0.06, and a new `013` key declares 39 images and $0.39
- [ ] T021 Correct the budget table in `docs/ROADMAP.md` between its two markers: the `009` row becomes 6 and $0.06, and a new `013` row says 39 and $0.39. The script matches rows on a **three-digit specification number**, so the row must carry one
- [ ] T022 Add `### 013 · Design catalogue growth` to the body of `docs/ROADMAP.md`, in the style of the existing entries, and correct the **Total** line by hand. Say in the entry that the pictures of decorations that do not exist belong to whichever specification authors them
- [ ] T023 State the arithmetic in `docs/ROADMAP.md` or its commit: 140 images and $1.40 today; 009 drops by 39 to 6; 013 adds exactly those 39 back; **the total does not change.** That is the clearest statement that the forty-five was counting twice rather than being wrong about the ambition
- [ ] T024 Break it on purpose: make `imagery/budgets.json` and the roadmap table disagree on 009, run `npm run check`, confirm `scripts/check-imagery-budgets.mjs` names the specification number and which file disagrees, restore, and record what it printed
- [ ] T025 [P] Break it the other way: remove the `013` row from the roadmap table while leaving the key in `budgets.json`, confirm the script says spec 013 is in `budgets.json` and not in the roadmap's table, restore, and record what it printed
- [ ] T026 Confirm by inspection that the script's row pattern does **not** match the `**Total**` row, so a stale total is invisible to it. This is a row in the plan's honest table, not a gap to fix: record that it was verified rather than assumed
- [ ] T027 Write `specs/009-design-library/prompts.md` with **six prompts**, one per decoration, following spec 006's precedent. Each must ask for the finished piece **alone, on a plain background, at a consistent distance**, per FR-002a, and must ask for no cake, no hand and no group, per FR-002b
- [ ] T028 Run `npm run check` and `npm run check:built`, then **STOP. Put the six prompts and the $0.06 in front of the maintainer and END THE TURN.** Do not generate, do not write a run, do not open phase 4. If the maintainer declines or asks for different prompts, revise and stop again

---

## Phase 4: The pictures and the required field

No story. **Only on an explicit yes from T028.**

- [ ] T029 Generate the six images with `npm run imagery:generate`, quoting the cost before spending. The credential is read by the tool through Node's own `--env-file` and is **never seen, printed, logged or committed**. If the cost comes out different from the $0.06 quoted, say so plainly and stop rather than continuing
- [ ] T030 Declare all six in `imagery/origins.json` as `generated`, and confirm each has a ledger entry in `imagery/ledger.jsonl`. An asset nobody declared is refused by the manifest, and an origin nobody wrote is refused too
- [ ] T031 Regenerate `src/content/assets.ts` with `npm run imagery:check -- --write`, and confirm fifty-eight assets became **sixty-four**
- [ ] T032 Add `image` to `Decoration` in `src/core/content/decoration.ts`, quoting [data-model.md](./data-model.md) verbatim: **`image` — new, required — `StepImage`: a required `asset` that must resolve in the manifest, and required `alt` text non-blank per locale.** Reuse `StepImage`, which `Lesson.cover` already uses; do not create a third type of the same shape
- [ ] T033 Comment in `src/core/content/decoration.ts` why the field is **required and not optional**: an optional picture would let the library's checks pass by examining nothing, which is the failure specs 005 and 008 both recorded. Note that the name `StepImage` is now wrong for two of its three uses and that renaming it was rejected as churn with nothing a learner can see
- [ ] T034 Give all six decorations their picture in `src/content/catalogue/decorations.ts`, each with `alt` written in both locales. **The field and the content land in the same commit** — a required field added before the pictures exist is a red type gate with nothing to fix it
- [ ] T035 Confirm `tests/unit/optional-fields-documented.test.ts` **passes untouched**. `image` is required, so it needs no row in `specs/002-content-model/data-model.md`'s registry. If this test fails, the field was declared optional and data-model.md was contradicted: fix the field, never the test
- [ ] T036 [P] Add the contract C4 **refusal 3** assertion to `tests/types/unrepresentable.ts`: a decoration with no `image` does not compile
- [ ] T037 [P] Break **refusal 4**: point one decoration's `image.asset` at an identifier nothing declares, confirm `R-UNKNOWN-ASSET` fires naming it, restore, record what it printed
- [ ] T038 [P] Break **refusal 5**: blank the `es` half of one `alt`, confirm `R-EMPTY-TEXT` fires **per locale** naming that path, restore, record what it printed
- [ ] T039 Break **refusal 6** twice: put a picture on disk that `src/content/assets.ts` does not declare, confirm `imagery:check` refuses it; then remove one declaration's origin from `imagery/origins.json`, confirm it refuses that too. Restore both, record what each printed
- [ ] T040 [P] Assert in `tests/unit/design-pictures.test.ts` that the six share **one aspect ratio**. The assertion must say **in its own words that this is necessary and nowhere near sufficient**: what is in the frame is a person's judgement and is in the plan's honest table
- [ ] T041 Run `npm run check` and `npm run check:built`. Both green

---

## Phase 5: The library and the occasions (US1, US2) 🎯 MVP

**Goal**: a learner sees every design the course teaches, with its picture, name, craft, materials,
edibility and difficulty, and can narrow to an occasion at an address they can share.

**Independent test**: open `/es/designs` and `/en/designs` with no filter and confirm every design is
listed with all six facts; open each occasion's address and confirm it lists exactly the designs
declaring it, reloads, and offers a way back.

- [ ] T042 [US1] Create `src/app/designs.ts`: call `designEntries`, resolve every string from the catalogue, build the addresses, and return plain values. `src/ui` may not import content, and spec 004 settled that a client component takes plain values only
- [ ] T043 [P] [US1] Add the twelve keys to `MESSAGE_KEYS` and both catalogues per [data-model.md](./data-model.md): `designs.title`, `designs.intro`, `designs.forOccasion`, `designs.madeOf`, `designs.filterCraft`, `designs.filterDifficulty`, `designs.filterAny`, `designs.noMatches`, `designs.clearFilters`, `designs.made`, `designs.openLesson`, `designs.openTemplate`
- [ ] T044 [US1] Write `designs.noMatches` as **one translatable unit with parameters**, never two fragments joined. It is the sentence somebody would assemble, exactly as spec 008's `template.checkSquare` was
- [ ] T045 [US1] Create `src/ui/DesignLibrary.tsx`, a `'use client'` component taking plain values, rendering the grid: picture with alternative text, name, craft, **materials**, edibility and difficulty
- [ ] T046 [US1] Render the materials on every entry. **This is the constitutional fix clarification found**: FR-009 named the craft where principle VI requires the material, and the model distinguishes them — fondant is a craft, fondant paste and gel colour are materials. A page that named a craft and no material would satisfy a reader and breach the principle
- [ ] T047 [US1] Derive the choking warning from `edible: false` in `src/app/designs.ts` and render it in the entry, **reusing `safety.chokingHazard`**. FR-010b forbids a second wording of a caution spec 006 already wrote; this is a reuse and not an addition
- [ ] T048 [US1] **Update the component list in `tests/unit/player-surface.test.ts` from sixteen names to seventeen**, adding `DesignLibrary`. This check fails until the list is updated — exactly once, deliberately, in the phase that adds the component, per the convention spec 007 settled. **Loosening the test instead of updating its list would destroy the only thing it does**
- [ ] T049 [US1] Create `src/ui/designs.module.css` for the grid, keeping every print rule out of it
- [ ] T050 [US2] Create `src/app/(localised)/[locale]/designs/page.tsx`, the whole library, pre-rendered in both locales
- [ ] T051 [US2] Create `src/app/(localised)/[locale]/designs/occasion/[occasionId]/page.tsx`, with `generateStaticParams` enumerating **only the occasions at least one decoration declares** — not every occasion in the catalogue, which is FR-014
- [ ] T052 [US2] Comment in that route why the address keeps an `occasion` segment that spec 004 would have removed: spec 004 dropped a segment naming a thing that **can change**; this one names the identifier's **kind**, which cannot, and without it a future page per design would collide with an occasion in the same slot — unfixable without breaking the addresses this feature creates
- [ ] T053 [US2] Add the way back to the whole library from every occasion page, not depending on the browser's history (FR-016)
- [ ] T054 [US1] Add the link into the library from `src/app/(localised)/[locale]/page.tsx`. FR-008b: a catalogue nothing links to cannot be browsed, and the home page is the only page every learner passes through
- [ ] T055 [P] [US1] Create `tests/unit/design-library.test.tsx` rendering the component and asserting all six facts appear for every entry
- [ ] T056 [US1] Add the choking-warning test that **first establishes both kinds are present** — at least one edible design and at least one inedible — before asserting which carries the warning. Without that guard the assertion would one day examine an empty set, which is spec 005's lesson
- [ ] T057 [P] [US2] Create `tests/built/design-library.test.ts` asserting on the bytes in `out/`, both locales: every design's name appears on the library page, every design states its materials, and an occasion page exists for exactly the declared-and-referenced occasions
- [ ] T058 [US2] Break contract C5's **refusal 7 against a fixture, not the real catalogue**: add an occasion the catalogue declares and no decoration references, confirm no page is built for it and it is not offered. **Say in the test why a fixture** — every declared occasion is referenced today, so a test over the real content would examine nothing, which is research D4
- [ ] T059 [US1] Run `npm run check` and `npm run check:built`. Both green

---

## Phase 6: The refinement (US3)

**Goal**: a learner narrows by craft and difficulty, is never offered a value that yields nothing,
and never reaches a dead end.

**Independent test**: apply each value alone and with an occasion; confirm `advanced` is not offered;
confirm wedding with cold porcelain says nothing matches and clears; **disable JavaScript and confirm
the whole library lists with no control at all.**

- [ ] T060 [US3] Compute the offered values in `src/app/designs.ts` from the entries — only crafts and difficulties some visible design actually has (FR-014) — and pass them in as plain values
- [ ] T061 [US3] Add the controls to `src/ui/DesignLibrary.tsx`, **rendered only after mount**. Research D6: in a statically exported application a `'use client'` component is still rendered to HTML at build time, so controls written the ordinary way would sit in the built bytes and be dead without scripts. State lives in the component — not the address (FR-013), not storage (out of scope, and FR-022 forbids writing)
- [ ] T062 [US3] Implement FR-015's empty result: it says plainly that nothing matches and offers to clear the filters, and clearing works
- [ ] T063 [P] [US3] Test that `advanced` is not offered. **This is the live half of FR-014** — it is in the union and no lesson is advanced — and the only half the real content exercises
- [ ] T064 [P] [US3] Test the empty result over wedding and cold porcelain, which matches nothing today because the one wedding design is fondant. A real path a learner can walk into, not a hypothetical
- [ ] T065 [US3] Add the **no-scripts assertion** to `tests/built/design-library.test.ts`: the static HTML contains **no filter control**. This is the load-bearing half of FR-017
- [ ] T066 [US3] Prove it load-bearing: render the controls the ordinary way so they reach the built HTML, run `npm run check:built`, confirm T065 fails, put the after-mount rendering back, and record what it printed. **A control in the built bytes is a control a learner without scripts can click**
- [ ] T067 [P] [US3] Break one of the twelve messages: blank its `es` half, confirm the catalogue test fails naming that key per locale, restore, record what it printed
- [ ] T068 [US3] Assemble `designs.noMatches` from two translated fragments joined in JSX, run `npm run check`, and record the result. **`scripts/check-no-hardcoded-text.mjs` does NOT catch this** — specs 003, 007 and 008 each confirmed it by running it. Record that it passed, restore the single unit, and put the row in the plan's honest table. **Do not claim the script catches it**
- [ ] T069 [US3] Run `npm run check` and `npm run check:built`. Both green

---

## Phase 7: The links (US4)

**Goal**: from any design, a learner reaches the lesson that teaches it, and its printable sheet when
it has one — and nothing offers a sheet that does not exist.

**Independent test**: follow every design's lesson link and confirm it produces that design; follow
every sheet link and confirm it lands on the sheet; confirm the colour strip and the figure offer none.

- [ ] T070 [US4] Render the lesson link in `src/ui/DesignLibrary.tsx` from the entry's `lessonIds`, with every producing lesson reachable and none hidden (FR-007)
- [ ] T071 [US4] Add an identifier to `TemplateSheet`'s root element in `src/ui/TemplateSheet.tsx`. **The only thing this feature changes outside its own files**, because a template has no address of its own: spec 008 renders a sheet on the producing lesson's materials page, so the library links there with a fragment
- [ ] T072 [US4] Render the sheet link **only where `templateIds` is non-empty** (FR-020). Whether the control appears is derived from whether a sheet exists, never authored, so it cannot point at nothing
- [ ] T073 [P] [US4] Test that the four designs with a sheet offer one and the two without — the colour strip and the figure — offer none. Assert both groups are non-empty first, or the test examines an empty set
- [ ] T074 [P] [US4] Test that the sheet link's fragment matches the identifier `TemplateSheet` renders, so the two cannot drift apart
- [ ] T075 [US4] Run `npm run check` and `npm run check:built`. Both green

---

## Phase 8: What a learner has made (US5)

**Goal**: the library marks the designs a learner has already made, and writes nothing.

**Independent test**: finish a lesson, confirm its design is marked and no other is; clear progress
and confirm every mark is gone.

- [ ] T076 [US5] **Before editing anything**, run `tests/unit/progress-store.test.ts` and confirm it passes. It scans the stored bytes for anything resembling a date, an epoch or a field named for a clock
- [ ] T077 [US5] Derive the made set in `src/app/designs.ts` from spec 007's existing reader, mapping finished lessons to designs through the entries' `lessonIds`. **Build no storage code**: spec 007 already provides the reader, the shape version and the clearing
- [ ] T078 [US5] Implement FR-021a — any producing lesson finished means made — as the same reduction as FR-005's easiest difficulty, over the same `lessonIds`
- [ ] T079 [US5] Render the mark in `src/ui/DesignLibrary.tsx` from the plain set, using `designs.made`
- [ ] T080 [P] [US5] Test that a finished lesson marks its design and no other, that clearing removes every mark, and that a learner with no stored record sees a working library claiming nothing
- [ ] T081 [US5] Run `tests/unit/progress-store.test.ts` again and confirm it **passes untouched**. `git diff --stat` on that file must be empty. If it fails, something wrote to the record and the fix is the derivation, **never the test**
- [ ] T082 [US5] Run `npm run check` and `npm run check:built`. Both green

---

## Phase 9: Polish & Cross-Cutting Concerns

No story. Includes the two things only a person can do.

- [ ] T083 Run quickstart §1 by hand against `npm run dev`: every design listed in both locales with all six facts, in course order, and nothing listed that no lesson teaches. Record what it showed
- [ ] T084 [P] Run quickstart §2: the library reachable from the home page in one step, an occasion's address reloadable and shareable, a way back that is not the browser's button, and a non-existent occasion's address absent. Record what it showed
- [ ] T085 [P] Run quickstart §3: the cold porcelain design says it is not edible and carries the choking warning word for word as the materials page does, and **no edible design carries it**. Record what it showed
- [ ] T086 Run quickstart §4, **including disabling JavaScript and reloading**: with scripts, `advanced` is not offered and the empty result clears; without scripts, the whole library lists and **there is no control at all** — not disabled, not inert, none. Record what it showed
- [ ] T087 [P] Run quickstart §5: every lesson link arrives at a lesson that produces that design, every sheet link lands on the sheet, and the two designs without one offer nothing. Record what it showed
- [ ] T088 [P] Run quickstart §6: finish a lesson, confirm the mark; clear progress, confirm it goes; then read `crafts-course.progress.v2` in the browser's storage inspector and confirm it holds no date, no timestamp and no visit count
- [ ] T089 **A person's judgement, and no gate replaces it.** Run quickstart §7: look at all six pictures beside the fifty-four that exist and confirm each **is the decoration it claims to be** and is **framed as FR-002a requires** — the piece alone, plain background, consistent distance, no cake, no hand, no group. A picture of the wrong decoration passes every automated check there is. If one is wrong, regenerate it in place and tell the maintainer the seventh image is a seventh charge against a budget declared for six
- [ ] T090 **A person's judgement.** Read the twelve new strings in both languages and confirm the Spanish carries the same care as the English, especially `designs.noMatches`, the sentence a script cannot hold together
- [ ] T091 Add a **Design library** section to `CLAUDE.md` in the style of the existing ones, recording: that `W-UNUSED-DEFINITION` does not cover decorations or occasions; that the engine takes a course and a catalogue and never a `ContentBundle`; that the controls render only after mount and why a built test asserts their absence; that the address keeps a segment spec 004 removed, and why that is not inconsistency; and the budget arithmetic that keeps the total unchanged
- [ ] T092 Record every deviation from the plan in [plan.md](./plan.md), in the style of specs 005 to 008, including anything found by breaking a check rather than by reasoning
- [ ] T093 Measure both gates against the baselines of **17,590 ms** and **6,952 ms**, confirm the dependency list is still exactly `next`, `react`, `react-dom`, and confirm the `overrides` block from PR #11 is untouched
- [ ] T094 Mark every task `[X]`, confirm all thirteen success criteria are addressed or recorded as a person's judgement, and **open the pull request**

---

## Dependencies & Execution Order

### Phase Dependencies

Phases run in order. Each leaves both gates green.

- **Phase 1** blocks everything: later phases rest on a listed design being makeable.
- **Phase 2** depends on nothing but phase 1's green gate; it is tested against the fixture.
- **Phase 3** can run beside phase 2 in principle, but **ends the turn**, so it is placed where the
  wait costs least.
- **Phase 4** needs the maintainer's yes from T028. Nothing else proceeds without it.
- **Phase 5** needs phases 2 and 4: the engine and the pictures.
- **Phases 6, 7 and 8** each need phase 5 and nothing from each other.
- **Phase 9** needs everything.

### User Story Dependencies

- **US1 and US2** share phase 5 and are delivered together: an occasion view is the library filtered,
  so building one without the other would mean building the grid twice.
- **US3**, **US4** and **US5** each depend on US1 and on nothing else. Any one could be cut without
  touching the others.

### Parallel Opportunities

- T005 with T006; T015 with T018; T036 with T037 and T038; T043 with T042; T063 with T064; T073 with
  T074; T084 through T088 are independent walkthroughs.
- Phases 6, 7 and 8 touch `DesignLibrary.tsx` in turn, so they are **not** parallel with each other
  despite being independent in requirement terms.

## Implementation Strategy

**MVP is phase 5**: the library and the occasion addresses. At that point a learner can browse what
they could make and narrow it by occasion, which is both halves of the roadmap's goal. Phases 6 to 8
are refinements each worth shipping and none required by another.

The money stops once, at T028, and never again.
