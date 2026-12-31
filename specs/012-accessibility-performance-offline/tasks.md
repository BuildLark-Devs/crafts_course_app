---
description: "Task list for spec 012 — Accessibility, performance and offline"
---

# Tasks: Accessibility, performance and offline

**Input**: `specs/012-accessibility-performance-offline/` — spec.md, plan.md, research.md (D1–D14),
data-model.md, contracts/hardening.md (C1–C8, 20 refusals), quickstart.md (10 scenarios)
**Branch**: `012-accessibility-performance-offline` · **Base**: `c75534f`
**Imagery**: **0 images, $0.00. There is no money stop in this spec and no phase generates anything.**

## Rules that hold for every phase

- **One commit per phase, not per task.** Mark each task `[X]` here as it completes.
- `npm run check` at the end of every phase; `npm run check:built` wherever a phase says so.
  **Do not open the next phase on a red gate, and do not commit on one** — amend rather than leaving
  the branch with a failing commit.
- **`git checkout -- <file>` has destroyed uncommitted work twice in this project.** It restores to
  HEAD, not to a moment ago. After a negative check, restore by **re-applying the edit** or by
  stashing.
- Every negative check is run **for real**: break it, observe, confirm it is the gate the task names,
  restore, and **report what it printed**.
- English everywhere. Spanish only inside `src/content/messages/es.ts`.
- **No new dependency.** FR-028 makes this sharper than usual: the audit tool of phase 8 is run by
  hand and must never reach `package.json`.
- `imagery/budgets.json` and `docs/ROADMAP.md` must end with an **empty diff**. No task touches
  `tools/imagery` — the only configuration change is the comment in `next.config.ts` that T120 rewrites.

---

## Phase 1 · One storage accessor, one list of keys

**No story.** Nothing a learner sees changes. This phase exists because spec 011 named it and because
phase 2's parity check needs the list to compare against.

- [X] T001 Create `src/ui/storage.ts` holding `storage(): Storage | undefined`, reading
  `globalThis.localStorage` inside a `try` and returning `undefined` on throw. **It must import
  nothing.** That is what makes it a leaf, and the leaf is what makes this extraction possible.
- [X] T002 Record in the file's own header why three copies existed: `clearAllProgress` imports the
  clearers of `checkpoint-answers.ts` and `gallery-store.ts`, so those modules importing *back* would
  be a cycle the dependency gate refuses. **A leaf that imports nothing is not in that cycle** —
  checked in D13, not assumed.
- [X] T003 [P] Remove the copy of `storage()` from `src/ui/lesson-progress.ts` and import the leaf.
- [X] T004 [P] Remove the copy from `src/ui/checkpoint-answers.ts` and import the leaf.
- [X] T005 [P] Remove the copy from `src/ui/gallery-store.ts` and import the leaf.
- [X] T006 Create `src/ui/storage-keys.ts` declaring exactly these five, deriving the union from the
  declaration rather than declaring it alongside:

  | Key | Written by | Spec |
  | --- | --- | --- |
  | `crafts-course.progress.v2` | `lesson-progress.ts` | 007 |
  | `crafts-course.progress.told` | `lesson-progress.ts` | 007 |
  | `crafts-course.checkpoints.v1` | `checkpoint-answers.ts` | 010 |
  | `crafts-course.gallery.v1` | `gallery-store.ts` | 011 |
  | `crafts-course.locale` | the locale switcher | 003 |

  **`crafts-course.progress.` is NOT an entry.** It is a prefix spec 007 *sweeps*, not a key anything
  writes, and listing it would make phase 2's parity test demand a prefix be scanned for as a key.
- [X] T007 Point every store module at `storage-keys.ts` so no key string is written twice.
  **Found while doing it: there was a FOURTH site.** `src/ui/locale-choice.ts` repeats the same
  `try` around `globalThis.localStorage` **inlined twice** rather than named as a function, which is
  why the three *named* copies were the ones counted. It reads through the leaf now, and
  `globalThis.localStorage` appears in exactly one file in `src/`.
