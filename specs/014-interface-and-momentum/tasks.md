---

description: "Task list for Interface and momentum (spec 014)"

---

# Tasks: Interface and momentum

**Branch**: `014-interface-and-momentum` · **Spec**: [spec.md](./spec.md) · **Plan**:
[plan.md](./plan.md) · **Contract**: [contracts/interface-and-momentum.md](./contracts/interface-and-momentum.md)

**There is no money stop in this specification.** 0 images, $0.00, already committed in
`docs/ROADMAP.md` and `imagery/budgets.json`. Nothing generates and nothing spends. No task below
quotes a cost or asks for authorisation, because there is nothing to authorise.

**One commit per phase**, not per task. `npm run check` and `npm run check:built` must both be green
before each commit; if a gate is red after a commit, amend rather than leaving a failing commit.

**Restoring after a refusal**: always copy back from a backup file. **Never use
`git checkout -- <file>`** while a phase is uncommitted — twice in this project that has destroyed
uncommitted work, because it restores to `HEAD` and not to what was there a moment ago.

---

## Phase 1 · The visual system

Tokens and surfaces only. No new component, no new route, no new string. A token change touches
every page and nothing else; landing it with a component would make a regression in either
attributable to both.

- [ ] T001 Read `src/app/(localised)/[locale]/layout.tsx` and confirm in the task's own report that it renders `<html>`, `<body>` and `SkipLink` around `{children}`, so that a navigation placed there would appear on every page beneath it including the 304 step pages. **This is a verification of research D1, not an investigation**: the decision is settled and the task exists so that nobody builds it the other way and discovers it.
- [ ] T002 Add the tokens to `src/app/global.css`: `--clay`, `--clay-soft`, `--sage`, `--sage-soft`, `--card`, `--radius`, `--radius-small`. Leave `--ink`, `--paper`, `--quiet`, `--rule`, `--measure` and the warning trio exactly as they are, and keep `--touch-min: 44px` the single declaration of that figure.
- [ ] T003 Add the type scale and the card surface to `src/app/global.css`, replacing default link styling with the project's own. Headings go h1 then h2 with no skipped level, which spec 012 fixed on seven pages and which must stay fixed.
- [ ] T004 [P] Give every interactive element a visible focus indicator. `scripts/check-focus-indicator.mjs` refuses **removal** of an indicator and accepts `outline: none` **with** a replacement, so a restyled control carries a replacement or keeps the outline.
- [ ] T005 [P] Confirm `transition`, `animation`, `@keyframes` and `scroll-behavior` are still at **zero** across `src/` once comments are stripped. Research D7 declines motion deliberately; this task proves the decision held through a styling phase, which is where it is most likely to be broken by accident.
- [ ] T006 Run `npm run check` and `npm run check:built`. Both green, 401 pages still.
- [ ] T007 Commit phase 1 as one commit.

---

## Phase 2 · The navigation and the workshop route (US2)

**Goal**: a learner can reach every part of the course from anywhere in it.

**Independent test**: from each route that carries it, every destination is reachable in one
activation, the control marks where the learner is, and the skip link still comes first.

**Why the route lands here and not in phase 3**: a navigation with four destinations one of which
is not built is **a control that leads nowhere**, which is what FR-013b forbids elsewhere and is no
better here. Phase 2 ships `/{locale}/workshop` as a page that exists and says what it is for;
phase 3 fills it.

