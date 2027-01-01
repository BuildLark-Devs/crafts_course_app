---

description: "Task list for spec 016, Interface surfaces"
---

# Tasks: Interface surfaces

**Input**: `specs/016-interface-surfaces/` — spec.md, plan.md, research.md, data-model.md,
contracts/surfaces.md, quickstart.md, all committed at `b559319`.

**Branch**: `016-interface-surfaces` · **Pull request**: #19, open

**Tests**: yes. New assertions are named in their phases. Where a requirement cannot be verified
by a gate, **say so in the artefacts rather than writing a test that appears to check it**.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: different files, no dependency on an incomplete task
- **[Story]**: US1, US2, US3
- One commit per **phase**, never per task. `npm run check` at the end of every phase and
  `npm run check:built` from phase 2 onwards. **Never commit on a red gate**: amend.

## Before anything

**NO GATE HERE CAN SPEND.** 0 images, $0.00. Never run `imagery:generate`, never quote a cost,
never ask for spending authorisation. **The roadmap row and the `"016"` budget entry already
landed in the specification commit** — unlike every previous spec there is no task for them, and
`check-imagery-budgets.mjs` has already compared 16 budgets with 16 rows.

**NEVER USE `git checkout -- <file>` TO RESTORE AFTER A REFUSAL.** Twice in this project it has
destroyed uncommitted work, because it restores to `HEAD` and not to what was there a moment ago.
Copy back from a backup file and verify with `git diff --stat`.

**Use `git merge-base HEAD origin/main`, NEVER local `main`.** This specification corrects a wrong
claim about exactly that in two live files.

---

## Phase 1: Strings and document-level rules

**Purpose**: nothing can render a string that does not exist. No story.

- [X] T001 Add the new message keys to `src/core/i18n/keys.ts`, covering the groups in
      `data-model.md` §7: the unit page's heading and back link; the unit card's three states
      (not started, *n* of *m*, finished); what the ring's proportion is of, in words; and the two
      filter group labels. **Estimate 10 to 14 against the 141 that exist, and the real figure is
      reported in T087 rather than the estimate met.**
- [X] T002 Add the English half of every new key to `src/content/messages/en.ts`.
- [X] T003 Add the Spanish half of every new key to `src/content/messages/es.ts`. **The Spanish
      half is not a translation, it is half of the content**, and the five approved mockups are
      all in Spanish, so take their wording where they have it.
- [X] T004 Confirm **FR-039** for every new count: a number never joins a word in a template.
      Both plural forms and the locale cross in the browser, as `ResumeCard` and
      `ProgressSummary` already do. Spec 014 recorded that its first resume card did exactly
      this and that it breaks the moment a language puts the number elsewhere.
- [X] T005 Add the document-level rules the surfaces need to `src/app/global.css` — card, panel
      and chip shapes built from tokens. **Add NO token.** The palette is already complete, which
      is D3's finding; quote `data-model.md` §4 verbatim in the file's comment, **including every
      contrast ratio**, because `plan.md` row 9 records that **no gate in this project measures
      contrast and none is proposed**:

      | Token | Value | Used by | Contrast of `--ink` on it |
      | --- | --- | --- | --- |
      | `--paper` | `#fdfbf8` | Page | 14.78:1 |
      | `--card` | `#ffffff` | Cards | 15.26:1 |
      | `--clay-soft` | `#f6ebe5` | A tip's panel | **13.03:1** |
      | `--sage-soft` | `#eef2ea` | A correct answer — declared since spec 014 and **used nowhere** | **13.46:1** |
      | `--warning-paper` | `#fdeee8` | A precaution | **13.50:1** |

      `--warning-ink` on `--warning-paper` is **11.33:1**; `--sage` on `--card`, which is every
      bar and the ring's arc, is **4.77:1**.
- [X] T006 Confirm **`--paper` has not moved**. `tests/unit/manifest-values.test.ts` pairs it with
      the installed application's `theme_color` and `background_color` and names both when they
      drift.
- [X] T007 Add **no** motion. `scripts/check-focus-indicator.mjs` counts motion declarations with
      comments stripped and they are at zero; FR-005 keeps them there, and that check must stay
      green with no edit.
