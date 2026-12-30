# Feature Specification: Design library by occasion

**Feature Branch**: `009-design-library`
**Created**: 2026-12-30
**Status**: Draft
**Input**: A learner browses what they could make, then jumps to how to make it. A catalogue of
decorations independent of the course order, filters by occasion, craft and difficulty, and links
from each design to its lesson and its templates.

## Why this specification is smaller than the roadmap said

`docs/ROADMAP.md` scopes this feature as "one image per catalogued decoration, ~45 images · ~$0.45",
and `imagery/budgets.json` declares the same. **That figure was costed against a catalogue that does
not exist.** Six decorations exist, and each is produced by exactly one lesson.

Authoring thirty-nine more would mean thirty-nine designs no lesson teaches — a learner browsing
what they could make, shown mostly things they cannot. That is the opposite of this feature's goal,
and it is why this specification declares **six images and $0.06**, corrects the roadmap, and treats
the library's thinness as a fact to state rather than a gap to paper over. The library is built so
that the catalogue growing is content work and never code work.

Correcting the figure is not the same as abandoning it. **The roadmap also gains a new entry for
growing the catalogue**, with a budget of its own, because the forty-five was counting twice: the
picture of a decoration that does not exist yet belongs to whichever future specification authors
that decoration and the lesson teaching it, not to the library that lists it afterwards.

This is the third time the model has been found to lack the field a roadmap entry assumed: spec 006
found `Lesson` had no cover, spec 008 found a decoration had no size, and this one finds a
decoration has no image. The pattern is recorded here because it is a fact about how this roadmap
was written, not a surprise.

## Clarifications

### Session 2026-12-30

- Q: The roadmap budgets 45 images and $0.45 for this feature, but only six decorations exist. What
  happens to that figure? → A: Correct it to six and $0.06, **and add a new roadmap entry** for
  growing the catalogue later, with a budget of its own.
- Q: Principle VI requires every decoration to be labelled with the material it is made of, and
  FR-009 named only the craft. What material does an entry show? → A: The materials the decoration
  declares, as it declares them.
- Q: Spec 006 derives a choking warning from `edible: false` and shows it on the materials page. The
  library lists inedible designs beside edible ones — does an entry carry that warning? → A: Yes,
  derived the same way as in spec 006.
- Q: What is in the frame of a design's picture? → A: The finished piece alone on a plain background,
  at the same distance in all six.
- Q: FR-021 said the library MAY mark a design as made, which cannot be tested. Is progress marking
  in or out? → A: In, as a firm requirement.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner sees what they could make (Priority: P1)

A learner who has not started the course, or who has finished a lesson and wants to know what else
there is, opens the library and sees every design the course teaches: what it looks like, what it is
made of, whether it is edible, and how demanding it is.

**Why this priority**: Without this nothing else in the feature has anything to stand on. It is also
the whole of the roadmap's goal's first half — browsing what you could make.

**Independent Test**: Open the library in both languages with no filter applied and confirm every
design the course teaches is listed, each with its picture, its name, its craft, its materials, its
edibility and its difficulty, and that nothing is listed that no lesson teaches.

**Acceptance Scenarios**:

1. **Given** the library, **When** a learner opens it, **Then** every design the course teaches is
   listed and none is omitted.
2. **Given** a listed design, **When** the learner looks at it, **Then** it shows a picture with
   alternative text, its name, its craft, the materials it is made of, whether it is edible, and its
   difficulty.
3. **Given** a design made of something inedible, **When** it is listed, **Then** it says so, in the
   same place and the same way as an edible one says it is edible, **and it carries the choking
   warning**.
4. **Given** a design that is edible, **When** it is listed, **Then** it carries no choking warning,
   because a warning that appears everywhere stops being read anywhere.
5. **Given** the library in Spanish, **When** a learner reads it, **Then** every word of it is
   Spanish, including the alternative text of every picture.

---

### User Story 2 - A learner narrows to the occasion they are making for (Priority: P1)

A learner is making something for a particular occasion. They want the designs that suit it and not
the rest, and they want to be able to come back to that view or send it to somebody.