- [ ] T008 [US2] Create `src/app/(localised)/[locale]/workshop/page.tsx` as a page that exists, carries an `h1`, an `id="main-content"` on its `<main>` and a sentence saying what the page is for. `generateStaticParams` enumerates **the locales and nothing else** — spec 011's project page is the exact precedent, and unlike spec 009's occasion route there is no decision about which values get a page.
- [ ] T009 [US2] Add the workshop's strings to `src/core/i18n/keys.ts` and both catalogues in `src/content/messages/`. **Adding keys here is not a content change** in the sense the spec excludes — deviation 2 records this — and `MESSAGE_KEYS` is the authority both catalogues answer to, never the English catalogue.
- [ ] T010 [US2] Write `SiteNavigation` in `src/ui/SiteNavigation.tsx`: four destinations, each at least 44 × 44 pixels, the current one marked by something other than colour alone, icons drawn inline because an icon package is a dependency.
- [ ] T011 [US2] **The cross-locale constraint, which nobody would guess**: `tests/built/built-pages.test.ts` asserts that no value from the other locale's catalogue appears in a page, and checks multi-word values against the whole file **including scripts**. So every navigation label MUST reach the component already resolved for that page's locale. Handing a component both halves would ship the other language in the payload and fail that test. Resolve in `src/app` and pass plain strings.
- [ ] T012 [US2] Render `SiteNavigation` on the seven localised pages that carry it: the course home, the design library, the occasion page, the lesson materials page, the checkpoint page, the final project and the workshop. **Not** on the step page (FR-008) and **not** on the entry address, which has no locale and whose four destinations could not be built.
- [ ] T013 [US2] Style the navigation in a CSS module: bottom-fixed, its row capped at `--measure` and centred, so a 1,600-pixel window shows a centred bar rather than four icons stretched across a metre of screen. One behaviour at every width (D9).
- [ ] T014 [US2] Confirm the skip link still precedes the navigation in the tab order on every page that carries both, and that each page keeps exactly one `id="main-content"` the skip link reaches. Spec 012 recorded that a skip link pointing at nothing focuses nothing, and that the unpaired failure is worse than a mismatch.
- [ ] T015 [US2] Add `tests/built/site-navigation.test.ts` asserting the navigation appears on exactly the pages that must carry it and on none of the 304 step pages, failing **with the names of the offending pages** rather than a count.
- [ ] T016 [US2] Update `tests/unit/player-surface.test.ts` for `SiteNavigation`. This test lists every export beginning with a capital and **fails when one is added**, deliberately, so that adding a component is visible; spec 011 recorded that widening its filter would weaken the one check that makes growth visible.
- [ ] T017 [US2] Run both gates. The built page count must now be **403**, and `tests/built/built-pages.test.ts` must pass **untouched**, because its walk covers `out/{locale}/lesson` and `out/{locale}.html` only and `out/{locale}/workshop.html` is in neither. Report the count.
- [ ] T018 [US2] Commit phase 2 as one commit.

---

## Phase 3 · The workshop's contents and the gallery's move (US3)

**Goal**: a learner sees what they have built up, and it never goes down.

**Independent test**: with a known stored record, each figure matches what the record implies, and
no figure can fall when the learner does nothing.

The three records this phase reads, **none of which it writes**:

| Record | Key | Shape | Owner |
| --- | --- | --- | --- |
| Lesson progress | `crafts-course.progress.v2` | per lesson: `{ completed: number[], lastVisited, finished: boolean }` | Spec 007 |
| Checkpoint answers | `crafts-course.checkpoints.v1` | the set of questions answered **correctly**, and nothing else | Spec 010 |
| Personal gallery | `crafts-course.gallery.v1` | the learner's own photographs | Spec 011 |

- [ ] T019 [US3] Write `MomentumPanel` in `src/ui/MomentumPanel.tsx`, a client component taking **plain values only** — spec 004 recorded that `Messages` holds functions and cannot cross the boundary.
- [ ] T020 [US3] Implement the derivation exactly as data-model.md splits it, with the build-time half resolved in `src/app/` and the browser half read after mount:

| Figure | Build-time half, from `src/app` | Browser half, read after mount |
| --- | --- | --- |
| Steps taken | each lesson's identifier and step count | size of the union of `completed` |
| Lessons finished | the list of lesson identifiers | how many have `finished: true` |
| Pieces you can make | lesson identifier → the decorations it produces, with name and picture | which lessons are finished; the union of their pieces |
| Your photographs | — | the gallery's length |
| Resume target | lesson identifier → name, address, step count, estimated minutes, cover | which lesson was last visited, and `lastVisited` within it |
| Next lesson | the course order, each lesson's name, picture, step count and minutes | the first lesson not finished |
| A unit reads finished | each unit's lessons | whether every one has `finished: true` |