- [X] T008 `npm run check`. Commit phase 1.

---

## Phase 2: The unit route (Priority: P1) 🎯

**Goal**: six units get a page each, so that a card has somewhere to lead.

**Independent test**: `/es/unit/flowers-and-leaves` loads, lists that unit's lessons, carries the
navigation and carries a link back to the course page. No lesson address changed.

**⚠️ THIS PHASE LANDS BEFORE THE COURSE PAGE THAT LINKS TO IT, AND THAT ORDER IS FORCED.** A card
leading to a page that does not exist is the defect **FR-045** exists to prevent, and spec 014
shipped the workshop in the same phase as the navigation for exactly this reason.

- [X] T009 [US1] Create `src/app/(localised)/[locale]/unit/[unitId]/page.tsx`. Quote
      `data-model.md` §5 verbatim in its header:

      | | |
      | --- | --- |
      | Address | `/{locale}/unit/{unitId}` |
      | Parameters | `locale` × `unitId`, enumerated with **no filtering** |
      | Pages | 6 units × 2 locales = **12**; built total **403 → 415** |
      | Holds | Unit name · ring · lesson rows · navigation · **a link back to the course page** |
      | Why the back link is required | `display: standalone` removes the browser's back button, and `no-dead-ends` walks every built page |

- [X] T010 [US1] Write `generateStaticParams` enumerating **every** unit with no filtering:
      `the-two-pastes`, `flowers-and-leaves`, `letters-bows-and-signs`,
      `keepsakes-in-cold-porcelain`, `pieces-for-christmas`, `wire-and-relief`, × two locales.
      Spec 009's occasion route needed `occasionsWithDesigns()` so an unreferenced occasion got no
      page; **there is no analogue here**, because every unit has lessons by construction.
- [X] T011 [US1] Record in the route's header that **this does not reverse spec 004**: spec 004
      removed the unit segment from a **lesson's** address, and lessons keep
      `/{locale}/lesson/{id}` untouched. This is a page **about** a unit, the shape spec 009
      established for the occasion pages.
- [X] T012 [US1] Create `src/app/unit-page.ts`, resolving the unit's strings and the lesson rows'
      addresses in `src/app`. **A client component takes plain values only.**
- [X] T013 [US1] Render the **back link to the course page** (FR-014b). Not a courtesy: the
      dead-end walk covers every built page.
- [X] T014 [US1] Render a unit a learner has not begun **as a place to start, never as an empty
      result** (FR-014d).
- [X] T015 [US1] Add `tests/built/unit-pages.test.ts`: twelve pages exist, each carries the
      navigation, each carries a link back, and **no lesson address changed**.
- [X] T016 [US1] Update `tests/built/site-navigation.test.ts` to include the twelve unit pages.
      **This is the ONE test that legitimately changes.** Keep its four-destination count
      untouched: no destination is added.
- [X] T017 [US1] Run `tests/built/built-pages.test.ts` and confirm it is **GREEN and unedited**.
      It walks `out/{locale}/lesson` and `out/{locale}.html` only, so a page outside `lesson/`
      leaves its formula alone — **and an unchanged formula is what proves no existing address
      moved**. The same guard specs 011 and 014 relied on.
- [X] T018 `npm run check && npm run check:built`. Commit phase 2.

---

## Phase 3: The rings and the course page (Priority: P1) 🎯

**Goal**: the course page becomes six unit cards with a ring above them, and each unit page gets
its own ring.

**Independent test**: with no record, `/es` shows no ring and no bar fill in the built bytes; with
a record, the ring reads a real proportion and says in words what it is of.

- [X] T019 [P] [US1] Create `src/ui/ProgressRing.tsx` and `progress-ring.module.css`. Quote
      `data-model.md` §3 verbatim in the header:

      | Part | Value | Source |
      | --- | --- | --- |
      | Radius | 26 | The approved mockup |
      | Stroke | 7 | The approved mockup |
      | Circumference | 2π × 26 = **163.36** | Computed, not written down by hand |
      | `stroke-dashoffset` | circumference × (1 − done / total) | Computed |
      | Track colour | `--rule` | `global.css` |
      | Arc colour | `--sage` | `global.css`, **4.77:1 on `--card`** |
      | The percentage | Drawn inside the SVG | For the eye |
      | The announced text | *“6 of 19 lessons”* beside it | **FR-007**: a ring must say what it is a proportion of |
      | The SVG itself | `aria-hidden="true"` | So nothing is said twice |