**Why this priority**: It is the feature's title. It is also the only filter that answers a question
a learner arrives with rather than one they form while looking.

**Independent Test**: Open each occasion's view, confirm it lists exactly the designs that declare
that occasion, confirm its address can be reloaded and shared, and confirm no occasion is offered
that no design declares.

**Acceptance Scenarios**:

1. **Given** the library, **When** a learner chooses an occasion, **Then** the page lists exactly
   the designs that declare it.
2. **Given** an occasion's view, **When** the learner reloads or shares its address, **Then** the
   same designs are listed.
3. **Given** an occasion no design declares, **When** the library is built, **Then** that occasion is
   not offered anywhere.
4. **Given** an occasion's view, **When** the learner wants the whole library back, **Then** a way
   back to it is present without using the browser's history.

---

### User Story 3 - A learner refines by craft and by difficulty (Priority: P2)

Having found the designs for an occasion, a learner narrows further: only the edible ones, or only
the ones a beginner can make.

**Why this priority**: Real but secondary. A learner can read six designs without filtering them;
these controls earn their place as the catalogue grows, and the requirements make growth cost nothing.

**Independent Test**: Apply each craft and each difficulty, alone and together with an occasion,
confirm the listing matches, confirm no value is offered that no visible design has, and confirm a
combination matching nothing says so and offers a way out.

**Acceptance Scenarios**:

1. **Given** the library, **When** a learner refines by craft, **Then** only designs of that craft
   remain listed.
2. **Given** the library, **When** a learner refines by difficulty, **Then** only designs of that
   difficulty remain listed.
3. **Given** a refinement matching no design, **When** it is applied, **Then** the page says plainly
   that nothing matches and offers to clear it.
4. **Given** a difficulty no design has, **When** the page is built, **Then** that difficulty is not
   offered.
5. **Given** a learner whose browser runs no scripts, **When** they open the library, **Then** they
   see the whole library rather than an empty page or a broken control.

---

### User Story 4 - A learner jumps from a design to how to make it (Priority: P1)

A learner has found the design they want. They go from it to the lesson that teaches it, and to its
printable sheet if it has one.

**Why this priority**: The second half of the goal, and the thing that makes the library more than a
picture wall.

**Independent Test**: From every listed design, follow the link to its lesson and confirm it arrives
at the lesson that produces that design. For each design with a template, confirm the sheet is
reachable; for each without, confirm no control promises one.

**Acceptance Scenarios**:

1. **Given** a listed design, **When** the learner follows its link, **Then** they arrive at a lesson
   that produces that design.
2. **Given** a design with a printable sheet, **When** it is listed, **Then** its sheet is reachable
   from the library.
3. **Given** a design with no printable sheet, **When** it is listed, **Then** nothing in its entry
   offers one.
4. **Given** a design taught by more than one lesson, **When** it is listed, **Then** every lesson
   that teaches it is reachable and none is hidden.

---

### User Story 5 - A learner sees what they have already made (Priority: P2)

A learner who has finished lessons sees which designs those lessons produced, so the library shows
what they have made as well as what they could.

**Why this priority**: Genuinely useful and nearly free, because spec 007 already stores what was
finished and `Lesson.produces` already names what each lesson makes. It was written as a MAY and
cut-able; that was corrected during clarification, because a requirement a reader cannot test is
worse than one that is merely ambitious, and "browse what you could make" is answered far better by a
library that also shows what you did.

**Independent Test**: Finish a lesson, open the library, and confirm the design it produces is marked
as made. Clear all progress and confirm the mark is gone and nothing else changed.

**Acceptance Scenarios**:

1. **Given** a finished lesson, **When** the learner opens the library, **Then** the design that
   lesson produces is marked as made.
2. **Given** an unfinished lesson, **When** the learner opens the library, **Then** the design it
   produces is not marked.
3. **Given** a learner who has cleared their progress, **When** they open the library, **Then** no
   design is marked and the library is otherwise unchanged.
4. **Given** a learner with no stored progress at all, **When** they open the library, **Then** it
   works and claims nothing about what they have made.

---

### Edge Cases