- [X] T008 **Do not export `storage.ts` or `storage-keys.ts` from `src/ui/index.ts`.** Spec 011
  recorded why: `player-surface.test.ts` lists every export beginning with a capital, and a
  SCREAMING_SNAKE constant entered that list as though it rendered something. Import them directly.
- [X] T009 **Corrected during implementation: there is no `tests/unit/storage-parity.test.ts`.** The
  parity assertion is a `describe` block **inside `tests/unit/gallery-store.test.ts`**, found by
  grepping rather than assumed. So nothing is deleted: the block keeps its value as contract C7's
  refusal 18 and loses its limitation. Its name drops "all three" and its comment records that one
  copy remains, that there is nothing left to pin, and that its honest-table row **closes** — the
  first in this project closed by making the problem not exist.
- [X] T010 **Refusal 17** — reintroduce a second copy of `storage()` in `gallery-store.ts`. A test
  must fail naming the file. Restore by re-applying; report what it printed.
- [X] T011 **Refusal 18** — give the leaf a `localStorage` that throws on the property itself. It must
  answer `undefined` rather than propagate, exactly as all three copies did. Report.
- [X] T012 Run `npm run check`. Confirm `tests/unit/progress-store.test.ts`,
  `tests/unit/checkpoint-answers.test.ts` and `tests/unit/gallery-store.test.ts` all pass **untouched**
  — this phase changed how they reach storage, never what they store.

---

## Phase 2 · The two holes, closed before offline exists

**No story.** **The ordering is the point and must be recorded in the commit**: offline is the first
code this project has ever shipped from `public/`, the directory nothing examines. Closing that hole
*after* walking through it is not closing it.

### The check that never learned about the photographs

- [X] T013 Grow `scripts/check-no-exfiltration.mjs` so its built-output scan names **every** key in
  `src/ui/storage-keys.ts`, not only `crafts-course.progress.v2`.
- [X] T014 Update that script's header to say what it now establishes and what it still does not.
  **It currently claims to cover the photographs and the built half never learned about them** — spec
  011 wrote that claim; this task makes it true rather than removing it.
- [X] T015 Create `tests/unit/storage-keys-known.test.ts`, which imports `storage-keys.ts`, reads
  `scripts/check-no-exfiltration.mjs`, and asserts it names each key. **It must fail with the key that
  is missing, never with a count** — a count leaves the reader to work out which of five it is.
- [X] T016 Record in that test's own body **why it is a test and not a script**: Node's type stripping
  resolves ESM specifiers literally, so a script under `scripts/` cannot import `src/`, whose imports
  are extensionless. Spec 008's template-size check is the precedent and says the same in its body.
- [X] T015a **The first version of this test did not fail refusal 1, and the negative check found
  it.** It asked whether each key appeared anywhere in the script, and the gallery key still appeared
  in the header comment explaining why the list exists — so a key present only in **prose** passed.
  The test now reads the script's own `STORAGE_KEYS` declaration. **This is what negative checks are
  for, and it is recorded rather than quietly fixed.**
- [X] T017 **Refusal 1 — this is the defect as it exists today, not a hypothetical.** Remove
  `crafts-course.gallery.v1` from the check's list. The parity test must fail **naming that key**.
  Record in the task that the built half knew one key of four before this phase, that the one it did
  not know holds the photographs, and that spec 011 updated the check's own header to say it covered
  them. Restore; report.
- [X] T018 **Refusal 2** — add a sixth key to `storage-keys.ts` and not to the check. The parity test
  must fail naming the new key. Restore; report.

### The directory nothing examined

- [X] T019 Create `scripts/check-public-shipped.mjs`. It examines `public/`, which no gate has ever
  examined: `check-no-exfiltration.mjs` has `SOURCE_DIR = 'src'` and `OUTPUT_DIR = 'out'`,
  dependency-cruiser does not cover it, and Biome is scoped to `src`, `tests`, `scripts` and root
  config.
- [X] T020 It refuses executable or markup content — `.js`, `.mjs`, `.cjs`, `.ts`, `.html`, `.htm`,
  `.json` — anywhere under `public/`, with one pinned exception.