- [X] T020 [US1] Make `ProgressRing` render **NOTHING** before the learner's record is read —
      not an empty ring, not a placeholder (FR-008). Quote `data-model.md` §2 verbatim, **with
      its note that this project has got the split wrong four times**:

      | Figure | Catalogue half — `src/app`, build time | Learner half — the browser, after mount |
      | --- | --- | --- |
      | Course ring | 19, the lessons the course has | How many are finished |
      | Unit ring | How many lessons that unit holds | How many of them are finished |
      | Unit card bar | Same | Same |
      | Unit card state | The unit's name | Not started · *n* of *m* · finished |

      Spec 009 put such a derivation into `src/app`, which runs before any learner exists, and
      shipped a flag false for everyone forever; 010, 011 and 014 each recorded it again.
- [X] T021 [P] [US1] Create `src/ui/CourseUnits.tsx` and its module stylesheet: six cards, each
      with the unit's name, a **horizontal bar** and a state, each linking to its unit page.
      **Bars, not rings** (FR-010b): that is what the mockup draws, and six rings under one ring
      would say six times what the one above already says.
- [X] T022 [US1] Replace the nineteen-link nested list on
      `src/app/(localised)/[locale]/page.tsx` with `CourseUnits` and the course ring.
- [X] T023 [US1] Add the unit ring to the unit page (FR-010a).
- [X] T024 [US1] Confirm the workshop gains **no** ring (FR-010c). Its four figures are counts,
      not proportions, and a ring for *steps taken* would be a proportion of nothing, which
      FR-007 forbids.
- [X] T025 [US1] Export both from `src/ui/index.ts`: **24 → 26**.
- [X] T026 [US1] Update `tests/unit/player-surface.test.ts` to twenty-six. **See T071: it is
      predicted to fail first with exactly these two names, and the failure is the check
      working.**
- [X] T027 [US1] Add `tests/unit/progress-ring.test.ts`: the circumference arithmetic, the offset
      for 0, a part and the whole, the `aria-hidden`, and that nothing renders without a record.
- [X] T028 [US1] Add `tests/built/no-ring-before-mount.test.ts`: no percentage and no bar fill in
      the pre-rendered bytes of `/es` or any unit page, **scoped by CSS-module class suffix**
      because Next.js hashes the name.
- [X] T029 `npm run check && npm run check:built`. Commit phase 3.

---

## Phase 4: The step page, CSS only (Priority: P2)

**Goal**: the step page gets the mockup's surfaces and **no executable payload whatsoever**
(FR-023), which is how this specification answers `docs/PENDING-REVIEW.md` **T103**.

**Independent test**: the step page's surfaces change and `check-budgets.mjs` reports the heaviest
step at or below what it was.

**⚠️ ITS OWN PHASE SO THE BUDGET CAN BE MEASURED AGAINST EXACTLY THIS CHANGE AND NOTHING ELSE.**

- [X] T030 [US2] Style the segmented step bar in `src/ui/*.module.css`. **Stylesheet only** —
      `StepProgress` already renders position and total at build time and reads no record.
- [X] T031 [US2] Give the tip a tinted panel, `--clay-soft`, in `src/ui/player.module.css`.
      **RECORD IN THE FILE'S COMMENT THAT THIS REVERSES A DELIBERATE SPEC 004 DECISION**: the
      comment there reads *“A tip is quiet and plain, so it cannot be mistaken for the box above
      (FR-007)”*, and the box above is the precaution. Three signals keep them apart — hue, the
      precaution's 4 px left edge, its uppercase label — and **quickstart scenario 2 puts it in
      front of a person**.
