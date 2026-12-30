# Feature Specification: Printable templates

**Branch**: `008-printable-templates` · **Created**: 2026-12-30 · **Depends on**: specs 002 and 004
**Image budget**: none. Templates are drawn, not generated. This spec declares no budget and cannot
spend.

## Why this one is different

Every spec so far was checkable on a screen. This one makes a claim about the physical world — *this
line is sixty millimetres* — and then hands it to somebody else's printer.

The course cannot see that printer. Browsers and printers scale by default: fit to page, shrink to
margins, a driver set to something a year ago and forgotten. A sheet that claims to be to scale and
comes out at 94% gives a learner a flower an eighth too small, and worse, it gives them a course that
told them something untrue. The constitution's sixth principle is honest and safe instruction, and
this is the first spec where honesty requires admitting what the course cannot know.

So the central decision is not about templates. It is this: **the course does not tell a learner a
sheet is to scale. The sheet tells the learner, and the learner checks it.** Every template carries
its own measurable proof, and until that proof is measured the course claims nothing.

Two other facts shape it. **Nothing in this course can currently hold a physical size.** Pictures are
counted in pixels and a decoration does not know how big it is, so a template is not an existing
picture with a new label on it. And **a printed sheet is paper with ink on it**, while fondant is
eaten.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner cuts a shape to the right size (Priority: P1)

Someone making the five basic shapes opens the lesson, prints its template, lays a barrier over it,
and cuts around the outline. The piece is the size the course said it would be.

**Why this priority**: it is the goal in one sentence. Everything else exists to make it true.

**Acceptance scenarios**:

1. **Given** a lesson whose decoration has a template, **when** the learner opens the lesson,
   **then** the template is offered, with what it is for.
2. **Given** the learner prints it on A4, **when** they measure the printed outline, **then** it is
   the size the template declares.
3. **Given** the learner prints the same template on US Letter, **then** the outline is the same
   size on both; only the paper differs.

### User Story 2 - A learner finds out their printer lies (Priority: P1)

Somebody prints a template with their printer set to fit-to-page. The sheet itself shows them it
came out wrong, says what to change, and they print it again.

**Why this priority**: without it, user story 1 is a claim the course cannot keep, and a learner
would discover the error only in the finished piece.

**Acceptance scenarios**:

1. **Given** any printed template, **when** the learner looks at it, **then** it carries a measuring
   reference with its true length written on it, which they can check with any ruler.
2. **Given** the reference measures short or long, **when** the learner reads the sheet, **then** it
   says plainly what to change and that they should print it again — without blame and without
   suggesting they have lost anything by it.
3. **Given** the learner has not yet checked, **when** they read the course, **then** nothing in it
   has told them the sheet is to scale. It tells them how to find out.
4. **Given** the reference measures right, **then** the sheet is right, and the learner has proof of
   that sheet rather than of a setting.

### User Story 3 - A learner does not put ink in food (Priority: P1)

Somebody about to work on top of a printed template is told, before they start, to put a barrier
between the paper and anything that will be eaten.

**Why this priority**: it is a safety statement about food, and this course states edibility
everywhere else. P1 because it costs nothing and omitting it is how somebody eats printer ink.

**Acceptance scenarios**:

1. **Given** a template for a decoration declared edible, **when** the learner sees the template,
   **then** they are told to work on a barrier over it rather than on the paper.
2. **Given** a template for a decoration that is not edible, **then** the statement is not shown,
   because it is about food and there is none.
3. **Given** the statement, **when** it is read in either language, **then** it names what to use
   and does not rely on the learner inferring the danger.

### User Story 4 - A learner takes the template somewhere else (Priority: P2)

Somebody wants the file: to print at a copy shop, to keep, or to print from a different device.

**Why this priority**: printing from the page covers most learners; this covers the rest, and it is
small.

**Acceptance scenarios**:

1. **Given** a template, **when** the learner asks for the file, **then** they get the same drawing
   the page prints, carrying the same measuring reference.
2. **Given** the file printed from anywhere, **then** the reference still proves that sheet.

### User Story 5 - A learner has a black-and-white printer (Priority: P2)

