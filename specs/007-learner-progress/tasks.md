# Tasks: Learner progress

**Branch**: `007-learner-progress` · **Spec**: [spec.md](spec.md) · **Plan**: [plan.md](plan.md)

Seven phases, each leaving both gates green. The guard comes before the thing it guards: phase 2
builds the store and its promise that nothing is thrown away, and nothing that depends on progress
exists until it holds.

**No new dependency.** If a task appears to need one, stop and say so rather than adding it.

---

## Phase 1 · Setup

**Goal**: baselines recorded, and the absence check standing before any of this spec's code does.

- [X] T001 Record the baselines by timing `npm run check` and `npm run check:built` on this branch
      before any change, and confirm they match plan.md's 13,111 ms and 6,361 ms within reason; note
      any drift in plan.md rather than silently adopting a new number
- [X] T002 Write `scripts/check-no-exfiltration.mjs` per research D8, which is how FR-027 is
      established: assert `dependencies` in
      `package.json` is exactly `next`, `react`, `react-dom`; assert no file under `src/` mentions
      `fetch(`, `XMLHttpRequest`, `sendBeacon` or an absolute `http://` or `https://` URL; and assert
      the progress key name does not appear inside anything URL-shaped in `out/`
- [X] T003 Make the script print every surface it examined, and print `src/ NOT SCANNED` or
      `out/ NOT SCANNED` rather than passing quietly when one is absent — spec 005's lesson, learned
      when `out/` was missing and a green check meant nothing (FR-028)
- [X] T004 Wire `node scripts/check-no-exfiltration.mjs` into `lint` in `package.json`. Unlike spec
      006's claims check it can join on day one, because `src/` and `package.json` already exist, and
      it then guards every phase after this one
- [X] T005 Prove failure 1: add `fetch('https://example.com')` to a file under `src/`, run the check,
      record what it printed including the file it named, and remove it
- [X] T006 Prove failure 2: add a dependency to `package.json`, run the check, record the refusal, and
      remove it
- [X] T007 Prove failure 3: add a bare absolute URL under `src/`, run the check, record it, remove it
- [X] T008 Delete `out/`, run the check, and confirm it prints `out/ NOT SCANNED` and still decides
      correctly on the other two surfaces rather than passing on nothing

**Checkpoint**: `npm run check` green with the new check in it. No behaviour has changed.

---

## Phase 2 · US2 — Nobody's work is thrown away (P1)

**Goal**: the store, and the guarantee the whole spec rests on. No component yet, so the shared
surface does not change and `player-surface.test.ts` stays green.

**Independently testable**: every behaviour in contracts/progress-store.md C2 can be driven over a
fake storage with no page rendered.

### The shape

- [X] T009 Change `LessonProgress` in `src/engine/position.ts` to `{ completed: readonly number[];
      lastVisited: number; finished: boolean }`, sorted ascending and unique, per data-model.md.
      A sorted array and not a `Set`, because this value is serialised and read back and a `Set` is
      not JSON (FR-001)
- [X] T010 Run `npx tsc --noEmit` and record every call site the new shape breaks. The breakage is the
      point: a field that disappeared should not be assignable from anywhere

### The reader

- [X] T011 [US2] Add to `src/ui/lesson-progress.ts` a reader for `crafts-course.progress.v2` that
      distinguishes "no key" from "a key I do not own" **without parsing the latter**, per research
      D1: it looks only at its own key name and never opens another (FR-005, contract C1)
- [X] T012 [US2] Validate per lesson against data-model.md's table: `completed` every entry an integer
      ≥ 1, `lastVisited` an integer ≥ 1, `finished` a boolean. A malformed lesson costs that lesson
      only; every other lesson in the record survives
- [X] T013 [US2] Make a record that does not parse cost nothing: read as no progress and **leave the
      key exactly as it is** (FR-008)
- [X] T014 [US2] Write `tests/unit/progress-store.test.ts` covering C2 behaviour 1 — no key at all
      reads as no progress and writes nothing until asked
