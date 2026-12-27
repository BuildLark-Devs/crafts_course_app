# Feature Specification: Learner progress

**Branch**: `007-learner-progress` · **Created**: 2026-12-27 · **Depends on**: spec 004 (merged)
**Image budget**: none. This spec generates no image, declares no budget and spends nothing.

## Why this one is different

Every spec so far added something that was not there. This one changes something that is, on devices
that already hold a learner's work.

Spec 004 stored progress as one entry per lesson, holding a position and a flag, in the learner's own
browser. That was proportionate when the course was one placeholder lesson of three
steps. Spec 006 merged six lessons of forty-eight steps, so what is stored now stands between a learner and
several evenings of work — and this spec has to change it, because a position cannot say
which steps are done.

The existing reader discards anything it does not recognise, silently. That was never written down
as a decision; it is a comment explaining why starting over is kinder than an error. At three steps
it was. At forty-eight it is the thing this specification exists to prevent.

So the requirement that matters most here is not a feature. It is that **this course never deletes a
learner's record of their own work except when they ask it to.**

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner comes back a week later (Priority: P1)

Someone works through three steps of the fondant lesson on Tuesday, closes the tab, and opens the
site again the following Monday. The lesson offers to continue where they stopped. They take it, and
land on the step they were last reading — not the beginning, and not the furthest point they ever
reached.

**Why this priority**: it is the whole goal in one sentence, and nothing else in this spec is worth
anything if it fails.

**Acceptance scenarios**:

1. **Given** a learner left the fondant lesson on step 3, **when** they open that lesson's materials
   page, **then** it offers both to start again and to continue from step 3, and does not redirect.
2. **Given** a learner completed steps 1 to 4 and then went back to re-read step 2 before leaving,
   **when** they return, **then** they are offered step 2 — where they left off — while the record
   still shows four steps done.
3. **Given** a learner has never opened a lesson, **when** they open its materials page, **then** it
   offers only to start, and says nothing that reads like a failure.

### User Story 2 - Nobody's work is thrown away (Priority: P1)

A learner who used the site before this change opens it afterwards. Their place is still there. A
learner who opens a version of the site older than their stored record does not lose it either.

**Why this priority**: it is the harm this spec is written to prevent, and it is invisible when it
works, which is exactly why it needs stating as a requirement rather than left to care.

**Acceptance scenarios**:

1. **Given** a device holding progress in spec 004's shape, **when** the learner opens the site
   after this change, **then** their position is still offered to them.
2. **Given** a stored record this version cannot read — a newer shape, or a corrupted one — **when**
   the site loads, **then** it behaves as though there were no progress **and leaves the record
   where it is**, unaltered.
3. **Given** a learner uses the site in two tabs at once, **when** they complete a step in each,
   **then** neither tab's completions are silently lost.

### User Story 3 - A learner can see how far they have come (Priority: P2)

The course page shows how much of each unit, and of the whole course, is done. A lesson's page shows
how much of that lesson is done. The numbers mean completed steps, not steps glanced at.

**Why this priority**: seeing progress is the reason to keep it, but a learner who could resume and
saw no indicator would still have the thing they came for.

**Acceptance scenarios**:

1. **Given** a learner has finished two of six lessons, **when** they open the course page, **then**
   it says so, per unit and for the course.
2. **Given** a learner has started nothing, **when** they open the course page, **then** every
   indicator reads as not started rather than as zero of something, and nothing suggests they are
   behind.
3. **Given** a learner completes the last step of a lesson, **when** they confirm they have finished
   it, **then** the lesson counts as complete everywhere it is shown.

### User Story 4 - A learner can clear what is stored (Priority: P2)

Someone shares a tablet, or wants to run the course again from the start. They can clear one
lesson's progress, or all of it, and they are told plainly that it cannot be undone before it
happens.

**Why this priority**: a store with no way out is a store a learner cannot consent to. It is P2 only
because nothing is lost by it arriving with the indicators rather than before them.

**Acceptance scenarios**:

1. **Given** a learner asks to clear one lesson, **when** they confirm, **then** that lesson's
   record is gone and every other lesson's is untouched.
2. **Given** a learner asks to clear everything, **when** they confirm, **then** no progress remains
   and their language choice is **unchanged**.