- **A decoration no lesson produces.** The library promises a learner can make what it shows, so a
  design nothing teaches must not reach it. The build refuses it.
- **A decoration produced by two lessons.** Nothing in the model forbids it, though none currently
  is. Its difficulty must be decided, every teaching lesson must stay reachable, and the design must
  appear once rather than twice.
- **A filter combination matching nothing.** Reachable today: the one wedding design is fondant, so
  wedding together with cold porcelain matches nothing. It must say so and offer a way out.
- **An occasion, craft or difficulty no design has.** Offering it would suggest the course holds more
  than it does. It is not offered.
- **A browser running no scripts.** The library is the whole catalogue; refinements narrow what is
  already there, so the fallback is the complete library rather than an empty one.
- **An inedible design listed beside edible ones.** The library is a grid, so the two sit side by
  side with nothing between them. The warning is what keeps them apart, and it is derived rather than
  authored so that a new inedible decoration cannot be added without it.
- **A design whose picture fails to load.** Its alternative text must carry the same information,
  because a library of broken images with no words is no library.
- **The course grows a seventh design.** Adding one must be content only: a declaration, a picture,
  and the lesson that teaches it. No requirement here may need code to change for that.
- **A learner arriving at an occasion's address that no longer exists**, because the occasion was
  removed from content. The site is pre-rendered, so that address simply stops being built.

## Requirements *(mandatory)*

### Functional Requirements

**What a design is**

- **FR-001**: The library MUST list decorations themselves, not a separate catalogue record
  describing them. A second entity describing the same object could disagree with the first.
- **FR-002**: A decoration MUST declare a picture of itself, and that picture MUST carry alternative
  text in both languages. Neither is optional: a library entry with no picture and no words is not
  an entry, and an optional field would let a check pass by examining nothing.
- **FR-002a**: A design's picture MUST show the finished piece alone, on a plain background, at a
  consistent distance across every design. It answers one question — what is this — and nothing else
  may compete for the frame.
- **FR-002b**: A design's picture MUST NOT show the piece in use on a cake, a card or anything else
  the course does not teach a learner to make, MUST NOT use a hand or any other object to suggest
  scale, and MUST NOT show several pieces where the lesson teaches one. Scale is the printable
  sheet's job, settled by spec 008 with a measured square; a hand in a photograph answers it worse
  and unverifiably, and a cake in the frame promises something that is not inside the course.
- **FR-003**: A decoration MUST NOT declare its own difficulty. Difficulty belongs to the lesson that
  teaches it, and a copy on the decoration would be a second opinion that could drift from the first.
- **FR-004**: A decoration MUST NOT declare which lesson teaches it. The lesson already declares what
  it produces, and declaring it twice is the same drift in the other direction.
- **FR-005**: A design's difficulty MUST be derived from the lessons that produce it. Where more
  than one does, the easiest MUST be used, because the learner's question is whether they can make it
  and the answer is yes if any route is within reach.
- **FR-006**: Every decoration MUST be produced by at least one lesson, and the build MUST refuse one
  that is not, naming it. The library's promise is that what it shows can be made.
- **FR-007**: A design produced by more than one lesson MUST appear once, and every lesson that
  produces it MUST be reachable from its entry.

**What the library shows**

- **FR-008**: The library MUST list every design the course teaches and nothing else.
- **FR-008a**: Designs MUST be listed in course order: the order of the lessons that teach them, with
  a design taught by several taking the position of the earliest. A learner then meets them in the
  order the course decided they should.
- **FR-008b**: The library MUST be reachable from the localised home page. A catalogue nothing links
  to cannot be browsed, and the home page is the only page every learner passes through.
- **FR-009**: Each entry MUST show the design's picture, its name, its craft, **the materials it is
  made of**, whether it is edible, and its difficulty.
- **FR-009a**: The materials MUST be the ones the decoration declares, named as it names them, and
  MUST NOT be replaced by the craft. The craft is how a thing is worked; the material is what it is
  made of, and principle VI requires the material. The model already distinguishes them — fondant is
  a craft, fondant paste and gel colour are materials — so showing the craft alone would leave the
  requirement unmet while appearing to meet it.
