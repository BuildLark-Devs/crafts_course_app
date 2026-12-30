# Feature Specification: Practice checkpoints

**Feature Branch**: `010-practice-checkpoints`

**Created**: 2026-12-30

**Status**: Draft

**Input**: User description: "010 Practice checkpoints. A learner can check their understanding before spending materials on a mistake. Short checks tied to lesson outcomes, immediate feedback with the reason, and contribution to progress without gating the next lesson."

## Why this specification keeps the roadmap's number and drops one of its promises

The roadmap budgets **12 images and $0.12** for this feature and says a checkpoint will contribute
to progress. One of those survived being checked against the repository and the other did not.

**The twelve images are right, for a reason the roadmap did not give.** There are sixty photographs
in this course and every one of them shows the correct state: *hands working a ball of white fondant
until it gives easily*, *a washed flower cutter and craft knife drying on a cloth, both free of
paste*. The mistakes are written down — *too much cornstarch dries the paste and makes it crack
later*, *a crease left in the ball is a crack later* — and **photographed nowhere**. So a comparison
question has no wrong half to show, and two correct photographs compared teach nothing. One matched
pair for each of the six lessons is twelve pictures. The figure stands; `imagery/budgets.json` and
the roadmap's table already agree on it, and nothing has to move.

**The contribution to progress does not survive.** Spec 007 stores exactly which steps a learner
completed and whether each lesson is finished, under a key whose name carries its shape version, and
forbids any time in the record. An answer to a question is not a step a learner did. Storing one
would mean a new key by name, a migration, and merge rules for something that has none sensible —
two devices answering the same question differently cannot both be kept, and keeping the later one
discards a learner's actual latest thought just as surely. **So nothing is stored, and FR-030
corrects the roadmap entry** the way spec 009 corrected its own budget. What a checkpoint contributes
is understanding, before the paste is cut, which is the goal the roadmap states one line earlier.

**There is no question in the content model.** A step declares an instruction, an optional picture, a
tip, hazards and a precaution; a lesson declares a title, one objective sentence, materials, tools,
templates, a cover, steps and what it produces. Nothing can hold a question and nothing is called an
outcome. This is the fourth time: spec 006 found `Lesson` had no cover, spec 008 found `Decoration`
had no size, spec 009 found it had no picture. The model gains a checkpoint, and each question names
the **step** it checks rather than an outcome nobody declares, because a step is a thing a learner
just read and a gate can find.

## Clarifications

None yet. Three decisions in Assumptions contradict a committed artefact or cost money, and are
listed in the quality checklist's notes as the ones the maintainer must agree or reject.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner checks what they understood before cutting into the paste (Priority: P1)

A learner has read a lesson. Before they spend paste, glue or an hour on it, they open the lesson's
checkpoint and answer two or three short questions about what the lesson just told them.

**Why this priority**: This is the whole feature. Everything else is how it is reached, what it says
back, and what it refuses to do.

**Independent Test**: Open a lesson's checkpoint, answer its questions, and confirm every question
belongs to that lesson and names a step that lesson has.

**Acceptance Scenarios**:

1. **Given** a lesson, **When** the learner opens its checkpoint, **Then** every question of that
   checkpoint is shown, each with its prompt and its options.
2. **Given** a checkpoint, **When** the learner counts its questions, **Then** there are at least one
   and at most three.
3. **Given** a question, **When** the learner reads it, **Then** exactly one of its options is the one
   the course would choose, and which one is never ambiguous.
4. **Given** any lesson in the course, **When** a learner looks for its checkpoint, **Then** there is
   one.

### User Story 2 - A learner who answers is told why, whichever answer they gave (Priority: P1)

The learner picks an option. The course says whether that is the one it would choose and, either way,
**why that option is what it is** — not merely that it was right or wrong.

**Why this priority**: *Immediate feedback with the reason* is the roadmap's phrase, and a check that
only says *no* teaches a learner to guess again rather than to understand.

**Independent Test**: Answer every option of every question and confirm each one produces its own
reason, and that a wrong answer also reaches the reason for the right one.

**Acceptance Scenarios**:

1. **Given** a question, **When** the learner chooses the option the course would choose, **Then** the
   course says so and gives the reason that option is right.
2. **Given** a question, **When** the learner chooses any other option, **Then** the course says the
   answer is a different one, gives the reason that option is wrong, **and** gives the reason the
   right one is right.
