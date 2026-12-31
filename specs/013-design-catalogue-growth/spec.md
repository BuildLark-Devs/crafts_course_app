# Feature Specification: Design catalogue growth

**Feature Branch**: `013-design-catalogue-growth`

**Created**: 2026-12-31

**Status**: Draft

**Input**: User description: "013 Design catalogue growth. The library holds enough designs that
browsing it is worth a learner's time. New decorations, each with the lesson that teaches it and the
picture that shows it. How many, and which occasions they serve, is this specification's to decide.
Declared imagery: 39 images, $0.39."

## What this specification found before it decided anything

The roadmap declares **39 images and $0.39** for this entry, and the figure arrived here by a
correction: spec 009 was budgeted at forty-five pictures on the assumption that the catalogue held
forty-five designs, it held six, and the other thirty-nine were moved to this entry on the reasoning
that *the picture of a decoration that does not exist yet belongs to whichever specification authors
that decoration and the lesson teaching it.*

**That reasoning is right and the arithmetic that followed it is incomplete.** It moved the
catalogue picture and left behind everything else a decoration needs in order to exist.

Counted from the content as it stands, every one of the six lesson files declares exactly **eleven**
assets, in the same arrangement in all six:

| What | How many per lesson |
| --- | ---: |
| The lesson's cover picture | 1 |
| A photograph for each of its eight steps | 8 |
| The two pictures of its one comparison question | 2 |
| **Assets inside the lesson file** | **11** |
| The decoration's own catalogue picture | 1 |
| **Total for one decoration a lesson teaches** | **12** |

The arithmetic closes against what ships, with nothing unaccounted for: 6 × 11 = 66, plus 6
decoration pictures = 72, plus the final project's 5 = **77**, which is exactly the number of
photographs in the published application.

So **a decoration taught by its own lesson costs twelve pictures in this course, not one**, and
thirty-nine of them would be **468 images and $4.68** — twelve times the declared budget and more
than three times the whole roadmap's $1.40.

### The floor is four, and the model is what makes it four

A lesson could carry fewer pictures than the six that exist, but not many fewer. A step's photograph
is optional — *absent means the step is understandable from its text alone*. Three other
obligations cannot be dropped, each of them a required field a previous specification made required
on purpose:

- a lesson's cover picture (spec 006: *an optional field is a field somebody forgets*);
- a decoration's own picture (spec 009: *an optional picture would let the checks pass by examining
  nothing*);
- the two pictures of a comparison question, because spec 010 requires exactly one comparison in
  every checkpoint and a comparison is exactly two pictured options.

That is **four pictures for one new decoration whose lesson photographs none of its steps** — and no
lesson in this course resembles that. Thirty-nine at the floor is **156 images and $1.56**, still
four times the declared figure.

### One picture per decoration is reachable, by exactly one route, and the route is the problem

`Lesson.produces` is a list of at least one decoration, and the rule that protects it asks only that
*some* lesson produces each catalogue entry. Thirty-nine new decorations could therefore be appended
to the six existing lessons' lists, at one picture each, and every gate in this repository would
pass.

The rule's own message is that **a learner cannot make what nothing teaches**, and the rule cannot
tell a lesson that genuinely teaches a decoration from one whose list was lengthened to make a
budget work. Each of the six lessons produces exactly one decoration today. A list grown to reach a
number would be the first unverifiable claim this project has shipped, and the constitution forbids
exactly that.

**This specification does not take that route**, and FR-004 says so in terms a reader can check.

### What is genuinely cheaper, and is not a trick

One lesson may truthfully produce more than one decoration when its steps truthfully teach more than
one piece — a lesson on three leaf shapes that works each of them in turn really does produce three
decorations, and a learner who follows it really can make all three. On that pattern the cost per
decoration falls from twelve to **eleven divided by the number of pieces, plus one each**: thirteen
lessons teaching three pieces apiece give thirty-nine decorations for **182 images and $1.82**.

