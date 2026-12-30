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

A third fact arrived while clarifying, and it is why a template is not one thing. **The five basic
shapes are rolled between the palms** — ball, teardrop, log, disc and cone — not cut from a sheet.
An outline to cut around would be no help at all for them, while it is exactly what the cut flower
needs. So a template is either an outline or a size guide, and it says which.

Two other facts shape it. **Nothing in this course can currently hold a physical size.** Pictures are
counted in pixels and a decoration does not know how big it is, so a template is not an existing
picture with a new label on it. And **a printed sheet is paper with ink on it**, while fondant is
eaten.

## Clarifications

### Session 2026-12-30

- Q: The five basic shapes are rolled by hand, not cut from a sheet. What does a template draw? → A: Two kinds, declared by the template: an outline to cut around, and a size guide to compare a rolled piece against.
- Q: Where does a learner meet a template? → A: Both — listed on the materials page among what they need, and shown again in the step that uses it.
- Q: Where does a template sit among the ordered blocks of a step? → A: After the image and before the instruction, so it still follows the precaution.
- Q: What exactly is the measuring reference? → A: A 100 mm square, measured against a ruler of the learner's own.
- Q: Must the learner confirm they measured before the course offers the template? → A: No. They are told; nothing is withheld and no confirmation is recorded.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner makes a piece the right size (Priority: P1)

Someone cutting a flower prints its outline, lays a barrier over it, and cuts along the line.
Someone rolling the five basic shapes prints the size guide and holds each piece against its
silhouette until it matches. Both end with a piece the size the course said it would be.

**Why this priority**: it is the goal in one sentence. Everything else exists to make it true.

**Acceptance scenarios**:

1. **Given** a lesson whose decoration has a template, **when** the learner opens the materials
   page, **then** the template is listed among what they need, saying which kind it is and what to
   do with it.
2. **Given** the learner has reached the step that uses it, **then** the template is shown there
   too, after the image and before the instruction.
3. **Given** the learner prints it on A4, **when** they measure the printed drawing, **then** it is
   the size the template declares.
4. **Given** the learner prints the same template on US Letter, **then** the drawing is the same
   size on both; only the paper differs.
5. **Given** a size guide, **when** the learner reads the sheet, **then** nothing on it invites them
   to cut around a silhouette, because the pieces it guides are rolled rather than cut.

### User Story 2 - A learner finds out their printer lies (Priority: P1)

Somebody prints a template with their printer set to fit-to-page. The sheet itself shows them it
came out wrong, says what to change, and they print it again.

**Why this priority**: without it, user story 1 is a claim the course cannot keep, and a learner
would discover the error only in the finished piece.

**Acceptance scenarios**:

1. **Given** any printed template, **when** the learner looks at it, **then** it carries a 100 mm
   square with its true size written beside it, which they can check with any ruler of their own.
2. **Given** a printer that scaled one direction more than the other, **when** the learner measures
   both edges of the square, **then** they find it, which a single line would not have shown them.
3. **Given** the reference measures short or long, **when** the learner reads the sheet, **then** it
   says plainly what to change and that they should print it again — without blame and without
   suggesting they have lost anything by it.
4. **Given** the learner has not yet checked, **when** they read the course, **then** nothing in it
   has told them the sheet is to scale. It tells them how to find out.
5. **Given** the reference measures right, **then** the sheet is right, and the learner has proof of
   that sheet rather than of a setting.
6. **Given** the learner has not measured anything, **when** they ask for the template, **then** they
   get it. Nothing is withheld, and nothing records whether they checked.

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
- A step that shows a template while the lesson has none, or a lesson with a template whose step
  never shows it.
- A size guide whose silhouettes are close enough in size that a learner cannot tell which is which.
- A learner who measures the square against the printed drawing rather than against a ruler, and so
  finds everything consistent and everything wrong.

## Requirements *(mandatory)*

### Functional Requirements

**What a template is**

- **FR-001**: A template MUST declare which of two kinds it is: an **outline**, a closed line to cut
  around with a blade; or a **size guide**, silhouettes a learner compares a hand-rolled piece
  against.
- **FR-002**: The kind MUST be declared, not inferred. What a learner does with the sheet depends on
  it, and nothing about a drawing says which it is.
- **FR-003**: An outline MUST be usable by cutting along the drawn line. A size guide MUST NOT be
  presented as something to cut around, because the pieces it guides are not cut.