3. **Given** an answered question, **When** the learner changes their answer, **Then** the new
   answer's reason replaces the old one and nothing counts how many times they changed it.
4. **Given** any option of any question in the course, **When** it is examined, **Then** it carries a
   reason in both languages.

### User Story 3 - A learner with no scripts reads the whole check and its answers (Priority: P1)

A learner on a slow connection, an old browser, or with scripts off opens a checkpoint. They see every
question, and under each a disclosure they can open to read every option, the answer and every reason.

**Why this priority**: The site is fully pre-rendered and there is no server. Spec 009 established
that a control a learner can click which does nothing is worse than no control. A question whose
answer cannot be reached is worse still: it is a test with no way to learn from it.

**Independent Test**: Load a checkpoint with scripts disabled and confirm every question, every
option, the answer and every reason are reachable, and that nothing on the page is a control that does
not work.

**Acceptance Scenarios**:

1. **Given** scripts are disabled, **When** the learner opens a checkpoint, **Then** every question of
   it is shown.
2. **Given** scripts are disabled, **When** the learner opens a question's disclosure, **Then** the
   options, the answer and every reason are shown.
3. **Given** scripts are disabled, **When** the learner looks for a way to choose an option, **Then**
   there is none — not a disabled one, not an inert one, none.
4. **Given** scripts are enabled, **When** the page has loaded, **Then** the learner can choose an
   option, and the disclosure still works.

### User Story 4 - A learner reaches the check, and is never stopped by it (Priority: P2)

The learner finds the checkpoint from the lesson they are reading and from the end of its last step.
They may ignore it entirely. Nothing in the course waits for an answer.

**Why this priority**: *Without gating the next lesson* is the roadmap's constraint, and the easiest
way to break it is to put the checkpoint where a learner has to pass through it.

**Independent Test**: Walk the whole course without answering a single question and confirm every
lesson, every step and every design remains reachable.

**Acceptance Scenarios**:

1. **Given** a lesson, **When** the learner reads it, **Then** its checkpoint is offered, in one step.
2. **Given** the last step of a lesson, **When** the learner reaches it, **Then** the checkpoint is
   offered beside the control that finishes the lesson and never in place of it.
3. **Given** a learner who has answered nothing, **When** they go to the next lesson, **Then** nothing
   stops them and nothing tells them they have skipped anything.
4. **Given** a checkpoint's address, **When** it is opened directly, **Then** it loads, and the way
   back to its lesson is a link on the page.
5. **Given** the checkpoint, **When** a learner looks at it, **Then** it is not one of the lesson's
   numbered steps and no step's address has changed.

### User Story 5 - A learner sees the mistake photographed beside the thing done right (Priority: P2)

For each lesson, one question shows two pictures — the fault and the thing done well — and asks which
is which.

**Why this priority**: *Before spending materials on a mistake* is what a photograph of the mistake
does better than any sentence. It is P2 because the checks work without it and it is what costs money.

**Independent Test**: Confirm each lesson's checkpoint holds exactly one comparison, that its two
pictures are a matched pair made for it, and that each has alternative text in both languages.

**Acceptance Scenarios**:

1. **Given** a comparison question, **When** it is shown, **Then** it has exactly two options and each
   one carries its own picture.
2. **Given** a comparison question, **When** its pictures are examined, **Then** both resolve to
   assets the manifest declares and each has alternative text in both languages.
3. **Given** a comparison question, **When** a learner chooses either picture, **Then** the reason
   names what is visible in it, so the learner can see the fault and not merely be told of it.
4. **Given** the course, **When** its comparisons are counted, **Then** there are six, one per lesson,
   and twelve pictures were made for them.

### Edge Cases

- **A question that names a step the lesson does not have.** Refused by the build, naming the lesson,
  the question and the position. An author renumbering steps is exactly when this happens.
- **A declared answer that is none of the question's options.** Refused by the build, naming the
  question and the answer. This is the single most likely authoring mistake and the one a reader
  cannot see.
- **Two options of one question sharing an identifier.** Refused by the build. Otherwise the declared
  answer is ambiguous and the course would silently pick one.
- **A checkpoint with no question, a comparison with one picture, an option with no reason.** None is
  representable; they cannot be written down, so no rule is needed.
- **More than three questions.** Refused by the build. *Short* is the only promise the roadmap makes
  about length and a number is the only testable form of it.