- [X] T021 It identifies assets **positively, from the content's asset manifest**, never by extension.
  Record why in the script: an extension allow-list says "`.webp` is fine", which is true and useless
  — it passes a `.webp` nothing declares, and **spec 009's build accepted exactly that** until the
  asset loop was grown.
- [X] T022 It permits `public/sw.js` **by name and by count**. Record that this is spec 011's
  invention re-used: `download` was already a shipped feature in `TemplateSheet.tsx`, so a blanket
  refusal would have failed the build on an intended feature on its first run, and the count exists
  because a second occurrence in the pinned file passes the file check alone. **Spec 011 found that by
  running a grep, not by reasoning about it.**
- [X] T023 Add it to `npm run check`, before `check-no-secrets.mjs`.
- [X] T024 **Refusal 3** — place a `.js` file in `public/` other than `sw.js`. The check must name the
  file. Restore; report.
- [X] T025 **Refusal 4** — place a `.webp` in `public/assets/photograph/` that the manifest does not
  declare. The check must name it. **An extension allow-list would pass this**, which is why T021
  identifies assets positively. Restore; report.
- [X] T026 **Refusal 5 — the one that proves the pin is load-bearing.** Add a second `fetch(` to
  `public/sw.js` once phase 6 has created it; until then, to a stub. The **file check passes**; the
  **count check must fail**. Restore; report both halves.
- [X] T027 **Refusal 6 — a vacuity guard.** Run the check with `public/` absent. It must print that it
  scanned nothing and **fail**, never pass. Record that this is spec 005's `out/ NOT SCANNED` and that
  **spec 009 found `engine-craft-free` passing vacuously for three specs**. Restore; report.

### The six that must not change

- [X] T028 [P] `tests/unit/progress-store.test.ts` passes untouched, `git diff --stat` empty. Spec
  007's record — its key, its shape, its absence of a clock — is out of scope. A failure means
  something wrote to it.
- [X] T029 [P] `tests/unit/checkpoint-answers.test.ts` passes untouched, empty diff. Spec 010's record
  is not this spec's business.
- [X] T030 [P] `tests/unit/optional-fields-documented.test.ts` passes untouched, empty diff. **This
  spec adds no field to `src/core/content`** — the fifth consecutive spec for which that is true,
  after 006, 009, 010 and 011.
- [X] T031 [P] `tests/built/built-pages.test.ts` passes **unchanged**, including its
  `2 × (1 + 2 × lessons + steps)` assertion. That formula is the guard that **no existing address
  moved**, and this spec adds no address.
- [X] T032 [P] `tests/unit/template-files.test.ts` passes untouched, empty diff. Spec 008's
  millimetres; lazy loading does not touch a template and `svgDimensions` is **not** widened.
- [X] T033 [P] `tests/built/precaution-order.test.ts` passes untouched, empty diff. Nothing here
  reorders a block.
- [X] T034 Run `npm run check` and `npm run check:built`. Both green.
- [X] T035 Commit phase 2, with the ordering reason in the message.

---

## Phase 3 · The budgets, and the measurement that narrows a requirement

**User story 2** — a learner on a slow connection and a modest phone.

**Independent test**: the build fails when either figure is exceeded, and says what it measured.

- [X] T036 [US2] Create `scripts/check-budgets.mjs` with both figures and **the documented route to
  raising them in the same header comment**:

  | Figure | Value | Measured over | Today |
  | --- | --- | --- | --- |
  | The application's own code | **650 KB** | every `.js` under `out/_next/` | 622 KB |
  | One lesson step | **700 KB** | its HTML, its stylesheets, the code it references, its one photograph | 680 KB |

  **Photographs are outside both figures, deliberately.** A budget that fires on content which ought
  to ship is a budget that gets raised without thought, and spec 013 adds thirty-nine images.
- [X] T037 [US2] The step page is found by **walking `out/`**, never by a path written into the
  script. A hard-coded path that stops existing makes the check examine nothing while reporting
  success.
- [X] T038 [US2] It prints what it scanned and **fails** when it scanned nothing — `out/ NOT SCANNED`,
  spec 005's wording.
