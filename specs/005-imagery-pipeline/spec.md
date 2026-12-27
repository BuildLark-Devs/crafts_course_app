# Feature Specification: Reference imagery pipeline

**Feature Branch**: `005-imagery-pipeline`
**Created**: 2026-12-26
**Status**: Draft
**Input**: Rewrite the standalone Higgsfield prototype as a documented authoring tool inside the
repository, with the cost shown before spending, a ledger of what was produced, a defined place and
naming convention for imagery that ships as course content, and an optimisation step before anything
is committed. The published application never calls a generation API.

## Why this specification exists

The course needs about 140 images and none of them exist. A prototype that can produce them sits at
the repository root in Spanish-named scripts that predate the constitution, writes its output to
wherever it is pointed, and records what it did in a file at the root. It works. What it does not do
is make any of the constitution's promises checkable.

Two of those promises meet here, and the meeting point is the whole point of this specification.

**Principle V says no credential ever enters the repository.** Today that is true because nobody has
committed one, which is a different thing from it being impossible. One check exists,
`scripts/check-no-secrets.mjs`, and it searches the built output for the *values* of local
environment variables. It would catch a credential that reached the browser bundle through an
inlined variable. It would not catch one pasted into a prompt file, written into the ledger, or
echoed into a log that somebody committed.

**The constitution says image generation is authoring and never a product feature**: the published
application must not call a generation API, and a learner must not be able to trigger one. Nothing
in the repository establishes this either. The application happens not to generate images because
nobody wrote that code, and the only thing standing between a learner and a generation request is
that no one has added the call.

This specification turns both claims into things the build refuses.

It also settles a question spec 004 left open. Spec 002 types a step image and a template as naming
an asset; spec 004 gave step images required alternative text and turned an asset identifier into a
path by appending `.svg`, which was correct for a committed placeholder with no text in it and is
wrong for photography. Real imagery arrives in spec 006, so the convention has to exist first.

Nothing the prototype produces is in the repository yet: there is no ledger and no generated image on
disk. This specification therefore defines a convention rather than migrating a body of files, which
is the cheapest this decision will ever be.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - The maintainer sees what an image will cost before paying for it (Priority: P1)

The maintainer asks for a set of images for a lesson. Before anything is requested, they are told how
many images, which model, and what it will cost. Nothing is spent until they say so.

**Why this priority**: Every other part of this feature assumes images can be produced at all, and
the constitution requires each spec to declare its image count and cost before implementation. A tool
that spends first and reports afterwards makes that declaration unverifiable.

**Independent Test**: Ask for five images, confirm the stated cost matches five times the model's
rate, decline, and confirm nothing was requested and nothing was spent.

**Acceptance Scenarios**:

1. **Given** a request for five images from a model costing one cent each, **When** the maintainer
   runs it, **Then** they are shown five images, the model's name and five cents, and asked to
   confirm before anything is sent.
2. **Given** the same request, **When** the maintainer declines, **Then** no request is sent, no file
   is written, and no ledger entry is created.
3. **Given** a model whose rate the tool does not know, **When** the maintainer runs it, **Then** the
   tool refuses rather than guessing a cost or spending an unknown amount.
4. **Given** a request that would exceed the budget this specification declares, **When** the
   maintainer runs it, **Then** the tool refuses and names both the budget and the overrun.

---

### User Story 2 - A learner can never cause an image to be generated (Priority: P1)

A learner opens the published course. Nothing they do, on any page, by any route, causes a generation
request, and nothing in what was shipped to them could make one.

**Why this priority**: This is a constitutional rule and the only one in this feature that costs real
money when it is broken. A generation endpoint reachable from the browser is somebody else's bill,
and a credential in the bundle is somebody else's bill without limit.

**Independent Test**: Search the built output for the generation host, for anything shaped like the
credential, and for any code path that would reach either; confirm the application's own source
cannot import the authoring tool.

**Acceptance Scenarios**:

1. **Given** a completed build, **When** the output is searched, **Then** it contains no generation
   endpoint address, no credential, and no reference to the authoring tool.
