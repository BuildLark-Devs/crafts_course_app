# Feature Specification: Application Scaffold and Continuous Integration

**Feature Branch**: `001-app-scaffold-ci`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "001 Application scaffold and continuous integration. Goal: the repository builds, lints, type-checks and tests itself on every pull request, and deploys to Firebase."

## User Scenarios & Testing *(mandatory)*

The people served by this feature are the ones who build and maintain the course: contributors
writing code or content, and the maintainer who reviews and releases. No learner-facing
behaviour is delivered here.

### User Story 1 - Run the project from a clean clone (Priority: P1)

A contributor clones the repository on a machine that has never seen it, follows the written
setup document, and has the application running locally without asking anyone for help or for a
missing file.

**Why this priority**: nothing else in the roadmap can be built or reviewed until the project
runs. This story alone turns an empty repository into a working development environment.

**Independent Test**: on a clean machine, clone, follow `docs/DEVELOPMENT.md` end to end, and
confirm the application answers in a browser. No step may require knowledge that is not written
down.

**Acceptance Scenarios**:

1. **Given** a clean clone and a supported runtime version, **When** the contributor follows the
   setup document, **Then** the application starts locally and serves a page that confirms the
   project is running.
2. **Given** a clone, **When** the contributor inspects the repository, **Then** the folder
   layout visibly separates interface, engine, core and content, and the separation is explained
   in writing.
3. **Given** an unsupported runtime version, **When** the contributor installs or starts the
   project, **Then** they are told which version is required rather than seeing an unrelated
   failure.

---

### User Story 2 - Check the work before asking for review (Priority: P2)

A contributor who has finished a change runs the project's quality checks on their own machine
and knows, before opening a pull request, whether the work is ready.

**Why this priority**: the constitution requires all gates to pass before review is requested.
Without a local way to run them, contributors discover failures only after asking for the
maintainer's time.

**Independent Test**: introduce a deliberate style violation, a type error and a failing test in
turn, and confirm each is reported locally by the corresponding check, with a message that names
the file.

**Acceptance Scenarios**:

1. **Given** a working copy with no problems, **When** the contributor runs the quality checks,
   **Then** all four report success.
2. **Given** a working copy containing a type error, **When** the contributor runs the checks,
   **Then** the type check fails and names the offending file and line.
3. **Given** a working copy whose formatting differs from the project style, **When** the
   contributor runs the checks, **Then** the formatting check fails and the contributor can
   correct it with a single documented command.
4. **Given** a change that makes the engine depend on a specific craft's content, **When** the
   contributor runs the checks, **Then** the dependency-direction rule fails the check.

---

### User Story 3 - See the gates on every pull request (Priority: P3)

The maintainer opens a pull request and sees, without running anything, whether the four quality
gates passed, and a failure is visible on the pull request itself.

**Why this priority**: it makes the constitution's review gate enforceable rather than
voluntary. It depends on the checks existing, which is Story 2.

**Independent Test**: open a pull request from a branch with a deliberately failing test and
confirm the failure is reported on the pull request; push a fix and confirm the report turns
green.

**Acceptance Scenarios**:

1. **Given** a pull request targeting the default branch, **When** it is opened or updated,
   **Then** the four gates run automatically and their result is shown on the pull request.
2. **Given** a pull request whose checks fail, **When** the maintainer views it, **Then** the
   failing gate and the reason are identifiable without leaving the pull request.
3. **Given** a pull request that only changes documentation, **When** the gates run, **Then**
   they still complete and report, so no change can bypass the gate.

---

### User Story 4 - Publish the current state (Priority: P4)

The maintainer publishes what is on the default branch and gets a reachable address to open on a
phone, so the work can be checked on the device learners will actually use.

**Why this priority**: valuable but not blocking. The project can be developed and reviewed
locally for some time before anything needs to be published.

**Independent Test**: publish from the default branch and open the resulting address on a phone.

**Acceptance Scenarios**:

1. **Given** the default branch passes its gates, **When** the maintainer publishes, **Then** the
   application is reachable at a stable address.
2. **Given** a published site, **When** the maintainer publishes again after a change, **Then**
   the address serves the new version.
3. **Given** the publishing configuration, **When** it is inspected, **Then** it contains no
   credential of any kind.

---

### Edge Cases

- A contributor runs an unsupported runtime version: the project must say so plainly instead of
  failing somewhere unrelated.
- Line endings differ between Windows and other systems: the formatting gate must not fail for
  that reason alone, and must not produce noise in diffs.
- A check fails because of a flaw in the check itself rather than the code: the failure message
  must make the difference apparent.