Somebody prints on a monochrome printer, or in draft, and the template is still usable.

**Why this priority**: most home printers are monochrome and ink is expensive; a template that needs
colour is a template most learners cannot use.

**Acceptance scenarios**:

1. **Given** a template printed in black and white, **then** every line it needs is visible and
   every distinction it makes is still legible.
2. **Given** any template, **then** no distinction it makes depends on colour alone.

### Edge Cases

- A template drawn larger than will fit on the smaller of the two papers.
- A template bound to a decoration the catalogue does not have.
- A template whose declared size and whose drawing disagree.
- A decoration with no template: the lesson must not look broken or incomplete.
- A learner printing with margins set so wide that the drawing is clipped.
- A learner who prints the template page from a phone.

## Requirements *(mandatory)*

### Functional Requirements

**What a template is**

- **FR-001**: A template MUST declare the decoration it is for, and that decoration MUST exist. A
  template bound to nothing MUST fail the build.
- **FR-002**: A template MUST declare the size, in millimetres, that its drawing occupies on paper.
- **FR-003**: That size MUST be a property of the **template**, not of the decoration. A decoration
  can be made at many sizes, and fixing one in the catalogue would be a claim this course cannot
  support. The template says how big *this drawing* is, which is a fact about the drawing.
- **FR-004**: A template whose declared size disagrees with its drawing MUST fail the build.
- **FR-005**: A decoration MAY have no template, and a lesson whose decoration has none MUST read as
  normal rather than as missing something.

**Where it comes from**

- **FR-006**: The origin of every asset MUST be stated by whoever added it, not inferred from
  whether money was spent. Today it is inferred from the spending ledger, which cannot tell a drawn
  template from a test placeholder, and calling a shipped template a test fixture would make one
  word mean two things.
- **FR-007**: A drawn asset MUST be a third kind of origin, distinct from one that was generated and
  from one that exists only for tests.
- **FR-008**: A template MUST NOT have a spending-ledger entry, and the build MUST refuse one that
  does.

**Scale, and who claims it**

- **FR-009**: Every printed template MUST carry a measuring reference: a marked length with its true
  size written beside it, which a learner can check with any ruler.
- **FR-010**: The reference MUST be on the template sheet itself, not on a separate page. A separate
  calibration page proves a setting at the moment it was printed; a reference on the sheet proves
  **that sheet**.
- **FR-011**: The course MUST NOT state that a template is to scale. It MUST state how the learner
  can find out.
- **FR-012**: Before printing, the learner MUST be told that printers commonly resize, and that the
  sheet will show them whether theirs did.
- **FR-013**: When the reference does not measure right, the sheet MUST say what to change and that
  the learner should print again. It MUST NOT blame them, and MUST NOT suggest that waiting or
  reprinting costs them anything.

**Paper**

- **FR-014**: Every template MUST fit within the area printable on both A4 and US Letter, and the
  build MUST refuse one that does not.
- **FR-015**: The same template MUST print at the same size on both papers. Only the margins differ.
- **FR-016**: A template MUST NOT be scaled to fit, ever. Scaling forfeits the only thing a template
  is for.

**Ink and food**

- **FR-017**: Where a template is for a decoration declared edible, the learner MUST be told to work
  on a barrier laid over the sheet rather than on the paper.
- **FR-018**: That statement MUST be derived from the decoration's declared edibility, not written
  into each template by hand, so that a new edible decoration cannot acquire a template without it.
- **FR-019**: It MUST name what a barrier is, rather than leaving the learner to work it out.

**Legibility**

- **FR-020**: A template MUST be legible printed in black and white.
- **FR-021**: No distinction a template makes MUST depend on colour alone.

**Getting it**

- **FR-022**: A learner MUST be able to print a template from the course without downloading
  anything.
- **FR-023**: A learner MUST also be able to obtain the file itself.
- **FR-024**: Both MUST yield the same drawing, with the same measuring reference.

**Everything else**

- **FR-025**: Every string this spec adds MUST go through the i18n layer with a required half per
  locale, and no sentence may be assembled from two translated strings.
- **FR-026**: Measurements shown to a learner MUST be stated in a way both a metric and an
  inch-using reader can act on.