- **FR-004**: A template MUST declare the decoration it is for, and that decoration MUST exist. A
  template bound to nothing MUST fail the build.
- **FR-005**: A template MUST declare the size, in millimetres, that its drawing occupies on paper.
- **FR-006**: That size MUST be a property of the **template**, not of the decoration. A decoration
  can be made at many sizes, and fixing one in the catalogue would be a claim this course cannot
  support. The template says how big *this drawing* is, which is a fact about the drawing.
- **FR-007**: A template whose declared size disagrees with its drawing MUST fail the build.
- **FR-008**: One template is one sheet, and a sheet MAY carry more than one figure. The five basic
  shapes are one size guide, not five templates, because a learner checking a ball against a
  teardrop wants both in front of them.
- **FR-009**: A decoration MAY have no template, and a lesson whose decoration has none MUST read as
  normal rather than as missing something.

**Where it comes from**

- **FR-010**: The origin of every asset MUST be stated by whoever added it, not inferred from
  whether money was spent. Today it is inferred from the spending ledger, which cannot tell a drawn
  template from a test placeholder, and calling a shipped template a test fixture would make one
  word mean two things.
- **FR-011**: A drawn asset MUST be a third kind of origin, distinct from one that was generated and
  from one that exists only for tests.
- **FR-012**: A template MUST NOT have a spending-ledger entry, and the build MUST refuse one that
  does.

**Scale, and who claims it**

- **FR-013**: Every printed template MUST carry a measuring reference: a **100 mm square**, with its
  true size written beside it, which a learner can check with any ruler.
- **FR-014**: The reference MUST be a square rather than a line, so that measuring either edge also
  catches a printer that scaled the two directions differently.
- **FR-015**: The learner MUST be told to measure it against a ruler of their own, never against
  anything printed on the same sheet, which is wrong by exactly the same proportion and would
  therefore always look right.
- **FR-016**: The reference MUST be on the template sheet itself, not on a separate page. A separate
  calibration page proves a setting at the moment it was printed; a reference on the sheet proves
  **that sheet**.
- **FR-017**: The course MUST NOT state that a template is to scale. It MUST state how the learner
  can find out.
- **FR-018**: Before printing, the learner MUST be told that printers commonly resize, and that the
  sheet will show them whether theirs did.
- **FR-019**: When the reference does not measure right, the sheet MUST say what to change and that
  the learner should print again. It MUST NOT blame them, and MUST NOT suggest that waiting or
  reprinting costs them anything.
- **FR-020**: The course MUST NOT require the learner to confirm that they measured, and MUST NOT
  withhold anything until they do. A box ticked without measuring would turn a real check into a
  formality and would give the course a false assurance that somebody measured.

**Where a learner meets it**

- **FR-021**: A lesson's materials page MUST list the template among what the learner needs, beside
  the tools, because printing is something done in preparation rather than mid-step.
- **FR-022**: The step where the template is used MUST also show it, so that a learner already
  working does not have to go back.
- **FR-023**: Within a step, the template MUST appear **after the image and before the instruction**.
  It therefore follows the precaution, which is the ordering this course protects: nothing may come
  between a learner and a warning about a blade.
- **FR-024**: That position MUST be checked the way the existing order is checked, so that a
  template cannot be moved ahead of a precaution without a gate failing.

**Paper**

- **FR-025**: Every template MUST fit within the area printable on both A4 and US Letter, and the
  build MUST refuse one that does not.
- **FR-026**: The same template MUST print at the same size on both papers. Only the margins differ.
- **FR-027**: A template MUST NOT be scaled to fit, ever. Scaling forfeits the only thing a template
  is for.

**Ink and food**

- **FR-028**: Where a template is for a decoration declared edible, the learner MUST be told to work
  on a barrier laid over the sheet rather than on the paper.
- **FR-029**: That statement MUST be derived from the decoration's declared edibility, not written
  into each template by hand, so that a new edible decoration cannot acquire a template without it.
- **FR-030**: It MUST name what a barrier is, rather than leaving the learner to work it out.

**Legibility**

- **FR-031**: A template MUST be legible printed in black and white.
- **FR-032**: No distinction a template makes MUST depend on colour alone. An outline and a size
  guide MUST be told apart by what the sheet says, never by the colour it is drawn in.

**Getting it**

- **FR-033**: A learner MUST be able to print a template from the course without downloading
  anything.