The difference between that and lengthening a `produces` list is not presentational. It is whether
the steps teach the piece. A reader can check it by reading the steps; FR-005 requires that they
can.

**This is the route this specification takes.** Thirteen new lessons, three pieces each,
thirty-nine new decorations, **182 pictures and $1.82** — recorded as clarification 1 below and
stated as a figure in FR-001.

## Clarifications

### Session 2026-12-31

- Q: The declared budget of 39 pictures assumes one picture per decoration, but at this course's own
  standard a decoration with its lesson costs twelve. How many decorations does this specification
  add, and at what real cost? → A: Thirty-nine, across thirteen lessons that each teach three related
  pieces: 182 pictures and $1.82. The library goes from six designs to forty-five and the roadmap's
  total goes from 140 and $1.40 to 283 and $2.83.
- Q: Two occasions are declared, birthday and wedding, and five of the six designs are birthday.
  Which occasions should the new designs serve? → A: Four more — christening, Christmas, baby shower
  and graduation, six in all — and every one of them is to be amply served rather than left short.
- Q: The library filters by difficulty, but no design is advanced, so a learner who filters by it
  sees nothing. Should the new designs cover all three difficulties? → A: Yes, every declared
  difficulty is served by at least one design.
- Q: Spec 012 stores every visited lesson with no ceiling and no eviction, on the stated ground that
  the course is finite at 6.63 MB, and that figure changes here. What happens to that decision? →
  A: Re-measure the whole course after the content lands and restate the reasoning against the new
  figure, keeping the stored copy unbounded. A ceiling would break the promise mid-course and an
  eviction policy would silently discard a lesson a learner had saved.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner browses a library worth browsing (Priority: P1)

A learner who has not decided what to make opens the design library. Today it shows six designs,
five of them for a birthday, and a learner can take them all in without scrolling — which makes
browsing a formality rather than a choice. After this specification it holds **forty-five**, across
six occasions, both crafts and all three difficulties, and each one still says what it is made of,
whether it can be eaten, and which lesson teaches it.

**Why this priority**: it is the entry's whole goal. Every other story here depends on there being
more designs than there are now.

**Independent Test**: open the library with no filters and count the designs; every one shows a
picture, a name in the reader's language, its craft, its materials, whether it is edible, and a link
to the lesson that teaches it.

**Acceptance Scenarios**:

1. **Given** the published library in either language, **When** a learner opens it with no filter
   applied, **Then** every declared decoration appears exactly once, with its picture, its name, its
   craft, its materials, its edibility and a link to the lesson that teaches it.
2. **Given** a design new to this specification, **When** a learner follows its link, **Then** they
   arrive at a lesson whose steps teach that piece and whose `produces` names it.
3. **Given** a design new to this specification, **When** a reader checks its declared edibility
   against its declared materials, **Then** the two agree, and no decoration made of cold porcelain
   is marked edible.

---

### User Story 2 - A learner looks for something for a particular occasion (Priority: P2)

A learner is making something for a specific celebration. They filter the library by that occasion
and see what the course can teach them for it. Today two occasions exist and one of them has a
single design, so the filter answers almost nothing.

**Why this priority**: the filter already exists and already works; what it lacks is anything to
find. It ranks below the library itself because a larger library improves browsing even for a
learner who never touches a filter.

**Independent Test**: filter by each declared occasion in turn and confirm that each returns at
least five designs, and that each of the six occasions has its own page in both languages.

**Acceptance Scenarios**:

1. **Given** the published library, **When** a learner filters by any declared occasion, **Then**
   they see every design that declares it, and no design that does not.
2. **Given** any of the six declared occasions, **When** a learner opens its address in either
   language, **Then** that page exists and lists at least five designs.
3. **Given** a combination of filters no single design answers, **When** a learner selects it,
   **Then** the library says plainly that nothing matches, rather than showing an empty page.

---

### User Story 3 - A learner follows a new design all the way through (Priority: P3)

