# Tasks: Installable application

**Feature**: 015 · Installable application | **Branch**: `015-installable-app`
**Inputs**: [spec.md](./spec.md) · [plan.md](./plan.md) · [research.md](./research.md) ·
[data-model.md](./data-model.md) · [contracts/installable.md](./contracts/installable.md) ·
[quickstart.md](./quickstart.md)

**0 images, $0.00. Nothing here generates and nothing spends.** No task quotes a cost, asks for
authorisation or runs `imagery:generate`, because there is nothing to authorise.

**One commit per phase, not per task.** `npm run check` at the end of every phase;
`npm run check:built` from phase 3, where the built output first changes. **Never commit on a red
gate** — amend rather than leaving the branch with a failing commit.

**NEVER RESTORE WITH `git checkout -- <file>` WHILE A PHASE IS UNCOMMITTED.** Twice in this
project that destroyed uncommitted work, because it restores to `HEAD` and not to what was there a
moment ago. Copy back from a backup and verify with `git diff --stat`.

---

## Phase 1 · The declarations nothing renders yet

**Goal**: every value this feature needs exists and is translated, before anything serves it.

- [X] T001 Add the `015 · Installable application` row to `docs/ROADMAP.md` with **0 images and $0.00**, and add `"015": {"images": 0, "usd": 0}` to `imagery/budgets.json`, **in the same commit**, because `scripts/check-imagery-budgets.mjs` matches three-digit rows and names the file that lacks one. The roadmap totals stay at **283 images and $2.83**.
- [X] T002 Create `src/app/manifest-values.ts` as the single source of truth, implementing this table from `data-model.md` verbatim — every value the same in both locales **except** the four marked *per locale*:

      | Member | Value |
      | --- | --- |
      | `id` | `/en`, `/es` — *per locale* |
      | `start_url` | `/en`, `/es` — *per locale* |
      | `scope` | `/` |
      | `display` | `standalone` |
      | `theme_color` | `#fdfbf8`, paired with `--paper` |
      | `background_color` | `#fdfbf8`, paired with `--paper` |
      | `orientation` | **absent** (FR-004) |

      Write as comments in the file, not only here: **`id` and `start_url` hold the same string today and are declared separately on purpose** — they answer *which installation is this* and *where does it open*, and a future change to the second must not hand a learner a second icon. And **`scope` is wider than `start_url` deliberately**: a scope narrowed to the start address would throw a learner out of the installed application the moment they used the language switcher.
- [X] T003 Add four keys to `MESSAGE_KEYS` in `src/core/i18n/keys.ts`, implementing this table from `data-model.md` verbatim:

      | Key | Read by | Constraint |
      | --- | --- | --- |
      | `app.title` | Both root layouts' document title | Replaces the untranslated English string on all 403 pages |
      | `app.name` | Each manifest's `name` | Shown in the install prompt, read once |
      | `app.shortName` | Each manifest's `short_name` | **About twelve characters before a home screen truncates it.** No type can express that and no gate should guess it; it is a catalogue comment and a person's eye |
      | `app.description` | Each manifest's `description` | One sentence, as every value in this catalogue is |
- [X] T004 [P] Add the English half of all four to `src/content/messages/en.ts`, with `app.shortName`'s twelve-character constraint as a comment beside it.
- [X] T005 [P] Add the Spanish half of all four to `src/content/messages/es.ts`. This is the one file in this specification where Spanish belongs.
- [X] T006 Count `MESSAGE_KEYS` and report the real figure against the **137** that exist since spec 014, in the phase commit message. Report what it is, not what was estimated.
- [X] T007 Record in `src/app/manifest-values.ts`'s header that **this specification writes none of the three stored records**, quoting `data-model.md` verbatim:

      | Key | Owner | Written here? |
      | --- | --- | --- |
      | `crafts-course.progress.v2` | Spec 007 | **No** |
      | `crafts-course.checkpoints.v1` | Spec 010 | **No** |
      | `crafts-course.gallery.v1` | Spec 011 | **No** |
- [X] T008 Run `npm run check`. Commit phase 1 as one commit.

---

## Phase 2 · The icon, and the pin that guards it (US1)

**Goal**: four committed PNGs exist under `public/icons/` and the check that guards that directory
refuses anything else.

**Independent test**: `node scripts/check-public-shipped.mjs` passes with the four icons present
and fails, naming the file, when a fifth appears.