2. **Given** the application's source, **When** its imports are examined, **Then** no layer the
   application is built from can reach the authoring tool, and the check fails if one is added.
3. **Given** somebody adds a generation call to an application layer, **When** the gates run,
   **Then** they fail and name the file.
4. **Given** the ledger and the prompts, **When** they are searched, **Then** they contain no
   credential, because they are committed and the credential is not.

---

### User Story 3 - Imagery ships as course content and a missing file is caught (Priority: P2)

The maintainer commits a generated image under the convention. Content refers to it by its
identifier. The application serves it, and a reference to an asset that is not there stops the build
rather than reaching a learner as a broken picture.

**Why this priority**: Spec 006 writes the real content and cannot start until the convention exists.
A learner who meets a missing image meets a lesson with a hole in it, and the step may be the one
where the picture was the instruction.

**Independent Test**: Commit one image, point a step at it, build, and confirm it is served; then
point a step at an identifier with no file and confirm the build fails naming it.

**Acceptance Scenarios**:

1. **Given** an image committed under the convention, **When** content names its identifier, **Then**
   the application serves that file without assuming a file extension.
2. **Given** content naming an asset with no committed file, **When** the build runs, **Then** it
   fails and names the asset and the content that referred to it.
3. **Given** an image that has not been through the optimisation step, **When** it is committed,
   **Then** a gate refuses it rather than shipping a file larger than it needs to be.
4. **Given** the placeholder asset spec 004 committed, **When** this feature lands, **Then** it still
   resolves, because the lesson player must keep working.

---

### User Story 4 - The maintainer can account for every image and every dollar (Priority: P2)

Months later the maintainer asks what an image cost, what produced it, and whether the project is
inside the budget the roadmap declares. The answer is in the repository.

**Why this priority**: The roadmap commits the project to about 140 images and about $1.40, and each
spec declares its own count before implementation. Without a record those declarations are
assertions nobody can check afterwards.

**Independent Test**: Generate an image, then recover from the repository alone which model made it,
from what prompt, under which request identifier, and at what cost.

**Acceptance Scenarios**:

1. **Given** a generated image, **When** the ledger is read, **Then** it names the model, the prompt,
   the provider's request identifier, the cost, and when it was produced.
2. **Given** an image in the repository with no ledger entry, **When** the gates run, **Then** they
   fail: an image nobody can account for is an image nobody can reproduce or dispute.
3. **Given** a ledger entry whose image is no longer in the repository, **When** the gates run,
   **Then** they report it, so the record and the files cannot drift apart unnoticed.
4. **Given** the ledger, **When** its costs are totalled per specification, **Then** the totals can
   be compared with the roadmap's declared budgets.

---

### User Story 5 - The prototype is retired (Priority: P3)

The Spanish-named scripts at the repository root are gone, and anybody looking for the way to produce
an image finds one answer rather than two.

**Why this priority**: Two tools that both generate images, one of them outside every gate this
feature adds, means the guarantees above hold only for whoever picks the right one. It is last
because nothing depends on it, not because it is optional.

**Independent Test**: Confirm the prototype scripts are absent, that the documentation points at the
new tool, and that nothing in the repository still refers to them.

**Acceptance Scenarios**:

1. **Given** this feature has landed, **When** the repository root is listed, **Then** the prototype's
   scripts are not there.
2. **Given** the documentation, **When** a maintainer looks for how to produce an image, **Then** it
   describes one tool and names its gates.
3. **Given** the constitution and the agent guidance, **When** they mention the prototype, **Then**
   those mentions are corrected rather than left describing something that no longer exists.
4. **Given** the prototype's gallery page, **When** this feature lands, **Then** it is gone and
   nothing replaces it: reviewing generated images is not in scope here.

---

### Edge Cases

- **The credential is absent.** The tool says so plainly and stops. It does not fall back, retry, or
  send an unauthenticated request that would fail anyway.
- **The credential is malformed.** The tool says the shape is wrong without printing the value, and
  stops before spending.