- [X] T039 [US2] Add it to `npm run check` and to CI's "Built output" step.
- [X] T040 [US2] **Refusal 9** — lower the code figure below what ships. The failure must name the
  figure, the measured value, what exceeded it, **and the documented route to raising it**. Restore;
  report.
- [X] T041 [US2] **Refusal 10 — a vacuity guard.** Run with `out/` absent. Must print
  `out/ NOT SCANNED` and **fail**. Restore; report.
- [X] T042 [US2] **Refusal 11 — a vacuity guard.** Point the per-step measurement at a path that does
  not exist. It must **fail rather than skip**. Restore; report.
- [X] T043 [US2] **This is a measurement task, not a code task, and it must not try to make a number
  fall.** Reproduce and record in `plan.md`:
  - every page in the application references between **598 KB and 606 KB** of JavaScript;
  - the course page, the designs page and the project page reference **598 KB**; a lesson page, a step
    page and a checkpoint page reference **606 KB**; **the spread across the whole application is
    8 KB**;
  - the build is **production** — minified, zero development warnings;
  - the only chunk containing a storage key is **38 KB**, and it is the course's own client code.

  State that **FR-013a is narrowed on the record** and that **SC-008's second clause cannot be met as
  written**. If a measurable reduction *is* found, report it **as a figure with the measurement that
  proves it**, never as a claim.
- [X] T044 [US2] Run `npm run check` and `npm run check:built`. Both green. Commit phase 3.

---

## Phase 4 · The focus indicator

**User story 1** — a learner who does not use a mouse. This is the only story where the course is
currently **unusable** rather than merely imperfect.

**Independent test**: tab every page kind in both languages and see where you are at every stop.

- [X] T045 [US1] Declare `:focus-visible` **once** in `src/ui/global.css`, for every focusable
  element, using the seven colours already declared. **No new colour.** Record why it is global: nine
  module stylesheets would be nine places to forget, and the tenth added later would not have it.
- [X] T046 [US1] `:focus-visible` rather than `:focus`, so a pointer user does not get a ring they did
  not ask for.
- [X] T047 [US1] The indicator must reach **3:1** against every surface it can appear on, including
  the warning surface (`--warning-paper`) and inside a gallery card. Compute and record the ratios.
- [X] T048 [US1] **The check's first version did not fire refusal 12**, and the negative check found it: in `outline\s*:\s*(?!none|0)` the engine backtracks `\s*` to zero and puts the lookahead in front of a SPACE, so `outline: none` matched as its own replacement. The lookaheads now sit immediately after the colon. Create `scripts/check-focus-indicator.mjs` refusing `outline: none` and `outline: 0`
  in this project's own stylesheets **unless the same rule block declares a replacement** — a
  `box-shadow`, a `border`, or an `outline` set to something visible.
- [X] T049 [US1] Record the distinction in the script: **refusing `outline: none` outright is the
  version that gets loosened by the first person with a legitimate reason, and a check loosened once
  protects nothing afterwards.** Refusing *removal without replacement* is the rule that can hold.
- [X] T050 [US1] Add a **reduced-motion guard** to the same script: `transition`, `animation`,
  `@keyframes` and `scroll-behavior` must stay at **zero** in this project's stylesheets, **or** a
  `prefers-reduced-motion` block must exist. Record that writing a media query for motion that does
  not exist would be the unverifiable claim principle V forbids, and that this check names the media
  query as the obligation arriving with the first animation.
- [X] T051 [US1] Add both to `npm run check`.
- [X] T052 [US1] Add `tests/built/accessibility.test.ts` asserting the built CSS contains a
  `:focus-visible` rule, in both locales' stylesheets.
- [X] T053 [US1] **Refusal 12** — add `outline: none` to a rule with no replacement. The check must
  name the **file, the line and the selector**. Restore; report.
- [X] T054 [US1] **Refusal 13 — the half that proves the check is not blunt.** Add `outline: none`
  **with** a `box-shadow` in the same block. The check must **accept** it. Report that it accepted.
- [X] T055 [US1] **Refusal 14** — remove the `:focus-visible` rule entirely. The built test must fail.
  Restore; report.