- **A learner who answers and then reloads.** Their answers are gone, and the page says plainly that
  nothing here is kept. This is a cost of storing nothing and is stated rather than hidden.
- **A learner who opens the disclosure before answering.** Permitted. Nothing is withheld from
  somebody who has not answered, exactly as spec 008 withholds nothing from a learner who has not
  measured.
- **A question about a step that carries a hazard.** It uses the caution the course already has, word
  for word. A check never writes a second wording of a safety warning.
- **Two tabs open on the same checkpoint.** They do not see each other, because nothing is stored.
  Neither can overwrite the other, which is the point.

## Requirements *(mandatory)*

### Functional Requirements

**What a checkpoint is**

- **FR-001**: Every lesson MUST declare a checkpoint. A lesson without one MUST NOT be
  representable, so that *a learner can check their understanding* is true of every lesson rather
  than of some.
- **FR-002**: A checkpoint MUST hold at least one question, and this MUST be unrepresentable to
  violate rather than refused by a rule.
- **FR-003**: A checkpoint MUST hold at most three questions, and the build MUST refuse more, naming
  the lesson and the number found.
- **FR-004**: A checkpoint MUST declare nothing about scores, marks, passing, retries or time.
- **FR-005**: A checkpoint MUST NOT be one of its lesson's numbered steps, and adding or removing one
  MUST change no step's address.

**What a question is**

- **FR-006**: A question MUST declare the position of the step it checks, and the build MUST refuse a
  position the lesson does not have, naming the lesson, the question and the position.
- **FR-007**: A question MUST declare a prompt, in both languages, with neither half blank.
- **FR-008**: A question MUST declare two or more options, each with an identifier, a label in both
  languages, and a reason in both languages.
- **FR-009**: A question MUST declare which option is the answer, by that option's identifier, so
  that exactly one answer exists by construction. A question with no correct answer and a question
  with every answer correct MUST both be unrepresentable.
- **FR-010**: The build MUST refuse a declared answer that names no option of its question, naming
  the question and the answer.
- **FR-011**: The build MUST refuse two options of one question that share an identifier, naming the
  question and the identifier.
- **FR-012**: Two kinds of question MUST exist and MUST be distinguished in the model and not in the
  interface: a **text question**, whose options carry no picture, and a **comparison**, whose options
  each carry one.
- **FR-013**: A comparison MUST have exactly two options and each MUST carry a picture with
  alternative text in both languages. A comparison with one picture, or with an unillustrated option
  beside an illustrated one, MUST NOT be representable.
- **FR-014**: Every picture a question references MUST resolve to an asset the manifest declares, and
  the build MUST refuse one that does not, naming the question.
- **FR-015**: An option's reason MUST say why that option is what it is. For the answer this means why
  it is right; for any other option, why it is wrong.

**What a learner is told**

- **FR-016**: On choosing an option, the course MUST say whether it is the one the course would
  choose, and MUST give that option's reason.
- **FR-017**: On choosing an option that is not the answer, the course MUST also give the answer's
  reason, so the learner is not left to search for it.
- **FR-018**: A learner MUST be able to change an answer as often as they like, and the course MUST
  NOT count, limit or remark upon how many times.
- **FR-019**: The course MUST NOT show a score, a count of right answers, a percentage, a mark, a
  grade, a streak, a time taken, a pass or a fail, and MUST NOT compare one learner with another.
- **FR-020**: With nothing answered, a checkpoint MUST NOT state a count of what is unanswered, by
  the same rule spec 007 set for a lesson not started.
- **FR-021**: A checkpoint MUST state plainly that nothing a learner does on it is kept.
- **FR-022**: Where a question concerns a step that declares a hazard, the caution MUST be the one
  the course already states, word for word, and MUST NOT be re-worded.

**Reaching it, and not being stopped by it**

- **FR-023**: Each checkpoint MUST have an address of its own, which is pre-rendered, can be opened
  directly, bookmarked and shared.
- **FR-024**: The address MUST NOT carry a question's position, so that adding or removing a question
  changes no address.
- **FR-025**: A lesson MUST offer its checkpoint, reachable in one step from the lesson.
- **FR-026**: The last step of a lesson MUST offer its checkpoint beside the control that finishes the
  lesson, never in place of it.