- [X] T032 [US2] Confirm the precaution needs **NO work**. D3: `--warning-paper`,
      `--warning-edge` and `--warning-ink` are already declared and already used by
      `player.module.css`, `global.css:217` already records the 13.50:1, and it was confirmed on
      the live deployment at `/es/lesson/bows-and-bands/step/1`, which declares a blade.
- [X] T033 [US2] Pair the previous and next controls: outline beside filled, the forward one
      dominant (FR-021). **Stylesheet only** — both controls already ship.
- [X] T034 [US2] Style the back chip. **Stylesheet only.**
- [X] T035 [US2] Confirm **no component and no markup change** was needed on the step page. If
      one was, say so here and record it in `plan.md`'s deviations table rather than absorbing it.
- [X] T036 [US2] Run `tests/built/precaution-order.test.ts` and confirm it is **GREEN and
      unedited**: the precaution still precedes the instruction at byte offsets in both locales.
- [X] T037 [US2] Run `scripts/check-budgets.mjs` and **report the heaviest step against 759 KB of
      780**, saying plainly if it moved and by how much.
- [X] T038 `npm run check && npm run check:built`. Commit phase 4.

---

## Phase 5: The remaining screens and the hub's icons (Priority: P3)

**Goal**: the designs library, the checkpoint, the workshop, the gallery, the language switcher
and the navigation get their surfaces.

**Independent test**: `/es/designs` shows chip rows and a two-column card grid, with **no filter
control in the built bytes** and the six occasion chips present as links.

- [ ] T039 [US3] Replace the two `<select>` elements in `src/ui/DesignLibrary.tsx` with chip rows
      that **render only after mount**, exactly where the dropdowns render today.
      `tests/built/design-library.test.ts` fails when a control reaches the built bytes, and **a
      chip that does nothing without scripts is the same defect in a prettier shape**.
- [ ] T040 [US3] Keep the six occasion chips as **ordinary links that ship in the markup** and
      work with no scripts (FR-026). They are the **opposite** case to T039: leaving them out
      would orphan six pages spec 009 built.
- [ ] T041 [US3] Add **no *all* chip** (FR-026a), although the approved mockup draws one. It is a
      filter state and these are destinations; there is no page for it to lead to, and a chip that
      leads nowhere is the dead-destination defect. **This is the one place this specification
      knowingly departs from a mockup.**
- [ ] T042 [US3] Make the designs a two-column card grid with picture, name, subtitle and an
      edibility chip.
- [ ] T043 [P] [US3] Style the checkpoint's options as cards, the chosen one ringed, the answer in
      a `--sage-soft` panel — **the first use of a token declared since spec 014 and used
      nowhere.** The chooser still renders only after mount.
- [ ] T044 [P] [US3] Style the workshop's four figures as rounded cards in a 2 × 2 grid with very
      large numerals.
- [ ] T045 [P] [US3] Style the gallery as photograph tiles with captions and dashed empty slots.
      The `<input type="file">` stays underneath — it is the only way a learner can choose a
      photograph — and the controls still render only after mount.
- [ ] T046 [US3] Make the language switcher the `ES · EN` pill, both languages visible, the
      current one marked, on every page that has one.
- [ ] T047 [US3] Confirm the **skip link still comes first** in the tab order (FR-037), before the
      pill and before the navigation.
- [ ] T048 [US3] Put the four hub icons into `src/ui/SiteNavigation.tsx`, replacing the empty
      `<span className={styles.mark} />`. **They are already drawn and already approved** in
      `specs/014-interface-and-momentum/mockups/_tabs.html`; copy them. Quote `data-model.md` §6
      verbatim in the component's header:

      | Destination | Figure | Bytes |
      | --- | --- | --- |
      | Course | An open book | 187 |
      | Designs | A burst | 268 |
      | Workshop | A house | 161 |
      | Project | A star | 191 |
      | | **Together** | **807 per page** |

      All four: `viewBox="0 0 24 24"`, `fill="none"`, **`stroke="currentColor"`**,
      `stroke-width="1.8"`. **15.0 KB of HTML across the whole site and 0 bytes against the
      650 KB code budget**, because `SiteNavigation.tsx` carries no `'use client'`.
