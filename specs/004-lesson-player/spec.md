# Feature Specification: Lesson player

**Feature Branch**: `004-lesson-player`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "004 Lesson player. A learner can follow a lesson step by step on a
phone with busy hands."

## User Scenarios & Testing *(mandatory)*

The learner this is built for has fondant on their fingers. They are standing at a kitchen table
with a phone propped against something, and they cannot scroll a long page, pinch to zoom, or go and
fetch a tool they did not know they needed. Everything below follows from that.

This is also the first specification in which the engine has real work. Spec 002's rule that the
engine names no craft has held vacuously until now, because there was nothing in it. From here the
rule is load-bearing.

### User Story 1 - A learner follows a lesson step by step with busy hands (Priority: P1)

A learner opens a lesson and works through it one step at a time. Each step fills the screen: what
to do now, and nothing competing with it. Moving on takes one deliberate touch in a place they can
hit without looking closely and without a second hand.

**Why this priority**: This is the feature. A lesson a learner has to scroll and search is a lesson
they read once and then put the phone down.

**Independent Test**: Work through the sample lesson from first step to last on a phone-sized
screen, using one finger, without zooming.

**Acceptance Scenarios**:

1. **Given** a learner on any step, **When** they look at the screen, **Then** they see what to do
   now, which step this is out of how many, and a way forward and back.
2. **Given** a learner on any step but the first, **When** they go back, **Then** they return to the
   previous step as they left it.
3. **Given** a learner on the last step, **When** they finish, **Then** they are told the lesson is
   complete and what they have made, including whether it may be eaten.
4. **Given** any control a learner must touch, **When** it is measured, **Then** it is large enough
   to hit reliably with a finger.
5. **Given** a learner using a screen reader, **When** they move between steps, **Then** the new
   step and its position in the lesson are announced.

### User Story 2 - A learner never reaches a hazardous step without its precaution (Priority: P1)

A learner arrives at a step that involves heat, a blade or wire. The precaution is on the screen,
before the instruction, in full, without being tapped open.

**Why this priority**: P1, and the reason this specification is not only about convenience.
Constitution principle VI requires the precaution to come *before* the step. Specs 002 and 003 made
the data correct: a hazardous step cannot omit its precaution, and cannot carry it in one language
only. Neither of them put it on a screen. This specification is the first that can place it wrongly,
and placement is the whole of the obligation: a warning shown after the instruction, or folded
behind "read more", is a warning the learner meets after the cut.

**Independent Test**: Reach every hazardous step in the sample lesson by every route the player
offers, and confirm the precaution is visible before the instruction each time.

**Acceptance Scenarios**:

1. **Given** a step that declares a hazard, **When** it is displayed, **Then** its precaution appears
   before the instruction in reading order and is fully visible without any further action.
2. **Given** a step that declares a hazard, **When** a learner arrives at it by any route the player
   offers, including directly by address, **Then** scenario 1 still holds.
3. **Given** a step that declares a hazard, **When** the learner reads it with a screen reader,
   **Then** the precaution is announced before the instruction.
4. **Given** a step that declares no hazard but carries a precaution anyway, **When** it is
   displayed, **Then** the precaution is shown the same way. An author may be more cautious.
5. **Given** any step, **When** it is displayed, **Then** a tip is never shown in a way that could be
   mistaken for a precaution.

### User Story 3 - A learner gathers what they need before they start (Priority: P2)

Before the first step, a learner sees every material and tool the lesson needs, how much of each,
what may be substituted for what, how long the lesson takes and how hard it is.

**Why this priority**: P2 because a learner can finish a lesson without it, by reading ahead. It is
what stops them discovering at step four that they needed cornstarch, with hands they cannot wash
quickly.

**Independent Test**: Open the sample lesson and confirm every material, quantity, substitution and
tool in the content appears before the first step.

**Acceptance Scenarios**:

1. **Given** a lesson, **When** a learner opens it, **Then** they see its materials with quantities,
   its tools, its estimated time and its difficulty before any step.
2. **Given** a material with a stated substitute, **When** the materials are shown, **Then** the
   substitute is shown as a substitute for that material, never as a separate requirement.
3. **Given** a material that is not edible, **When** it is shown, **Then** it says so.
4. **Given** a lesson that needs no tool or no template, **When** it is shown, **Then** the empty
   list is omitted rather than shown empty.
5. **Given** a learner part-way through, **When** they want to check what they needed, **Then** they
   can return to the materials without losing their place.