- **FR-010**: Edibility MUST be stated for every design, both when it is edible and when it is not,
  in the same place and with the same prominence.
- **FR-010a**: An entry for a design that is not edible MUST carry the choking warning, and that
  warning MUST be derived from the declared edibility rather than authored on the entry. The library
  is where a learner chooses what to make for a child's birthday, which is the circumstance spec 006
  wrote the warning for; a learner must not be able to choose an inedible figure for a child without
  having met it.
- **FR-010b**: The warning MUST use the same message as the rest of the course, never a second
  wording of the same caution. Two phrasings of one safety fact are two things to keep in step, and
  the one a learner meets first would decide what they remember.
- **FR-011**: The library MUST NOT state or imply how long the whole course takes, how many designs
  exist relative to some larger number, or that more are coming. No count may be framed as a
  limitation or a promise.

**Finding things**

- **FR-012**: An occasion MUST have its own address, so a learner can reload it, bookmark it and send
  it to somebody.
- **FR-013**: Craft and difficulty MUST narrow what an occasion's page already shows, without an
  address of their own. Twenty-seven addresses for six designs would be a cost with no reader.
- **FR-014**: A filter MUST offer only values that some design actually has. An occasion, craft or
  difficulty nothing carries MUST NOT appear as a choice.
- **FR-015**: A refinement that matches no design MUST say so plainly and MUST offer to clear itself.
  A learner must never reach a dead end they cannot leave.
- **FR-016**: Every occasion's page MUST offer a way back to the whole library that does not depend
  on the browser's history.
- **FR-017**: With no scripts running, the library MUST show the whole catalogue. Refinement is an
  improvement on a working page, never the thing that makes it work.

**Getting to how**

- **FR-018**: Each entry MUST link to a lesson that produces its design.
- **FR-019**: Where a design has a printable sheet, its entry MUST make that sheet reachable.
- **FR-020**: Where a design has no printable sheet, its entry MUST NOT offer one. Whether the
  control appears MUST be derived from whether a sheet exists, never authored, so it cannot point at
  nothing.

**What a learner has made**

- **FR-021**: The library MUST mark a design as made when a lesson that produces it is finished, and
  the mark MUST be derived from the stored record without adding anything to it.
- **FR-021a**: A design produced by more than one lesson MUST be marked as made when any lesson that
  produces it is finished, matching FR-005: if one route was enough to make it, it was made.
- **FR-022**: Nothing in this feature may write to the stored progress record, and nothing may add a
  time, a date or a count of visits to it.
- **FR-023**: A learner with no stored progress MUST see a working library that claims nothing about
  what they have made.

**Language**

- **FR-024**: Every user-facing string MUST come from the message catalogue with a required half per
  locale, and no sentence may be assembled from two translated strings.
- **FR-025**: A design's name and its picture's alternative text MUST each have a non-blank half in
  both languages, and the build MUST refuse a blank one.
- **FR-026**: The document language of each page MUST match the language of its text.

**Pictures**

- **FR-027**: This feature needs **six pictures, one per design, at $0.01 each: $0.06.** The figure
  in `docs/ROADMAP.md` and `imagery/budgets.json` was costed against forty-five designs that do not
  exist, and both MUST be corrected to six and $0.06 as part of this feature.
- **FR-027a**: The roadmap MUST also gain a new entry for growing the catalogue, with a budget of its
  own, so that correcting this figure records the ambition rather than quietly deleting it. That
  entry MUST NOT be scheduled against this feature, and this feature MUST NOT spend against it.
- **FR-028**: Every picture MUST be declared in the asset manifest with its origin stated, and the
  build MUST refuse a picture on disk that nothing declares, or a declaration whose origin nobody
  wrote.
- **FR-029**: A learner MUST NOT be able to cause a picture to be generated, and the published
  application MUST contain no path to a generation service.
- **FR-030**: A design's picture MUST NOT be its lesson's cover. A cover is framed to introduce a
  lesson; a design's picture shows the thing itself, and sharing one would make changing either
  change the other.

**Honesty about what is checked**