- [ ] T021 [US3] **No figure may appear in the pre-rendered markup, and an unknown figure renders as NOTHING rather than as zero.** A zero that becomes six is a false statement briefly shown, and on a slow device it is shown for a long time. Spec 012's offline notice is the shape to copy.
- [ ] T022 [US3] Move `PersonalGallery` from the final project page to the workshop page. **The record does not move**: `crafts-course.gallery.v1` and `tests/unit/gallery-store.test.ts` are untouched, and that distinction is the whole of this task.
- [ ] T023 [US3] Confirm `/{locale}/project` still exists and still works with the gallery no longer on it. No address breaks; a section moved.
- [ ] T024 [US3] Confirm `clearAllProgress` still clears the gallery. Spec 011's FR-022 needed an explicit `clearGallery()` line because the key sits outside spec 007's prefix and could never have been reached by the sweep; moving the page changes nothing about that and this task proves it.
- [ ] T025 [US3] Add `tests/built/momentum-after-mount.test.ts` asserting that no figure is in the built markup, scoped by CSS-module class **suffix** because Next.js hashes the name, with a **counterpart** asserting that something which does render statically appears on many pages — so a change in the hashing convention cannot make the assertion match nothing and prove nothing. Spec 012 recorded that failure mode exactly.
- [ ] T026 [US3] Update `tests/unit/player-surface.test.ts` for `MomentumPanel`.
- [ ] T027 [US3] Run both gates, then commit phase 3 as one commit.

---

## Phase 4 · The course home (US1)

**Goal**: a learner comes back and is one tap from where they stopped. **This is the highest-value
change in the specification** and would be worth shipping alone.

**Independent test**: with a stored position, the resume control carries the lesson, the step, the
steps remaining and the minutes remaining, and activating it arrives at that exact step. With
nothing stored, confirm what appears instead.

The three states of one component, so that the first visit is not an afterthought:

| State | When | What it offers |
| --- | --- | --- |
| In progress | some lesson has a `lastVisited` and is not finished | that lesson, that step, steps and minutes remaining |
| Not started | nothing stored, or every stored lesson finished but lessons remain | the next unfinished lesson, with its picture, step count and minutes |
| Course finished | every lesson is finished | the final project (FR-013a) |

**Before the device answers**, the card renders its *not started* state from content alone, because
that state needs no record.

- [ ] T028 [US1] Write `ResumeCard` in `src/ui/ResumeCard.tsx` as **one component in three states**, not three components. The states are above; the "not started" state is also the pre-render state.
- [ ] T029 [US1] The resume target is the **last visited** step, not the first uncompleted one (FR-011a). A step is marked completed by activating the control that leaves it, so the two almost always agree; where they differ the learner went somewhere deliberately and returning them there respects that.
- [ ] T030 [US1] Write `UnitProgress` in `src/ui/UnitProgress.tsx`. A completed unit reads as **finished, permanently**, with no moment and nothing to dismiss (FR-021) — so there is no milestone component and nothing to remember.
- [ ] T031 [US1] Completion carries a **tick mark and a word**, never colour alone (FR-023). The primary action is distinguished by position and weight — largest, and the only filled control — not by being the coloured one.
- [ ] T032 [US1] Add the course home's strings to `src/core/i18n/keys.ts` and both catalogues. **Never assemble a sentence from two translated strings**, in a template or in JSX.
- [ ] T033 [US1] Rebuild the course page in `src/app/(localised)/[locale]/page.tsx` around the resume card, the progress figures and the six units, resolving every content value to plain strings before passing them down.
- [ ] T034 [US1] Implement the first-visit state for every figure on this page: **nothing stored must read as a beginning, never as an absence or a failure** (FR-018).
- [ ] T035 [US1] Where the device refuses storage, say so once and do not present the resulting zeroes as the learner's record (FR-019). `CheckpointView` already renders `storage.cannotSave` itself for the same reason, because spec 007's module flag cannot survive a whole page load.
- [ ] T036 [US1] Update `tests/unit/player-surface.test.ts` for `ResumeCard` and `UnitProgress`.
- [ ] T037 [US1] Run both gates, then commit phase 4 as one commit.

---

## Phase 5 · The step screen (US1)

The only phase where a precaution could move, and the task says so.