6. **Given** a learner on the course page, **When** they look for a lesson, **Then** every lesson is
   listed by name and opens from there.

### User Story 4 - A learner who is interrupted comes back to where they were (Priority: P2)

A learner is interrupted, locks the phone, and comes back. The lesson opens on the step they were
on. They can also keep the screen from sleeping while their hands are busy.

**Why this priority**: P2 because the lesson is completable without it. It is what makes the player
usable in a real kitchen, where a learner is interrupted and where a phone sleeping mid-step means
touching it with dirty hands.

**Independent Test**: Reach a middle step, close the browser, reopen the lesson, and confirm the
step. Turn on the keep-awake option and confirm the screen does not sleep.

**Acceptance Scenarios**:

1. **Given** a learner on a middle step, **When** they close and reopen the lesson, **Then** it opens
   on that step.
2. **Given** a learner who has finished a lesson, **When** they open it again, **Then** they start at
   the beginning rather than at the end.
3. **Given** a learner who turns on the keep-awake option, **When** they leave the phone untouched,
   **Then** the screen stays on while the lesson is open.
4. **Given** a device or browser that refuses to keep the screen awake, **When** the learner turns
   the option on, **Then** they are told it is unavailable rather than left believing it is on.
5. **Given** a learner who turns the option off, or leaves the lesson, **Then** the screen sleeps
   normally again.

### Edge Cases

- A lesson with a single step: there is no "next", and the step is also the last.
- A step with no image: the layout does not leave a hole where one would have been.
- A precaution longer than the screen: it is still shown in full before the instruction. The
  instruction may be below the fold; the warning may not.
- A learner who switches language mid-lesson: they stay on the same step, as spec 003 requires of
  every page.
- A learner who opens a step number the lesson does not have: they are taken somewhere real rather
  than shown an empty step.
- Two lessons open on the same device: each remembers its own place.
- A learner who has never opened a lesson: it starts at the materials, not at step one.
- A step with both a tip and a precaution: they are distinguishable without reading them.
- A phone in landscape, or a very short screen: the precaution is still above the instruction.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A learner MUST be able to read one lesson step at a time, with one step shown at a
  time rather than a scrolling list of all of them.
- **FR-002**: Every step MUST show what to do, which step it is, and how many steps the lesson has.
- **FR-003**: A learner MUST be able to move to the next and previous step, and MUST NOT be offered
  a next step on the last or a previous step on the first.
- **FR-004**: Every control a learner touches MUST be at least 44 by 44 CSS pixels, with no two
  adjacent controls closer than 8 pixels.
- **FR-005**: A step's precaution MUST be displayed before that step's instruction, in reading
  order, in full, and without the learner taking any action to reveal it.
- **FR-006**: FR-005 MUST hold however a learner arrives at a step, including directly by its
  address.
- **FR-007**: A tip MUST be visually and semantically distinct from a precaution, and MUST NOT be
  placed where a precaution would be.
- **FR-008**: A step's hazards MUST be stated in words, not only as an icon or a colour.
- **FR-009**: Before the first step, a learner MUST see the lesson's materials with their quantities,
  its tools, its templates, its estimated time and its difficulty.
- **FR-010**: A material's substitutes MUST be shown as substitutes for that material.
- **FR-011**: A material that is not edible MUST be shown as not edible, and what the lesson produces
  MUST state whether it may be eaten.
- **FR-012**: An empty list of tools or templates MUST be omitted rather than rendered empty.
- **FR-013**: A learner MUST be able to return to the materials from any step and back again without
  losing their place.
- **FR-014**: The step a learner was on MUST be remembered per lesson, on their own device, without
  an account.
- **FR-015**: A lesson a learner has completed MUST reopen at its beginning.
- **FR-016**: A lesson a learner has never opened MUST open at its materials.
- **FR-017**: A learner MUST be able to turn on an option that keeps the screen awake while a lesson
  is open, and MUST be told when the device will not honour it.
- **FR-018**: The keep-awake option MUST be off unless the learner turns it on, and MUST stop when
  they leave the lesson.
- **FR-019**: Every step MUST be reachable at an address of its own, so a learner can return to or
  share the step they are on.
- **FR-020**: Moving between steps MUST be announced to assistive technology, including the new
  step's position in the lesson.
- **FR-021**: Every image MUST carry text describing what it shows, and a step without an image MUST
  NOT leave a gap where one would be.
- **FR-022**: The player MUST name no craft, material, occasion or decoration. It reads what the
  content declares and nothing else.