- **FR-031**: This specification MUST record what no automated check can establish: that a picture
  shows the design it claims to show, **that it is framed as FR-002a requires**, that a design's
  difficulty is a fair description of making it, and that the Spanish carries the same force as the
  English. None of these may be covered by a test
  that appears to check them.
- **FR-032**: A check that examined nothing MUST NOT report success. Where a check walks a list that
  could be empty, it MUST establish that the list is not empty before asserting anything about it.

**Growth**

- **FR-033**: Adding a design MUST be content work only: a declaration, a picture, and a lesson that
  teaches it. No requirement here may oblige code to change.
- **FR-034**: Adding an occasion MUST be content work only, and nothing in the shared vocabulary may
  need to know what occasions exist.
- **FR-035**: This feature MUST add no new occasion and no new decoration. Which occasions a design
  suits is a claim about the craft, and this feature has no basis for making six more of them.

### Key Entities *(include if feature involves data)*

- **Decoration**: What a learner can make. Already declares its name, craft, materials, occasions and
  edibility, all five of which the library shows; gains a picture with alternative text in both
  languages. Declares neither its difficulty
  nor its lesson, both of which are derived.
- **Design entry**: What the library lists — a decoration together with the difficulty and the
  lessons derived from what produces it, and whether a printable sheet exists. Not stored anywhere;
  computed from the catalogue and the course.
- **Occasion**: Already content, already an open identifier in the shared vocabulary. Gains an
  address of its own, built only for occasions some design declares.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner reaches the library from the home page in one step, and a lesson from any
  design in one more.
- **SC-002**: Every design the course teaches appears in the library, in both languages, and nothing
  appears that no lesson teaches.
- **SC-003**: Every entry states what its design is made of and whether it is edible, with no design
  silent on either.
- **SC-003a**: Every inedible design in the library carries the choking warning and every edible one
  does not, with the warning coming from the same message the rest of the course uses.
- **SC-004**: Every occasion that any design declares has a working, reloadable address, and no
  occasion without one is offered.
- **SC-005**: No filter offers a value that yields nothing, and every combination that yields nothing
  says so and can be cleared.
- **SC-006**: With scripts disabled, the library lists the whole catalogue.
- **SC-007**: Every design with a printable sheet makes it reachable, and no design without one
  offers it.
- **SC-008**: A decoration no lesson produces fails the build, naming the decoration.
- **SC-009**: Nothing this feature adds writes to the stored progress record, and the record gains no
  time, date or visit count.
- **SC-010**: Every picture in the library shows the design it is labelled with, framed as a single
  finished piece on a plain background at a consistent distance, and every piece of alternative text
  describes its own picture. **A person's judgement; no gate establishes any of it.** A picture of
  the wrong decoration, or of the right one on a cake, passes every automated check there is.
- **SC-011**: Six pictures were produced and $0.06 was spent, the roadmap and the budget file agree
  with that figure rather than with forty-five, and the roadmap carries a new entry for growing the
  catalogue with a budget this feature does not spend.
- **SC-012**: Both gates stay green and the dependency list is unchanged.

## Dependencies

- **Spec 002**, the content model: decorations, occasions, crafts and the validation rules this
  feature adds one to. Merged.
- **Spec 005**, the imagery pipeline: the asset manifest, the declared origin and the spending
  ledger that the six pictures pass through. Merged.
- **Spec 008**, printable templates: the sheets this feature links to, and the four designs that have
  one. Merged.
- **Spec 004**, the lesson player, and **spec 007**, learner progress: not named by the roadmap as
  dependencies, but this feature reaches a lesson's address and reads the stored record, so both are
  depended upon in fact. Both merged.

## Out of Scope

- Practice checkpoints, which is spec 010; the final project and gallery, 011; hardening, 012.
- Any new unit of course content, any new lesson, any new decoration and any new occasion.
- Any change to the layer rules, to the internationalisation layer, to the stored progress record, or
  to the imagery pipeline's spending controls.
- Tiling, re-drawing or re-sizing any printable template.
- Searching the library by text, sorting it by anything other than its declared order, and saving a
  filter for next time. None is needed to browse six designs, and each would be a feature of its own.