- A contributor adds a dependency: the project must record why it was added, as the constitution
  requires justification.
- A file containing a credential is staged: it must be refused by the ignore rules rather than
  reaching a pull request.
- The publishing step runs without its credentials available: it must fail with a clear message
  and must not publish a partial or broken site.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The repository MUST provide a documented command that installs everything needed to
  work on the project.
- **FR-002**: The repository MUST provide a documented command that starts the application
  locally and serves a page confirming the project runs.
- **FR-003**: The repository MUST declare the minimum supported runtime version, and MUST refuse
  to run, with an explicit message, on a version below it.
- **FR-004**: The repository layout MUST express the one-directional architecture required by
  the constitution, with interface, engine, core and content as distinct locations.
- **FR-005**: The project MUST enforce the dependency direction automatically, so that a change
  making a lower layer depend on a higher one fails a check rather than passing review.
- **FR-006**: The project MUST provide four independently runnable quality checks: style, format,
  types and tests.
- **FR-007**: Each check MUST report failures with the file and, where applicable, the line
  responsible.
- **FR-008**: The project MUST provide a documented command that corrects formatting
  automatically.
- **FR-009**: The type check MUST run in the strictest mode available, so that untyped values
  fail rather than pass silently.
- **FR-010**: The test setup MUST be able to run a test that fails, so that the gate is proven to
  be capable of blocking.
- **FR-011**: The four checks MUST run automatically on every pull request targeting the default
  branch, and on every update to that pull request.
- **FR-012**: The result of each check MUST be visible on the pull request without running
  anything locally.
- **FR-013**: The repository MUST contain publishing configuration for the hosting target, and
  MUST NOT contain any credential.
- **FR-014**: The repository MUST contain a setup and deployment document covering installation,
  local running, the four checks, and publishing.
- **FR-015**: The repository MUST contain runtime guidance for AI agents that is consistent with
  the constitution and states that the constitution governs where the two disagree.
- **FR-016**: Every dependency added by this feature MUST be accompanied by a written
  justification.
- **FR-017**: All identifiers, comments, documentation and configuration introduced by this
  feature MUST be in English.
- **FR-018**: Publishing MUST be triggered manually by the maintainer from their own machine. No
  deployment credential may be stored in the repository, in its secret store, or in any automated
  workflow.
- **FR-019**: The published site MUST be fully pre-rendered at build time and MUST require no
  server-side execution to serve a lesson. No code path in the published application may hold or
  use a third-party API credential.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A contributor who has never seen the repository reaches a running application in
  under 15 minutes, following only the written document.
- **SC-002**: The written setup document requires no undocumented step: a first-time run
  succeeds without asking the maintainer a question.
- **SC-003**: All four quality checks complete locally in under 2 minutes on a typical laptop,
  so that running them before every review is not a burden.
- **SC-004**: The automatic checks report their result on a pull request within 5 minutes of it
  being opened or updated.
- **SC-005**: Each of the four checks is demonstrated to fail on a deliberately broken change and
  to pass once corrected, so the gate is proven, not assumed.
- **SC-006**: The published application is reachable from a phone browser at a stable address.
- **SC-007**: No credential appears anywhere in the repository or its history, verified before
  the feature is merged.

## Image Budget

Generated imagery is produced by the maintainer before implementation begins, never by the
application and never by a learner. Each specification states what it needs so the balance can be
topped up in advance.

| Need | Count | Resolution | Estimated cost |
| --- | --- | --- | --- |
| None. This feature ships scaffolding, not content. | 0 | n/a | $0.00 |

**Total for this specification: $0.00.** The placeholder page uses no photography. The first real
image spend arrives with the first unit of content.

## Assumptions

- The product's technology choices are inherited from the constitution and the roadmap, not
  decided by this specification: the web stack, the hosting provider and the minimum runtime
  version are already fixed there.
- The package manager bundled with the runtime is used, unless a justified reason to change
  appears during planning.
- The hosting project is created by the maintainer, who holds the account; this feature supplies
  the configuration that points at it, never the credentials.
- The repository is public, so automatic checks have no usage cost; a private repository would
  consume a monthly allowance.
- The hosting account is already on the pay-as-you-go plan, so the free tier's daily transfer cap
  does not apply and the site cannot stop serving when it is exceeded.
- The placeholder page delivered by this feature is scaffolding, not design. It carries no
  course content and is replaced by the lesson player in spec 004.
- No learner-facing text is introduced here, so the bilingual requirement of principle II has
  nothing to translate yet; it takes effect in spec 003.