- **FR-023**: Every string the player shows MUST come from the internationalisation layer, and every
  piece of content text MUST be read in the locale of the page, as spec 003 requires.
- **FR-024**: Every lesson page MUST be pre-rendered in both locales, as every page is.
- **FR-025**: A learner MUST be able to reach every lesson from the course page, by name, without
  typing an address. A player nothing links to is a player a learner never finds.
- **FR-026**: Completion MUST be recorded when a learner reaches the end of a lesson, so that FR-015
  can distinguish a learner who finished from one who stopped on the last step.

### Key Entities

No new content entity. The player reads what spec 002 defined and spec 003 localised.

- **Lesson position**: which step of which lesson a learner was last on, **and whether they reached
  the end of it**, held on their device. Not part of the course; it belongs to the learner, like
  their language choice. The second half exists because FR-015 cannot be satisfied without it: a
  player that records only a step number cannot tell a learner who stopped on the last step from one
  who finished.
- **Screen-awake preference**: whether the learner has asked for the screen to stay on. Also theirs,
  also local.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner can complete the sample lesson from first step to last using one finger, on
  a 375-pixel-wide screen, without zooming or horizontal scrolling.
- **SC-002**: 100% of hazardous steps show their precaution above their instruction, by every route
  into the step, including directly by address.
- **SC-003**: No precaution requires an action to reveal it, and none is placed after the
  instruction it belongs to.
- **SC-004**: 100% of touch controls measure at least 44 by 44 pixels.
- **SC-005**: Every material, quantity, substitution, tool and template in a lesson's content appears
  before its first step.
- **SC-006**: A learner's place in a lesson survives closing and reopening the browser, for each
  lesson independently, and a finished lesson is distinguishable from one abandoned on its last step.
- **SC-007**: Every step of every lesson is reachable at its own address, pre-rendered, in both
  locales.
- **SC-008**: The player contains no name of any craft, material, occasion or decoration, in code.
  Comments are excluded, on the same terms as spec 002's SC-005.
- **SC-009**: Moving between steps is announced, and a precaution is announced before the
  instruction it precedes.
- **SC-010**: The number of pre-rendered pages equals the number of steps across all lessons, plus
  one materials page per lesson, times two locales.

## Image Budget

Generated imagery is produced by the maintainer before implementation begins, never by the
application and never by a learner.

| Need | Count | Resolution | Estimated cost |
| --- | --- | --- | --- |
| None. The image slot and its alternative text are built and verified with a placeholder asset committed to the repository. | 0 | n/a | $0.00 |

**Total for this specification: $0.00.**

`docs/ROADMAP.md` budgeted roughly eight images here, for one sample lesson. They are moved to spec
006, which brings the first real content, and the reason is sequencing rather than cost: spec 005
builds the imagery pipeline, and generating this feature's images before it exists would mean doing
that work by hand, outside the pipeline, and then doing it again. What this specification needs in
order to prove the image slot works is one placeholder asset, which is a committed test fixture and
not generated imagery. The roadmap is amended to match.

## Assumptions

- One step per screen, and a materials view before the first step. The alternative, a single
  scrolling lesson, is what the "busy hands" requirement rules out: a learner who cannot scroll
  accurately cannot keep their place in it.
- A step is a page of its own, at an address of its own. This follows spec 003's rule that the
  address states what is shown, and it is what lets a learner return to where they were after the
  phone has been locked for an hour.
- Progress means only which step of which lesson a learner was on. There is no mark of completion
  beyond that, no streak and no score: assessment is spec 010.
- The keep-awake option defaults to off and is remembered. Keeping a screen awake without being
  asked spends a learner's battery on a decision they did not make.
- Nothing is offline-capable in this specification. A learner with no connection is spec 012's
  concern.
- The sample lesson is the seed course's existing lesson, extended only as far as the player needs
  to be exercised. Real course material is spec 006.

## Dependencies

- Spec 002, merged: the lesson, step, material and decoration model the player reads, and the
  hazard-and-precaution rule it must now place correctly on a screen.
- Spec 003, merged: the locale segment every lesson page lives under, the catalogues every interface
  string comes from, and the rule that content text is read in the page's locale.

## Out of Scope

- Any assessment, checkpoint, score or streak, which is spec 010.
- Real course content and its imagery, which is spec 006.
- The imagery pipeline, which is spec 005.
- Printable templates, which is spec 008.
- Offline use, installability and performance hardening, which is spec 012.
- Any account, sync or payment, which the constitution puts out of scope for the project.
- Video, audio and timers that run on their own.