- **FR-034**: A learner MUST also be able to obtain the file itself.
- **FR-035**: Both MUST yield the same drawing, with the same measuring reference.

**Everything else**

- **FR-036**: Every string this spec adds MUST go through the i18n layer with a required half per
  locale, and no sentence may be assembled from two translated strings.
- **FR-037**: Measurements shown to a learner MUST be stated in a way both a metric and an
  inch-using reader can act on.
- **FR-038**: This spec MUST add no new dependency.
- **FR-039**: Any component this spec adds to the shared interface layer MUST be named in the plan
  with the reason it earns its place.
- **FR-040**: The specification and plan MUST record what the build can establish about a template
  and what it cannot, rather than implying a gate checks something it does not.

### Key Entities

- **Template**: one sheet, meant to be printed at a known size. Declares its kind, the decoration it
  is for, the size its drawing occupies on paper, and the drawing itself. A sheet may carry several
  figures.
- **Template kind**: *outline*, a closed line to cut along; or *size guide*, silhouettes to hold a
  rolled piece against. What the learner does with the sheet follows from this, so it is declared
  rather than inferred from the drawing.
- **Measuring reference**: a 100 mm square on the sheet with its true size written beside it,
  measured against a ruler of the learner's own. The only thing in this feature that can prove a
  printed sheet is right.
- **Asset origin**: how an asset came to exist — generated and paid for, drawn by hand, or present
  only for tests. Stated, not inferred.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner can go from a lesson to a printed, verified template without leaving the
  course or downloading anything.
- **SC-002**: A template printed on A4 and the same template printed on US Letter measure the same.
- **SC-003**: Every printed template carries a 100 mm square, and measuring either edge of it with a
  ruler settles whether that sheet is right — including when the printer scaled the two directions
  differently.
- **SC-004**: Nowhere does the course assert that a sheet is to scale before the learner has checked
  it, and nowhere does it withhold a template until they say they have. Demonstrated by reading every
  string this spec adds, in both languages, and by obtaining a template without measuring anything.
- **SC-005**: A template too large for the smaller paper is refused by the build, with a message
  naming the template and the size it exceeded.
- **SC-006**: A template bound to no decoration, or carrying a spending-ledger entry, is refused.
- **SC-007**: Every template for an edible decoration shows the barrier statement, and no template
  for an inedible one does.
- **SC-008**: Every template is legible printed in black and white on a domestic printer.
- **SC-009**: Every template states which kind it is, and a size guide says nothing that invites a
  learner to cut around it.
- **SC-010**: A template appears both on its lesson's materials page and in the step that uses it,
  and in that step it comes after the image and before the instruction — which is to say, after the
  precaution. Moving it ahead of the precaution fails a gate.
- **SC-011**: Both gates stay green and the dependency list is unchanged.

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
- **Four templates, not six — and not all of them outlines.** The first draft of this specification
  said all four were "flat and cut around an outline". Reading the lessons showed that was false:
  `fondant-shape-set` is a ball, a teardrop, a log, a disc and a cone, rolled between the palms.
  `fondant-disc`, `porcelain-disc` and `fondant-cut-flower` get outlines; the shape set gets a size
  guide. `fondant-colour-strip` is about colour rather than shape, and `fondant-figure` is modelled
  in three dimensions and has no single silhouette worth holding it against. Excluding those two is
  a judgement about where a template tells the truth, not a shortcut.
- **The reference is a square, not a line.** A line proves one direction. Measuring either edge of a
  square also catches a printer that scaled width and height differently — rare, and free to cover.
- **The learner is told, not asked to confirm.** A box ticked without measuring turns a real check
  into a formality and leaves the course believing somebody measured. Nothing is withheld, and spec
  007 settled what this course stores on a device; a confirmation is not progress.
- **A template appears in two places and is one thing.** On the materials page it is something to
  print while gathering tools; in the step it is there so a learner already working need not go
  back. Both show the same sheet.
- **Both languages state lengths in millimetres with inches beside them**, because a reader with an
  inch ruler must be able to check the reference too, and a course that only speaks millimetres
  cannot be verified by half its readers.

## Dependencies

- Spec 002, merged: the content model, the decorations, and the validation rules a new entity joins.
- Spec 004, merged: the lesson, its materials page, and **the ordered blocks of a step**. This spec
  adds a block to that order, which spec 004 deliberately fixed and checks in four places. FR-023
  and FR-024 say where it goes and that its position is checked the same way.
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