- **A generation fails part-way through a set.** What succeeded is recorded and kept; what failed is
  reported with its request identifier; the maintainer is told the cost actually incurred, which is
  not the cost quoted.
- **The provider accepts a request and never returns a result.** The tool stops waiting after a
  stated time, records that the request was made, and says that money may have been spent, because
  it may have been.
- **An image is produced that the maintainer does not want.** Deleting it is expected; the ledger
  entry remains, since what was paid for was paid for whether or not it was used.
- **Two images are requested with the same identifier.** The second does not silently overwrite the
  first.
- **The optimisation step makes an image worse.** The maintainer can compare the original with the
  result *before* committing, since only the optimised file is committed and the original exists
  until they accept it. Once accepted, the original is gone and the comparison is no longer
  available: regenerating is the remedy, and it costs about a cent.
- **A prompt contains something that should not be committed.** The prompt is part of the ledger, so
  the same secret check that covers the built output covers the ledger.

## Requirements *(mandatory)*

### Functional Requirements

**Producing an image**

- **FR-001**: The tool MUST state the number of images, the model and the total cost, and MUST obtain
  the maintainer's confirmation, before sending any request.
- **FR-002**: The tool MUST refuse to spend when it does not know a model's rate, rather than
  guessing or proceeding.
- **FR-003**: The tool MUST refuse a request whose cost exceeds the budget declared for the
  specification it is being run for, naming the budget and the overrun.
- **FR-004**: The tool MUST read its credential from outside the repository, and MUST NOT print,
  log, or write it anywhere.
- **FR-005**: The tool MUST stop with a plain message when the credential is absent or malformed,
  without disclosing its value.
- **FR-006**: The tool MUST report, after a run that partly failed, what was produced, what failed,
  and the cost actually incurred.
- **FR-007**: The tool MUST stop waiting for a result after a stated period and MUST record that the
  request was made, so that spending without a result is visible rather than lost.
- **FR-008**: The tool MUST be documented in English and be the only way the repository produces an
  image.

**Keeping the application out of it**

- **FR-009**: The built output MUST NOT contain a generation endpoint address, a credential, or any
  reference to the authoring tool.
- **FR-010**: No layer the application is built from may reach the authoring tool, and a change that
  makes one able to MUST fail the gates.
- **FR-011**: A generation call added to an application layer MUST fail the gates, naming the file.
- **FR-012**: The checks behind FR-009 to FR-011 MUST run in continuous integration, not only on the
  maintainer's machine.

**Shipping imagery as content**

- **FR-013**: Imagery that ships as course content MUST live in one stated location under one stated
  naming convention.
- **FR-014**: An asset identifier MUST resolve to the file actually served without the application
  assuming a file extension.
- **FR-015**: Content naming an asset for which no file is committed MUST fail the build, naming the
  asset and the content that referred to it.
- **FR-016**: Every image that ships MUST have been through the optimisation step, and a gate MUST
  refuse one that has not.
- **FR-017**: Only the optimised file MUST be committed. The provider's original MUST NOT enter the
  repository, and a gate MUST refuse one that does.
- **FR-018**: The placeholder asset committed by spec 004 MUST continue to resolve.
- **FR-019**: The convention MUST accommodate both photographic imagery and line art, because
  printable templates in spec 008 are line art and the same identifier mechanism serves both.

**Accounting**

- **FR-020**: Every generated image MUST have a ledger entry naming the model, the prompt, the
  provider's request identifier, the cost and the time of production.
- **FR-021**: The ledger MUST be committed to the repository, and MUST contain no credential.
- **FR-022**: An image in the repository with no ledger entry MUST fail the gates.
- **FR-023**: A ledger entry whose image is absent MUST be reported.
- **FR-024**: The ledger MUST allow costs to be totalled per specification so they can be compared
  with the roadmap's declared budgets.

**Retiring the prototype**

- **FR-025**: The prototype's scripts MUST be removed from the repository.
- **FR-026**: Every reference to the prototype in documentation, the constitution and the agent
  guidance MUST be corrected.
