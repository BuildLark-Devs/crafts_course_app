---
description: "Task list for 001, Application scaffold and continuous integration"
---

# Tasks: Application Scaffold and Continuous Integration

**Input**: Design documents from `/specs/001-app-scaffold-ci/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Included, and not optional here. Constitution principle IV requires every spec to ship
tests that pass, and SC-005 requires proving that each gate can actually fail.

**Imagery budget**: zero images, $0.00. Nothing in this feature requires generation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel, different files and no dependency on an unfinished task
- **[Story]**: the user story the task serves

## Path Conventions

Single project. Source under `src/`, tests under `tests/`, both at the repository root, as
decided in [plan.md](./plan.md).

---

## Phase 1: Setup

**Purpose**: create the project and settle its riskiest assumption before anything is built on it.

- [X] T001 Initialise the Node project at the repository root: create `package.json` with
      `"name": "crafts-course-app"`, `"private": true`, `"type": "module"`, and
      `"engines": { "node": ">=22.22.2" }`. The floor is 22.22.2 because jsdom 31 requires
      `^22.22.2`, not because of Next.js, whose floor is lower (research D3, D7).
- [X] T002 Create `.npmrc` at the repository root containing `engine-strict=true`, so an
      unsupported Node version fails `npm install` with an explicit message naming the required
      range (FR-003).
- [X] T003 [P] Create `.nvmrc` at the repository root containing `22.22.2`.
- [X] T004 Install the exact versions recorded in research.md, saving them pinned, not with a
      caret: `next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1` as dependencies; `typescript@7.1.2`,
      `@types/node`, `@types/react`, `@types/react-dom` as dev dependencies.
- [X] T005 **Risk spike, do this before building anything on it.** Create a minimal
      `tsconfig.json` with `"strict": true` and run `npx tsc --noEmit` against a one-file
      TypeScript sample plus a trivial `.tsx` component. Confirm TypeScript 7.1.2 works with
      Next.js 16.5.3's types. If it does not, fall back to `typescript@6.0.3`, and failing that to
      `typescript@5.9.3`, then record which version was adopted and why in research.md under D5.
      Every later task uses the version this task settles.

**Checkpoint**: the project installs on a supported Node version and the TypeScript line is
decided on evidence rather than assumption.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: the structure and configuration every user story needs.

**⚠️ CRITICAL**: no user story work begins until this phase is complete.

- [X] T006 Write the full `tsconfig.json`: `"strict": true`, `"noUncheckedIndexedAccess": true`,
      `"noEmit": true`, JSX for React 19, and path aliases `@/core/*`, `@/engine/*`, `@/ui/*`,
      `@/content/*` mapping into `src/`. Include `src` and `tests`.
- [X] T007 Create the five source directories with a `.gitkeep` or an index file in each:
      `src/app/`, `src/ui/`, `src/engine/`, `src/core/`, `src/content/`. `src/app` is the
      composition root and the only layer permitted to import `src/content` (data-model.md).
- [X] T008 [P] Create `tests/unit/` and `tests/integration/`. Tests live outside `src` so that no
      test helper can be imported by production code (rule R5).
- [X] T009 Create `next.config.ts` with `output: 'export'` and `images: { unoptimized: true }`.
      Leave `cacheComponents` and `partialPrefetching` off: both are unsupported under static
      export (research D1). Add a comment pointing at the plan's Complexity Tracking entry that
      owns the unoptimised-images debt.
- [X] T010 Install `vitest@5.1.2`, `jsdom@31.3.0`, `@testing-library/react@16.3.3`,
      `@testing-library/jest-dom`, `@vitejs/plugin-react` and `vite` as dev dependencies, pinned.
- [X] T011 Create `vitest.config.ts`: jsdom environment, the React plugin, test discovery limited
      to `tests/**`, and the same path aliases as `tsconfig.json` so imports resolve identically
      in both.
- [X] T012 [P] Create `tests/setup.ts` registering `@testing-library/jest-dom` matchers, and
      reference it from `vitest.config.ts`.

**Checkpoint**: the layout exists, types are strict, and a test can be written and run.

---

## Phase 3: User Story 1 - Run the project from a clean clone (Priority: P1) 🎯 MVP

**Goal**: a contributor clones, installs, starts the project and sees it running, using only the
written document.

**Independent Test**: on a machine that has never seen the repository, follow
`docs/DEVELOPMENT.md` end to end and reach a page in the browser in under 15 minutes, asking no
questions (SC-001, SC-002).

### Tests for User Story 1

- [X] T013 [P] [US1] Write `tests/integration/placeholder-page.test.tsx`: render the root page
      and assert it reports that the project is running. Confirm it FAILS before T014 and T015
      exist.

### Implementation for User Story 1

- [X] T014 [US1] Create `src/app/layout.tsx`: the root layout with `<html lang="en">`, required
      metadata, and no styling framework. `lang` is `en` because the interface is not yet
      localised; spec 003 makes it dynamic.
- [X] T015 [US1] Create `src/app/page.tsx`: the placeholder page. It states that the project is
      running and names the spec that replaces it, spec 004. One heading and one paragraph; no
      course content, no imagery, no marketing copy. This is the untranslated text recorded as a
      justified deviation in plan.md.
- [X] T016 [US1] Add `"dev": "next dev"` and `"build": "next build"` to the scripts in
      `package.json`, per [contracts/scripts.md](./contracts/scripts.md).
- [X] T017 [US1] Write `docs/DEVELOPMENT.md`: prerequisites including Node 22.22.2 and the
      Firebase CLI, installation, running locally, the four gates with the exact command for
      each, the layer rules and why they exist, and publishing. Every step a first-time
      contributor needs MUST be here; a step that lives only in someone's head fails SC-002.
- [X] T018 [US1] Verify FR-003 by hand: switch to a Node older than 22.22.2, run `npm install`,
      and confirm the failure names the required range instead of failing somewhere unrelated.
      Record the observed message in `docs/DEVELOPMENT.md` troubleshooting.

**Checkpoint**: a clean clone runs. This is the MVP: with only this phase, the project is usable.

---

## Phase 4: User Story 2 - Check the work before asking for review (Priority: P2)

**Goal**: four gates a contributor can run locally, each able to fail and name the file.

**Independent Test**: break each gate in turn as described in
[quickstart.md](./quickstart.md) section 3 and confirm each fails with a useful message, then
reverts clean.

### Implementation for User Story 2

- [ ] T019 [US2] Install `@biomejs/biome@2.6.12` pinned as a dev dependency and create
      `biome.json`: recommended rules on, the `a11y` rule group enabled because the project is
      committed to WCAG 2.1 AA, formatter configured, and `out/`, `.next/` and `node_modules/`
      ignored. Biome replaces an ESLint and Prettier stack of ten or more packages, and Next.js 16
      removed `next lint`, so nothing built in conflicts (research D2).
- [ ] T020 [US2] Install `dependency-cruiser@18.9.1` pinned as a dev dependency and create
      `.dependency-cruiser.cjs` encoding rules R1 to R5 from [data-model.md](./data-model.md),
      one `forbidden` rule per boundary. Each rule MUST carry a `comment` explaining the
      architecture in words, because that comment is what a contributor reads when the gate
      fails.
- [ ] T021 [US2] Add the gate scripts to `package.json` exactly as named in
      [contracts/scripts.md](./contracts/scripts.md): `lint` runs Biome lint **and**
      `depcruise src`; `format` checks without writing; `format:fix` writes; `typecheck` runs
      `tsc --noEmit`; `test` runs `vitest run`; `check` runs lint, format, typecheck and test in
      that order. Renaming any of these breaks the contract and the documentation that cites it.
- [ ] T022 [US2] Add `"preview"` to `package.json` scripts, serving the built `out/` locally so
      the published artefact can be inspected before publishing.
- [ ] T023 [US2] Run `npm run format:fix` once across the repository and commit the result
      separately, so that formatting noise never lands inside a feature diff.

### Proving the gates can fail (SC-005)

Each task below introduces a deliberate defect, confirms the gate fails and names the file, then
reverts. None of these changes is committed.

- [ ] T024 [P] [US2] Prove the type gate: add `const x: number = 'text'` to a file under `src/`,
      run `npm run typecheck`, confirm failure naming file and line, revert.
- [ ] T025 [P] [US2] Prove the format gate: hand-mangle the indentation of one file, run
      `npm run format`, confirm failure, restore with `npm run format:fix`.
- [ ] T026 [P] [US2] Prove the test gate: make one assertion false, run `npm run test`, confirm
      failure naming the test, revert.
- [ ] T027 [US2] Prove the layer gate with an alias import: import from `@/content/...` inside a
      file under `src/engine/`, run `npm run lint`, confirm it fails quoting the rule comment,
      revert.
- [ ] T028 [US2] Prove the layer gate with a relative import: import `../../content/...` from
      `src/engine/`, run `npm run lint`, confirm it fails too. This is the case a string-matching
      lint rule would miss and the reason dependency-cruiser was chosen (research D4,
      contracts/layers.md).
- [ ] T029 [US2] Write `tests/unit/layer-rules.test.ts`: assert that the dependency-cruiser
      configuration declares a rule for each of R1 to R5, so the gate cannot be silently emptied
      later.

**Checkpoint**: all four gates run locally, each proven able to block.

---

## Phase 5: User Story 3 - See the gates on every pull request (Priority: P3)

**Goal**: the gates run automatically on every pull request and their result is visible there.

**Independent Test**: open a pull request from a branch with one failing test, confirm the
failure is reported within 5 minutes and identifiable without leaving the page, push a fix,
confirm it turns green (SC-004).

### Implementation for User Story 3

- [ ] T030 [US3] Create `.github/workflows/ci.yml`: triggered on `pull_request` targeting `main`
      and on pushes to `main`; a single job on `ubuntu-latest`; checkout; `actions/setup-node`
      pinned to Node 22.22.2 with npm caching; `npm ci`; then `lint`, `format`, `typecheck` and
      `test` as separate named steps so the failing gate is identifiable at a glance (FR-012).
- [ ] T031 [US3] Confirm the workflow holds no credential and performs no deployment. CI runs the
      four gates and nothing else (contracts/scripts.md, guarantee C5).
- [ ] T032 [US3] Ensure the workflow has no path filters, so a documentation-only pull request
      still runs the gates and no change can bypass them (FR-011).
- [ ] T033 [US3] Verify end to end: push a commit with a deliberately failing test, open the pull
      request, confirm the failure appears within 5 minutes, then push the fix and confirm the
      checks turn green. Record the observed timing against SC-004.

**Checkpoint**: the constitution's review gate is enforced by machine, not by goodwill.

---

## Phase 6: User Story 4 - Publish the current state (Priority: P4)

**Goal**: the maintainer publishes from their own machine and opens the result on a phone.

**Independent Test**: publish, then open the address on a phone browser (SC-006).

### Implementation for User Story 4

- [ ] T034 [US4] Install `firebase-tools@16.0.1` pinned as a dev dependency, so publishing and
      previewing use one pinned version from a clean clone instead of whatever global CLI a
      machine happens to have. The maintainer's global CLI is 15.29.0 and out of date. The
      accepted cost is a large dev dependency; the alternative, a documented global install, was
      rejected because it drifts silently.
- [ ] T035 [US4] Create `firebase.json`: hosting `public` set to `out`, `cleanUrls` enabled,
      and `ignore` covering `firebase.json`, dotfiles and `node_modules`.
- [ ] T036 [US4] Create `.firebaserc` with the Firebase project id supplied by the maintainer.
      This is an identifier, not a credential (plan.md, Constitution Check, principle V).
- [ ] T037 [US4] Add `"deploy"` to `package.json` scripts: build, then
      `firebase deploy --only hosting`. It MUST rely on the maintainer's existing local
      `firebase login` and MUST NOT read a credential from the repository or the environment
      (FR-018).
- [ ] T038 [US4] Publish once, open the resulting address on a phone, change the placeholder
      text, publish again and confirm the new version is served.

**Checkpoint**: the project is publishable, with no credential stored anywhere.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T039 [P] Write `CLAUDE.md` at the repository root: the stack and pinned versions, the layer
      rules, the four gates, the one-spec-one-pull-request rule, the secrets rule, and the image
      budget rule. It MUST state that the constitution governs where the two disagree and that
      `CLAUDE.md` is corrected, not the constitution (FR-015).
- [ ] T040 [P] Update `README.md`: replace the "no application code yet" status with the real
      setup pointer, and link `docs/DEVELOPMENT.md`.
- [ ] T041 Write the dependency justification: for every package added by this feature, one line
      saying why it is there, in `docs/DEVELOPMENT.md`. Required by FR-016 and by the
      constitution's rule that dependencies be justified.
- [ ] T042 Verify SC-007: run the credential scan from [quickstart.md](./quickstart.md) section 6
      over the working tree and the branch history, and confirm nothing is found.
- [ ] T043 Confirm `npm run check` completes in under 2 minutes on a typical laptop and record
      the measured time against SC-003. If it does not, report it rather than quietly accepting
      it.
- [ ] T044 Run the whole of [quickstart.md](./quickstart.md), all six sections, and confirm each
      passes.
- [ ] T045 Re-run the Constitution Check in [plan.md](./plan.md) against the built result and
      confirm the two recorded deviations are still the only ones.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies. T005 gates everything after it.
- **Foundational (Phase 2)**: depends on Phase 1. Blocks all user stories.
- **US1 (Phase 3)**: depends on Phase 2.
- **US2 (Phase 4)**: depends on Phase 2. Does not depend on US1, but is far easier to prove once
  there is a page to break.
- **US3 (Phase 5)**: depends on US2. CI runs the gates, so the gates must exist.
- **US4 (Phase 6)**: depends on US1, since there must be something to publish. Independent of US2
  and US3.
- **Polish (Phase 7)**: depends on everything.

### Blocking task

- **T005** blocks T006 onward. If the TypeScript fallback is needed, every version reference in
  research.md, plan.md and the install tasks must be updated before continuing.
- **T036** needs the Firebase project id from the maintainer. If it has not arrived, do Phases 3
  to 5 first and leave Phase 6 until it has; do not invent an id.

### Parallel Opportunities

- T003 alongside T002.
- T008 and T012 alongside their neighbours in Phase 2.
- T024, T025 and T026 are independent of each other; T027 and T028 touch the same file and must
  run one after the other.
- T039 and T040 alongside each other in Phase 7.

---

## Implementation Strategy

### MVP

Phase 1 → Phase 2 → Phase 3. At that point the project runs from a clean clone and the
documentation proves it. Stop and validate before going further.

### Incremental delivery

1. Setup and Foundational → the project installs and types check
2. US1 → it runs, and someone else can run it (**MVP**)
3. US2 → it checks itself, and the checks are proven to bite
4. US3 → it checks itself on every pull request
5. US4 → it can be published
6. Polish → documented, justified, scanned and measured

This is one pull request, as the constitution requires, but the phases are the order to build and
the checkpoints are where to stop and look.

---

## Notes

- Commit after each phase, not after each task; the phases are the coherent units here.
- T024 to T028 deliberately break the build. None of those changes is committed, and each task
  ends by reverting.
- No task in this feature generates an image. The first spend is spec 004.