- **FR-027**: A checkpoint MUST offer the way back to its lesson as a link on the page.
- **FR-028**: Nothing in the course MUST require an answer. Every lesson, step, design and template
  MUST stay reachable for a learner who answers nothing, and no part of the course MUST tell such a
  learner that they have skipped something.
- **FR-029**: Answering MUST change nothing about which step a learner has completed or whether a
  lesson is finished.

**What is not kept**

- **FR-030**: Nothing this feature adds MUST write to stored progress, and no answer MUST be stored
  anywhere. The roadmap's statement that a checkpoint contributes to progress MUST be corrected in
  `docs/ROADMAP.md` to say what this specification does instead.
- **FR-031**: Spec 007's stored record MUST be unchanged in shape, key and content, and its guarantee
  that the record holds no time MUST keep holding.

**Without scripts**

- **FR-032**: With no scripts running, a checkpoint MUST show every question, and every option, the
  answer and every reason MUST be reachable through an element that works without scripts.
- **FR-033**: With no scripts running, a checkpoint MUST offer no way to choose an option — not a
  disabled control, not an inert one, none. Nothing a learner can act on MUST be present that cannot
  work.
- **FR-034**: Nothing MUST be withheld from a learner who has not answered. The answer and the reasons
  MUST be reachable before answering as well as after.

**The pictures**

- **FR-035**: Each lesson's checkpoint MUST hold exactly one comparison, giving six in the course.
- **FR-036**: A comparison's two pictures MUST be a matched pair made for it: the same subject, the
  same framing and the same distance, differing in the fault being shown.
- **FR-037**: A comparison picture MUST NOT be an existing step photograph. A picture framed to
  illustrate an instruction and one framed to be compared answer different questions, and placing
  them side by side teaches the framing rather than the fault.
- **FR-038**: Twelve pictures MUST be produced for this feature and **$0.12** MUST be the cost, which
  is what `imagery/budgets.json` and the roadmap's table already declare. Neither MUST change, and
  the roadmap's total MUST stay 140 images and $1.40.
- **FR-039**: No picture MUST be generated before the maintainer has seen what is to be made and what
  it costs, and has said yes.

**Honesty about the checks**

- **FR-040**: This specification MUST state which of its claims a gate establishes and which only a
  person can, and MUST NOT carry a check that appears to verify more than it does.
- **FR-041**: Whether a question is a fair check of its step, whether a comparison's picture shows the
  fault it claims, whether a reason explains rather than asserts, and whether the Spanish carries the
  same care as the English MUST all be recorded as a person's judgement.

### Key Entities *(include if feature involves data)*

- **Checkpoint**: what a lesson offers a learner to check their understanding. Declares its questions
  — at least one, at most three — and nothing else. Belongs to exactly one lesson.
- **Question**: one thing a learner is asked. Declares the step it checks, a prompt, its options and
  which option is the answer. Is either a text question or a comparison; the two differ in whether
  their options carry pictures, and that difference is in the model.
- **Option**: one thing a learner can choose. Declares an identifier, a label and a reason. Exactly
  one option of a question is named by that question as the answer; the identifier is how it is
  named, so that no option needs to declare its own correctness and no two can disagree.
- **Comparison picture**: the picture an option of a comparison carries, with its alternative text.
  Half of a matched pair made for that question and for nothing else.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every lesson in the course has a checkpoint, and every checkpoint has between one and
  three questions.
- **SC-002**: Every question names a step its lesson has, and every declared answer names an option
  of its own question.
- **SC-003**: Every option of every question carries a reason in both languages, with neither half
  blank.
- **SC-004**: Choosing any option shows that option's reason; choosing an option that is not the
  answer also shows the answer's reason.
- **SC-005**: No part of the feature shows a score, a count, a percentage, a mark, a streak, a time or
  a comparison between learners.
- **SC-006**: With scripts disabled, every question, option, answer and reason on a checkpoint is
  reachable, and the page offers no way to choose an option.
- **SC-007**: A learner who answers nothing can reach every lesson, every step, every design and every
  template, and is told nowhere that they have skipped anything.
- **SC-008**: A checkpoint's address can be opened directly, reloaded and shared, and no step's
  address changed when checkpoints were added.
- **SC-009**: Nothing this feature adds writes to the stored progress record, which keeps its key, its
  shape and its guarantee of holding no time.
- **SC-010**: A checkpoint with no question, a comparison with other than two pictures, an option with
  no reason, a question with no answer and a question whose every answer is correct are each
  impossible to write down rather than refused at build time.