- [X] T009 [US1] Draw `tools/icon/source.svg` by hand: **the five-petal blossom together with the cutter** (FR-008a). The two must fit without crowding and read as an ordinary mark. Everything identifying must sit inside the safe area a circular crop leaves, and the artwork must fill the square to its edges so no transparent border shows against a device's icon shape (FR-009). **No text** (FR-010). **Record in the file's own comment that this combination was chosen with its risk stated**: two overlapping shapes are what loses definition first at 48 pixels.
- [X] T010 [US1] Write `tools/icon/build.ts`, importing `sharp` **lazily** so that merely reading the module does not load a 29 MB native addon, as `tools/imagery/optimise.ts` does. It may import `src/core` only (rule R8) and nothing in `src` may import it (rule R7). It adds no dependency: `sharp@^0.35.6` is already in `devDependencies`.
- [X] T011 [US1] Add one npm script, `icon:build`, to `package.json`. **It is run by a person and never by a gate**; no gate may need `sharp`.
- [X] T012 [US1] Run `npm run icon:build` and **commit the four produced files**, in the way `src/content/assets.ts` is committed, so a build never depends on the step having been run. Implementing this table from `data-model.md` verbatim:

      | File | Declared `sizes` | `purpose` | Why this one |
      | --- | --- | --- | --- |
      | `public/icons/icon-192.png` | `192x192` | `any` | The smallest size Android requires before it will offer an install at all |
      | `public/icons/icon-512.png` | `512x512` | `any` | The install prompt and the launch screen draw from this |
      | `public/icons/icon-maskable-512.png` | `512x512` | `maskable` | **A separate file, not a flag on the one above**: maskable artwork must be inset so a circular crop does not cut it, and the plain icon must *not* be inset or it looks shrunken where nothing crops |
      | `public/icons/apple-touch-icon-180.png` | — | — | iOS reads this from a `<link>` and ignores the manifest's icons entirely |
- [X] T013 [US1] Add a second pin to `scripts/check-public-shipped.mjs`: the four icons, **by an explicit list of exact served paths**, never a directory and never an extension. **This lands in the same commit as T012 and the task says why**: spec 012 closed the `public/` hole *before* shipping the service worker through it, and icons committed in one phase and pinned in the next would leave one commit in this repository's history where `public/` held something no check would refuse. An extension allow-list is refused for the reason the check's own header gives — `.png is fine` is true and useless, and spec 009's build accepted exactly that kind of pass.
- [X] T014 [US1] Correct the header of `tools/imagery/optimise.ts`, which states that `sharp` is used "here and nowhere else". **This specification makes that sentence false**, and a comment that is quietly wrong is how spec 012's three prose-counted-as-code findings started.
- [X] T015 [US1] Run `npm run check` and `npm run check:built`. Commit phase 2 as one commit.

---

## Phase 3 · The two manifests (US1)

**Goal**: `out/en/manifest.webmanifest` and `out/es/manifest.webmanifest` exist, each in its own
language, with distinct identities.

**Independent test**: build, then read both files out of `out/`.

- [X] T016 [US1] Create `src/app/(localised)/[locale]/manifest.webmanifest/route.ts` exporting `GET`, `generateStaticParams` returning both locales, and `dynamic = 'force-static'`. **This shape was verified by building it during research (D1), not hoped for** — a spike with exactly it emitted both files. Record in the file's header what the research also found: the framework's own root `manifest.ts` convention **fails** the build under `output: 'export'` without `force-static`, and emits one manifest in any case.
- [X] T017 [US1] Resolve `name`, `short_name` and `description` from that locale's catalogue and `lang` from its `documentLanguage`, so each manifest is wholly in its own language. The icons come from `manifest-values.ts` (T002).
- [X] T018 [US1] Build and confirm **two** files landed, one per locale, and that their `id` values differ. Absent that difference, installing Spanish silently replaces English and nothing anywhere reports it.
- [X] T019 [US1] Confirm the page count is still **403** HTML files, and that `tests/built/built-pages.test.ts` and `tests/built/accessibility.test.ts` both pass untouched — both filter `.html`, which was read at lines 157 to 172 **and** already verified during research by running the suite against a build carrying two manifests.
- [X] T020 [US1] Run `npm run check` and `npm run check:built`. Commit phase 3 as one commit.

---

## Phase 4 · Both root layouts (US1)

**Goal**: the document title is translated on all 403 pages, the manifest is linked where it
belongs and nowhere else, and iOS has an icon to read.