- **FR-027**: The documentation MUST describe how to produce an image, what it costs, what the gates
  refuse, and what to do when a run fails part-way.
- **FR-028**: The prototype's gallery page MUST be removed and MUST NOT be replaced. Reviewing
  generated images is not part of this feature.

### Key Entities

- **Asset**: an image that ships as course content. Has an identifier that content refers to, one or
  more files actually served, and a kind, since photography and line art are served differently.
- **Ledger entry**: the record of one generation. Names the model, the prompt, the provider's request
  identifier, the cost, the time, and which specification's budget it was charged to.
- **Model rate**: what one output from a named model costs. Known rates are the only ones the tool
  will spend against.
- **Budget**: the image count and cost a specification declared before implementation, against which
  a run is checked.

## Success Criteria *(mandatory)*

- **SC-001**: A maintainer can produce an image and knows its cost before any money is spent, in
  every run, with no exception.
- **SC-002**: The published output contains no credential, no generation endpoint and no path to one,
  verified by a check that runs on every pull request.
- **SC-003**: A learner cannot cause a generation request by any action on any page, because the
  shipped output contains nothing that could make one.
- **SC-004**: Every image that ships can be traced from the repository alone to the model, prompt,
  request identifier and cost that produced it.
- **SC-005**: Content referring to an asset that does not exist never reaches a learner, because the
  build stops first.
- **SC-006**: The cost of all imagery produced can be totalled and compared with the roadmap's
  declared budget without consulting the provider.
- **SC-007**: One tool produces imagery for this repository, and the documentation names it.
- **SC-008**: This specification's own imagery costs no more than $0.10 for about ten images, and
  that figure is in the ledger.
- **SC-009**: A maintainer new to the repository can produce their first image by following the
  documentation alone.

## Assumptions

- **The provider stays Higgsfield.** The prototype uses it, the maintainer has an account with a
  billing alert at ten dollars a month, and the rates are known. The tool should not be built as a
  general abstraction over image providers; that is work nobody has asked for.
- **The maintainer is the only person who generates.** There is no shared credential, no team, and no
  need for per-person attribution in the ledger.
- **Ten images is enough to validate the pipeline.** They are for style tests and for proving the
  path end to end, not for the course, whose imagery belongs to spec 006.
- **Exceeding a budget is refused rather than warned about.** A warning that can be ignored is a
  budget that is not one. The maintainer can raise a declared budget deliberately, which is an edit
  to the roadmap and a visible decision.
- **Only the file that ships is committed.** The optimisation step produces it and the provider's
  original is discarded. The ledger keeps the model, the prompt and the request identifier, so
  regenerating costs about a cent an image, while 140 originals could add hundreds of megabytes to a
  history git never forgets and that cannot be trimmed without rewriting it. The maintainer chose
  this over keeping both.
- **A failed run costs what it costs.** The provider may charge for a request that produced nothing,
  so the tool reports the possibility rather than claiming a refund the project cannot verify.

## Dependencies

- Spec 001, for the build, the gates and continuous integration.
- Spec 002, for the content model that names assets.
- Spec 004, for the step image with required alternative text, the committed placeholder, and the
  address helper whose assumed file extension this specification replaces.

## Out of Scope

- The real course content and its imagery, which is spec 006.
- Printable templates, which is spec 008, though FR-019 keeps the convention able to carry them.
- Image optimisation in the browser at runtime, which belongs with performance in spec 012.
- Any generation capability in the published application, now or later. This is a constitutional
  rule, not a deferral.
- Video, which the prototype could also produce and the course does not use.
- A gallery or any other surface for reviewing generated imagery. The prototype had one and it is
  being retired without a replacement: the ledger records what was produced and from what prompt, and
  the images themselves are looked at in a file browser. Were this built it would be an interface
  that must never reach the published output, which is one more guarantee to keep for a convenience
  nobody has asked for yet. If visual review turns out to be needed it is a specification of its own.

## Image Budget

About ten images, about **$0.10**, for pipeline validation and style tests. They are produced by the
tool this specification builds, recorded in its ledger, and are not course content.