A learner picks a new design, opens the lesson that teaches it, reads the materials, works the
steps, answers the checkpoint and finishes with the piece in their hands. Everything spec 004
through spec 012 built — ordered blocks, precautions before instructions, progress, printable
sheets, the checkpoint, offline — applies to the new lessons unchanged.

**Why this priority**: it is the course doing what it already does. It is listed because the
specification must prove that new content inherits all of it rather than assume so.

**Independent Test**: walk one new lesson end to end in both languages: cover, materials, each step
in order, any precaution before its instruction, the checkpoint, the finish control.

**Acceptance Scenarios**:

1. **Given** a lesson new to this specification, **When** a learner opens any of its steps, **Then**
   any declared precaution appears before the instruction it guards.
2. **Given** a lesson new to this specification, **When** a learner opens its checkpoint, **Then**
   it offers between one and three questions, exactly one of which compares two pictures.
3. **Given** a lesson new to this specification, **When** a learner marks a step done and returns
   later, **Then** their progress is remembered on the same terms as every existing lesson.
4. **Given** the published library, **When** a learner filters by any single craft or any single
   difficulty, **Then** they see designs rather than the empty result — advanced included, which
   today shows nothing.

---

### Edge Cases

- **A decoration nothing teaches.** The build must refuse it. Adding a catalogue entry before its
  lesson exists is the most likely mistake in this specification, because the catalogue file is the
  shortest and the most tempting to fill first.
- **A lesson that lists a decoration its steps do not teach.** No gate can see this. It is the
  failure this specification is most exposed to, and FR-005 is the only thing standing against it.
- **A decoration made of cold porcelain and marked edible.** The build refuses it. The reverse —
  edible materials and `edible: false` — is accepted, because an author may be more cautious than
  the materials require.
- **A new occasion no design declares.** It gets no page and no gate reports it. It is dead weight
  nothing can see, which is why FR-011 requires every declared occasion to be served.
- **Two new designs that differ only in colour.** A library of near-duplicates is longer without
  being richer, and no gate can tell the difference. FR-006 states the obligation; the honest table
  records that nothing checks it.
- **A learner on a phone with little storage who has browsed the whole library.** The stored copy of
  the course grows with the catalogue, from a measured 6.63 MB to an estimated 16 MB. It stays
  unbounded by decision (FR-018), so what happens when a browser refuses to store more is the
  browser's answer and not the course's. Nothing here can observe it: no gate in this project runs
  the service worker.
- **An occasion that ends up with four designs.** It reaches its page, the filter answers, and
  nothing reports that the answer is thin. FR-011's floor of five is prose and a count somebody
  takes, which is why it is written as a number rather than as *enough*.
- **A step photograph far larger than the ones that exist.** Spec 012's per-step limit is 780 KB and
  the whole of the current spread is the photograph. A picture much heavier than the existing
  maximum of 118 KB would fail the build.
- **A picture that shows the wrong thing, or shows it well but is not the piece the text names.**
  Every automated check passes. This is quickstart work and nothing else.
- **A discarded candidate.** Pictures that are paid for and not shipped are normal: the ledger holds
  ninety-one entries and seventy-seven photographs ship. The budget must say both numbers.

## Requirements *(mandatory)*

### How much this specification adds

- **FR-001**: This specification adds **thirty-nine decorations in thirteen new lessons, three
  pieces to a lesson**, at **182 pictures that ship** — 13 × 11 inside the lessons plus 39 catalogue
  pictures — for **$1.82**. The declared 39 and $0.39 was a count of pictures mistaken for a count
  of decorations; this figure is what the course's own standard costs, and it replaces the inherited
  one.
- **FR-002**: Every one of the 182 pictures MUST be attributable to a named decoration or to a named
  step, cover or comparison of a named lesson, before any of them is generated. A picture nothing
  accounts for is not generated.