3. **Given** a learner asks to clear something, **when** they have not yet confirmed, **then**
   nothing has been deleted, and the warning states that it cannot be undone without urgency,
   countdown or any suggestion that they will lose something else by waiting.

### User Story 5 - A learner whose browser cannot store anything is told (Priority: P3)

In a private window, or with storage full, nothing can be saved. The learner is told once, in plain
words, rather than discovering it a week later.

**Why this priority**: it affects few learners, and those it affects lose everything, so it is small
and not optional.

**Acceptance scenarios**:

1. **Given** storage is unavailable, **when** a learner reaches the first point where progress would
   have been saved, **then** they are told once that this browser cannot save their place.
2. **Given** storage is unavailable, **when** the learner moves through several more steps, **then**
   they are not told again.
3. **Given** storage is unavailable, **when** the learner uses the course, **then** nothing is
   broken: every lesson and every step still works.

### Edge Cases

- A stored record names a lesson the course no longer has. It is kept, ignored for display, and
  counted in nothing.
- A stored record names a step position beyond the lesson's length, because the lesson got shorter.
  The record is kept; the resume offer falls back to the last step that exists.
- A learner completes every step but never confirms the lesson finished. The lesson shows as
  in progress, and the course total does not count it, because completion is something the learner
  says and not something inferred from arrival.
- A learner clears everything while a second tab is open on a step.
- Storage works on write and fails later, part-way through the course.
- A learner opens a step address directly, having never opened the lesson.

## Requirements *(mandatory)*

### Functional Requirements

**What is kept**

- **FR-001**: The site MUST record, per lesson, which steps the learner has completed and which step
  they were last on.
- **FR-002**: A step MUST count as completed only when the learner moves on from it, and never
  merely because it was displayed.
- **FR-003**: The final step of a lesson MUST offer the learner a way to say they have finished, and
  a lesson MUST count as complete only when they have.
- **FR-004**: Resuming MUST return a learner to the step they were last on, which may be behind the
  furthest step they have reached.
- **FR-005**: The record MUST state which version of the shape it is in.
- **FR-006**: The record MUST NOT contain anything about when a learner did something. Completion is
  a set of steps, and merging two devices later needs no clock.
- **FR-007**: The record MUST identify lessons and steps by the identifiers the content already
  uses, so that a later synchronisation has something stable to merge on.

**What is never destroyed**

- **FR-008**: The site MUST NOT delete or overwrite a stored record it cannot read. It MUST behave
  as though there were no progress and leave that record intact.
- **FR-009**: Progress stored in spec 004's shape MUST be carried forward rather than discarded.
- **FR-010**: Where carrying it forward requires inferring which steps were completed, the site MUST
  only infer what the old shape actually implies, and the specification MUST say plainly that this
  is a reconstruction rather than a record.
- **FR-011**: Two tabs used at once MUST NOT silently lose one another's completions.
- **FR-012**: Nothing but an explicit reset MUST remove a learner's progress.

**What a learner sees**

- **FR-013**: The course page MUST show, per unit and for the whole course, how many lessons are
  complete.
- **FR-014**: A lesson's materials page MUST show how many of that lesson's steps are complete.
- **FR-015**: An indicator with nothing recorded MUST read as not started, and MUST NOT imply the
  learner is behind, late or failing.
- **FR-016**: Spec 004's resume offer MUST continue to offer rather than redirect.
- **FR-017**: Every string this spec adds MUST go through the i18n layer with a required half per
  locale, and no sentence may be assembled from two translated strings.

**Clearing**

- **FR-018**: A learner MUST be able to clear one lesson's progress.
- **FR-019**: A learner MUST be able to clear all progress.
- **FR-020**: Either MUST state, before it happens, that it cannot be undone, and MUST require a
  second, explicit confirmation.
- **FR-021**: That statement MUST NOT use a countdown, a deadline, or any suggestion that waiting
  costs the learner something.
- **FR-022**: Clearing progress MUST NOT change the learner's language choice, which is the only
  other thing this site stores. The screen-awake control keeps nothing between visits, so there is
  nothing there to protect — verified rather than assumed.
- **FR-023**: Clearing one lesson MUST leave every other lesson's record untouched.

**When storage will not work**

- **FR-024**: When progress cannot be saved, the learner MUST be told once, plainly, that this
  browser cannot save their place.