- [ ] T038 [US1] Write `StepProgress` in `src/ui/StepProgress.tsx`: one segment per step, the done ones, the current one and the remaining ones distinguished by more than colour.
- [ ] T039 [US1] Restyle the step screen without changing the order of its blocks. **The engine owns the order** — hazards, then the precaution, then the image, then the instruction, then the tip — and `src/ui` exports no component that renders an instruction alone.
- [ ] T040 [US1] Confirm `SiteNavigation` is absent from every step page (FR-008). 304 of 403 pages depend on this and it is the guarantee the whole of FR-008 rests on.
- [ ] T041 [US1] Confirm `tests/built/precaution-order.test.ts` passes **untouched**, at byte offsets in every built step page in both locales.
- [ ] T042 [US1] Update `tests/unit/player-surface.test.ts` for `StepProgress`.
- [ ] T043 [US1] Measure the worst step page against its 780 KB budget. It was 744 KB with about **36 KB of headroom** and the whole 656-to-744 KB spread was the photograph. Report the figure.
- [ ] T044 [US1] Run both gates, then commit phase 5 as one commit.

---

## Phase 6 · The checkpoint and the design library (US3)

- [ ] T045 [US3] Restyle the checkpoint screen, and **state that it does not grade and that mistakes are not kept** (FR-014). This has been true of the stored data since spec 010 and has never been said to the learner.
- [ ] T046 [US3] Keep the chooser rendering only after mount, and keep the built assertion scoped to the checkpoint's own region by CSS-module class suffix. A page-wide assertion would be hostage to whatever the layout adds next and would be loosened by whoever hit it.
- [ ] T047 [US3] Restyle the design library's cards and filter chips. The filter controls still render only after mount, because a control a learner can click that does nothing is worse than no control.
- [ ] T048 [US3] Add the two new sentences to both catalogues, and note in the task that **these are promises**: no gate can see whether the Spanish half means what the English half promises.
- [ ] T049 [US3] Run both gates, then commit phase 6 as one commit.

---

## Phase 7 · The refusals, the measurements and the records

Every refusal breaks a guarantee, confirms the failure happens where the contract promises,
restores **from a backup copy**, and **reports what it printed**.

### C1 · The navigation reaches everywhere except a step

- [ ] T050 **Refusal 1** — render `SiteNavigation` on the step page. The built assertion must fail **naming the step pages that now carry it**. This is the guarantee the whole of FR-008 rests on and 304 of 403 pages depend on it. Report, restore from backup.
- [ ] T051 **Refusal 2** — remove the navigation from one of the seven pages that must have it. Must fail naming **the page that lacks it**, not a count. Report, restore.
- [ ] T052 **Refusal 3** — put the navigation before the skip link. The accessibility assertion must fail. Report, restore.
- [ ] T053 **Refusal 4** — point a destination at an address that is not built. Must fail naming the dead target. Report, restore.

### C2 · The momentum layer stores nothing

- [ ] T054 **Refusal 5** — write a value to a new storage key. `tests/unit/storage-keys-known.test.ts` must fail **with the key that is missing, never a count**. Spec 012 made that test fail with the key rather than a number after discovering it knew one storage key of four, and this is the first specification since to lean on it. Report, restore.
- [ ] T055 **Refusal 6** — make a figure decrease when nothing is done. The monotonicity assertion must fail naming the figure. Report, restore.
- [ ] T056 **Refusal 7** — add a clock to anything stored. `tests/unit/progress-store.test.ts` scans the stored bytes for a date, an epoch or a field named for one, and must fail. Report, restore.

### C3 · A figure is never wrong, even briefly

- [ ] T057 **Refusal 8** — render a counter at build time. The built assertion must fail **naming the page whose markup carries a figure**. **Spec 009 shipped exactly this defect**: it put the derivation in `src/app`, which runs before any learner exists, and the label appeared only inside the script payload. Spec 012's after-mount assertion is the shape to copy, scoped by CSS-module class **suffix** because Next.js hashes the name — its first version named all 131 pages, because `serviceWorker.register` is in every script payload and a payload is not markup. Report, restore.
- [ ] T058 **Refusal 9** — render zero as the initial value. The assertion must fail because the element is **present**, when the requirement is that it is **absent**. Absent and empty are different failures and only one of them is the requirement. Report, restore.

### C4 · Nothing is urgent and nothing is lost

