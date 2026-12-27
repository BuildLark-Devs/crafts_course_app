# Tasks: Internationalisation, English and Spanish

**Input**: Design documents from `specs/003-i18n-en-es/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/)

**Tests**: Required. Constitution principle IV makes them a merge condition, and three of this
feature's four user stories are guarantees rather than screens, so a guarantee with no test is a
claim.

**Organization**: Grouped by user story. Phase 2 is unusually large for this project because it
migrates spec 002's content model, and nothing in any story can be built before that lands.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task serves
- Every task names its file path

## Path Conventions

Single project: `src/`, `tests/`, `scripts/` at the repository root, per
[plan.md](plan.md#source-code).

---

## Phase 1: Setup

**Purpose**: Confirm the ground before changing it.

- [X] T001 Create the directories `src/core/i18n/`, `src/content/messages/` and `src/ui/` per the
      structure in plan.md
- [X] T002 [P] Run `npm run check` on branch `003-i18n-en-es` before any change and record the
      baseline gate time in `specs/003-i18n-en-es/plan.md`, so the cost this feature adds is
      measured rather than estimated
- [X] T003 [P] Confirm no new dependency is needed and record in `docs/DEVELOPMENT.md` that
      `Intl.PluralRules` and `Intl.NumberFormat` cover plurals and number formatting, per research
      D1. If any task below appears to need a package, stop and report it rather than installing it

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The i18n primitives, the catalogues, and the migration of spec 002's content model.

**⚠️ CRITICAL**: No user story can begin until this phase is complete and `npm run check` is green.

### The primitives

- [X] T004 Define `Locale` in `src/core/i18n/locale.ts` with required `code` (`'en' | 'es'`,
      a closed set of exactly two per FR-001), required `name` (the language's name in its own
      language) and required `documentLanguage`; export `LOCALES` and the default locale, which is
      Spanish per the spec's Assumptions
- [X] T005 [P] Define `LocalisedText` in `src/core/i18n/text.ts` with required `en` and required
      `es`, both typed `string`, and a function that takes a `LocalisedText` and a `Locale` and
      returns the string. Two named required fields, not `Record<Locale, string>`, per research D4
- [X] T006 [P] Declare `MESSAGE_KEYS` as an ordered `as const` list in `src/core/i18n/keys.ts`,
      derive `MessageKey` from it, and type `Catalogue` as `Record<MessageKey, string>` so it is
      total and a lookup cannot fail, per research D3
- [X] T007 Implement the resolver in `src/core/i18n/resolve.ts` taking **one** `Catalogue` and a
      `MessageKey`. It must have no parameter, field or import through which a second catalogue
      could reach it, per contract C2 and research D2
- [X] T008 [P] Implement value placement and plural selection in `src/core/i18n/format.ts` over
      `Intl.PluralRules` and `Intl.NumberFormat`, placing a value **into** a sentence. Expose no
      function that joins two translated strings, per FR-009 and FR-010
- [X] T009 Export the i18n surface from `src/core/i18n/index.ts` per contract C1

### The catalogues

- [X] T010 [P] Write the English catalogue in `src/content/messages/en.ts`, declared
      `as const satisfies Record<MessageKey, string>`
- [X] T011 [P] Write the Spanish catalogue in `src/content/messages/es.ts`, same declaration. Its
      values are Spanish; its keys, its comments and the file itself stay English per principle II
- [X] T012 Add the safety keys listed in `specs/003-i18n-en-es/contracts/catalogue-keys.md`
      (`safety.edible`, `safety.notEdible`, `safety.keepFromFood`, `safety.precautionHeading`,
      `hazard.heat`, `hazard.blade`, `hazard.wire`) to `src/content/messages/en.ts` and
      `src/content/messages/es.ts`

### Migrating spec 002's content model

- [X] T013 Change `title` and `description` to `LocalisedText` in `src/core/content/course.ts`, and
      `title` and `summary` on `Unit` in the same file
- [X] T014 Change `title` and `objective` to `LocalisedText` in `src/core/content/lesson.ts`
- [X] T015 Change `instruction`, `precaution` and `tip` to `LocalisedText` in
      `src/core/content/step.ts`, keeping the `SafeStep` / `HazardousStep` union exactly as it is:
      `precaution` stays required on `HazardousStep` and optional on `SafeStep`
- [X] T016 [P] Change `name` to `LocalisedText` on `Craft`, `Occasion`, `Material`, `Tool` and
      `Template` in `src/core/content/catalogue.ts`
- [X] T017 [P] Change `name` to `LocalisedText` in `src/core/content/decoration.ts`
- [X] T018 Leave every `id`, `Template.asset`, `Step.image`, `edible`, `hazards`, `difficulty` and
      `UnitOfMeasure` as they are in `src/core/content/`. An identifier is not user-facing and an
      asset names a file, per the "Fields that do not change" table in data-model.md
- [X] T019 Extend `R-EMPTY-TEXT` in `src/core/validation/rules/structure.ts` to check each locale of
      a `LocalisedText` and name which locale is blank in the diagnostic. Do not touch
      `references.ts`, `ordering.ts`, `numbers.ts`, `usage.ts`, `edibility.ts` or `hazards.ts`: no
      other rule reads the inside of a text field

### Re-authoring the content and the fixture

- [X] T020 Rewrite every `name` as an `en`/`es` pair in `src/content/catalogue/items.ts`, leaving
      the `as const satisfies` declarations and the derived `Declared*Id` unions untouched
- [X] T021 [P] Rewrite every `name` as a pair in `src/content/catalogue/decorations.ts`
- [X] T022 Rewrite every text field as a pair in `src/content/course.ts`, including the seed
      course's lesson steps and their precautions
- [X] T023 Update the `Authored*` types in `src/content/authoring.ts` only if the type change
      requires it; the narrowing of references to declared identifiers must survive unchanged
- [X] T024 Rewrite every text field as a pair in `tests/fixtures/sample-course.ts`, keeping the
      blade hazard, the wire hazard and the substitution the fixture already exercises
- [X] T025 [P] Update `tests/unit/engine-craft-free.test.ts` to search both locales of every `name`,
      since the field it reads is now an object
- [X] T026 [P] Update the text cases in `tests/unit/content-validation.test.ts` to set a pair rather
      than a string
- [X] T027 [P] Update the precaution cases in `tests/unit/content-safety.test.ts` to set a pair
- [X] T028 Run `npm run check` and confirm all four gates pass before any user story begins

**Checkpoint**: The model carries both languages, the catalogues exist, and spec 002's guarantees
still hold.

---

## Phase 3: User Story 1 - A learner reads the whole course in their own language (Priority: P1) 🎯 MVP

**Goal**: Every page exists in both locales, pre-rendered, and shows one language throughout.

**Independent Test**: Walk every page in each locale and confirm no string from the other locale
appears, and that the document language matches.

- [X] T029 [US1] Create `src/app/[locale]/layout.tsx` declaring the document language from the
      segment so it matches the text on the page, per FR-018
- [X] T030 [US1] Implement `generateStaticParams` in `src/app/[locale]/layout.tsx` returning both
      locales, so every page is built twice as files, per FR-011 and research D6
- [X] T031 [US1] Move the placeholder page to `src/app/[locale]/page.tsx` and render the composed
      course title, description and unit and lesson counts for the segment's locale
- [X] T032 [US1] Keep `src/app/content.ts` calling `assertContentValid` at module scope and keep the
      page importing it. A validation module nothing imports is not in the build graph and validates
      nothing
- [X] T033 [US1] Replace `src/app/page.tsx` with the one address that states no locale: it resolves
      the stored choice, then the browser's preference, then the default, and renders **no course
      text in either language** while doing so, per FR-016 and FR-017
- [X] T034 [US1] Add a plain two-language chooser to `src/app/page.tsx` for anyone without
      scripting, so the root is usable when nothing can run
- [X] T035 [P] [US1] Write `tests/integration/locale-pages.test.tsx` asserting that each locale's
      page renders that locale's text for the course title, description and headings
- [X] T036 [P] [US1] Assert in `tests/integration/locale-pages.test.tsx` that no string from the
      other locale's catalogue or content appears on a page
- [X] T037 [P] [US1] Assert in `tests/integration/locale-pages.test.tsx` that the declared document
      language matches the locale of the text rendered

**Checkpoint**: A learner can read the whole course in either language.

---

## Phase 4: User Story 2 - Nothing half-translated can be published (Priority: P1)

**Goal**: A missing or blank translation stops the build, and no user-facing string escapes the
layer.

**Independent Test**: Remove one interface string from one catalogue, then one piece of content
text, and confirm each fails at the gate the plan promises.

- [X] T038 [P] [US2] Write `tests/unit/catalogue-completeness.test.ts` asserting that
      `src/content/messages/en.ts` and `src/content/messages/es.ts` each hold exactly the key set of
      `MESSAGE_KEYS`, no more and no fewer, checked against `MESSAGE_KEYS` and not against each
      other, per FR-001 and research D3
- [X] T039 [P] [US2] Assert in `tests/unit/catalogue-completeness.test.ts` that no translation in
      either catalogue is empty or only whitespace, per FR-004
- [X] T040 [US2] Write `scripts/check-no-hardcoded-text.mjs` flagging JSX text nodes under `src/ui`
      and `src/app` that are not a translation call, allowing punctuation and whitespace, per FR-002
- [X] T041 [US2] Extend `scripts/check-no-hardcoded-text.mjs` to flag a translation call
      concatenated with anything and two translation calls adjacent in one text node, per FR-009
- [X] T042 [US2] Wire `scripts/check-no-hardcoded-text.mjs` into the `lint` script in `package.json`
      alongside `depcruise src tests`
- [X] T043 [US2] Record in `specs/003-i18n-en-es/plan.md` which half of FR-009 the check cannot
      cover, namely a sentence assembled across variables or helper functions, so the gate is not
      implied to cover more than it does
- [X] T044 [US2] Prove the type gate: delete one key from `src/content/messages/es.ts`, confirm
      `npm run typecheck` fails because the catalogue is no longer total, then restore it
- [X] T045 [US2] Prove the extra-key gate: add a key to `src/content/messages/es.ts` that
      `MESSAGE_KEYS` does not list, confirm it is refused, then restore it. **Both** gates refuse it:
      the type gate by excess property checking (`TS2353`) and the completeness test. Research D3
      predicted the test alone, and was corrected
- [X] T046 [US2] Prove blankness is caught: blank one translation in `src/content/messages/es.ts`,
      leaving the key, confirm `npm run test` fails, then restore it
- [X] T047 [US2] Prove content completeness: delete the `es` half of a title in
      `src/content/course.ts`, confirm `npm run typecheck` fails, then restore it
- [X] T048 [US2] Prove the lint gate: add a visible literal to `src/app/[locale]/page.tsx`, confirm
      `npm run lint` fails and points at the line, then remove it
- [X] T049 [US2] Prove the concatenation rule: add two translation calls joined with `+` to
      `src/app/[locale]/page.tsx`, confirm `npm run lint` fails, then remove it

**Checkpoint**: Each of the five guarantees fails at the level the plan promises, verified rather
than assumed.

---

## Phase 5: User Story 3 - A safety warning is never shown in a language the learner is not reading (Priority: P1)

**Goal**: Translation cannot reopen the hole spec 002 closed.

**Independent Test**: Attempt to leave a precaution or an edibility label untranslated, and attempt
to reach one locale's catalogue from the other. All attempts fail.

- [X] T050 [US3] Add an assertion to `tests/types/unrepresentable.ts` that a `HazardousStep` whose
      `precaution` has only an `en` half does not compile, with an `@ts-expect-error` directive that
      fails the type gate if it stops being an error
- [X] T051 [US3] Write `tests/unit/no-locale-fallback.test.ts` asserting that no module under `src/`
      imports both `src/content/messages/en.ts` and `src/content/messages/es.ts`, and that the
      resolver's signature in `src/core/i18n/resolve.ts` accepts exactly one catalogue. This is what
      makes research D2 real: a rule in a document is not a guarantee
- [X] T052 [P] [US3] Write `tests/unit/safety-translation.test.ts` asserting every safety key from
      `contracts/catalogue-keys.md` is present and non-blank in both catalogues
- [X] T053 [P] [US3] Assert in `tests/unit/safety-translation.test.ts` that a decoration's edibility
      label is resolved from a dedicated key rather than assembled, so word order cannot break it
- [X] T054 [US3] Prove it: remove the `es` half of a step's `precaution` in `src/content/course.ts`,
      confirm `npm run typecheck` fails, then restore it. This is the check that matters most in
      this feature
- [X] T055 [US3] Prove it again at the catalogue: remove `safety.notEdible` from
      `src/content/messages/es.ts`, confirm `npm run typecheck` fails, then restore it
- [X] T056 [US3] Verify `tests/unit/no-locale-fallback.test.ts` is not vacuous by adding an import of
      both catalogues to one module under `src/`, confirming the test fails, then removing it

**Checkpoint**: A half-translated warning is as unpublishable as a missing one.

---

## Phase 6: User Story 4 - A learner chooses a language and the choice sticks (Priority: P2)

**Goal**: Switching keeps your place, the choice survives, and the address always wins.

**Independent Test**: Switch language on a page other than the first, confirm the same content in
the other language. Close and reopen the browser and confirm the choice survived.

- [ ] T057 [US4] Create the language switcher in `src/ui/LanguageSwitcher.tsx`, given the current
      locale, the other locale and where each leads. It decides nothing, per contract C4
- [ ] T058 [US4] Render the switcher from `src/app/[locale]/layout.tsx` so it is reachable from
      every page, per FR-013
- [ ] T059 [US4] Make the switcher link to the same place in the other locale rather than to the
      start, computing the target from the current path in `src/app/[locale]/layout.tsx`
- [ ] T060 [US4] Persist the choice on the learner's device when the switcher is used, in
      `src/ui/LanguageSwitcher.tsx`, with no account, per FR-014
- [ ] T061 [US4] Read the stored choice and the browser's preference only at the root in
      `src/app/page.tsx`; every other address states its own locale and resolves nothing, per FR-015
- [ ] T062 [P] [US4] Write `tests/unit/language-switcher.test.tsx` asserting the switcher targets
      the same path under the other locale, and that it stores the choice
- [ ] T063 [P] [US4] Assert in `tests/unit/language-switcher.test.tsx` that a stored choice does not
      override an address that states a locale, per FR-015

**Checkpoint**: All four stories work.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: The assertions that need a build to assert against, and the documentation.

- [ ] T064 Write `tests/integration/built-pages.test.ts` asserting over the built `out/` directory
      that the number of pages under each locale is the same, per SC-004
- [ ] T065 [P] Assert in `tests/integration/built-pages.test.ts` that every built page declares a
      document language matching the locale of its text, per SC-008
- [ ] T066 [P] Assert in `tests/integration/built-pages.test.ts` that each built page's HTML already
      contains its own locale's text and none of the other's, so nothing remains for client code to
      replace, per SC-009 and research D7
- [ ] T067 [P] Assert in `tests/integration/built-pages.test.ts` that the root's HTML contains no
      course text in either language, per FR-017
- [ ] T068 Update `docs/DEVELOPMENT.md` with how to add a message key, how to add a locale's half of
      a content field, and what each gate refuses
- [ ] T069 [P] Update `CLAUDE.md` with the i18n facts that are easy to get wrong: the resolver takes
      one catalogue, `MESSAGE_KEYS` is the authority, and a safety string may never fall back
- [ ] T070 [P] Mark spec 003 complete in `docs/ROADMAP.md` and note that the untranslated
      placeholder deviation recorded in plan 002 has ended
- [ ] T071 Run every scenario in `specs/003-i18n-en-es/quickstart.md` and record the result
- [ ] T072 Measure `npm run check` and record the figure in `specs/003-i18n-en-es/plan.md` against
      the baseline from T002, confirming the run stays inside spec 001's 120 s budget
- [ ] T073 Open the pull request for branch `003-i18n-en-es` against `main`, describing what the
      feature guarantees and what it changed in spec 002's work. Do not merge

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies
- **Foundational (Phase 2)**: blocks every story. Nothing may be migrated before the thing it
  migrates to exists
- **US1 (Phase 3)**: needs Phase 2. Delivers the readable bilingual site
- **US2 (Phase 4)**: needs Phase 2; T048 and T049 need a page from US1 to put a literal in
- **US3 (Phase 5)**: needs Phase 2. Independent of US1 and US2
- **US4 (Phase 6)**: needs US1, because a switcher needs pages to switch between
- **Polish (Phase 7)**: needs US1 and US4, because it asserts over a build of the finished site

### Within Phase 2

T004 to T009 are the primitives and must land before the catalogues (T010 to T012), which must land
before the content rewrite (T020 to T024), which must land before the tests are adjusted (T025 to
T027). The content model changes (T013 to T019) may proceed alongside the catalogues.

### Parallel Opportunities

- T002 and T003 in setup
- T005, T006 and T008 among the primitives; T010 and T011 for the two catalogues
- T016 and T017 across two files of the content model
- T021 among the content rewrites; T025, T026 and T027 across three test files
- T035, T036 and T037 within US1; T038 and T039 within US2
- T052 and T053 within US3; T062 and T063 within US4
- T065, T066 and T067 within Polish

The negative checks (T044 to T049, T054 to T056) are **sequential**: each breaks the repository on
purpose and restores it, so two at once would confuse which gate caught what.

---

## Implementation Strategy

### MVP

Phases 1, 2 and 3. That is a site a learner can read end to end in either language, with spec 002's
guarantees intact. It is not yet a site that refuses to publish a half-translated lesson.

### Why Phase 2 is so large

It migrates spec 002's content model, and the migration cannot be split across stories: the moment
`LocalisedText` exists, every text field and every test that reads one must move with it. The plan's
"What this does to spec 002" table is the scope, and it is reflected here task by task.

### Order of the three P1 stories

US1 first because it is the feature. US2 second because its last two checks need a page to put a
literal in. US3 is independent of both and could run alongside either, but it is listed third
because it is the one whose failure is a safety failure, and finishing it last means the final state
of the branch is the one where that guarantee is proven.

---

## Notes

- `[P]` tasks touch different files and have no incomplete dependency
- Commit after each phase, not after each task
- Every negative check restores the repository before the next task begins
- No dependency is added. If a task appears to need one, stop and report it
- Image budget: zero. Generate no imagery in this feature