- A page per design. The library lists designs and sends a learner to the lesson; a design having a
  page of its own would duplicate what the lesson already says.

## Assumptions

Each of these is a decision taken rather than a question deferred. What was rejected is recorded with
it.

- **The library lists decorations, and a decoration gains a picture.** Rejected: a separate catalogue
  entity standing between the library and the decoration. It would describe the same object twice and
  let the two disagree, which spec 002 settled against for the shared vocabulary.
- **The picture is required, not optional.** Rejected: optional with a fallback. Spec 005 and spec 008
  both found that an optional field lets a check pass by examining nothing, and the six decorations
  that exist today are updated in this feature rather than left half-declared.
- **Difficulty is derived from the lesson, and the easiest wins when several teach the same design.**
  Rejected: a difficulty field on the decoration, which would be a second opinion; and the hardest
  lesson, which would tell a learner they cannot make something they can.
- **Occasion gets an address; craft and difficulty do not.** Rejected: an address per combination,
  which is twenty-seven pages per locale for six designs; and no addresses at all, which would make a
  learner unable to send somebody the designs for a wedding. The cost is that a craft-and-difficulty
  refinement cannot be bookmarked, and that is accepted.
- **Refinement happens in the page, over what is already there.** The site is pre-rendered with no
  server, so the alternative is an address per combination, already rejected. The fallback for a
  browser running no scripts is the complete library, which is a working page.
- **A filter offers only values something has.** Rejected: offering every declared value and showing
  an empty result. A control that always yields nothing is a quiet claim that the course contains
  something it does not.
- **No new occasion and no new decoration.** Rejected: adding occasions to make the filters look
  busier. Which occasions a design suits is a claim about the craft, and inventing five more to
  populate a control is exactly the manufactured abundance the constitution forbids. The library is
  specified so that adding one later is content work.
- **A design's picture shows the piece alone on a plain background.** Rejected: the piece in use,
  which puts a cake the course does not teach into the frame; a hand for scale, which spec 008 already
  answers better with a measured square on paper; and several pieces at once, which suggests a design
  is a set when the lesson teaches one, and which would be indistinguishable from the five-shape set
  that genuinely is one.
- **Six pictures and $0.06, plus a new roadmap entry for growing the catalogue.** Rejected: the
  roadmap's forty-five, which assumed a catalogue of forty-five designs; reusing lesson covers for
  nothing, which would couple a design's appearance to its lesson's and make either change the other;
  and correcting the figure without recording the ambition, which would have made a real plan look
  like an arithmetic error. Also rejected: leaving the roadmap untouched and simply underspending,
  which leaves a committed artefact asserting something already known to be false.
- **The library is offered from the localised home page, beside the course's lessons.** Decided here
  rather than asked, because every alternative is worse in an obvious way: a page nothing links to
  cannot be browsed, and the home page is the only place a learner reliably passes through. The
  entry point is a requirement so that it cannot be forgotten, but which words invite a learner in is
  a wording decision for the plan.
- **Designs are listed in course order — the order of the lessons that teach them.** Decided here
  rather than asked. Catalogue declaration order is an accident of authoring and means nothing to a
  learner; easiest-first duplicates the difficulty refinement; and course order is already a
  pedagogical judgement somebody made deliberately, so a learner reading down the library reads it in
  the order the course thinks they should meet it. A design taught by several lessons takes the
  position of the earliest.
- **Progress marking is a firm requirement, not an option.** It was first written as a MAY at the
  lowest priority. Rejected on clarification: a MAY is a requirement nobody can test, and the quality
  checklist had already flagged it as the specification's one weak point. Also rejected: cutting it
  to a later specification, which would have left the library answering half the question it exists
  to answer. What does not change is that nothing may be written to the stored record — FR-022 and
  SC-009 were unconditional before this and remain so.
- **The one wedding design is fondant**, so wedding with cold porcelain matches nothing today. The
  empty result is therefore a real path a learner can walk into, not a hypothetical, which is why it
  is a requirement rather than an edge case to handle later.