- [X] T021 [US1] Replace the static `metadata` export in `src/app/(localised)/[locale]/layout.tsx` with `generateMetadata`, which receives the same `params` the layout does. A static `metadata` object cannot see route parameters, and this layout needs the locale to pick a catalogue. It declares `title` from `app.title`, `manifest: '/{locale}/manifest.webmanifest'` and `icons: { apple: '/icons/apple-touch-icon-180.png' }`.
- [X] T022 [US1] Update `src/app/(entry)/layout.tsx`: `title` from `app.title` resolved in `DEFAULT_LOCALE`, and the Apple icon. **It links NO manifest** (FR-007a) — linking one is the reflex and it is wrong, because the entry address declares no locale and pointing it at either manifest would pick a language for a learner on the one page that exists to ask.
- [X] T023 [US1] Confirm no component was added: `src/ui/index.ts` is untouched and `tests/unit/player-surface.test.ts` passes with an empty diff at twenty-four. The two `<link>` elements come from the metadata API, which is not a component.
- [X] T024 [US1] Run `npm run check` and `npm run check:built`. Commit phase 4 as one commit.

---

## Phase 5 · The three new checks (US2)

**Goal**: what was declared is checked, and every page has a way out now that there is no browser
back button.

**Independent test**: each new test fails when its guarantee is broken, which phase 6 proves.

- [X] T025 [US2] Write `tests/unit/manifest-values.test.ts`. It reads `src/app/global.css` and `src/app/manifest-values.ts` — **a test, not a script, and spec 008 recorded why**: type stripping resolves specifiers literally so a script cannot import `src/`, a tool may import `src/core` only by rule R8, and a test may do both. It asserts the colour pairing, the two identities differing, and each icon file's **actual pixel dimensions** against the declared `sizes`, read with `sharp`. Each failure **names both values and which drifted, in one assertion**, because "mismatch" leaves an author guessing which of them to change.
- [X] T026 [US2] Write `tests/built/manifest.test.ts`: both manifests exist, carry every member `data-model.md` lists, are each wholly in their own language, and declare icons that exist. A missing manifest is named **by its locale**, never reported as a count.
- [X] T027 [US2] Write `tests/built/no-dead-ends.test.ts`, walking every `.html` in `out/` and asserting each carries at least one anchor to another page of this course. Exclude `out/404.html` and `out/_not-found.html` **by name**, exactly as `tests/built/accessibility.test.ts` does and for the same stated reason: they sit outside both root layouts, and an exclusion by name is visible where a pattern quietly grows.
- [X] T028 [US2] Run T027's walk for the first time over all 403 pages. **If a page has no outgoing link, FR-017 is unmet** — and what that page needs is an interface decision inside spec 014's territory, so **report it rather than inventing one**. The expectation is that every page passes; the expectation is not the finding.
- [X] T029 [US2] Run `npm run check` and `npm run check:built`. Commit phase 5 as one commit.

---

## Phase 6 · Measure it, break it, write it down

**Goal**: every figure is measured rather than assumed, every guarantee is shown to fail when
broken, and what no gate can establish is written where the next person will read it.

### The measurements

- [X] T030 Measure **both** budgets after the change and report the figures against **638 KB of 650** for the application's own code and **759 KB of 780** for the heaviest of 304 lesson steps. Say plainly if either moved and by how much. A manifest is bytes and icons are separate files, so neither is expected to move — reporting that the gate passed is not reporting the figures.
- [X] T031 Confirm the built page count is still **403** (SC-007), and report the stored-course size against spec 014's **35.5 MB**.

### The seventeen refusals

Each breaks the guarantee, confirms the failure arrives where `contracts/installable.md` promises,
restores **from a backup copy**, and **reports what it printed**.