- [ ] T049 [US3] Make every icon `aria-hidden` (FR-036d): every destination already says its name
      in words, and announcing both would say everything twice.
- [ ] T050 [US3] Add **nothing to `public/`** and **no third pin** to
      `scripts/check-public-shipped.mjs`. Inline SVG needs neither.
- [ ] T051 [US3] Extend `tests/built/site-navigation.test.ts` — already changed in T016 — to
      assert four icons, each distinct, in both languages.
- [ ] T052 [US3] Apply the shared surfaces to the four areas that have **no mockup** (FR-000): the
      entry address, a lesson's materials page, the final project and the six occasion pages. A
      learner crosses the materials page between the course and every step, so leaving it alone
      would put a seam in the most-walked path.
- [ ] T053 `npm run check && npm run check:built`. Commit phase 5.

---

## Phase 6: Measurements, refusals and records

**Purpose**: prove the guarantees by breaking them, and write down what is true. No story.

### The eighteen refusals

Each: break it, confirm it fails where `contracts/surfaces.md` promises, **restore from a backup
copy**, and **REPORT WHAT IT PRINTED**. **A refusal that does not fail is a finding about the
CHECK, not a pass** — spec 015's refusal 12 found that nothing here refused push; spec 014's
found that a second `localStorage` reader and an undeclared key passed a gate of 1,689 tests.

- [ ] T054 Refusal 1 (C1): resolve the ring's figure in `src/app` and render it at build time.
      Expect a built assertion naming the percentage found in the pre-rendered bytes.
- [ ] T055 Refusal 2 (C1): render the ring's container **empty** before mount instead of omitting
      it. Expect the after-mount assertion naming the container class. **Absent and empty are
      different**, and spec 014's refusals 8 and 9 failed on different assertions.
- [ ] T056 Refusal 3 (C2): render the filter chips the ordinary way instead of after mount.
      Expect `design-library` to fail naming the chip markup. **This is what proves the new chips
      kept the guarantee the two `<select>` elements had**; without it the chips are the same
      defect in a prettier shape.
- [ ] T057 Refusal 4 (C2): add an *all* chip beside the occasions. Expect the dead-destination
      assertion naming a chip with no `href`.
- [ ] T058 Refusal 5 (C2): turn an occasion chip into a `<button>`. Expect the same assertion.
      **Occasions are the opposite case to refusal 3**: they are links, they must ship in the
      markup, they must work with no scripts, and leaving them out would orphan six pages spec
      009 built.
- [ ] T059 Refusal 6 (C3): drop the back link from the unit page. Expect `no-dead-ends` naming
      the twelve unit pages.
- [ ] T060 Refusal 7 (C3): add a unit segment to a lesson's address. **EXPECTED TO FAIL**
      `built-pages`, and that is the guard proving the unit page itself left the formula alone.
- [ ] T061 Refusal 8 (C3): omit one unit from `generateStaticParams`. Expect the page count
      naming **413 against 415**.
- [ ] T062 Refusal 9 (C3): leave the unit pages out of `site-navigation`'s list. Expect it to fail
      naming a page with no navigation — the one changed test shown to be load-bearing.
- [ ] T063 Refusal 10 (C4): make `StepProgress` a client component that reads the record. Expect
      `check-budgets.mjs` to name the heaviest step against 780 KB. **IF IT DOES NOT FAIL, THAT
      IS A FINDING ABOUT THE MARGIN RATHER THAN A PASS**: report both figures either way.
- [ ] T064 Refusal 11 (C4): add any `'use client'` module to the step page's tree. Same, and
      record both numbers either way.
- [ ] T065 Refusal 12 (C5): add a **real** `transition` declaration to a module stylesheet — never
      a comment, because spec 012 recorded that every counting check here strips comments first.
      Expect `check-focus-indicator.mjs` to name the file and the declaration.
- [ ] T066 Refusal 13 (C5): `outline: none` on a chip **with** a replacement indicator.
      **EXPECTED NOT TO FAIL.** That half is what proves the check is not blunt. **Record that it
      passed** and why the shape is still right.
- [ ] T067 Refusal 14 (C5): `outline: none` on a chip with **no** replacement. Expect the focus
      check to name the rule.