- **FR-003**: The budget MUST state what ships and what is likely spent separately. Shipping 182
  pictures at this project's recorded discard rate — ninety-one ledger entries for seventy-seven
  shipped photographs, about eighteen per cent — means generating roughly **215 pictures for about
  $2.15**. The maintainer approves the spend, not the manifest.

### What a new decoration is

- **FR-004**: Every decoration this specification adds MUST be taught by a lesson whose steps work
  that piece. Appending a decoration to an existing lesson's produced list without the steps that
  teach it is forbidden, and the prohibition is a requirement here precisely because no automated
  check can see it.
- **FR-005**: For every decoration added, a reader MUST be able to identify, from the lesson's steps
  alone, where that piece is made. Where one lesson produces several decorations, the steps MUST
  work each of them in turn.
- **FR-006**: Each decoration added MUST be distinguishable from every other by what it is, not only
  by its name or its colour. Two entries differing only in finish are one design.
- **FR-007**: Each decoration added MUST declare its craft, at least one material, at least one
  occasion, whether it is edible, and a picture with alternative text in both languages — the
  obligations the model already imposes, restated here so that the content half is checkable against
  the specification and not only against the compiler.
- **FR-008**: A decoration made with any inedible material MUST NOT be marked edible. Where a design
  exists in both crafts, the fondant one and the cold-porcelain one are two decorations with two
  pictures, never one entry with a note.

### What a new lesson is

- **FR-009**: Every lesson added MUST carry everything the model requires of a lesson: a title and
  an objective in both languages, a craft, a difficulty, an estimated working time, at least one
  material, its tools, its cover picture, its ordered steps, the decorations it produces and its
  checkpoint.
- **FR-010**: Every lesson added MUST declare a precaution before any step involving heat, a blade
  or wire, in both languages, and the precaution MUST be read before the instruction it guards.
- **FR-010a**: Every checkpoint added MUST ask between one and three questions, exactly one of which
  compares two pictures, on the same terms as the six that exist.

### Which occasions

- **FR-011**: Every occasion declared after this specification MUST be served by **at least five
  designs**. One would satisfy the model and leave the filter answering almost nothing, which is the
  state birthday and wedding are in today. An occasion nothing references reaches no page and is
  reported by nothing, so leaving one behind is invisible rather than merely untidy.
- **FR-012**: This specification declares **four new occasions — christening, Christmas, baby
  shower and graduation — for six in all** with birthday and wedding. Each MUST carry its name in
  both languages, and the designs that serve it MUST be a set a learner planning that celebration
  would recognise as belonging together.
- **FR-012a**: A decoration MAY declare more than one occasion, and that is what makes six occasions
  affordable at forty-five designs: a cut flower suits a wedding and a christening without being
  authored twice. A design MUST NOT be given an occasion it does not suit merely to reach FR-011's
  floor of five.
- **FR-013**: Adding an occasion MUST NOT require any change to the engine, the interface or the
  shared vocabulary. If it does, the content model has been violated and the work stops.

### Which crafts and which difficulties

- **FR-013a**: Every declared difficulty MUST be served by at least one design. No design is
  advanced today — four of the six lessons are beginner and two intermediate — so a learner who
  filters by advanced is shown the empty result. This specification closes that, and a course with
  a demanding end is a better course than one whose hardest piece is a figure made of four parts.
- **FR-013b**: Both crafts MUST be amply served: **no craft may end with fewer than ten designs**.
  Cold porcelain has exactly one design in the whole library today, which makes one of the craft
  filter's two values nearly useless. A decoration declares exactly one craft, so this is a split of
  the forty-five, not an overlap.
- **FR-013c**: A new decoration MUST declare a printable sheet only where its lesson genuinely works
  to a printed shape. There is no quota of templates: four exist, two of the six existing
  decorations have none, and a sheet invented to round a number would be a drawing a learner has no
  use for. Any sheet that is added is governed by spec 008 unchanged — one user unit is one
  millimetre, the measuring square is drawn into the file, and the declaration must match the
  drawing.

### What this does to what is already built

