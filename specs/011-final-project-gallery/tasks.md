---

description: "Task list for spec 011, Final project and personal gallery"
---

# Tasks: Final project and personal gallery

**Input**: Design documents from `/specs/011-final-project-gallery/`

**Prerequisites**: [spec.md](./spec.md) · [plan.md](./plan.md) · [research.md](./research.md) ·
[data-model.md](./data-model.md) · [contracts/final-project.md](./contracts/final-project.md) ·
[quickstart.md](./quickstart.md), all committed at `591baa0`

**Tests**: included. This project gates on them, and the negative checks are the point of the
exercise rather than paperwork around it.

**Organization**: seven phases, as plan.md sets them out. Phases 1, 2, 3, 5 and 7 carry no story
label; phase 4 carries US1 to US4 together and phase 6 carries US1.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel — different files, no dependency on an incomplete task
- **[Story]**: US1 to US4, on user-story phases only
- Every task names its exact file path

## Path Conventions

`src/core`, `src/engine`, `src/content`, `src/ui`, `src/app`; `tests/unit`, `tests/integration`,
`tests/built`, `tests/types`, `tests/fixtures`; `scripts/`; `imagery/`.

---

## Standing rules for every phase

- **Commit once per phase, not once per task.** Mark each task `[X]` here as it completes.
- Run `npm run check` at the end of every phase. Run `npm run check:built` where a task says so.
- **Do not open the next phase on a red gate, and do not commit on one.** If a gate is red after a
  commit, amend rather than leaving the branch with a failing commit.
- **No new dependency.** If any task appears to need one, stop and say so rather than adding it.
- **Never read `.env`.** The imagery tool reads the credential itself through Node's own
  `--env-file`; no part of any credential value is ever printed, logged or committed.
- English in all source, comments, documentation and commit messages. Spanish only inside
  `src/content/messages/es.ts` and the `es` half of content text.
- Where a requirement cannot be verified by a gate, **say so in the artefacts** rather than writing a
  test that appears to check it.

---

## Phase 1 — The content model and the declared project (no story)

**Goal**: `Course.finalProject` exists, is required, and a real project satisfies it.

**Why this phase is one commit and cannot be split.** A phase that makes `Course.finalProject`
required while no course declares one does not compile. A phase that declares a project before the
type exists does not compile either. **Unlike spec 010 — where `Lesson.checkpoint` could be made
required in one phase and the six checkpoints written in the next — there is no green state between
these two halves**, so they are one commit or the branch is red in the middle.

- [X] T001 Create `src/core/content/final-project.ts` declaring `FinalProject`, `ChecklistItem` and `WorkedExample`, with a header comment explaining which states the types make unrepresentable and which are left to rules, in the style of `src/core/content/checkpoint.ts`
- [X] T002 In `src/core/content/final-project.ts`, declare `FinalProject` with exactly these fields and these constraints, quoted from data-model.md: `id: EntityId`; `title: LocalisedText` — *a required half per locale; neither blank*; `brief: LocalisedText` — same; `image: StepImage` — *reuses the type `Lesson.cover`, `Decoration.image` and `ComparisonOption.image` use. No third — now fifth — type of the same shape*; `produces: readonly [EntityId, ...EntityId[]]` — ***at least one, by the type***; `edible: boolean` — *no default*; `checklist: readonly [ChecklistItem, ...ChecklistItem[]]` — ***at least one, by the type***; `examples: readonly [WorkedExample, ...WorkedExample[]]` — ***at least one, by the type***
- [X] T003 In `src/core/content/final-project.ts`, declare `ChecklistItem` with `lesson: EntityId` — *must be a lesson the course has (`R-DANGLING-REF`, FR-004)* — and `contribution: LocalisedText` — *what that lesson contributes to the project, in both languages, neither blank. An item that names a lesson and says nothing is a list of lesson titles, which the course already has (FR-007)*. Comment that it carries **no state of its own**: whether it is marked is read from spec 007's record at the time of reading, never stored
- [X] T004 In `src/core/content/final-project.ts`, declare `WorkedExample` with `id: EntityId` — *unique within the project (`R-DUPLICATE-EXAMPLE`)*; `stage: LocalisedText` — *which stage it shows, in both languages, neither blank*; `image: StepImage` — *as `FinalProject.image`*
- [X] T005 Add a comment to `src/core/content/final-project.ts` recording the deviation plan.md names: **FR-002a says a project MAY declare worked examples; this plan requires it**, because an optional list is a list a check can walk without finding anything — the failure `engine-craft-free` repeated vacuously for three specifications, and the reason specs 009 and 010 both chose required. State the consequence: **no field this feature adds is optional**, so `specs/002-content-model/data-model.md` needs **no row**
- [X] T006 Add `readonly finalProject: FinalProject;` to `Course` in `src/core/content/course.ts`, required, with a comment giving FR-001's reason — *an optional field lets a check pass by examining nothing; a required one makes forgetting it a compile error* — and noting this is the fifth time the model has had nothing to attach a new idea to
- [X] T007 Re-export the three new types from `src/core/content/index.ts`
- [X] T008 Declare the course's final project in `src/content/course.ts`: title, brief, `produces` naming decorations the catalogue already declares, `edible`, a checklist with one item per lesson, and **four** worked examples — each with `stage` in both languages
- [X] T009 In `src/content/course.ts`, give the project's picture and all four worked-example pictures **placeholder assets reused from the existing manifest**, so the content compiles before anything is generated. Phase 6 replaces them. Any other order spends money before the model that consumes it is known to work
- [X] T010 Replace the course's placeholder `description` in `src/content/course.ts`, in both languages. It has read *"Placeholder description. The first real unit arrives with spec 006"* since spec 002 and six specifications have shipped past it (FR-008, SC-006)
- [X] T011 Add a final project to `tests/fixtures/sample-course.ts` so the fixture still satisfies the now-required field, keeping rule R6 — the fixture imports `core` only
- [X] T012 [P] Add C1's six `@ts-expect-error` assertions to `tests/types/unrepresentable.ts`: a project with no checklist item; one that produces nothing; one with no worked example; a checklist item with no contribution; a worked example with no picture; a picture without alternative text per locale. **These are assertions, not suppressions**: each fails the type gate if the line below it stops being an error, so a directive that stops erroring means something unsafe became representable — and the fix is the model, never the directive
- [X] T013 Run `npx tsc --noEmit` and confirm all six directives still error. Report what the type gate printed
- [X] T014 Run `npm run check` and confirm exit 0. **Do not commit on a red gate.** Commit phase 1

