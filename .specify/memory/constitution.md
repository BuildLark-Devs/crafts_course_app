<!--
Sync Impact Report
==================
Version change: TEMPLATE (unratified) -> 1.0.0
Rationale: First ratification. All placeholder tokens replaced with concrete,
           project-specific governance. MAJOR bump from an unratified scaffold.

Principles defined (all new):
  - I.   Content-Engine Separation
  - II.  English Codebase, Bilingual Interface
  - III. Spec-Driven Delivery, One Pull Request per Spec
  - IV.  Tested Before Merge
  - V.   Secrets Never Enter the Repository

Sections added:
  - Technology and Quality Constraints   (was [SECTION_2_NAME])
  - Development Workflow                 (was [SECTION_3_NAME])
  - Governance                           (filled)

Sections removed: none
Templates reviewed: plan-template.md, spec-template.md, tasks-template.md,
                    checklist-template.md - no changes required; they read this
                    document at runtime.

Deferred items / follow-up TODOs:
  - Repository, .gitignore and git initialization are out of scope for the
    constitution command. See "Next Actions" in the command summary.
  - License not yet chosen; add to Technology Constraints when decided.

This report is scratch material for review of this amendment and should be
removed before the amended constitution is committed.
-->

# Crafts Course App Constitution

## Core Principles

### I. Content-Engine Separation

Course content MUST be data, never logic. Dependencies flow in one direction only:
`ui -> engine -> core <- content`. The engine MUST remain agnostic of any specific craft:
it knows about lessons, steps, materials, progress and assessment, but never about fondant
or cold porcelain. Each craft lives under its own content module and implements the shared
contracts defined in `core`. Adding a new craft MUST NOT require editing the engine or the UI.

Rationale: the same structure already proven in `languages_app` keeps teaching material
editable by a non-programmer and lets the project grow to new crafts without a rewrite.

### II. English Codebase, Bilingual Interface

All code, identifiers, comments, documentation, specs, commit messages, branch names, issues
and pull requests MUST be written in English (US). Every user-facing string MUST be resolved
through the internationalization layer with complete `en` and `es` catalogs; hardcoded
user-facing text is a defect. The interface language MUST be selectable at runtime and the
choice persisted across sessions. A change that introduces a user-facing string in only one
locale MUST NOT be merged.

Rationale: an English codebase keeps the project professional and contributable, while the
learners are Spanish speakers and the course must read naturally to them.

### III. Spec-Driven Delivery, One Pull Request per Spec (NON-NEGOTIABLE)

Every unit of work MUST begin as a Spec Kit specification. Each spec MUST be implemented on
its own branch and delivered as exactly one pull request. The project owner MUST review and
approve that pull request after the implementation is complete, and the next spec MUST NOT
begin until it is approved and merged. Direct commits to `main` are forbidden. A pull request
MUST link the spec it implements and MUST NOT mix unrelated changes.

Rationale: one spec, one branch, one review keeps the history legible and gives the owner a
single, complete checkpoint to evaluate before scope moves forward.

### IV. Tested Before Merge

Every spec MUST ship automated tests that cover its acceptance criteria. The full test suite,
the linter, the formatter check and the type check MUST pass before review is requested. The
order in which tests and implementation are written is NOT mandated. Tests MUST NOT be
deleted, skipped or weakened to make a build pass; a failing test is either a real defect or
an obsolete assertion, and the pull request MUST state which.

Rationale: review time is the owner's scarcest resource and MUST be spent on design and
content, not on verifying that the code runs.

### V. Secrets Never Enter the Repository

Credentials, API keys and tokens MUST exist only in ignored local environment files or in the
hosting provider's secret storage. `.env` and any generated media MUST be git-ignored. Secrets
MUST NOT be read by client-side code: any third-party API that requires a key MUST be called
from a server route or server action. Error output, logs and screenshots MUST be redacted
before being shared. A credential that may have been exposed MUST be rotated immediately,
before any other work continues.

Rationale: a leaked key is billable to the owner from the moment it leaks, and a key committed
to history survives deletion of the file.

## Technology and Quality Constraints

**Stack.** Next.js with TypeScript in strict mode, deployed on Firebase. React components,
server-side rendering for lesson content. Node.js 22 or later. Dependencies MUST be justified:
prefer the platform over a package, and a package over a bespoke implementation.

**Scope of the product.** Three capability areas are in scope: structured lessons and
downloadable material; interactivity with saved learner progress; and an AI reference gallery
built on the Higgsfield API. User accounts and payments are explicitly OUT of scope and MUST
NOT be introduced without a constitutional amendment.

**Content and progress.** Lesson content MUST be typed and validated at build time so a
malformed lesson fails the build, not the learner's session. Learner progress MUST work
without an account, persisted locally first; any future sync MUST be additive.

**AI generation.** Calls to the Higgsfield API MUST run server-side, MUST record model,
prompt, request id and cost for every generation, and MUST surface the cost before spending.
Generated media MUST NOT be committed to the repository.

**Accessibility and performance.** The interface MUST meet WCAG 2.1 level AA: keyboard
operable, visible focus, sufficient contrast, alt text on every instructional image. Images
MUST be served in a modern format with explicit dimensions. A lesson page MUST remain usable
on a mid-range phone over a slow connection, since learners work with their hands and a phone
propped beside them.

## Development Workflow

**Branches.** `main` is protected and always deployable. Work happens on branches named
`<spec-number>-<short-slug>` following Spec Kit sequential numbering, for example
`001-lesson-player`. One branch serves exactly one spec.

**Commits.** Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`),
written in English, in the imperative mood. Commits MUST be scoped to one coherent change.

**Pull requests.** A pull request MUST state the spec it implements, summarize what changed,
list what was verified, and include before/after screenshots for any visible change, in both
locales when the change touches text. It MUST be opened only when the implementation is
complete and all checks pass. The project owner is the sole approver. Merge by squash, and
delete the branch afterwards.

**Quality gates.** Lint, format check, type check and the test suite run on every pull request
and MUST pass. A red gate blocks review, not just merge.

**Documentation.** `README.md` describes the problem, the solution, the architecture and the
stack. `docs/DEVELOPMENT.md` carries local setup and deployment. Documentation MUST be updated
in the same pull request as the change it describes.

## Governance

This constitution supersedes all other practices, conventions and habits in this project.
Where a tool's default conflicts with a principle here, this document wins.

**Amendments.** Any change to this document MUST arrive as its own pull request that states
the motivation, the principles affected and the migration required for work already in flight.
The project owner approves amendments. An amendment MUST NOT be bundled with feature work.

**Versioning.** This document is versioned with semantic versioning. MAJOR for a removed or
redefined principle, or any change that invalidates existing work. MINOR for a new principle
or a materially expanded section. PATCH for clarifications and wording that change no
obligation.

**Compliance.** Every pull request review MUST verify compliance with these principles, and
the pull request description MUST call out any deviation together with its justification.
Complexity MUST be justified in writing; unjustified complexity is grounds for rejection.
Runtime development guidance for AI agents lives in `CLAUDE.md` and MUST stay consistent with
this document; if the two disagree, this document governs and `CLAUDE.md` MUST be corrected.

**Version**: 1.0.0 | **Ratified**: 2026-12-23 | **Last Amended**: 2026-12-23
