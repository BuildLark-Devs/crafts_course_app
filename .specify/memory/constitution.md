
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

### VI. Honest and Safe Instruction

Every decoration MUST be labelled with the material it is made of and whether it is edible.
Fondant is food; cold porcelain is not. A lesson that offers both MUST state which parts may be
eaten and which MUST be kept away from food and from small children. Material substitutions MUST
be stated explicitly and never implied. A step involving heat, blades or wire MUST carry its
precaution before the step, not after it.

The product MUST NOT manufacture urgency: no countdown timers, no invented scarcity, no
fabricated testimonials or review counts, no struck-through prices that were never charged.
Claims MUST be truthful: this is a craft course and MUST NOT promise income.

Selling MUST be held to the standard teaching is held to. The price, what it buys and what it
does not buy MUST be stated plainly before payment, in both languages. The course MUST NOT
claim a protection it does not have, MUST NOT imply that an offer expires when it does not, and
MUST NOT dress a page that asks for money in the urgency this principle forbids everywhere else.

Rationale: learners decorate for children's birthdays, and mistaking an inedible figure for an
edible one is a safety failure. Pressure tactics would spend the trust the teaching depends on.

## Technology and Quality Constraints

**Stack.** Next.js with TypeScript in strict mode, deployed on Firebase. React components.
Every page that a learner can reach MUST be rendered from content built and validated at
authoring time, never composed per request: what a lesson says MUST NOT depend on when it is
asked for, or on who asks. Serving a page MAY require the server to decide whether this learner
is entitled to it. That decision MUST be the only thing the server contributes: it admits or it
refuses, and it MUST NOT alter, assemble, reorder or personalise what is then served.
Node.js 22 or later. Dependencies MUST be justified: prefer the
platform over a package, and a package over a bespoke implementation.

**Paid access.** The course MAY be sold, and the obligations that follow are not negotiable by a
deadline. Card numbers, bank details and any other payment instrument MUST NOT be entered into,
processed by, logged by or stored by this application: payment MUST happen on the payment
provider's own hosted page. This application MUST learn a payment's outcome only from the
provider's server-to-server event, verified against a secret held in the hosting provider's
store; the browser's redirect back from the provider MUST be treated as informational and MUST
NOT by itself grant access.

An account MUST collect only what buying and signing in require. Learner progress stays on the
learner's own device, where principle I's separation and the stored shapes already put it; a
purchase record is not progress and MUST NOT be used to reconstruct it.

What a paying learner has bought MUST stay available to them offline once they have opened it.
A kitchen is not a place with reliable signal, and a precaution that fails to load in front of a
blade is a safety failure and not an inconvenience.

**Content model.** A course is composed of units, a unit of lessons, and a lesson of ordered
steps. Every lesson MUST declare its craft, its difficulty, an estimated working time, the
materials and tools it requires, and the decorations it produces. Content MUST be typed and
validated at build time so a malformed lesson fails the build, not the learner's session.

**Printable templates.** Printable guides for shapes, sizes and proportions are a primary
feature, not an export format: they are what lets a learner work to scale instead of by eye. A
printable asset MUST render at true scale on both A4 and US Letter, MUST carry a printed
calibration reference so the learner can verify the scale before cutting, and MUST stay legible
in black and white.

**Hands-busy and offline use.** A lesson MUST be usable on a phone by someone whose hands are
covered in sugar paste: large touch targets, one step at a time, no hover-only affordances, and
an option to keep the screen awake during a step. Once a lesson has been visited, its content
and templates MUST remain available without a connection.

**Design library.** Decorations MUST be browsable independently of the lessons, filterable by
occasion, craft and difficulty, and each MUST link to the lesson and the templates that produce
it.

**Scope of the product.** Three capability areas are in scope: structured lessons and
downloadable material; interactivity with saved learner progress; and an AI reference gallery
built on the Higgsfield API. User accounts and payments are explicitly OUT of scope and MUST
NOT be introduced without a constitutional amendment.

**Content and progress.** Lesson content MUST be typed and validated at build time so a
malformed lesson fails the build, not the learner's session. Learner progress MUST work
without an account, persisted locally first; any future sync MUST be additive.

**Generated imagery.** Image generation is an authoring activity, never a product feature. It
MUST run only in the maintainer's toolchain, before a release; the published application MUST
NOT call a generation API, and a learner MUST NOT be able to trigger one. The application ships
the imagery it needs. Every generation MUST record its model, prompt, request id and cost, and
the cost MUST be shown before it is spent. Imagery selected to ship as course content IS part of
the repository and MUST be optimised before it is committed; discarded candidates and raw
experiments MUST NOT be.

**Image budgets.** Every specification MUST declare, before implementation begins, how many
images it needs, at what resolution, and the estimated cost. A specification whose budget is not
stated is not ready to implement. The estimate MUST allow for discarded candidates, which are
billed like any other generation.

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

**Version**: 2.0.0 | **Ratified**: 2026-12-23 | **Last Amended**: 2027-01-01