- [ ] T059 **Refusal 10** — introduce a streak counter. The assertion scanning for a figure that falls through inactivity must fail. **Principle VI forbids manufactured urgency in those words**, and a streak is the first thing anybody will propose adding later. Report, restore.
- [ ] T060 **Refusal 11** — make the finished state dismissible. Must fail, because the state is derived from the record alone and has no dismissal to add. Report, restore.

### C5 · The addresses hold

- [ ] T061 **Refusal 12** — move the final project's address. `built-pages` or the accessibility walk must fail naming the missing page. Report, restore.
- [ ] T062 **Refusal 13** — put the workshop under the lesson subtree. `built-pages` must fail, because its walk would then count it and the formula would be wrong. Report, restore.

### C6 · Nothing moved that a learner depends on

- [ ] T063 **Refusal 14** — reorder a step's blocks while restyling. `tests/built/precaution-order.test.ts` must fail **at byte offsets in both locales**. **Phase 5 is the only place in this specification where this could genuinely happen**, which is why the refusal exists. Report, restore.
- [ ] T064 **Refusal 15** — change the gallery's stored shape while moving its page. `tests/unit/gallery-store.test.ts` must fail with a non-empty diff. Report, restore.

### C7 · The build is honest about itself

- [ ] T065 **Refusal 16** — add a real `transition` declaration to a stylesheet. The motion count must fail **with comments stripped**. Spec 012 recorded that the words *transition* and *animation* in a stylesheet comment counted as motion, and that every check here now strips comments first — so **the refusal must be a real declaration and not a comment**, or it proves nothing. Report, restore.
- [ ] T066 **Refusal 17** — run `git diff --stat main -- package.json package-lock.json`. It must be **EMPTY**, checked with a diff rather than reviewed as unchanged.
- [ ] T067 **Refusal 18** — push a step page over its budget. `scripts/check-budgets.mjs` must fail naming the page and the figure. Report, restore.
- [ ] T068 **Refusal 19** — ship a control for *create your own designs*. The assertion must fail. Note that the honest reading of FR-013b is that **nothing renders**, so this refusal **adds markup that should not exist** rather than removing something. Report, restore.

### The twelve that must not change

- [ ] T069 [P] Confirm `tests/unit/optional-fields-documented.test.ts` has an empty `git diff --stat`. No field is added anywhere — the **eighth** consecutive specification for which that is true.
- [ ] T070 [P] Confirm `tests/built/built-pages.test.ts` has an empty diff, having first **read lines 157 to 172** and confirmed its walk covers `out/{locale}/lesson` and `out/{locale}.html` only.
- [ ] T071 [P] Confirm `tests/unit/progress-store.test.ts` has an empty diff.
- [ ] T072 [P] Confirm `tests/unit/checkpoint-answers.test.ts` has an empty diff.
- [ ] T073 [P] Confirm `tests/unit/gallery-store.test.ts` has an empty diff. **The gallery moved page; its record did not move**, and that distinction is what this task checks.
- [ ] T074 [P] Confirm `tests/built/precaution-order.test.ts` has an empty diff.
- [ ] T075 [P] Confirm `tests/unit/design-entries.test.ts` has an empty diff.
- [ ] T076 [P] Confirm `tests/unit/design-occasions.test.ts` has an empty diff.
- [ ] T077 [P] Confirm `tests/unit/catalogue-coverage.test.ts` has an empty diff.
- [ ] T078 [P] Confirm `tests/integration/real-content.test.ts` has an empty diff.
- [ ] T079 [P] Confirm `tests/unit/checkpoint-pictures.test.ts` has an empty diff.
- [ ] T080 [P] Confirm `tests/unit/content-edibility.test.ts` has an empty diff.

### The three that legitimately change

- [ ] T081 Record that `tests/unit/player-surface.test.ts` gained **five** components, from twenty to twenty-five, each named in research D6 with the reason it earns a place on a surface that is deliberately hard to grow.
- [ ] T082 Record that `tests/built/accessibility.test.ts` now examines **403** pages instead of 401, and that it stays green on both new ones.
- [ ] T083 Check whether `tests/built/offline.test.ts` needs the new route in whatever it enumerates. **If it does not, report that rather than assuming either way.**

### Measurements and records