- [ ] T068 Refusal 15 (C5): change `--paper`. Expect `manifest-values` to name both values and
      which drifted.
- [ ] T069 Refusal 16 (C6): write a key recording which unit card was last opened. Expect
      `storage-keys-known` to name **the key** and `storage-single-reader` to name **the file**.
      **IF NEITHER FAILS, THAT IS A FINDING ABOUT THE CHECKS**, the way spec 014 found a second
      `localStorage` reader and an undeclared key passing a gate of 1,689 tests.
- [ ] T070 Refusal 17 (C6): `git diff --stat $(git merge-base HEAD origin/main) -- package.json
      package-lock.json` must be **EMPTY**, checked with a diff rather than reviewed as unchanged.
      **Use the merge base, never local `main`.** No dependency and no script is added.
- [ ] T071 Refusal 18 (C7): run `player-surface` before T026's edit. **EXPECTED TO FAIL NAMING
      `ProgressRing` AND `CourseUnits`, and the failure is the check working.** A third name is a
      finding.

### The fourteen that must pass UNTOUCHED

Each with an **empty `git diff --stat` against `git merge-base HEAD origin/main`**.

- [ ] T072 `tests/built/built-pages.test.ts` — the unchanged formula is what proves no existing
      address moved.
- [ ] T073 [P] `tests/built/precaution-order.test.ts`
- [ ] T074 [P] `tests/built/offline.test.ts` — `public/sw.js` is not touched.
- [ ] T075 [P] `tests/built/accessibility.test.ts` — it walks `out/` rather than asserting a
      count, so it examines the twelve new pages with no edit.
- [ ] T076 [P] `tests/unit/progress-store.test.ts`
- [ ] T077 [P] `tests/unit/checkpoint-answers.test.ts`
- [ ] T078 [P] `tests/unit/gallery-store.test.ts`
- [ ] T079 [P] `tests/unit/storage-single-reader.test.ts`
- [ ] T080 [P] `tests/unit/storage-keys-known.test.ts`
- [ ] T081 [P] `tests/unit/momentum-figures.test.ts`
- [ ] T082 [P] `tests/unit/manifest-values.test.ts`
- [ ] T083 [P] `tests/built/manifest.test.ts`
- [ ] T084 [P] `tests/unit/optional-fields-documented.test.ts` — **the tenth consecutive
      specification** adding no optional field.
- [ ] T085 [P] `tests/integration/real-content.test.ts` — no error **and no warning**.
- [ ] T086 Confirm that **exactly one** existing test changed: `site-navigation`, and
      `player-surface`'s count. **If a second changed, that is a finding**, reported in
      `plan.md`'s deviations table with its reason and never absorbed.

### The measurements

- [ ] T087 Count the message keys and **report the real figure against 141**, rather than meeting
      the estimate of 10 to 14.
- [ ] T088 Run `scripts/check-budgets.mjs` and report **both** figures against **638 KB of 650**
      and **759 KB of 780**, saying plainly if either moved and by how much.
- [ ] T089 Confirm the built page count is **415** and not 403.
- [ ] T090 Re-measure the stored course against **31.1 MB**, since twelve pages are added. Sum
      the files' lengths — **bytes, not 4 KB clusters**, which is the correction spec 015 made.

### The records

- [ ] T091 Add an **"Interface surfaces"** section to `CLAUDE.md` in the style of the existing
      ones. It **must** record: that the approved mockups shipped a **reference implementation**
      and that most of `research.md` was read off it rather than chosen; **D3**, that the third
      tint already existed, was already used and already had its contrast recorded, so the
      clarification question had an answer sitting in the code; **D4**, that FR-019 reverses a
      deliberate spec 004 safety decision and how the three separating signals stand; that the
      hub icons cost **0 bytes** against the code budget because `SiteNavigation` is a server
      component; and that a unit page **does not reverse spec 004**, with the spec 009 precedent.
- [ ] T092 Record every deviation in `plan.md`'s deviations table and close its **23-row** honest
      table. If a twenty-fourth row was found by running a check, add it.