- **FR-025**: They MUST NOT be told again in the same visit.
- **FR-026**: Every lesson and step MUST remain fully usable when nothing can be saved.

**Where it stays**

- **FR-027**: Progress MUST never leave the learner's device. The published site MUST contain no
  code that sends it anywhere.
- **FR-028**: The build MUST establish FR-027 by a check, and the specification MUST record what
  that check proves and what it does not.
- **FR-029**: This spec MUST add no new dependency.
- **FR-030**: Any component this spec adds to the shared interface layer MUST be named in the plan
  with the reason it earns its place, because an existing test fails when the list changes so that
  somebody looks.

### Key Entities

- **Progress record**: everything stored for one learner on one device. Carries its shape version
  and a per-lesson record. Never leaves the device.
- **Lesson record**: for one lesson, the set of completed step positions, the step last visited, and
  whether the learner has said the lesson is finished.
- **Unit summary** and **course summary**: how many lessons are complete out of how many, computed
  from the record and the course, held nowhere.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner who stops mid-lesson and returns is offered their step, and reaches it in
  one action.
- **SC-002**: Progress written by the previous version of the site is still available to the learner
  after this change, in every one of the six lessons.
- **SC-003**: No stored record is deleted or rewritten by anything other than the learner's own
  explicit reset. Demonstrated by making the site read a record it does not understand and showing
  the record unchanged afterwards.
- **SC-004**: Two tabs completing different steps of one lesson end with both completions recorded.
- **SC-005**: The course page states lessons complete per unit and overall, and reads as not started
  before anything is done.
- **SC-006**: Clearing all progress leaves the language choice in place, shown by reading it
  afterwards, and removes every stored item this site owns other than that one.
- **SC-007**: With storage unavailable, a learner can still open every lesson and move through every
  step, and is told once.
- **SC-008**: Nothing in the published site sends a learner's progress anywhere, established by a
  check that names what it examined.
- **SC-009**: Both gates stay green and the dependency list is unchanged.

## Assumptions

Decisions taken here rather than asked, each with its reason, so that disagreeing with one is cheap.

- **A step is completed by moving on from it.** Displaying a step says nothing about whether the
  learner did it. Moving on is the nearest thing to an intention the site can observe without asking.
- **A lesson is completed by the learner saying so**, on the last step. Inferring it from arrival is
  what spec 004's `reachedEnd` did, and it counts a learner who clicked to the end as having made the
  decoration.
- **No timestamps.** The roadmap asks that a later synchronisation be *additive*. Completed steps are
  a set, and merging sets needs no clock. A time would make the record a log of when somebody was
  awake, which is a cost with no matching benefit, so it is not recorded.
- **Resume means last visited, not furthest reached.** A learner who went back to re-read step 2 was
  reading step 2 when they left.
- **An unreadable record is kept, not cleared.** This is the reversal at the centre of the spec.
- **The old shape is carried forward by reconstruction.** A position of 4 implies the learner moved
  on from steps 1 to 3; `reachedEnd` implies they reached the last step but not that they said they
  had finished. Nothing more is claimed, and the result may understate what a learner actually did by
  one step. Understating is the safe direction: it shows work left to do rather than crediting work
  nobody did.
- **Clearing progress does not clear the language choice.** It is not progress, and a learner
  clearing their place does not expect to be asked again which language they read. The specification
  first said "and the screen-awake preference"; checking found that control stores nothing between
  visits, so the claim was removed rather than planned around.
- **Storage failure is reported once per visit**, because a message on every step is noise that
  teaches a learner to ignore messages.

## Dependencies

- Spec 004, merged: the lesson player, and the resume offer that the materials page makes rather than
  forcing.
- Spec 006, merged: six lessons of eight steps, which is what makes the stored record worth keeping.
- Spec 003, merged: the i18n layer every new string goes through.
- The layer rules R1 to R8. A per-course indicator needs to know which lessons exist, which is
  content knowledge, and only the composition root may hold it.

## Out of Scope

- Any account, any server, any synchronisation between devices. This spec must only avoid making one
  impossible later.
- Practice questions (spec 010), the final project and gallery (spec 011), any further unit of
  content.
- Any change to the layer rules, the i18n layer or the imagery pipeline.
- Exporting or importing progress as a file.

## Image Budget

None. No image is generated, no budget is declared in `imagery/budgets.json`, and nothing in this
spec can spend.