- [X] T032 Refusal 1 (C1): give both manifests the same `id`. Must fail **naming both values and saying they must differ**. Absent this check, installing Spanish silently replaces English and nothing anywhere reports it.
- [X] T033 Refusal 2 (C1): remove `generateStaticParams` so only one manifest is emitted. Must fail **naming the locale whose manifest is missing**, never a count.
- [X] T034 Refusal 3 (C1): put the English name in the Spanish manifest. **The run must confirm `tests/built/built-pages.test.ts` stays GREEN while the new assertion goes red** — it refuses a value from the other catalogue appearing in a *page*, and a manifest is not a page. **If both fail, the new assertion has proven nothing.**
- [X] T035 Refusal 4 (C2): rasterise `icon-512.png` at 256 × 256. Must fail naming the file, the declared size and the size found, in one assertion.
- [X] T036 Refusal 5 (C2): name an icon in the manifest that no file provides. Must fail naming the missing path. **A browser fails this silently, which is why a gate must not.**
- [X] T037 Refusal 6 (C2): point `purpose: "maskable"` at the plain 512. Must fail the assertion that the two are different files.
- [X] T038 Refusal 7 (C3): add `public/icons/stray.png`. Must print `public/icons/stray.png ships from public/ but src/content/assets.ts declares no such asset.` **This is the guarantee FR-015 exists to protect** and the whole reason the pin is a list of exact names.
- [X] T039 Refusal 8 (C3): add a second `fetch(` to `public/sw.js`. Must fail the worker's count pin at two of one permitted, proving the new pin did not disturb spec 012's.
- [X] T040 Refusal 9 (C3): declare an icon as a course asset in `src/content/assets.ts`. Must fail `imagery:check`, because the ledger has no entry for it. **Confirms FR-014 is closed from both sides, not one.**
- [X] T041 Refusal 10 (C4): remove the back link from a lesson step page. Must fail the walk **naming the pages**. A step page carries no section navigation by spec 014's design, so it is the thinnest case and the one that must be named.
- [X] T042 Refusal 11 (C4): exclude `out/404.html` by pattern instead of by name. **This is expected NOT to fail, and the task says so in advance.** A refusal that passes is a finding about the check rather than the code; record that the by-name shape is still right and why.
- [X] T043 Refusal 12 (C5): add a push subscription or `Notification.requestPermission()` in `src/`. **If nothing fails, that is a finding about the checks rather than a pass** — say so and add the assertion, the way spec 014 did when a second `localStorage` reader and an undeclared key passed the entire gate of 1,689 tests.
- [X] T044 Refusal 13 (C5): add a **real** `transition` declaration to `src/app/global.css`. Must fail the motion count **with comments stripped**. A comment proves nothing: spec 012 recorded that the words in one counted as motion and that every counting check here now strips comments first.
- [X] T045 Refusal 14 (C5): confirm `git diff --stat main -- package.json package-lock.json` is **EMPTY**, checked with a diff rather than reviewed as unchanged. Note that `icon:build` is a script in `package.json`, so this diff is **not** empty for that file — report the real result and say which line it is.
- [X] T046 Refusal 15 (C5): write a key to `localStorage` from this specification's code. Must fail `storage-single-reader` naming **the file** and `storage-keys-known` naming **the key**. These are spec 014's two new checks and this is the first specification since to lean on them.
- [X] T047 Refusal 16 (C6): remove the Spanish half of `app.shortName`. Must fail the **type gate**, at compile time.
- [X] T048 Refusal 17 (C6): restore the hardcoded English title in the localised layout. Must fail the built assertion. **Record what this exposes**: `scripts/check-no-hardcoded-text.mjs` does **not** catch it, because it examines visible text in markup — and that is exactly how this defect survived fourteen specifications on 403 pages.

### The checks that must not have moved

- [X] T049 Confirm an **empty `git diff --stat`** for each of: `tests/unit/player-surface.test.ts` (no component added — **the expected outcome, not luck**, because spec 011 recorded that widening its filter would weaken the one check that makes adding a component visible), `tests/built/built-pages.test.ts`, `tests/built/accessibility.test.ts`, `tests/built/offline.test.ts` (`public/sw.js` untouched), `tests/built/precaution-order.test.ts`, `tests/built/site-navigation.test.ts`, `tests/unit/progress-store.test.ts`, `tests/unit/checkpoint-answers.test.ts`, `tests/unit/gallery-store.test.ts`, `tests/unit/storage-single-reader.test.ts`, `tests/unit/storage-keys-known.test.ts`, `tests/unit/momentum-figures.test.ts`, `tests/unit/optional-fields-documented.test.ts` (**the ninth consecutive specification** adding no optional field) and `tests/integration/real-content.test.ts`.
- [X] T050 **The plan predicts no existing test changes.** If one did, that is a finding: report it with its reason in `plan.md`'s deviations table. **Never absorb it.**

### The records

- [X] T051 Add an "Installable application" section to `CLAUDE.md`, in the style of the existing ones: the facts that are easy to get wrong, each with what would go wrong.
- [X] T052 Record every deviation in `plan.md`'s deviations table and close its fifteen-row honest table, adding any row found by running a check rather than by reasoning.
- [X] T053 Add this specification's by-hand work to `docs/PENDING-REVIEW.md`, alongside spec 013's twelve and spec 014's twelve, which are both still open.
- [X] T054 Run `npm run check` and `npm run check:built`. Commit phase 6 as one commit.

---

## Phase 7 · What only a person with a phone can do