- [ ] T084 Count the new message keys and report the real figure against the roughly **26** estimated in research D11. Report rather than meet the estimate; 118 keys was the figure before.
- [ ] T085 Measure **both** budgets after the change and report the figures against 650 KB for the application's own code and 780 KB for a step page, whose worst was 744 KB. **Say plainly if the interface ate the 36 KB of headroom**, rather than reporting only that the gate passed.
- [ ] T086 Measure both gate durations and the page count, and report against 23,455 ms, 14,540 ms and 401 pages.
- [ ] T087 Re-measure the stored course and report it against **34.0 MB**, since two pages and a stylesheet were added.
- [ ] T088 Add an "Interface and momentum" section to `CLAUDE.md` in the style of the existing ones, recording what is easy to get wrong.
- [ ] T089 Record every deviation in `plan.md` and close the nineteen-row honest table.
- [ ] T090 Add this specification's by-hand work to `docs/PENDING-REVIEW.md`, **alongside spec 013's twelve, which are still open** and must not be disturbed.
- [ ] T091 Commit phase 7 as one commit.

---

## Phase 8 · The by-hand quickstart

What no gate can do. Each task names a person's judgement as the instrument.

- [ ] T092 Judgement · Open all **nine routes in both languages** and answer: is this something somebody wants to open? **Row 1 of the honest table, and no gate can answer it.** If the answer is no, say which screen and why.
- [ ] T093 Judgement · Clear all progress and open every screen that carries a figure. Judge whether each empty state reads as **a beginning or as a reproach**. A screen that reads as a reproach is **rewritten before the pull request**, not noted for later.
- [ ] T094 By hand · Throttle to Slow 3G and reload. **No figure may appear and then change.** A zero becoming a six means D5 was not implemented.
- [ ] T095 By hand · Work a lesson on a phone with something on your fingers. Confirm the step screen has no navigation, and **measure a navigation target and the next control with a ruler**: 44 × 44 pixels, both. jsdom does no layout, so nothing here is established by any gate.
- [ ] T096 Judgement · Finish a unit. Judge whether the permanent finished state reads as **earned or as patronising**, on the first visit and on the tenth.
- [ ] T097 Judgement · Read every new sentence in both languages. *Nothing here ever goes down* and *no grade, nobody keeps your mistakes* are **promises**, and a mistranslation makes the course lie. No gate can see this.
- [ ] T098 By hand · Add a photograph on the workshop page, confirm the count rises and that clearing progress still clears it. Then open a bookmark of `/{locale}/project` and confirm it still works.
- [ ] T099 By hand · Fill a **real phone** and turn on **aeroplane mode** — not the browser's offline toggle, which spec 012 recorded is not the same thing.
- [ ] T100 Decision · Open it at **1,600 pixels** in both languages and decide whether a bottom-fixed navigation holds up there, or whether a wide window needs its own answer. **Say so rather than letting it ship unexamined.**
- [ ] T101 Judgement · Confirm there is **no control** for *create your own designs* — not a label, not a disabled button, nothing — and judge whether reserving the place reads as a plan or as a gap.
- [ ] T102 By hand · Tab through a course page, a lesson page and a workshop page. Skip link first, focus visible on every control. **Nothing about focus order, focus visibility or touch size is established by any gate.**
- [ ] T103 Bookkeeping · Mark the tasks and open the pull request, listing what was built, what was measured, what every refusal printed, and what remains for a person.

---

## Dependencies

Phase 1 blocks everything, because every later phase styles something. Phase 2 blocks phase 3,
because the workshop route must exist before its contents. Phases 4, 5 and 6 are independent of
each other and each depends only on phases 1 and 2. Phase 7 depends on all of them. Phase 8 is last
because it examines the finished thing.

## Parallel opportunities

Within phase 7, T069 to T080 are twelve independent diff checks and carry `[P]`. Phases 4, 5 and 6
touch different pages and could be worked in any order once phase 2 has landed. The refusals are
deliberately **not** parallel: each mutates the working tree and must restore before the next.

## MVP

**Phase 1 plus phase 4.** The visual system and the resume card are the smallest thing that
delivers US1, which is the highest-value story in the specification and the one that addresses
abandonment most directly. It ships without navigation, without the workshop and without the step
restyle.