- **SC-011**: An answer naming no option, a step position a lesson does not have, two options sharing
  an identifier, more than three questions, and a picture no manifest declares each fail the build,
  each naming what is wrong and where.
- **SC-012**: Twelve pictures were produced and $0.12 was spent, the roadmap and the budget file agree
  on 12 and $0.12 without either being edited, and the total stays 140 images and $1.40.
- **SC-013**: Each comparison's two pictures are a matched pair showing the same subject at the same
  distance and differ in the fault shown. **This is a person's judgement and no gate establishes it.**
- **SC-014**: Both gates stay green and the dependency list is unchanged.

## Dependencies

- **Spec 004, lesson player** (merged). Supplies the lesson and step addresses a checkpoint sits
  beside, the rule that the engine owns order while the interface owns addresses, and the rule that a
  component receiving blocks never arranges them itself.
- **Spec 007, learner progress** (merged). Supplies the stored record this feature reads nothing from
  and writes nothing to, and the rule that nothing in this course is a judgement.
- **Spec 002, content model** (merged). Supplies the lesson and step this feature extends, the
  identifier and reference vocabulary, and the registry that records what an optional field means when
  absent.
- **Spec 003, internationalisation** (merged). Supplies the required half per locale, the absence of
  any fallback between locales, and the rule that a sentence is one translatable unit.
- **Spec 005, imagery pipeline** (merged). Supplies the manifest, the declared origin, the ledger and
  the spending controls the twelve pictures go through.
- **Spec 009, design library** (merged). Supplies the precedent for rendering a control only after
  mount, for a built test that asserts a control's absence, and for correcting a committed artefact
  when the repository disagrees with it.

## Out of Scope

- The final project and personal gallery, which is spec 011.
- Hardening, which is spec 012.
- Growing the design catalogue, which is spec 013.
- Any new lesson, step, decoration or occasion. The six lessons and forty-eight steps are what the
  checkpoints check.
- Any change to the layer rules, the internationalisation layer, spec 007's progress store, or the
  imagery pipeline's spending controls.
- Any change to spec 008's printable sheets.
- Anything that scores, ranks, certifies, awards or compares one learner with another.
- Remembering an answer, in any form, anywhere.
- A question whose answer is free text, which cannot be checked without judging a learner's words.
- Questions authored by a learner, and any way to add a question without changing the content.

## Assumptions

Each of these was decided rather than discovered, with what was rejected beside it.

- **A checkpoint belongs to a lesson and is required of every lesson.** Rejected: optional, which
  would make *every lesson can be checked* uncheckable and would need a row in spec 002's
  optional-field registry stating what absence means; and a checkpoint per step, which would be
  forty-eight checks for a course of six lessons and is not *short*.
- **A question names the step it checks, not an outcome.** Rejected: adding a list of outcomes to the
  lesson, which would be a second description of what the lesson teaches, free to drift from the steps
  with nothing keeping the two in step.
- **Exactly one correct answer, named by the question.** Rejected: a correctness flag on each option,
  which can express no correct answer and every answer correct, both of which then need a rule to
  catch what a different shape makes impossible.
- **Nothing is stored.** Rejected: a new `v3` key with a migration, which is most of a specification
  on its own, has no sensible merge for an answer, and would store the one thing — how a learner
  performed — that FR-019 says the course must not reason about. **This contradicts the roadmap and
  FR-030 corrects it.** The cost is real and stated: a learner who reloads loses their answers.
- **The answer and the reasons are in the page for everyone, revealed by a disclosure.** Rejected:
  hiding them behind a control that needs scripts, which would leave a learner without scripts holding
  a question they cannot learn from; and showing them unconditionally, which would make choosing
  pointless for everyone.
- **One comparison per lesson, twelve new pictures, $0.12.** Rejected: six pictures reusing an
  existing step photograph as the right half, because the two halves would differ in framing and the
  comparison would teach the framing; and no comparison at all, which drops what the roadmap names and
  what a photograph does better than prose.
- **The checkpoint gets an address of its own.** Rejected: a numbered step, which would renumber every
  step after it and break every bookmark; and a section of the lesson page, which a learner meets
  before the lesson rather than after it.
- **One new component.** Rejected: a component per question kind, which would be two places for the
  order of a prompt, a picture, the options and the reasons to be decided, and they would eventually
  disagree.