- **FR-027**: This spec MUST add no new dependency.
- **FR-028**: Any component this spec adds to the shared interface layer MUST be named in the plan
  with the reason it earns its place.
- **FR-029**: The specification and plan MUST record what the build can establish about a template
  and what it cannot, rather than implying a gate checks something it does not.

### Key Entities

- **Template**: a drawing meant to be printed at a known size and worked on top of. Declares the
  decoration it is for, the size its drawing occupies on paper, and the drawing itself.
- **Measuring reference**: a marked length on the sheet with its true size written beside it. The
  only thing in this feature that can prove a printed sheet is right.
- **Asset origin**: how an asset came to exist — generated and paid for, drawn by hand, or present
  only for tests. Stated, not inferred.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner can go from a lesson to a printed, verified template without leaving the
  course or downloading anything.
- **SC-002**: A template printed on A4 and the same template printed on US Letter measure the same.
- **SC-003**: Every printed template carries a measuring reference, and measuring it with a ruler
  settles whether that sheet is right.
- **SC-004**: Nowhere does the course assert that a sheet is to scale before the learner has checked
  it. Demonstrated by reading every string this spec adds, in both languages.
- **SC-005**: A template too large for the smaller paper is refused by the build, with a message
  naming the template and the size it exceeded.
- **SC-006**: A template bound to no decoration, or carrying a spending-ledger entry, is refused.
- **SC-007**: Every template for an edible decoration shows the barrier statement, and no template
  for an inedible one does.
- **SC-008**: Every template is legible printed in black and white on a domestic printer.
- **SC-009**: Both gates stay green and the dependency list is unchanged.

## Assumptions

Decisions taken here rather than asked, each with its reason.

- **Size belongs to the template, not the decoration.** A rose can be thirty millimetres or eighty.
  Putting a size on the decoration would make the catalogue assert something no lesson supports.
- **The reference goes on every sheet.** A calibration page printed once proves a setting that can
  change before the next print. A reference on the sheet proves that sheet, which is what the
  learner is about to cut around.
- **Templates that do not fit are refused, not tiled and not scaled.** Scaling destroys the purpose.
  Tiling needs registration marks, an alignment procedure and a way to be wrong quietly; it is a
  specification of its own, and nothing in this course yet needs it.
- **A drawn asset is a third origin.** Reusing *fixture* would make the word mean both "a test
  placeholder" and "a shipped drawing", and the current inference from the spending ledger cannot
  tell them apart at all.
- **Four templates, not six.** `fondant-disc`, `porcelain-disc`, `fondant-cut-flower` and
  `fondant-shape-set` are flat and cut around an outline, which is exactly what a template is for.
  `fondant-colour-strip` is about colour rather than shape, and `fondant-figure` is modelled in three
  dimensions — a flat outline of it would look like help and would not be. Excluding them is a
  judgement about where a template tells the truth, not a shortcut.
- **Both languages state lengths in millimetres with inches beside them**, because a reader with an
  inch ruler must be able to check the reference too, and a course that only speaks millimetres
  cannot be verified by half its readers.

## Dependencies

- Spec 002, merged: the content model, the decorations, and the validation rules a new entity joins.
- Spec 004, merged: the lesson and its materials page, where a template is offered.
- Spec 005, merged: the asset manifest and the gate that compares it with the disk, and the spending
  ledger this spec must stay out of.
- Spec 006, merged: the six decorations, their declared edibility, and the precedent for a warning
  derived from data rather than written by hand.
- Spec 003, merged: the i18n layer every new string goes through.

## Out of Scope

- The design library and its filters, which is spec 009.
- Practice checkpoints (010), the final project and gallery (011).
- Any new unit of course content, and any photographic imagery.
- Tiling a template across several sheets.
- Templates for `fondant-colour-strip` and `fondant-figure`, for the reason in the assumptions.
- Any change to the layer rules, the i18n layer, or the imagery pipeline's spending controls.

## Image Budget

None. No image is generated, no budget is declared in `imagery/budgets.json`, and nothing in this
spec can spend. The templates are drawn by hand and carry no ledger entry; FR-008 makes that a rule
the build enforces rather than a habit.