- [X] T056 [US1] Run both gates. Commit phase 4.

---

## Phase 5 · The skip link, the heading, and the live regions

**User stories 1 and 3.**

**Independent test**: one keystroke from the top of any page reaches the content; no page skips a
heading level.

- [X] T057 [US1] Add `a11y.skipToContent` to `MESSAGE_KEYS` and to **both** catalogues, 107 → 108.
  Both halves required, neither blank. Adding a key **uses** the i18n layer; it does not change it —
  spec 011 added twenty-three under identical out-of-scope wording.
- [X] T058 [US1] Create `src/ui/SkipLink.tsx`. **It is not a client component.** It is an anchor with
  a resolved string; making it one would put the first focusable element of all 133 pages behind a
  script.
- [X] T059 [US1] Render it as the **first focusable element** in `src/app/(entry)/layout.tsx` and
  `src/app/(localised)/[locale]/layout.tsx`. Two layouts because Next.js allows one `<html>` per tree
  and spec 003 put the entry address and the localised pages in separate route groups; that constraint
  is untouched.
- [X] T060 [US1] Add `id="main-content"` to the `<main>` of **each of the eight `page.tsx` files that
  render one**. **The layouts render no `<main>` and none of the eight carried an `id`** — checked,
  after the plan's first draft asserted the opposite.
- [X] T061 [US1] Extend `tests/built/accessibility.test.ts` to assert that **every built page carrying
  the link also carries the target**, naming the page that does not. Record why this pairing is
  checked: the link lives in two files and its target in eight, which is spec 008's
  margin-and-limits shape, and **a skip link pointing at nothing focuses nothing** — a learner presses
  a key, is told nothing, and is worse off than with no link, because it looked like help.
- [X] T062 [US1] **Refusal 15** — remove the link from one layout. The built test must fail naming
  **which tree**, in both locales. Restore; report.
- [X] T063 [US1] **Refusal 15a — the worst failure mode in this spec.** Remove `id="main-content"`
  from **one** page while the link stays in the layout. The built test must fail **naming that page**.
  Restore; report.
- [X] T064 [US3] Change `src/ui/DesignLibrary.tsx:214` from `<h3 className={styles.name}>` to `h2`.
  **Nothing depends on the level**: it carries no `id` and no `aria-labelledby` points at it —
  verified.
- [X] T065 [US3] **CORRECTED: TemplateSheet's h3 was NOT alone beneath an h2, and the built test proved it.** Six pages went h1 then h3 with nothing between — the three steps carrying a template, in both locales; a step with no template has only an h1. It is now an h2 and its `id` is untouched. The task previously read: leave It is correct: it sits beneath
  an `h2` on a lesson page and carries `id={template-${id}}` for `aria-labelledby`, which spec 009
  relies on. Record this so nobody "fixes" it later.
- [X] T066 [US3] Extend the built test to assert that **no page skips a heading level**, in both
  locales, naming the page and the levels found.
- [X] T067 [US3] **Refusal 16** — restore `DesignLibrary`'s heading to `h3`. The built test must fail
  naming `designs.html` and the levels. Restore; report.
- [X] T068 [US3] Make `aria-live` **explicit** on the three existing `role="status"` sites. Record
  that `role="status"` already carries an implicit `aria-live="polite"`, so **nothing is broken
  today** — but implicit is what no gate can see and no reviewer can grep, and explicit costs nothing
  and is checkable.
- [X] T069 [US1] Update `tests/unit/player-surface.test.ts`: 16 → **17**, adding `SkipLink`. The list
  is `.sort()`ed, so it goes in **alphabetical, not chronological** position. **Loosening the test
  instead of updating its list would destroy the only thing it does.**
- [X] T070 Run both gates. Commit phase 5.

---

## Phase 6 · Offline

**User story 4** — a learner whose connection comes and goes.

**Independent test**: open a lesson, drop the connection, walk its steps and print its template.