- **FR-014**: The published page count MUST continue to satisfy the relationship the built tests
  already assert, with no edit to that assertion: it is derived from the content, so growth moves
  the number and not the formula. Nineteen lessons and 152 steps make it **382** localised pages,
  and **401** published pages once the library, the six occasion pages, the project, the entry
  address and the framework's own two are counted — against 122 and 133 today.
- **FR-015**: Every existing lesson, step, decoration, template, checkpoint question and final
  project MUST come through unchanged, except where a lesson legitimately gains a produced
  decoration under FR-004.
- **FR-016**: No existing address MUST move. A learner's bookmark to any lesson, step, checkpoint,
  design or occasion page MUST still resolve.
- **FR-017**: The application's own code budget MUST be unaffected, because content does not enter
  it, and each new step page MUST stay inside the per-step limit already enforced. A photograph
  heavier than the existing maximum is the only way a new step breaches it.
- **FR-018**: The size of the course a learner can store for offline use MUST be re-measured after
  the content lands, and the measured figure MUST be recorded in place of the 6.63 MB that spec 012
  wrote down. The stored copy **stays unbounded, with no ceiling and no eviction**, and spec 012's
  reasoning MUST be restated against the new figure rather than left resting on a figure that is no
  longer true. The estimate to be checked is roughly 16 MB.
- **FR-018a**: A ceiling and an eviction policy are both refused, on the record. A ceiling would
  stop storing a lesson part-way through a course and give the learner no way to know which lesson;
  an eviction policy would discard a lesson the learner had deliberately visited, in silence. Both
  turn a promise into a lottery, and neither can be observed by any gate in this project, because
  nothing here runs the service worker.
- **FR-019**: Both gates MUST pass, and the time each takes MUST be measured and recorded against
  the figures spec 012 left: 19,826 ms for the full check over 133 pages and 7,474 ms for the built
  check. Roughly three times the pages is expected to cost roughly three times the built check, and
  that is a figure to report rather than a budget to meet — but a gate that becomes too slow to run
  is a gate that stops being run, so if either passes a point where that is a real risk, the
  specification says so instead of absorbing it quietly.

### What the library itself does at this size

- **FR-020**: The library MUST continue to narrow each filter list on its own and never in
  combination, so that a learner may still select a pair no design answers and MUST be told plainly
  that nothing matches. This is spec 009's decision and this specification keeps it: narrowing the
  pairs would make the empty result unreachable, and the empty result is what tells a learner the
  truth about what the course teaches.
- **FR-021**: The library MUST present its designs as one list with no pagination and no sort
  control. At the sizes this specification can reach, a second mechanism for ordering a list a
  learner can already scroll is a control that must be explained, translated, made reachable by
  keyboard and kept working — for a list that fits on a few screens. If the catalogue later outgrows
  that judgement, the decision is reopened by whichever specification grows it, with the count that
  forced it.
- **FR-022**: Every new picture MUST be served in the same modern format, at the same quality, with
  explicit dimensions, and MUST be deferred or loaded eagerly on exactly the terms spec 012 set:
  deferred on the library and the project page, never on a lesson step.

### What is spent, and when

- **FR-023**: No picture MUST be generated until the maintainer has seen the count and the cost and
  said yes. The cost MUST be quoted before it is spent, and every generation MUST record its model,
  prompt, request identifier and cost.
- **FR-024**: The declared figure for this entry MUST be reconciled in both places that hold it —
  the roadmap table and the budget file — and the roadmap's total MUST be restated to whatever the
  new figure makes it. A total that no longer adds up is worse than a total that changed.
- **FR-025**: The outstanding by-hand judgement carried from spec 009 — whether one existing design
  needs a seventh picture against a budget declared for six — MUST be settled here or explicitly
  carried forward with a reason, not silently absorbed.

### Key Entities

- **Decoration**: what a learner ends up with. Carries a name in both languages, a craft, its
  materials, the occasions it suits, whether it is edible, and a picture with alternative text in
  both languages. It exists in the catalogue and is produced by at least one lesson.