- [X] T015 [US2] **The test this spec exists for.** C2 behaviour 2: a `v2` key that does not parse
      reads as no progress **and its bytes are unchanged afterwards**. Assert on the raw stored
      string, read before and read again after, because a store that returns `undefined` while having
      quietly rewritten the key would pass any weaker test. Then break it by making the reader write
      a fresh record on a parse failure, watch this test fail where no other does, and restore
- [X] T016 [US2] C2 behaviour 3: a record with one malformed lesson keeps every other lesson

### Writing

- [X] T017 [US2] Implement read-merge-write per contract C3: `completed` merges by **union**,
      `lastVisited` takes the value being written, `finished` merges by **or**
- [X] T018 [US2] Export no function that replaces a record. C3 makes this structural rather than a
      matter of calling the store correctly, so there must be nothing to call wrongly
- [X] T019 [US2] C2 behaviour 6: a completion written while another record is stored re-reads and
      merges, losing nothing already stored
- [X] T020 [US2] Prove the union is load-bearing: change the write to replace instead of merge, watch
      T019 fail with the other tab's completions gone, and restore. A merge that is merely present
      and never exercised is not a guarantee

### Migration

- [X] T021 [US2] Implement the migration of research D2: on the first read where no `v2` key exists,
      find every key matching `crafts-course.progress.<suffix>` whose suffix is **not** `v<digits>`,
      and map each by D2's table — `position` to `lastVisited`, `[1 … position−1]` to `completed`,
      `reachedEnd` to `finished` (FR-009)
- [X] T022 [US2] Leave the legacy keys in place after migrating (FR-012), and comment why: deleting
      them after a successful migration would mean a learner whose `v2` write failed between the read
      and the delete had lost everything
- [X] T023 [US2] C2 behaviour 4: legacy keys and no `v2` produce a migrated `v2` record, and the
      legacy keys are still there afterwards
- [X] T024 [US2] C2 behaviour 5: legacy keys **and** a `v2` key leave the legacy keys ignored.
      Migration must not run twice and must never overwrite a real record with a reconstructed one
- [X] T025 [US2] Assert the understatement is exactly what D2 predicts: `{"position":4,
      "reachedEnd":false}` yields `completed: [1, 2, 3]` and `lastVisited: 4`, three and not four,
      because step 4 is where the learner was and not something they finished (FR-010)
- [X] T026 [US2] Assert `reachedEnd: true` yields `finished: true`, and comment that this is not an
      invention: reaching the end *was* spec 004's definition of done, since `openingView` sent such
      a learner to the materials page

### The other tab

- [X] T027 [US2] Subscribe to the browser's `storage` event so another tab's write causes a re-read
      (FR-011)