**No gate in this project runs the worker.** jsdom has no Cache Storage and no network, so unlike
spec 011's reduction — where a gate could at least establish routing — **the worker never executes in
any check here.** A gate establishes that it ships, that `check-public-shipped` examines it, that it
holds no forbidden pattern, that `clearAllProgress` does not name the cache, and that the registration
renders only after mount. **Everything it does is quickstart §3, §4 and §5.** Say so in the code
rather than writing a test that appears to cover it.

- [ ] T071 [US4] Add `offline.storedCopy` to `MESSAGE_KEYS` and both catalogues, 108 → **109**.
- [ ] T072 [US4] Record in `keys.ts` that there is deliberately **no key for a lesson never visited**:
  with no connection and no stored copy there is no page on which to render one, and the browser's own
  failure is what a learner sees. **Quickstart §4 judges whether that is acceptable.**
- [ ] T073 [US4] Create `public/sw.js`, scope `/`. Constraints, quoted from data-model.md:

  | Property | Value |
  | --- | --- |
  | Name | carries the build identifier; one cache per build |
  | Strategy | **network-first for every request**; the cache is the fallback **and** the writer |
  | Written | on a successful network response, as a side effect of a learner visiting |
  | Evicted | never within a build; every older cache deleted on activation |
  | Ceiling | **none** — the course is finite at 6.63 MB in both locales |
  | Cleared by the reset | **no** (FR-025a) |

- [ ] T074 [US4] **A response that is not successful MUST NOT be written.** A stored error page would
  be served by the fallback forever. Put the reason in the worker itself.
- [ ] T075 [US4] Record in the worker why network-first and not cache-first: **three lessons declare
  hazards, the precaution precedes the instruction by design since spec 004 and is checked at four
  separate points including byte offsets in built pages, and a corrected precaution reaching a learner
  a day late defeats all four.** It costs a faster first paint, always.
- [ ] T076 [US4] The worker must contain no storage-key identifier, no absolute URL to any host but
  its own origin, and no means of sending anything anywhere.
- [ ] T077 [US4] Create `src/ui/ServiceWorkerRegistration.tsx`, a client component that registers
  **only after mount**, so a learner without scripts is unaffected — and because `src/app` runs at
  build time where no learner exists, which specs 009, 010 and 011 each proved by building it.
- [ ] T078 [US4] Create `src/ui/OfflineNotice.tsx`, a client component taking the **resolved sentence
  as a plain value**. `Messages` holds functions and cannot cross the boundary (spec 004).
- [ ] T079 [US4] Render both from the two root layouts.
- [ ] T080 [US4] Create `tests/built/offline.test.ts` asserting: `out/sw.js` exists; it holds no
  forbidden pattern; `clearAllProgress` does not name the cache; and **the registration's markup is
  absent from the built bytes**, scoped to its own region **by CSS-module class suffix**, because
  Next.js hashes the name. Record that a page-wide assertion would be hostage to whatever the layout
  adds next and would be loosened by whoever hit it — spec 010 and spec 011 each proved that.
- [ ] T081 [US4] Prove T080's after-mount assertion **load-bearing**: render the registration the
  ordinary way, run `npm run check:built`, confirm the failure names it, and put the after-mount
  rendering back. Report what it printed.
- [ ] T082 [US4] **Refusal 7** — invert the worker to cache-first. The built test must fail **naming
  the order**. Restore; report.
- [ ] T083 [US4] **Refusal 8** — write a response that is not successful. The test must fail. Restore;
  report.
- [ ] T084 [US4] **Refusal 5, now for real** — add a second `fetch(` to `public/sw.js`. The file check
  passes; the **count check must fail**. Restore; report both halves.
- [ ] T085 [US4] Confirm `clearAllProgress` does **not** name the cache and that neither confirmation
  sentence claims the stored lessons are removed. FR-025a: a stored lesson is the course's content,
  not the learner's — spec 011 put the photographs in the reset because they cannot be retaken.
- [ ] T086 [US4] Update `tests/unit/player-surface.test.ts`: 17 → **20**, adding `OfflineNotice` and
  `ServiceWorkerRegistration`. Alphabetical position. This is the **second and last** time this list
  changes in this spec.
- [ ] T087 [US4] Confirm `tests/unit/progress-store.test.ts` and `tests/unit/gallery-store.test.ts`
  still pass untouched.