- **Lesson**: one thing a learner makes from start to finish. Carries a title and objective in both
  languages, a craft, a difficulty, an estimated working time, materials with quantities and
  substitutions, tools, any printable sheets, a cover picture, ordered steps, the decorations it
  produces and a checkpoint.
- **Step**: one instruction, in both languages, optionally with a photograph, a duration, a tip and
  a printable sheet, and carrying its precaution whenever it declares a hazard.
- **Checkpoint**: between one and three questions belonging to one lesson, exactly one of which
  compares two pictures.
- **Occasion**: a celebration a decoration suits, declared in the content with a name in both
  languages, and reaching the interface only when some design declares it.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The design library offers **forty-five** designs, being the six that existed and the
  thirty-nine this specification adds — not more and not fewer.
- **SC-002**: Every design in the library links to a lesson, and following that link reaches a
  lesson whose steps teach that piece.
- **SC-003**: All six declared occasions are served by at least five designs each, and each has its
  own page in both languages.
- **SC-003a**: Every declared difficulty is served by at least one design, and no craft is served by
  fewer than ten.
- **SC-004**: A learner can filter the library by craft, occasion or difficulty and reach a result —
  a list or a plain statement that nothing matches — without the interface ever presenting an empty
  page with no explanation.
- **SC-005**: Every new decoration states its material and whether it is edible, in both languages,
  and no decoration made of an inedible material claims to be edible.
- **SC-006**: Every new step that involves heat, a blade or wire presents its precaution before its
  instruction, in both languages.
- **SC-007**: The published page count matches the relationship the built tests already assert, with
  that assertion unedited.
- **SC-008**: Every address that resolved before this specification still resolves after it.
- **SC-009**: Every new picture ships in the same format and quality band as the seventy-seven that
  exist, and no step page exceeds the per-step limit.
- **SC-010**: The full check and the built check both pass, and the time each takes is recorded
  against the figures spec 012 measured.
- **SC-011**: The number of pictures that shipped equals the number declared, and the amount spent
  is recorded against the amount quoted, discarded candidates included.
- **SC-012**: The roadmap's imagery total, the budget file and this specification's own figure agree
  with one another after the change.
- **SC-013**: The stored size of the whole course is re-measured, recorded, and written in place of
  the 6.63 MB spec 012 relied on, with the unbounded decision restated against the new figure.

## What the build can establish, and what it cannot

This specification adds content, and content is where automated checking is weakest. The table is
shorter than spec 012's twenty-two rows because fewer mechanisms are involved, not because less is
unverifiable.

| What is claimed | What a gate can establish | What no gate here can |
| --- | --- | --- |
| Every decoration is taught by a lesson | That some lesson names it | That the lesson's steps actually teach it — FR-004 and FR-005 are prose and a reader |
| A picture shows the piece its text names | That the asset exists, is declared, ships, and has alternative text in both languages | What is in the picture |
| The new steps are correct craft instruction | That they are present, ordered, and carry their precautions | Whether following them produces the piece |
| The library is worth browsing | The count of designs | Whether the designs are distinct enough to be a choice rather than a list |
| Each decoration's edibility is right | That it does not claim edible with an inedible material | That the material list is the right one for the piece |
| The two halves of every text say the same thing | That both halves exist and neither is blank | That they mean the same thing |
| The occasions suit the designs | That every declared occasion is referenced, if a check is added for it | Whether a learner planning that celebration would agree |
| A photograph is a good photograph | Its format, dimensions, weight and that it is deferred where it should be | Whether it is in focus, well lit, or consistent with the other seventy-seven |
| The course still fits on a learner's phone | The measured size of what ships | How much room a given learner has, and what their browser will do when it runs out |
| Keeping the stored copy unbounded is still the right call | Nothing. No gate in this project runs the service worker: the test environment has no Cache Storage and no network | Whether a learner with a full phone is worse off than they would be under a ceiling — this is quickstart work on a real device, as it was in spec 012 |
| Each occasion is amply served | That every occasion is referenced and by how many designs, if a count is added | Whether five designs read as a choice to somebody planning that celebration |