- [X] T028 [US2] C2 behaviour 7: dispatching a `storage` event causes a re-read. Note in the test
      file that jsdom has no second browsing context, so this drives two store instances over one
      fake storage and dispatches the event by hand — it proves the merge and the subscription, not
      the browser (plan.md's table; quickstart §4)

### Failure

- [X] T029 [US2] Per contract C4, a store that cannot write returns normally rather than throwing,
      and records that it failed through a flag the step page can read. The store learns nothing
      about rendering
- [X] T030 [US2] Test that a write against a storage that throws leaves every caller working

### What is not stored

- [X] T031 [US2] **The privacy decision needs a test or it is only a sentence.** Assert that a stored
      record contains no field holding a time: no timestamp, no date, no "when". FR-006 is the
      spec's one privacy decision — completed steps are a set, sets merge by union, and a clock would
      turn this into a record of when somebody was awake. Nothing else in this task list would notice
      a time being added, so this is the only thing standing between that decision and a future
      convenience
- [X] T032 [US2] Assert the record keys on the identifiers the content already uses — the lesson
      identifier and the step position — and on nothing invented for storage, so that a later
      synchronisation has something stable to merge on (FR-007)

### Gate

- [X] T033 [US2] Run `npm run check`. `player-surface.test.ts` must still pass untouched, because this
      phase adds no component; if it fails, something was added that should not have been
- [X] T034 [US2] Run `npm run check:built`

**Checkpoint**: the record is safe. Nothing reads it yet.

---

## Phase 3 · US1 — A learner comes back a week later (P1)

**Goal**: resume, end to end, and a lesson that is finished because the learner said so.

**Independently testable**: open a lesson, move through steps, return, and be offered the step you
left.

- [X] T035 [US1] Make `openingView` consult `finished` where it consulted `reachedEnd`, keeping its
      signature and its promise: materials when there is nothing to resume or the lesson is finished,
      otherwise the step, clamped into range (FR-004, FR-016)
- [X] T036 [US1] **Must not break.** Confirm spec 004's promise still holds after T035: the materials
      page *offers* and never redirects. If this fails, FR-013 of spec 004 has been undone and the
      cause is in `openingView`, not in the test
- [X] T037 [US1] Implement D5a in `src/ui/StepVisit.tsx` or its successor: the step the learner is on
      joins `completed` when they activate the control that leaves it — the next-step control, or on
      the last step the finish control. Never on arrival, never on a timer, never on scroll (FR-002)
- [X] T038 [US1] Test that arriving at a step completes nothing, and that activating the control that
      leaves it completes exactly that step
- [X] T039 [US1] Test the edge D5a names: jumping straight to step 5 by its address and moving on
      completes step 5 and leaves 1 to 4 untouched, which is true rather than convenient
- [X] T040 [US1] Add `src/ui/FinishLesson.tsx`: the control reading "I have finished this lesson",
      sitting in the navigation block where the next-step control would be — **not** inside spec
      004's ordered content blocks, which are what the step is (research D5, FR-003)
- [X] T041 [US1] Make pressing it twice a no-op, and make it show its finished state on return rather
      than disappearing: removing it would make "did that register?" look exactly like a failure
- [X] T042 [US1] Add the message keys this phase needs to `src/core/i18n/keys.ts` and both catalogues:
      `progress.finishLesson`, `progress.lessonFinished` (FR-017)
- [X] T043 [US1] Prove a blank half fails: empty the `es` half of one new key, watch the catalogue
      completeness test fail naming the key and the locale, and restore
- [X] T044 [US1] Wire the resume offer and the finish control from the composition root at
      `src/app/(localised)/[locale]/lesson/[lessonId]/`
- [X] T045 [US1] Test resume returning the learner to the step they were last on even when it is
      behind the furthest they reached — spec.md's user story 1, scenario 2
- [X] T046 [US1] Run `npm run check`
- [X] T047 [US1] Run `npm run check:built`

**Checkpoint**: a learner can leave and come back. The goal of the spec is met; everything after this
makes it visible and reversible.

---

## Phase 4 · US3 — A learner can see how far they have come (P2)

**Goal**: the indicators, per lesson, per unit and for the course.

- [X] T048 [US3] Add `lessonSummary(progress, totalSteps)` to the engine returning `{ done, total,
      finished, started }`. `started` is a field and not something a caller derives from `done > 0`,
      because FR-015 draws a line between *nothing yet* and *none done so far* and two callers would
      eventually draw it differently
- [X] T049 [US3] Add `summariseLessons(lessons, record)` to the engine, taking the list of
      `{ id, totalSteps }` the **caller** supplies. One function, called once per unit and once with
      every lesson in the course: FR-013 wants both figures and two functions could disagree
- [X] T050 [US3] Test that the engine never enumerates lessons itself. It cannot import `src/content`
      — rule R2 — and a function that knew which lessons exist would know about one particular course
- [X] T051 [US3] Add `src/ui/ProgressSummary.tsx`, one component used in three places, differing only
      in its numbers and its noun
- [X] T052 [US3] Make an empty summary read as *not started* rather than as zero of something, and
      test that nothing in it suggests the learner is behind, late or failing (FR-015)
- [X] T053 [US3] Add the message keys: `progress.notStarted`, `progress.stepsDone.one` and `.other`,
      `progress.lessonsDone.one` and `.other`, in both locales, following the plural pattern
      `course.lessonCount` already sets
- [X] T054 [US3] Keep each count **one sentence with parameters**. "3", "of" and "8 steps" are three
      pieces in English and do not divide the same way in Spanish, where the plural agreement reaches
      the noun (research D9, FR-017)
- [X] T055 [US3] Prove the rule bites: assemble one count from two translated strings separated by a
      literal, watch `scripts/check-no-hardcoded-text.mjs` refuse it, and restore. Spec 006 met this
      for real when three warning sentences separated by spaces were refused
- [X] T056 [US3] Wire `summariseLessons` from `src/app/(localised)/[locale]/page.tsx`, once per unit
      and once for the whole course, supplying the lesson identifiers and step counts from
      `src/content` — the only layer that may read it (FR-013)
- [X] T057 [US3] Wire `lessonSummary` on the materials page (FR-014)
- [X] T058 [US3] Test the course page with two of six lessons finished, and with nothing started
- [X] T059 [US3] Run `npm run check`
- [X] T060 [US3] Run `npm run check:built`

**Checkpoint**: progress is visible. It cannot yet be cleared.

---

## Phase 5 · US4 — A learner can clear what is stored (P2)

**Goal**: the reset, at two granularities, with a second deliberate action and no urgency.

- [ ] T061 [US4] Implement clearing one lesson: remove that lesson's entry from the `v2` record and
      that lesson's legacy key, and touch nothing else (FR-018, FR-023)
- [ ] T062 [US4] Implement clearing everything: remove the `v2` key and **every** legacy key
      (FR-019). Per research D2 this is not a contradiction of FR-012 but an instance of it — the
      learner asked
- [ ] T063 [US4] **Must not break.** After both resets, read `crafts-course.locale` back from storage
      and assert it is still there. Read it, do not assume it (FR-022)
- [ ] T064 [US4] Prove the legacy removal is load-bearing: take the legacy keys out of the reset,
      clear everything, read again, and watch the migration resurrect exactly what the learner
      destroyed — the failure D2 predicts. Restore, so the reason they are cleared is demonstrated
      rather than asserted
- [ ] T065 [US4] C2 behaviours 8 and 9 as tests: one lesson cleared leaves the rest and the locale;
      everything cleared leaves the locale
- [ ] T066 [US4] Add `src/ui/ClearProgress.tsx`, one component for both scopes, differing in what it
      clears and what it says
- [ ] T067 [US4] Make the confirmation a second explicit action in the page rather than a dialog,
      revealing a plain sentence and a confirm control beside it (research D6, FR-020)
- [ ] T068 [US4] Use no countdown, no deadline and nothing suggesting that waiting costs the learner
      anything (FR-021, constitution principle VI). The sentence states a fact about the action and
      does not try to make the learner feel anything about it
- [ ] T069 [US4] Add the message keys: `progress.clearLesson`, `progress.clearAll`,
      `progress.cannotBeUndone`, `progress.confirmClear`, `progress.keepIt`, in both locales
- [ ] T070 [US4] Test that nothing is deleted before the second action — spec.md user story 4,
      scenario 3
- [ ] T071 [US4] Run `npm run check`
- [ ] T072 [US4] Run `npm run check:built`

**Checkpoint**: a learner can undo everything this spec stores.

---

## Phase 6 · US5 — Storage that will not work says so (P3)

**Goal**: told once, plainly, and everything still usable.

- [ ] T073 [US5] Implement the once-per-load flag of research D7: a module-level flag in the browser,
      set the first time a write fails and checked afterwards. **Not** `sessionStorage` — the
      conditions that stop `localStorage` working generally stop that too, and remembering "I said
      this" in the thing that is broken is not a plan
- [ ] T074 [US5] Show the message at the top of the step page, which is the only place a write is
      attempted, phrased as a fact about the browser rather than an error the learner caused
- [ ] T075 [US5] Add `storage.cannotSave` to both catalogues as one whole sentence (FR-017)
- [ ] T076 [US5] Test: told once, and not told again on four more steps (FR-024, FR-025)
- [ ] T077 [US5] Test that every lesson and every step still works when nothing can be saved (FR-026)
- [ ] T078 [US5] Record in quickstart.md the honest limit D7 names: "once" means once per load of the
      application, and a hard reload shows the message again. A reader who expected "once, ever"
      would be wrong and would have no way to find out
- [ ] T079 [US5] Run `npm run check` and `npm run check:built`

---

## Phase 7 · Polish

- [ ] T080 **The one check that must fail, exactly once, on purpose.** `tests/unit/player-surface.test.ts`
      asserts the exact list of components `src/ui` exports and has been failing since phase 3 added
      the first of three. Update its list to name `ProgressSummary`, `ClearProgress` and
      `FinishLesson`, in one task so the diff shows all three together. **Loosening the test instead
      of updating its list would destroy the only thing it does**, which is to make somebody look when
      the shared surface grows (FR-030)
- [ ] T081 Confirm the three components are the only additions to `src/ui`'s exported surface, and
      that each earns its place by holding state the server cannot have — what this device remembers
- [ ] T082 Run `npm run lint` and confirm dependency-cruiser reports no violation: the engine still
      imports no content, `src/ui` still imports no content, and nothing imports `tools`
- [ ] T083 Time `npm run check` and `npm run check:built` against the baselines of 13,111 ms and
      6,361 ms and record both in plan.md
- [ ] T084 Confirm `package.json`'s dependency list is unchanged (FR-029, SC-009)
- [ ] T085 Run quickstart §2 by hand in a real browser: store unparseable bytes under the `v2` key,
      reload, and read the key back. Record that it is unchanged
- [ ] T086 Run quickstart §4 by hand with two real tabs on one lesson, completing a different step in
      each, and record what both show after a reload
- [ ] T087 Run quickstart §6 by hand in a window with storage blocked, and record that the message
      appeared once, that a reload showed it again, and that every step still worked
- [ ] T088 Read the reset's wording in both languages and judge whether it reads as a plain fact
      rather than as a warning. No gate can do this; record the judgement
- [ ] T089 Read "Not started" in both languages and judge whether it reads as failure. Record it
- [ ] T090 Update `CLAUDE.md` with what a future agent would otherwise get wrong about this spec: the
      version lives in the key's name, an unreadable record is left alone, the reset removes legacy
      keys *because* they are otherwise migrated back, and `summariseLessons` is one function
- [ ] T091 Write the pull request so it leads with research D1 and the migration table of D2, because
      those are the two decisions that are expensive to reverse once a learner's device holds a `v2`
      record (plan.md's recommended review order)
- [ ] T092 Confirm every requirement FR-001 to FR-030 is met or is one of the six in plan.md's table
      that no gate can establish, and that no requirement is quietly in neither list

---

## Dependencies

| Phase | Needs |
| --- | --- |
| 1 | nothing |
| 2 | phase 1's check guarding it |
| 3 | phase 2's store |
| 4 | phase 3's shape |
| 5 | phase 4, only so a reset has something visible to clear |
| 6 | phase 3's step page |
| 7 | all of them |

Phases 4, 5 and 6 touch different files and could run in parallel after phase 3; they are listed in
order because the surface test stays red until phase 7 and a smaller red window is easier to read.

## Task counts

| | |
| --- | --- |
| Total | 92 |
| US1 · resume | 13 |
| US2 · nothing thrown away | 26 |
| US3 · indicators | 13 |
| US4 · reset | 12 |
| US5 · storage message | 7 |
| Setup and polish | 21 |

**MVP**: phases 1 to 3. A learner can leave and come back, and nothing already stored is lost.