- [ ] T088 Run both gates. Commit phase 6.

---

## Phase 7 · Lazy loading, on two page kinds only

**User story 2.**

- [ ] T089 [US2] Add lazy loading to the photographs on the designs page (six) and the project page
  (eight), and **to no other page**.
- [ ] T090 [US2] **A lesson step keeps its one photograph eager.** That picture is why the page
  exists.
- [ ] T091 [US2] Confirm explicit `width` and `height` stay on **every** image. Record that
  dimensions and deferral are **independent**: dimensions stop the layout moving, lazy loading defers
  the request, and spec 004 protected the first while saying nothing of the second.
- [ ] T092 [US2] Extend `tests/built/accessibility.test.ts` to assert the attribute is on those two
  page kinds and **not** on a step page, in both locales.
- [ ] T093 [US2] Confirm `tests/built/precaution-order.test.ts` and `tests/unit/template-files.test.ts`
  still pass untouched.
- [ ] T094 Run both gates. Commit phase 7.

---

## Phase 8 · What only a person can do, and the record

**No story.** The audit is last because a tool run before phases 4, 5 and 7 would report findings this
spec already knows about and would have to be run again.

### Documentation and the two records that close

- [ ] T095 Rewrite the `images: { unoptimized: true }` comment in `next.config.ts` **from debt to
  reason**: a static export has no server, so request-time optimisation cannot run and the setting is
  the only correct one, not a shortcut; optimisation happens at **authoring** time and already does —
  `tools/imagery/optimise.ts` encodes WebP at **quality 82**, and the 77 photographs run **24 KB to
  118 KB with a median of 52 KB**. **The setting stays.**
- [ ] T096 Close spec 001's Complexity Tracking row for that debt with the same reasoning. The
  roadmap's "image pipeline tuning" is **already true**; the honest answer is that there is nothing to
  tune, not that it was done here.
- [ ] T097 Correct the "no request-time code" line in `CLAUDE.md` against the constitution's **"no
  server-side execution"**. Note in the commit that this is the **first time this project has
  corrected `CLAUDE.md` against the constitution rather than extended it**, which the constitution's
  own governance clause requires.
- [ ] T098 Add an **"Accessibility, performance and offline"** section to `CLAUDE.md` in the style of
  the existing ones.
- [ ] T099 Record every deviation in `plan.md` and close the honest table, including any row found
  during implementation. **Spec 009 found two of its nine by running a check rather than by reasoning;
  spec 010's and spec 011's quickstarts each found a real defect every gate had passed.**
- [ ] T100 Confirm `imagery/budgets.json` and `docs/ROADMAP.md` have an **empty diff**, and that
  `package.json` is byte-identical to `main`.
- [ ] T101 Measure both gates against the baselines — 18,747 ms / 940 unit tests / 214 modules / 798
  dependencies, and 7,119 ms / 176 built tests — and say what moved. A gate that got faster while
  doing more is machine noise, recorded as such.

### Quickstart — the ten scenarios, each run for real

- [ ] T102 **A person must do this.** §1 — tab every page kind in **both locales at 375 px**. Record,
  for each stop, what it is and whether the indicator is visible. **Record the number of stops per
  page**; a page where Tab reaches fewer controls than it has is a finding.
- [ ] T103 **A person must do this.** §2 — one keystroke to the content, from every page, both
  locales, both route groups. Confirm focus lands **inside** `<main>` and the next Tab continues into
  the content rather than back into the navigation.
- [ ] T104 **A person must do this.** §3 — take a real browser offline: **the browser toggle AND
  aeroplane mode on a real phone, which are not the same thing**. Walk a visited lesson's eight steps,
  its checkpoint and its template. Record the cache size and compare with ~757 KB + 628 KB shared.
- [ ] T105 **A person must do this, and it is a judgement.** §4 — open a lesson **never visited**
  while offline. Record exactly what the learner sees. **If it reads as the course being broken, say
  so** — that is a finding against D2's decision to add no key, not a confirmation of it.