Three of these — whether the steps teach the piece, what is in each picture, and whether the two
halves agree — are the whole of this specification's risk, and all three are read by a person or not
at all.

## Assumptions

- **Every new decoration gets a lesson that teaches it, and that lesson is new unless an existing
  lesson's steps already work the piece.** Rejected: appending decorations to the six existing
  lessons' produced lists. It is the only route to the declared thirty-nine pictures and it would
  make the library's central promise — that a learner can make what it shows — a claim no reader
  could check and no gate could refuse.
- **One lesson may produce several decorations when its steps work several pieces.** This is not the
  same as the rejected route: the test is whether a learner following the steps ends up with each
  piece, and a reader can apply that test by reading the steps.
- **No change to the content model.** Every field a new decoration or lesson needs already exists
  and is already required. Four consecutive specifications have added no optional field, and this
  one adds no field at all.
- **No new validation rule unless the content needs one.** The rules that matter here already exist:
  a decoration nothing produces, a dangling reference, an unknown asset, an edible thing made of
  inedible material, a hazard with no precaution, a checkpoint with no comparison. The one gap is
  occasions, which nothing reports, and FR-011 states the obligation rather than assuming a rule
  will appear.
- **The step photographs stay.** Dropping them would cut the cost per lesson from eleven pictures to
  three, and would make every new lesson visibly poorer than the six that exist. If the budget
  cannot carry them, the right answer is fewer decorations, not thinner lessons.
- **Spec 012's per-step and code budgets stand unchanged.** Content does not enter the code budget,
  and new step pages stay inside the per-step limit as long as their photographs stay in the range
  the existing seventy-seven occupy.
- **Spec 009's filter behaviour stands unchanged**, including that each list narrows on its own and
  a learner may select a combination nothing answers.
- **A decoration declares exactly one craft, so FR-013b's floor of ten is a split of the forty-five
  rather than an overlap**, and it is derived from the maintainer's instruction that every filter
  value be amply served rather than from a separate decision. Rejected: leaving cold porcelain at its
  single design, which would make one of the craft filter's two values answer almost nothing while
  the specification's whole purpose is that the filters answer.
- **Each new lesson has eight steps, matching the six that exist.** The model requires only one, and
  eight is a pattern nobody ever decided — it is what spec 006 happened to author six times. It is
  kept because a lesson teaching three related pieces needs roughly that many, and because the
  per-lesson picture count this specification's budget rests on is eleven, which assumes eight.
  Rejected: shorter lessons for smaller pieces, which would make the budget a range instead of a
  figure.
- **Three pieces to a lesson is the ratio, not a maximum.** Thirteen lessons × three is how
  thirty-nine was reached. A lesson that honestly works four pieces or two is acceptable as long as
  the total is thirty-nine and the steps teach each piece; what is not acceptable is a count reached
  by listing rather than teaching.
- **The pictures are generated by the same authoring pipeline, at the same cost per image, with the
  same prompt discipline**, and the maintainer approves the spend before any of it happens.
- **Discarded candidates are expected and budgeted.** Eighteen per cent of what this project has
  generated did not ship.

## Out of Scope

- Any change to the content model, the internationalisation layer, the imagery pipeline's spending
  controls, the learner's progress record, the checkpoint record or the personal gallery.
- Any new unit, any change to the final project, and any new printable template beyond what a new
  lesson legitimately requires.
- Any redesign of the design library's appearance, and any new filter, sort or pagination control.
- Any change to spec 012's focus indicator, skip link, heading levels, live regions, budget figures
  or lazy-loading rules, beyond the stored-size question FR-018 forces.
- Any new craft. Two are declared and adding a third is a larger decision than this entry's goal
  supports.
- Any account, server, upload or synchronisation.