---

## Phase 2 — The validation rule and the three grown loops (no story)

**Goal**: everything a type cannot refuse is refused by name.

- [X] T015 Add `R-PROJECT-EDIBLE-FROM-INEDIBLE` to the existing `src/core/validation/rules/edibility.ts`, severity `error`, firing when a project marked edible produces a decoration **declared inedible**. It composes with `R-EDIBLE-FROM-INEDIBLE` rather than duplicating it: that rule already establishes each decoration's `edible` against its own materials, so this one needs a single hop and not two. The reverse is always accepted — an author may be more cautious than the materials require, never less
- [X] T016 Add `R-DUPLICATE-EXAMPLE` to `src/core/validation/rules/references.ts` (or `structure.ts`, whichever holds the project's other structural checks), refusing two worked examples of one project sharing an identifier. **No requirement asks for this.** The task comment must say so, and say why it is here — two examples sharing an id collide as list keys and as fragment targets, and `R-DUPLICATE-OPTION`/`R-DUPLICATE-QUESTION` are spec 010's precedent — **so the maintainer can strike it rather than discover it**
- [X] T017 Grow the `assetsExist` loop in `src/core/validation/rules/assets.ts` to walk the project's picture and all four worked-example pictures. The file's own comment says every new asset reference anywhere in the model is a new loop here; **update that comment to record this as the FOURTH occurrence**, after lesson covers in 006, decoration pictures in 009 and comparison pictures in 010 — and in 009 the build passed with an unknown asset until the loop was added
- [X] T018 Grow the `emptyText` loop in `src/core/validation/rules/structure.ts` to walk `title`, `brief`, every `contribution`, every `stage` and every `alt`. **Also the fourth occurrence**, for the same reason and with the same history; record it in the comment rather than fixing it quietly
- [X] T019 Grow the `resolvableReferences` loop in `src/core/validation/rules/references.ts` to walk a checklist item's `lesson` and each produced decoration. **No new reference rule is created**: `kindsOf` already registers `lesson` and `decoration` as kinds, so `R-DANGLING-REF` covers both halves of FR-004 once the loop walks the project. The task comment must say this was expected to need a new rule and does not — a separate `R-CHECKLIST-LESSON-UNKNOWN` would be a second rule saying what one already says
- [X] T020 Add a comment to `decorationsAreProduced` in `src/core/validation/rules/references.ts` recording that **`R-DECORATION-NOT-PRODUCED` deliberately does NOT grow**: its message reads *a learner cannot make what nothing teaches*, a final project is not teaching, so adding the project's `produces` to that rule's `produced` set would let a decoration that **only** the final project names pass a rule whose whole point is that no lesson teaches it. The reason belongs in the rule, not only in research.md
- [X] T021 Write `tests/unit/final-project-rules.test.ts` covering the new rule and the three grown loops
- [X] T022 **Refusal 10, run for real**, in `src/content/course.ts`: mark the project `edible: true` while it produces a decoration declared inedible. Confirm `R-PROJECT-EDIBLE-FROM-INEDIBLE` fires **by name**, severity `error`, naming the project and the decoration. Then set `edible: false` and confirm it is **accepted**. Restore. Report both outputs verbatim
- [X] T023 **Refusal 11, run for real**, in `src/content/course.ts`: point the project's picture at an asset nothing declares, then one worked example's picture. Confirm `R-UNKNOWN-ASSET` fires by name for each. Restore. Report what each printed
- [X] T024 **Refusal 12, run for real**, in `src/content/course.ts`: blank the Spanish half of `title`, `brief`, one `contribution`, one `stage` and one `alt` — five sites from five breaks. Confirm `R-EMPTY-TEXT` fires **per locale**, naming the field and the language, once per site. Restore. Report all five
- [X] T025 **Run for real**, in `src/content/course.ts`: point a checklist item at a lesson the course does not have, then the project's `produces` at a decoration the catalogue does not declare. Confirm `R-DANGLING-REF` fires for both. Restore. Report both
- [X] T026 **Run for real**, in `tests/fixtures/sample-course.ts`: declare a decoration produced **only** by the final project and no lesson, and confirm `R-DECORATION-NOT-PRODUCED` **still fires** for it. This is T020's claim made load-bearing: if it does not fire, the loop grew when it should not have. Restore and report
- [X] T027 Run `npm run check` and confirm exit 0. Commit phase 2

---

## Phase 3 — The three figures, the stored record, and the one line in the reset (no story)

**Goal**: photographs have somewhere to live that cannot stop progress being recorded.

- [X] T028 Run `tests/unit/progress-store.test.ts`, `tests/unit/checkpoint-answers.test.ts` and `tests/unit/optional-fields-documented.test.ts` **before** touching anything in this phase, and record the pass counts as the baseline the end of the phase is compared against
- [X] T029 Create `src/ui/gallery-limits.ts` exporting `MAX_PHOTOGRAPH_CHARS = 280_000`, `MAX_PHOTOGRAPHS = 8`, `MAX_GALLERY_CHARS = 2_240_000` and `MAX_CAPTION_CHARS = 140`, with the arithmetic in the comment: base64 expands by a **measured 1.3334** (`basic-shapes-1.webp`, 56,974 bytes → 75,968 characters), so 280,000 characters is about 210,000 bytes of image; a full gallery is 2,240,000 characters against Safari's documented ~5 MB, leaving about 2.76 MB for records that need kilobytes
- [X] T030 Write `tests/unit/gallery-limits.test.ts` asserting `MAX_PHOTOGRAPHS × MAX_PHOTOGRAPH_CHARS === MAX_GALLERY_CHARS` as an **equality**. The assertion must name **all three constants and which disagreed, in ONE assertion** — "mismatch" would leave an author guessing which of three numbers to change. Spec 008's template-size test is the precedent, which names the declaration and all three file values in one assertion for exactly this reason
- [X] T031 Create `src/ui/gallery-store.ts` under key `crafts-course.gallery.v1`, with its **own** copy of `storage()` and importing nothing from `lesson-progress.ts`. The comment must state the forced direction: `clearAllProgress` must import this module's clearer, so importing back would be a cycle the dependency gate refuses — the position spec 010's module was in, now a **third** copy of the same four lines
- [X] T032 In `src/ui/gallery-store.ts`, implement the record shape quoted from data-model.md: `id` **required** — *generated on the device; unions by this on every merge*; `image` **required** — *the reduced photograph, at most `MAX_PHOTOGRAPH_CHARS` characters*; `caption` **optional** — *absent when the learner wrote none; whitespace only is treated as none; at most `MAX_CAPTION_CHARS`*. And what it never holds: **no file name (FR-035), no dimension, no byte count, no count of photographs, and NO TIME OF ANY KIND** — no date, no epoch, no field named for a clock
- [X] T033 Implement `readGallery()` in `src/ui/gallery-store.ts`: synchronous, returning photographs in stored order or an empty list. An unreadable record is **reported and left byte for byte alone**, following spec 007's FR-008 rather than inventing a second rule for the same situation
- [X] T034 Implement `addPhotograph(entry)` in `src/ui/gallery-store.ts` as **read, merge by `id`, write**, and **returning whether the photograph was kept** rather than setting a module flag (FR-016a). The comment must give the reason: spec 010's quickstart found that `progressWriteFailed()` is a module variable set only by spec 007's own writes, and since every page here is a whole load, a page that never writes never sees it. A returned value cannot be missed by the caller that uses it
- [X] T035 [P] Implement `setCaption(id, text)` and `removePhotograph(id)` in `src/ui/gallery-store.ts`, both read-merge-write, leaving every other photograph exactly as it was (FR-020, SC-016)
- [X] T036 [P] Implement `clearGallery()` and `canStoreGallery()` in `src/ui/gallery-store.ts`
- [X] T037 Add **one line** — `clearGallery();` — to `clearAllProgress` in `src/ui/lesson-progress.ts`, with its import. The comment must say why it is needed: `crafts-course.gallery.v1` sits outside the `crafts-course.progress.` prefix, so neither spec 007's `legacyKeys` sweep nor its migration reaches it, which is exactly why FR-022's removal has to be explicit. **This and the re-worded `progress.clear.warning` string are the only things this feature changes outside its own files**
- [X] T038 Export the store's functions and the limits from `src/ui/index.ts`
- [X] T039 Write `tests/unit/gallery-store.test.ts`, including a scan of the stored bytes for anything resembling a date, an epoch or a field named for a clock, as `tests/unit/progress-store.test.ts` performs for spec 007's record
- [X] T040 **Refusal 2, run for real**, in `src/ui/gallery-store.ts`: replace the merge in `addPhotograph` with an assignment. Two records that each hold what the other lacks must both survive; confirm the test fails and **names which photograph was lost**. Restore and report
- [X] T041 **Refusal 3, run for real**, in `src/ui/gallery-store.ts`: make `addPhotograph` return `undefined`. Confirm the test asserting the learner is told fails, because the caller can no longer tell. Restore and report
- [X] T042 **Refusal 4, run for real**, in `src/ui/gallery-store.ts`: write something resembling a clock into the record. Confirm the byte scan fails and names the field. Restore and report
- [X] T043 **Refusal 5, run for real**, in `src/ui/gallery-store.ts`: store the learner's file name. Confirm the same scan fails (FR-035). Restore and report
- [X] T044 **Refusal 6, and the task that knows what the old test cannot do.** Remove the `clearGallery()` line from `clearAllProgress`. Confirm the **new** `tests/unit/gallery-store.test.ts` **fails**, and confirm that `never touches a key belonging to another version` in `tests/unit/progress-store.test.ts` **STAYS GREEN** — it calls `clearAllProgress` and asserts three other-version keys are byte for byte what they were, and knows nothing about this key. **Spec 010 confirmed this same asymmetry by removing its own line and watching that test stay green.** Restore the line and report what each printed
- [X] T045 **Refusal 7, run for real**, in `src/ui/gallery-limits.ts`: change `MAX_PHOTOGRAPHS` from 8 to 9 and leave `MAX_GALLERY_CHARS` alone. Confirm the equality test fails naming all three constants and which disagreed. Restore and report
- [X] T046 **Refusal 9, run for real**, against `src/ui/gallery-store.ts`: add a ninth photograph to a full gallery. Confirm it is refused with the limit named, and that the eight already there are untouched. Report
- [X] T047 **The parity of three copies of `storage()`**: give `src/ui/lesson-progress.ts`, `src/ui/checkpoint-answers.ts` and `src/ui/gallery-store.ts` a `localStorage` that throws on the property itself, and confirm all three answer nothing rather than propagating. Extend spec 010's parity test to three. The test's own body must say **that it cannot make a future fix reach all three copies**, that extracting them is named as spec 012's work in plan.md's deviation table, and that the limit is a row in the honest table
- [X] T048 Run `tests/unit/progress-store.test.ts` and `tests/unit/checkpoint-answers.test.ts` again and confirm both pass with an **empty `git diff --stat`**. If either fails, something wrote to a record that is not this feature's, and **the fix is this feature's derivation, never that test**
- [X] T049 Run `tests/unit/optional-fields-documented.test.ts` and confirm it passes untouched. Every field this feature adds is required; if it fails, something was declared optional and data-model.md was contradicted. Confirm `specs/002-content-model/data-model.md` has an empty diff
- [X] T050 Run `npm run check` and confirm exit 0. Commit phase 3

---

## Phase 4 — The engine, the address, the interface (US1, US2, US3, US4)

**Goal**: a learner reads the brief, sees which lessons it draws on, adds photographs and captions
them.

**Independent test**: open `/en/project` and `/es/project` with scripts off and find the brief, the
picture, the produced decorations, the four worked examples and every checklist item, with **no**
control to add a photograph; then with scripts on, add two photographs, reload, confirm both are
there, caption one, and remove the other.

### The engine

- [X] T051 [US1] Create `src/engine/final-project.ts` exporting `projectChecklist(course: Course)` and `projectProduces(project: FinalProject, catalogue: Catalogue)`. Both take **plain arguments, not a `ContentBundle`** — that type is declared in `src/core/validation/types.ts` and carries an asset manifest these functions have no use for, which is spec 009's reasoning for `designEntries(course, catalogue)`
- [X] T052 [US1] In `src/engine/final-project.ts`, have `projectChecklist` return one entry per declared item **in declared order**, carrying the item's `lesson`, its `contribution` and **the lesson's resolved title**, so that `src/ui` never looks a lesson up. It returns **nothing about whether an item is marked**
- [X] T053 [US2] Write `tests/unit/final-project-engine.test.ts` with **C2's count guard FIRST**: assert that the number of entries equals the number of items the project declares **before** asserting anything about order, titles or contributions. Specs 008, 009 and 010 each added such a guard before asserting a property
- [X] T054 [US2] **Refusal 1, run for real**, in `src/engine/final-project.ts`: drop the last item from the engine's mapping. Confirm the **count guard fails while the order and title assertions still pass** — that is what the guard is for, since a per-entry assertion cannot see an entry that is not there. Restore and report

### The strings

- [X] T055 [P] [US1] Add the twenty new keys to `MESSAGE_KEYS` in `src/core/i18n/keys.ts`, taking the catalogue from **84 to 104**: `project.heading`, `project.produces`, `project.examples`, `project.checklist`, `project.checklist.done`, `project.complete`, `project.link`, `gallery.heading`, `gallery.empty`, `gallery.add`, `gallery.limits`, `gallery.reduces`, `gallery.refused.notAnImage`, `gallery.refused.full`, `gallery.refused.storage`, `gallery.caption.add`, `gallery.description`, `gallery.needsScripts`, `gallery.remove`, `gallery.remove.confirm`
- [X] T056 [US1] Add a comment in `src/core/i18n/keys.ts` recording the **deliberate absence of `project.checklist.notYet`**: an unmarked item carries **no label at all**, because a word for *not done* is where FR-013 would break — the checklist must read as what the project needs, never as what the learner lacks — and the surest way to keep it from breaking is to give it nowhere to be written
- [X] T057 [US1] Write all twenty strings in `src/content/messages/en.ts` and `src/content/messages/es.ts`. `gallery.limits` is **ONE translatable unit carrying three values** — `Messages.t(key, values)` interpolates, and FR-036 forbids assembling a sentence from parts, which is spec 007's finding that *"3 of 8 steps done"* does not divide the same way in Spanish
- [X] T058 [US1] Re-word `progress.clear.warning` in **both** catalogues so the confirmation says the photographs will go too (FR-022, SC-018). **`src/ui/ClearProgress.tsx` is UNTOUCHED**: it already takes `warning` as a plain string prop, so the only thing that changes is the string `src/app` resolves — a one-string change and not a second cross-feature component change
- [X] T059 [US1] In `src/content/messages/en.ts` and `src/content/messages/es.ts`, confirm `storage.cannotSave` is **reused word for word** for a browser that cannot save (FR-037) — spec 009's FR-010b and spec 010's FR-021a, a **third** time — and that `edibility.*`, `safety.*` and `hazard.*` are reused and never re-worded (FR-038)
- [X] T060 [US1] **Run for real**, in `src/content/messages/es.ts`: blank the Spanish half of one new key and confirm the catalogue gate fires per locale. Restore and report

### The address and the route

- [X] T061 [US1] Add `projectAddress(locale)` to `src/app/addresses.ts`, returning `/{locale}/project`
- [X] T062 [US1] Create `src/app/final-project.ts` resolving every string the page needs into **plain values**, because `Messages` holds functions and cannot cross the client boundary
- [X] T063 [US1] Create `src/app/(localised)/[locale]/project/page.tsx`. It takes **no parameter and therefore needs no `generateStaticParams`**, unlike every other localised route — there is exactly one final project per course and nothing about it varies, so the address takes no identifier at all. Spec 009's `occasion/` segment named an identifier's *kind*, which this has none of
- [X] T064 [US1] Add the link to the project from the course page in `src/app/(localised)/[locale]/page.tsx`, using `project.link`

### The components

- [X] T065 [US2] Create `src/ui/ProjectChecklist.tsx`, a client component taking plain values. **Every item and its contribution render at build**; only the **mark** is read after mount from spec 007's record. Specs 009 and 010 each proved by building it that a derivation in `src/app` runs before any learner exists — spec 009's made-mark was `false` for every design and the label appeared six times inside the script payload of `out/en/designs.html` and never once in the markup
- [X] T066 [US3] Create `src/ui/PersonalGallery.tsx`, a client component taking plain values, whose **controls render ONLY after mount**. The photographs, the empty-gallery sentence and the scripts sentence render before it
- [X] T067 [US3] Implement the reduction in `src/ui/PersonalGallery.tsx` or a sibling module: decode the chosen file, draw it with its long edge at 1,280 pixels, re-encode, and step the long edge down until the result is within `MAX_PHOTOGRAPH_CHARS`. **No new dependency** — decoding, canvas and encoding are browser facilities, not packages. **If this appears to need a package, STOP and say so**
- [X] T068 [US3] Add a comment to the reduction recording what no gate establishes: **jsdom does no canvas rendering**, exactly as it does no layout for spec 008's 44-by-44 touch target. A gate can establish that a file over the limit is routed to the reducer, that a result still over it is refused rather than stored, and that the three constants agree. **It cannot establish that the reduced photograph is a recognisable picture of what the learner chose.** Say so rather than writing a test that appears to cover it; the remainder is quickstart §3
- [X] T069 [US3] Implement FR-019's two different cases in `src/ui/PersonalGallery.tsx`: a photograph **larger than the stored size is reduced** and the page says the course does this **before** the learner adds one; a file the browser **cannot decode is refused outright** before anything is stored, in the learner's own language
- [X] T070 [US4] Implement captions in `src/ui/PersonalGallery.tsx`: shown as the **literal characters the learner typed**, interpreted nowhere as markup, a style, a link or an address, capped at `MAX_CAPTION_CHARS` with the cap stated before it is reached, and whitespace only treated as no caption
- [X] T071 [US4] Implement FR-034 in `src/ui/PersonalGallery.tsx`: **the course supplies every photograph's description from `gallery.description`, in both languages, ALWAYS** — with or without a caption — and **a caption is never used as that description**. A caption where there is one is shown **beside** the description rather than in place of it, so a learner using a screen reader receives both: never less than the course can say, and more wherever the learner wrote something
- [X] T072 [US3] Implement the confirmation before removing one photograph in `src/ui/PersonalGallery.tsx`, in the pattern the course already uses for clearing progress, because a photograph is the one thing here that cannot be retaken
- [X] T073 [US3] Create `src/ui/project.module.css`
- [X] T074 [US1] **The check that must fail exactly once.** Update the component list in `tests/unit/player-surface.test.ts` from **fourteen** names to **sixteen**, adding `PersonalGallery` and `ProjectChecklist`. The list is `.sort()`ed, so each new name goes in **alphabetical and not chronological** position. **Loosening the test instead of updating its list would destroy the only thing it does.** Export both from `src/ui/index.ts`
- [X] T075 [US1] Write `tests/unit/final-project-view.test.tsx` and `tests/unit/personal-gallery.test.tsx`

### The built bytes

- [X] T076 [US1] Write `tests/built/final-project.test.ts`. **The count guard comes first**: assert that `out/{locale}/project.html` exists in **both** locales before reading a byte of either. Follow spec 009's `tests/built/design-library.test.ts`, which asserts its page by path rather than by count
- [X] T077 [US1] In `tests/built/final-project.test.ts`, assert that each page **contains** the brief, the picture, every produced decoration, all four worked examples and every checklist item with its contribution, in both languages (FR-027)
- [X] T078 [US3] In `tests/built/final-project.test.ts`, assert that the page **does NOT contain** `<input`, nor any control to add, caption or remove a photograph, **scoped to the gallery's own region** — matched by the **CSS-module class suffix**, because Next.js hashes the name. The task must record why it is scoped rather than page-wide: a page-wide assertion would be hostage to whatever the layout adds next and would be loosened by whoever hit it, which is spec 010's reasoning
- [X] T079 [US3] In `tests/built/final-project.test.ts`, assert the page **contains** `gallery.needsScripts`, so a learner without scripts is told plainly rather than left with a silence where a gallery would be (FR-029)
- [X] T080 [US3] **The load-bearing half of FR-028.** Render the gallery's controls the ordinary way so they reach the built HTML, run `npm run check:built`, **confirm the failure names `<input`**, and put the after-mount rendering back. Spec 009's T066 and spec 010's T073 are the precedent, and in both the assertion was known to be load-bearing only because somebody broke it. Report what it printed
- [X] T081 [US1] **The check that must NOT change.** Run `tests/built/built-pages.test.ts` and confirm its `2 × (1 + 2 × lessons + steps)` = **122** assertion passes **unchanged**. A new address was expected to change that formula and does not: the test walks `out/{locale}/lesson` and `out/{locale}.html` and **nothing else**, which is why spec 009's designs pages left it at 122 while adding eight pages to `out/`. **The project page sits outside `lesson/`, so the unchanged 122 assertion IS the guard that no existing address moved** — a project page that landed inside `lesson/` would fail it. Confirm an empty `git diff` on that file
- [X] T082 Run `npm run check` and `npm run check:built`, confirm both exit 0. Commit phase 4

---

## Phase 5 — The four stages, the cost, and the stop (no story)

**Goal**: nothing is spent until the maintainer has chosen what the pictures show.

- [X] T083 Write `specs/011-final-project-gallery/stages.md` as a **shortlist**, one row per candidate stage, drawn from what the six lessons actually teach — **not a decision**. FR-002b requires the choice to be recorded **before any prompt exists**, by the maintainer, against what the lessons teach. Spec 006's, 009's and 010's `faults.md` are the precedent
- [X] T084 **ANSWERED 2026-12-31**: A, G, J and F, five pictures, $0.05 — authorised in chat, recorded in stages.md §5 before any prompt was written. **THE MONEY STOPS HERE.** Using `specs/011-final-project-gallery/stages.md`, put in front of the maintainer: which stage each of the **four** worked examples should show, and the cost of **five** pictures at **$0.05** — the finished project and the four stages. Then **END THE TURN**. Do not write `prompts.md`, do not prepare a run, do not open phase 6 until the maintainer has answered. Spec 010 established that this is a hard stop and not a formality
- [X] T085 Run `npm run check` and confirm exit 0. Commit phase 5

---

## Phase 6 — The five pictures (US1)

**Goal**: the placeholders are replaced by pictures of the project and its stages.

**Do not begin until T084 has been answered.**

- [X] T086 [US1] Record the maintainer's choice in `specs/011-final-project-gallery/stages.md`, with the date and the authorisation, before any prompt is written
- [X] T087 [US1] Write `specs/011-final-project-gallery/prompts.md` — five prompts, one for the finished project and one per chosen stage, written **from** `stages.md`
- [X] T088 [US1] Generate the five pictures. **`imagery:generate` has NO `--yes` flag and its confirmation reads stdin**, so the run is made as `echo y | npm run imagery:generate -- …` with the maintainer's answer in chat as the authority for that yes. **Spec 009 ran it six times in a non-terminal where it read EOF, printed that it had declined, and exited 0** — so six runs looked successful while nothing had been generated and nothing spent. The credential is read by the tool through Node's own `--env-file` and is **never seen, printed, logged or committed**; `.env` is never read. **If the cost comes out different from the quote, say so plainly rather than continuing**
- [X] T089 [US1] If any picture is not good enough: **say so and stop** before touching `src/content/assets.ts` rather than shipping it. The ledger keeps what was paid — `imagery:check` reports a ledger entry whose image is gone rather than failing, which is spec 005's FR-023 and deliberate — and a replacement is a **new quote and a new yes**
- [X] T090 [US1] Add the five entries to `imagery/origins.json` as `generated`. **Origin is declared, never inferred**
- [X] T091 [US1] Regenerate `src/content/assets.ts` with `npm run imagery:check -- --write`, taking the manifest from 76 to 81 assets, and commit the generated file
- [X] T092 [US1] Replace the placeholder assets in `src/content/course.ts` with the five real ones, and write each `alt` in both languages
- [X] T093 [US1] Write `tests/unit/final-project-pictures.test.ts` with the **count guard FIRST**: assert that **five** pictures exist and that **four** of them belong to worked examples, **before** asserting anything else about them. Then assert manifest entry, declared origin and kind, `alt` in both languages, and that no asset is used twice
- [X] T094 [US1] In `tests/built/final-project.test.ts`, assert that all five pictures are **served** from the paths the manifest states, in both locales
- [X] T095 [US1] Confirm `imagery/budgets.json` and `docs/ROADMAP.md` have an **empty diff**. The budget already declares 011 as 5 images and $0.05 and the total of 140 and $1.40 already includes it, so **nothing moves**. `scripts/check-imagery-budgets.mjs` matches three-digit rows only, so the total row is invisible to it and is kept by hand — nothing here relies on the script to prove the total
- [X] T096 Run `npm run check` and `npm run check:built`, confirm both exit 0. Commit phase 6

---

## Phase 7 — Polish, and what only a person can do (no story)

- [X] T097 Add the four refusals to `scripts/check-no-exfiltration.mjs`: `createObjectURL`, `FormData`, a form element or any `action=`/`formAction`, and a drop target (`onDrop`, `ondrop`, `onDragOver`). All four are at **zero** in `src/` today, verified by grep
- [X] T098 **The download pinning, which is a finding and not a preference.** FR-023 asks for *an anchor that downloads* to be refused. **`download` already appears NINE times in `src/`, and one is a shipped feature**: `src/ui/TemplateSheet.tsx:164` renders `<a download href={src}>` so a learner can keep spec 008's printable template. A blanket refusal would **fail the build on an intended feature on its first run**. So the check pins `download` to `src/ui/TemplateSheet.tsx` **by file AND by count**, so a second one in that same file is refused too. The comment must record that this was **found by running a grep rather than by reasoning about it**, as spec 009 found two of its nine honest rows
- [X] T099 Update the header of `scripts/check-no-exfiltration.mjs` for FR-024: it establishes that **this project's own code contains no means of sending a photograph anywhere**, and **NOT** that no photograph ever leaves a learner's device. No gate in this repository can establish the second, and the header must keep saying so
- [X] T100 **Run for real**, against `scripts/check-no-exfiltration.mjs`: confirm each of the four added patterns fires on **nothing** in `src/` as it stands. Report the scan counts
- [X] T101 **Run for real**, against `scripts/check-no-exfiltration.mjs`: add a `download` anchor in a file other than `src/ui/TemplateSheet.tsx`, and confirm the check **names it and fails**. Then add a second one inside `TemplateSheet.tsx` and confirm the count pin refuses that too. Restore both and report
- [X] T102 Measure `npm run check` and `npm run check:built` against plan.md's baselines of **21,323 ms / 872 tests / 198 modules / 728 dependencies** and **7,960 ms / 154 tests**, and record what moved in plan.md
- [X] T103 Confirm `package.json` is untouched: `dependencies` exactly `next`, `react`, `react-dom`, and the `overrides` block from PR #11 unchanged
- [X] T104 Add a **Final project and personal gallery** section to `CLAUDE.md`, in the style of the existing ones — the facts that are easy to get wrong, not a summary
- [X] T105 Record every deviation in plan.md: the four already in Complexity Tracking, plus any found during implementation. Spec 009 found two of its nine honest rows **by running a check rather than by reasoning**; if another turns up in the same position, record it the same way
- [X] T106 Run quickstart §1, §2, §7, §9 and §10 by hand and record what each showed, including **disabling JavaScript entirely** and the **two-tab merge**
- [ ] T107 **PARTLY DONE 2026-12-31** — the central half passed (gallery at 195,553 chars, a lesson finished, the record still changed). The blocked-storage half needs the browser’s site settings, which the pane cannot reach. Run quickstart §5 by hand: **fill the gallery, then complete a step and finish a lesson, and confirm `crafts-course.progress.v2` still changed.** This is what FR-016's ceiling exists to buy and the whole reason the arithmetic in research D7 was done. Then block storage entirely and confirm the brief and checklist are complete and unmarked and the gallery uses the sentence the course already has, word for word
- [X] T108 **Only a person can do this.** Run quickstart §3: add a real photograph of 2 MB or more, record the stored character length, and **look at the reduced photograph beside the original to confirm it is still a recognisable picture of the same thing**. No gate establishes this, because nothing in the test environment draws
- [X] T109 **Only a person can do this.** Look at the five generated pictures and confirm each shows the stage `stages.md` names. A picture of the wrong stage passes every automated check there is — spec 009's and spec 010's row, a **fourth** time
- [X] T110 **Only a person can do this.** Read the twenty new strings in `src/content/messages/en.ts` and `src/content/messages/es.ts` in both languages and confirm nothing reads as a verdict. *"Still to do"* has no digit in it, so SC-012's digit scan cannot catch it
- [X] T111 **Only a person can do this.** Run quickstart §8: confirm with the accessibility tree that a photograph's description comes from the **course's catalogue** and that a caption is read **beside** it rather than in place of it, for both a captioned and an uncaptioned photograph
- [ ] T112 **PARTLY DONE 2026-12-31** — §4 fully recorded in both languages; §6’s checkable half confirmed (no catalogue claims to strip metadata). A photograph with a real camera orientation flag was not available. Run quickstart §4 and §6 and record the refusal wordings in both languages, and whether a photograph the camera marked as rotated appeared rotated — FR-026 records that as a consequence of reducing rather than a protection
- [X] T113 Run `npm run check` and `npm run check:built`, confirm both exit 0, and commit phase 7

---

## Dependencies

```text
Phase 1 (model + content, one commit)
   └── Phase 2 (rules and loops)
          └── Phase 3 (figures, store, the one line)
                 └── Phase 4 (US1–US4: engine, address, interface)
                        └── Phase 5 (stages shortlist, THE MONEY STOP)
                               └── Phase 6 (US1: five pictures)
                                      └── Phase 7 (polish, the walkthrough)
```

Strictly sequential. Phase 4 needs the store of phase 3 and the rules of phase 2; phase 6 needs the
maintainer's answer from phase 5 and may not begin without it.

## Parallel opportunities

Within phases only, and marked `[P]`: T012 (type assertions) alongside the content work of phase 1;
T035 and T036 (separate functions in one new file, no shared state) in phase 3; T055 (keys) alongside
the engine work of phase 4. Everything else touches a file an earlier task in the same phase is
writing.

## Independent test criteria

| Story | Settled by |
| --- | --- |
| US1 — read what the project is | Scripts off: brief, picture, produced decorations, four worked examples all present in both locales |
| US2 — see which lessons it draws on | Finish three of six lessons; exactly three items marked, and the three marked are the three finished |
| US3 — add a photograph | Add two, reload, both there; add one over the limit, it is reduced and kept; remove one, it is gone and the others are untouched |
| US4 — say what a photograph is | Caption with `<script>`, reload: literal characters, nothing interpreted, and the description still comes from the course |

## Suggested MVP scope

**Phases 1 to 4 with US1 and US2 only** — the brief and the checklist. They are the half that works
without scripts, without storage and without a single generated picture, and FR-011 guarantees
nothing is withheld from a learner who has neither. US3 and US4 are the half that takes something
from the learner, and they are last in the spec's own priority order for that reason.