- [ ] T106 **A person must do this.** §5 — change a step's text, rebuild, and confirm an **online**
  learner gets the new text while an **offline** one gets the stored copy with its notice. This is the
  scenario the whole network-first decision exists for.
- [ ] T107 **A person must do this.** §6 — confirm the reset leaves the stored lessons, that no
  confirmation claims otherwise, and that the browser's own *clear site data* does remove them.
- [ ] T108 **A person must do this.** §7 — with a screen reader, confirm every after-action message is
  announced without moving focus; walk the designs page by heading and confirm `h1` then `h2`. Record
  the screen reader and browser used: a result from one pairing is not a result from all.
- [ ] T109 **A person must do this.** §8 — run a rendering accessibility tool **by hand**, on each
  page kind in both locales. **Record every finding, including those this spec already fixed**, so the
  list is a record of what the tool sees and not only of what was left. Confirm it reaches **neither
  `package.json` nor any gate**.
- [ ] T110 **A person must do this.** §9 — throttle to a slow connection on a mid-range phone and
  **record the real load time** for a lesson step. It is the only number in this spec that describes
  what a learner experiences, and no gate produces it.
- [ ] T111 **A person must do this.** §10 — sample **rendered** contrast; confirm by hand that every
  control is at least **44 × 44 px at 375 px**, spec 008's figure still measured by nobody
  automatically.
- [ ] T112 **A person must do this, and it may overturn a requirement.** §10 step 4 — cover the
  1.35:1 borders and check whether anything becomes ambiguous. **If a card becomes hard to tell from
  the next one, FR-009 is wrong and must be changed rather than defended.**
- [ ] T113 Write everything T102–T112 showed into `quickstart.md`, under "After the walkthrough" —
  **what each actually showed, not what it was expected to show** — including any defect found that
  every gate passed. If none, say that plainly, but look first.
- [ ] T114 Run both gates a final time. Commit phase 8.

---

## Dependencies

```text
Phase 1 (leaf, keys)
   └─> Phase 2 (both holes)        <- MUST precede phase 6
          ├─> Phase 3 (budgets)        US2
          ├─> Phase 4 (focus)          US1
          │      └─> Phase 5 (skip link, heading, live)  US1, US3
          └─> Phase 6 (offline)        US4
                 └─> Phase 7 (lazy)    US2
                        └─> Phase 8 (audit, record)
```

- **Phase 2 before phase 6 is not a preference.** Offline is the first code shipped from `public/`;
  closing that hole after walking through it is not closing it.
- **Phase 8 last**, so the by-hand audit sees the finished thing.
- Phases 3 and 4 are independent of each other and may run in either order.

## Parallel opportunities

- T003, T004, T005 — three different store modules.
- T028–T033 — six independent must-not-change confirmations.
- T024, T025, T027 — three independent refusals of `check-public-shipped`.
- Phase 3 and phase 4 as whole phases, once phase 2 is green.

## Task count

| Phase | Tasks | Story |
| --- | --- | --- |
| 1 · storage leaf and key list | T001–T012 (12) | — |
| 2 · the two holes | T013–T035 (23) | — |
| 3 · budgets | T036–T044 (9) | US2 |
| 4 · focus indicator | T045–T056 (12) | US1 |
| 5 · skip link, heading, live regions | T057–T070 (14) | US1, US3 |
| 6 · offline | T071–T088 (18) | US4 |
| 7 · lazy loading | T089–T094 (6) | US2 |
| 8 · audit and record | T095–T114 (20) | — |
| **Total** | **114** | |

**Coverage**: all twenty numbered refusals of contracts/hardening.md have a task — 1 (T017), 2 (T018),
3 (T024), 4 (T025), 5 (T026 and T084), 6 (T027), 7 (T082), 8 (T083), 9 (T040), 10 (T041), 11 (T042),
12 (T053), 13 (T054), 14 (T055), 15 (T062), 15a (T063), 16 (T067), 17 (T010), 18 (T011), 19 (T009).

**MVP**: phases 1, 2 and 4. The two holes are defects that exist today, and user story 1 is the only
one where the course is currently unusable rather than merely imperfect.