- [ ] T093 Add this specification's by-hand work to `docs/PENDING-REVIEW.md`, alongside spec 013's
      ten, spec 014's twelve and spec 015's twelve, which are all still open.
- [ ] T094 `npm run check && npm run check:built`. Commit phase 6.

---

## Phase 7: The by-hand quickstart — **THE MAINTAINER'S**

**Purpose**: twenty-three rows of the honest table have a person as their only verifier. jsdom
does no layout, no painting and no canvas. **Nothing here is an agent's to tick.**

- [ ] T095 Scenario 1 — **the central one.** The five approved JPEGs open beside the five screens
      at 375 px. Judge each; say of every difference whether it is deliberate or a defect.
- [ ] T096 Scenario 2 — **the safety scenario.** `/es/lesson/bows-and-bands/step/1`, which
      declares a blade. **Could anybody take the tinted tip for the tinted warning?** Spec 004
      made the tip plain on purpose so this could not happen. **If the answer is not a clear no,
      it goes back to the maintainer and a muddle is not shipped.**
- [ ] T097 Scenario 3 — a ruler on a filter chip, an occasion chip and a hub destination at
      375 px. **44 × 44 px.** No gate measures this, and chips are the smallest controls this
      project has ever shipped.
- [ ] T098 Scenario 4 — scroll both chip rows sideways on a real phone. **Can a learner tell there
      is more?** The defect most likely to ship unnoticed, because it looks correct on every
      desktop.
- [ ] T099 Scenario 5 — all nine areas at **320 px**. Every mockup was drawn at 375.
- [ ] T100 Scenario 6 — the ring with a fresh profile and then with progress. Does the page jump?
      Does the arc look like the figure? Does a screen reader say it once?
- [ ] T101 Scenario 7 — **two steps to a lesson.** Where the maintainer sees the result of the one
      answer they gave against the recommendation. Reach `rolled-rose` from `/es`, then reach a
      unit not begun. **Is a unit page better than one long page?**
- [ ] T102 Scenario 8 — the four icons on a phone. **Do they read as four different things?**
      Does a house say *my workshop*? If not, the decision goes back to the maintainer.
- [ ] T103 Scenario 9 — every new string in both languages. Do the halves mean the same thing?
      Does a pluralised count read naturally? Does any number sit beside a word in a way that
      would break elsewhere?
- [ ] T104 Scenario 10 — a keyboard alone through a step, the designs page and a unit page. Is the
      focus ring always visible? Does the skip link still come first?
- [ ] T105 Scenario 11 — **aeroplane mode on a real phone**, not the browser's offline toggle.
- [ ] T106 Scenario 12 — installed, from the home screen, with no browser chrome. The unit page's
      back link is the thing to check.
- [ ] T107 Scenario 13 — **all nine areas in ENGLISH**, including the four with no mockup. The gap
      table was compiled at one width, in one language, on one day, so **a sixth difference
      nobody noticed is not in it and nothing would report it**.
- [ ] T108 Scenario 14 — is it clearer? **Nobody here can answer this.** No learners, no
      analytics, no telemetry. **Record it as an impression and never as a finding.**

---

## Dependencies

- **Phase 1** blocks everything: nothing renders a string that does not exist.
- **Phase 2 blocks phase 3** — forced. A card must not lead to a page that does not exist.
- **Phase 4** is independent of 2 and 3 but kept in its own commit so the step budget is measured
  against exactly that change.
- **Phase 5** depends on phase 1 only.
- **Phase 6** depends on all of 1 to 5.
- **Phase 7** is the maintainer's and depends on a deployment.

## Parallel opportunities

T019 and T021; T043, T044 and T045; T073 to T085.

## Notes

- No new dependency, no new npm script, no new stored record, no fifth destination, no animation.
- All source, comments, documentation and commit messages in English; Spanish only inside
  `src/content/messages/es.ts` and the `es` half of content text.
- **108 tasks**: 1–8 phase 1, 9–18 phase 2 (US1), 19–29 phase 3 (US1), 30–38 phase 4 (US2),
  39–53 phase 5 (US3), 54–94 phase 6, 95–108 phase 7.