**This is most of the feature**, and it is the maintainer's. No gate in this project installs
anything: there is no manifest parser, no install flow, no home screen, no Cache Storage and no
layout engine in the test environment. Each task records **what it actually showed**.

Publish first with `npm run deploy` — an installed application cannot be judged on `localhost`.

- [ ] T055 **By hand · Android**: open the published address in Chrome and confirm an install offer actually appears. Record where it appeared and the exact name shown. **Every gate in this specification can be green while this does not happen.**
- [ ] T056 **By hand · iPhone**: Share → Add to Home Screen. Record the name Safari pre-filled, whether it came from `short_name` or the page title, and whether the icon is the one shipped or a screenshot. iOS reads a different subset and has changed it between versions.
- [ ] T057 **Judgement**: put the icon on a **crowded** home screen and inside the device's own crop, circle and rounded square. Do the blossom and the cutter both still read? **This is what FR-012a exists for.** If they do not, **the decision goes back to the maintainer and a muddle is not shipped.**
- [ ] T058 **Judgement**: record the label under the icon **exactly as it appears**, on both platforms, in both languages, including where it truncates. If Spanish truncates mid-word it is **rewritten before the pull request**, not noted for later.
- [ ] T059 **By hand**: work a lesson step from the installed icon, with something on your fingers. Record how you got back to the lesson and to the course home, and how long it took to work out. `no-dead-ends` proves an anchor exists and **never that it is the one you wanted**.
- [ ] T060 **By hand**: walk all nine routes installed, in both languages. Check in particular that **the language switcher stays inside the installed application** — `scope` is `/` precisely so it does, and if it opens a browser window that is the failure the wide scope was chosen to prevent.
- [ ] T061 **By hand**: install both languages on one phone. Record whether two icons appear, whether they are distinguishable, or whether the second replaced the first. **Record it even if it is fine**, because nobody has seen this before.
- [ ] T062 **Judgement**: open `/`, which offers no install. Does that read as a plan or as a missing button? FR-007a makes it correct; correct and confusing are not exclusive.
- [ ] T063 **By hand**: use the course online, then **aeroplane mode — not the browser's offline toggle**, which spec 012 recorded is not the same thing — and launch from the icon.
- [ ] T064 **By hand**: on a phone that has never opened the course, install and launch offline. **This is supposed to fail.** Record exactly what the learner sees, and **confirm nothing in the course has claimed otherwise** — read spec 012's offline notice and check it promises nothing this does not do.
- [ ] T065 **Judgement**: read `app.title`, `app.name`, `app.shortName` and `app.description` in both languages. Do the halves mean the same thing? No gate can see a mistranslation, and a name is what a learner sees most often.
- [ ] T066 **Decision**: open the course at 1,600 pixels and install it on a desktop browser if it offers. Does a standalone window at that width hold up? Spec 014 left the same question open for its bottom-fixed navigation. **Say so rather than letting it ship unexamined.**

---

## Dependencies

```text
Phase 1 (declarations)
  └─> Phase 2 (icons + pin, same commit)
        └─> Phase 3 (manifests, which name the icons)
              └─> Phase 4 (layouts, which link the manifests)
                    └─> Phase 5 (the checks)
                          └─> Phase 6 (measure, break, record)
                                └─> Phase 7 (a person with a phone)
```

**Two orderings are forced, not preferred.** The pin lands with the icons it pins, or there is a
commit where `public/` held something no check would refuse. The icons exist before the manifests
that name them, because a manifest pointing at a missing icon is something browsers fail silently
on.

**Parallel within a phase**: T004 and T005 (different catalogue files). Everything else in each
phase touches a file another task in that phase touches, or depends on it.

## Story coverage

| Story | Phases | Independently testable by |
| --- | --- | --- |
| **US1** · Install the course on a phone (P1) | 2, 3, 4 | Deploying and installing from a phone browser (T055, T056) |
| **US2** · Move around with no browser chrome (P2) | 5 | `no-dead-ends` over 403 pages, then T059 by hand |
| **US3** · Open it with no connection (P3) | — | T063 and T064. **No phase builds anything for it**: spec 012's worker already does the work and FR-022a deliberately adds no rule |

**MVP**: phases 1 to 4. At that point the course is installable and named correctly in both
languages; phases 5 and 6 are what make it checkable, and phase 7 is what makes it true.

**US3 has no implementation tasks and that is the honest position**, not an oversight: the only
decision it required was to leave the first offline launch failing, which is a requirement
(FR-022a) rather than code.
