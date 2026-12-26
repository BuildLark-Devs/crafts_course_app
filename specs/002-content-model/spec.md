# Feature Specification: Core content model and engine contracts

**Feature Branch**: `002-content-model`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "002 Core content model and engine contracts. Course content can be
expressed as typed data that the build validates, with no craft-specific knowledge in the engine."

## User Scenarios & Testing *(mandatory)*

The people served by this feature are the course author, who writes lessons, and the reviewer, who
approves them before they reach a learner. No learner sees anything new here. The value is that a
mistake in course content is caught by the build, in the author's own words, instead of being
discovered by somebody halfway through decorating a cake.

### User Story 1 - A malformed lesson cannot be published (Priority: P1)

The author writes a unit of the course as data: a lesson, its steps, the materials and tools it
needs, and the decoration it produces. Something is wrong with it, by omission or by typo: a step
has no instruction, a lesson refers to a material that was never defined, two lessons claim the same
identifier. The author runs the build. It stops and says which item is wrong and which rule it
broke. The author fixes it and the build passes.

**Why this priority**: This is the feature. Everything else in this specification exists to make
this story possible. Without it, content errors are found by learners, and a course that misleads a
learner mid-recipe is worse than no course.

**Independent Test**: Take the fixture unit, introduce one defect at a time from the catalogue of
invalid cases, and confirm the build fails each time, naming the offending item. Restore the fixture
and confirm the build passes.

**Acceptance Scenarios**:

1. **Given** a unit where a lesson references a material identifier that no material defines,
   **When** the build runs, **Then** it fails and names both the lesson and the missing identifier.
2. **Given** a unit where two lessons share an identifier, **When** the build runs, **Then** it
   fails and names the duplicated identifier and both lessons.
3. **Given** a lesson with no steps, **When** the build runs, **Then** it fails and says a lesson
   must teach at least one step.
4. **Given** a step with an empty instruction, **When** the build runs, **Then** it fails and names
   the lesson and the step position.
5. **Given** the complete, well-formed fixture unit, **When** the build runs, **Then** it succeeds.

### User Story 2 - A decoration always says what it is made of and whether it can be eaten (Priority: P1)

The author describes a decoration the learner will make. The model requires its material and its
edibility before the content can be expressed at all. A decoration made of cold porcelain cannot be
recorded as edible, however the author words it.

**Why this priority**: Constitution principle VI. Fondant and cold porcelain are worked with the
same hands, the same tools and often the same techniques, and they look alike on a finished cake.
One is food and one is not. A learner who assumes wrongly can be harmed, so this cannot be left to
the author's memory or to a reviewer's attention. It shares P1 with story 1 because an unmarked
decoration is as unpublishable as a malformed one.

**Independent Test**: Attempt to express a decoration without an edibility marking and confirm it
cannot be done. Mark a cold-porcelain decoration as edible and confirm the build rejects it, naming
the decoration and the material that makes it inedible.

**Acceptance Scenarios**:

1. **Given** a decoration with no edibility marking, **When** the author tries to express it,
   **Then** the content is incomplete and the build fails; the marking is not optional and has no
   default.
2. **Given** a decoration marked edible that uses a material declared inedible, **When** the build
   runs, **Then** it fails, naming the decoration and the offending material.
3. **Given** a decoration marked inedible that uses only edible materials, **When** the build runs,
   **Then** it succeeds: an author may always be more cautious than the materials require.
4. **Given** a material with no edibility declaration, **When** the build runs, **Then** it fails:
   edibility is declared once, on the material, and inherited by what is made from it.
5. **Given** a lesson that offers cold porcelain as a substitute for fondant, **When** the build
   runs, **Then** it fails: a substitution may not change whether the result can be eaten.
6. **Given** a step that declares a heat hazard and carries no precaution, **When** the build runs,
   **Then** it fails, naming the lesson and the step position.

### User Story 3 - A new craft is added without touching the engine (Priority: P2)

A third craft is added to the course later: sugar paste flowers, isomalt, whatever it turns out to
be. The author declares the craft and its materials as content. Nothing in the teaching machinery
changes.

**Why this priority**: Constitution principle I, and the reason the layers exist. It is P2 because
the course ships with two crafts and the cost of getting this wrong is paid later, not now. But it
is cheap to get right now and expensive to retrofit.

**Independent Test**: Add a third craft with one material and one decoration as content only.
Confirm the build passes and that no file outside the content layer changed.

**Acceptance Scenarios**:

1. **Given** a new craft declared as content, **When** the build runs, **Then** it succeeds with no
   change to the engine or to the shared vocabulary.
2. **Given** the engine's source, **When** it is searched for the name of any particular craft,
   **Then** nothing is found.

### User Story 4 - The engine can be tested without the real course (Priority: P2)

Whoever builds the lesson player in spec 004 needs content to build against before any real lesson
exists. A fixture unit stands in: small, complete, and exercising every part of the model.

**Why this priority**: It unblocks specs 004 and 006 and keeps tests independent of real course
material, which will change often. P2 because it serves development rather than the published
course.

**Independent Test**: Confirm the fixture unit uses every entity defined by this specification, and
that tests consume it without reaching for real course content.

**Acceptance Scenarios**:

1. **Given** the fixture unit, **When** its contents are inventoried, **Then** every entity type in
   this specification appears at least once.
2. **Given** the test suite, **When** it runs, **Then** it uses the fixture and does not depend on
   real course content.

### Edge Cases

- A lesson lists a tool or template that no definition provides: rejected as a dangling reference,
  like a missing material.
- A material or tool is defined but never used: allowed. A shared catalogue may legitimately run
  ahead of the lessons that draw on it. Unused definitions are reported, not rejected.
- Step positions are duplicated or leave a gap: rejected. A learner follows steps in order, and an
  ambiguous order is a defect.
- A unit contains no lessons, or the course contains no units: rejected. An empty container teaches
  nothing and is more likely an authoring accident than an intention.
- A quantity is zero or negative: rejected. An estimated time of zero is likewise rejected.
- Two materials share a name but differ in edibility: allowed, since identity is by identifier, not
  by name. This is the realistic case of an edible and a non-edible glue.
- A decoration uses no materials at all: rejected. Everything a learner makes is made of something,
  and a decoration with no material has no edibility to inherit.
- Content is written but not yet referenced by any course: reported, not rejected, so an author can
  draft a unit before wiring it in.
- A substitution names a replacement that is itself not defined: rejected as a dangling reference.
- A substitution names the same material it replaces: rejected, since it states nothing.
- A step declares no hazard and carries a precaution anyway: allowed. An author may warn about
  anything; the model only insists that a declared hazard is never left unwarned.
- A decoration suits no occasion: rejected. A decoration nobody can place is one the design library
  in spec 009 could never show.
- Text is written in Spanish, English or a mixture: accepted here without comment. Spec 003 decides
  how strings are carried; this specification does not pre-empt it.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST provide a shared vocabulary for course content covering course, unit,
  lesson, step, material, tool, template, decoration, craft, occasion and difficulty.
- **FR-002**: Course content MUST be expressible as data that conforms to that vocabulary, separate
  from the machinery that presents it.
- **FR-003**: The build MUST validate all content and MUST fail when any content is malformed. There
  is no runtime validation, because there is no runtime: the site is pre-rendered.
- **FR-004**: A validation failure MUST identify the offending item by its identifier or position,
  and MUST state which rule was broken, in terms an author recognises.
- **FR-005**: Every identifier MUST be unique within its kind, and the build MUST reject duplicates.
- **FR-006**: Every reference from one item to another MUST resolve to a defined item, and the build
  MUST reject dangling references.
- **FR-007**: A lesson MUST contain at least one step, a unit at least one lesson, and a course at
  least one unit.
- **FR-008**: Steps within a lesson MUST have an unambiguous order with no duplicates and no gaps.
- **FR-009**: Every material MUST declare whether it is edible. The declaration MUST have no default
  and MUST NOT be omittable.
- **FR-010**: Every decoration MUST declare the materials it is made from and whether it is edible,
  and MUST declare at least one material.
- **FR-011**: The build MUST reject a decoration marked edible that uses any material declared
  inedible. A decoration marked inedible MUST be accepted regardless of its materials.
- **FR-012**: A lesson MUST state its craft and its difficulty.
- **FR-013**: Crafts MUST be declared as content. Adding, renaming or removing a craft MUST require
  no change to the engine or to the shared vocabulary.
- **FR-014**: Difficulty MUST be a fixed, ordered scale that is the same for every craft, so that
  two lessons can be compared.
- **FR-015**: The engine MUST NOT contain the name of, or any branch on, any particular craft,
  material or decoration.
- **FR-016**: A material referenced by a lesson MAY state a quantity, which MUST be positive and
  MUST carry a unit of measure from a fixed set.
- **FR-017**: A lesson MUST state an estimated working time, which MUST be positive. The
  constitution requires it of every lesson, so it is not optional here.
- **FR-018**: A lesson MAY reference templates and tools; each MUST resolve to a defined item.
- **FR-019**: The repository MUST contain one fixture unit that uses every entity in FR-001, which
  tests use instead of real course content.
- **FR-020**: Defined-but-unused materials, tools and templates, and content not reachable from any
  course, MUST be reported without failing the build.
- **FR-021**: Every optional field MUST have a stated meaning when it is absent, so that a later
  presentation layer never has to guess what an omission intends.
- **FR-022**: A step MUST declare the hazards it involves, from a fixed set covering heat, blades
  and wire. A step that declares any hazard MUST carry a precaution, and the build MUST reject one
  that does not.
- **FR-023**: A precaution MUST be a field of its own, distinct from the instruction and from any
  tip, so that a presentation layer cannot place it after the instruction it warns about.
- **FR-024**: A lesson MAY state permitted substitutions for a material it requires. A substitution
  MUST name the replacement material explicitly; it MUST NOT be implied by prose. The build MUST
  reject a substitution whose replacement differs in edibility from the material it replaces.
- **FR-025**: A decoration MUST state the occasions it suits, from occasions declared as content on
  the same terms as crafts.

### Key Entities

- **Course**: the whole body of instruction. Has an identifier, a title, a description, and an
  ordered list of units.
- **Unit**: a themed group of lessons, such as a set of flowers or a set of figures. Has an
  identifier, a title, a summary, a difficulty, and an ordered list of lessons.
- **Lesson**: one thing a learner makes from start to finish. Has an identifier, a title, an
  objective, a craft, a difficulty, an estimated working time, the materials, tools and templates
  it needs with any permitted substitutions, an ordered list of steps, and the decorations it
  produces.
- **Step**: one instruction in a lesson, with a position, instruction text, the hazards it involves,
  a precaution required whenever it involves any, and optionally an image reference, a duration and
  a tip.
- **Material**: something consumed in the making, such as fondant, cold porcelain, dye or glue. Has
  an identifier, a name, and a required edibility declaration.
- **Tool**: something used but not consumed, such as a rolling pin, a modelling tool or a cutter.
  Has an identifier and a name.
- **Template**: a shape a learner traces, prints or cuts around. Has an identifier, a name, and a
  reference to the asset that carries it.
- **Decoration**: what the learner ends up with. Has an identifier, a name, the materials it is made
  from, a craft, the occasions it suits, and a required edibility declaration.
- **Craft**: a discipline such as fondant work or cold porcelain. Declared as content, with an
  identifier and a name. The engine knows the concept, never the instances.
- **Occasion**: what a decoration is for, such as a birthday or a wedding. Declared as content, like
  a craft, with an identifier and a name.
- **Difficulty**: a fixed ordered scale, shared across crafts, used to compare lessons and units.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Every case in the catalogue of invalid content fails the build. No case in that
  catalogue passes.
- **SC-002**: For each failing case, the message names the offending item and the rule broken, and a
  reviewer who has never read the validator corrects every catalogued defect using only the build
  output.
- **SC-003**: A decoration cannot be expressed without an edibility marking, and no combination of
  content expresses an edible decoration made from an inedible material.
- **SC-004**: Adding a third craft, with one material and one decoration, changes content only, and
  the build passes.
- **SC-005**: The engine contains zero occurrences of any craft, material or decoration name.
- **SC-006**: The fixture unit uses all eleven entity types named in FR-001.
- **SC-007**: No step that declares a hazard reaches a build without a precaution, and no
  substitution that changes edibility reaches a build.
- **SC-008**: Validation adds no more than 5 seconds to a build, so the quality gates stay inside
  the 2-minute budget set by spec 001.

## Image Budget

Generated imagery is produced by the maintainer before implementation begins, never by the
application and never by a learner. Each specification states what it needs so the balance can be
topped up in advance.

| Need | Count | Resolution | Estimated cost |
| --- | --- | --- | --- |
| None. The fixture unit refers to placeholder assets. | 0 | n/a | $0.00 |

**Total for this specification: $0.00.** The fixture refers to images by identifier so that the
model can be exercised before any image exists. Spec 012 owns the image pipeline, and the first
real image spend arrives with the first unit of content in spec 006.

## Assumptions

- Content lives in the repository as source files reviewed through pull requests, not in an external
  system. This follows from the constitution's pre-rendering constraint: there is no server to read
  content from anywhere else, and no editor to guard but code review.
- The author of content is the maintainer or a contributor with repository access. There is no
  content editing interface, in this specification or in the roadmap.
- Text in this specification's fixture is untranslated placeholder. Spec 003 decides how strings
  are carried and translated; nothing here is intended to constrain that decision beyond requiring
  that content text be addressable.
- Image and template assets are referenced by identifier. Whether the referenced file exists is not
  checked here; spec 012 owns the asset pipeline and that check belongs with it. A reference that is
  absent or empty is still rejected here.
- Difficulty is assumed to be three levels, beginner, intermediate and advanced, ordered. Three is
  the smallest scale that distinguishes a first attempt from a showpiece, and a finer scale invites
  inconsistency between authors.
- Edibility is declared on the material and inherited by the decoration, rather than declared
  independently in both places, because a decoration's edibility is a fact about its materials. The
  decoration's own declaration is required anyway so that the content states the safety claim
  explicitly rather than leaving a reader to compute it.
- Quantities use metric units. The course is written in Colombia for a Spanish and English audience;
  grams and millilitres are what the materials are sold in.
- A material that is edible in principle may still be declared inedible by the author, for instance
  a dye intended only for display pieces. The model permits caution, never the reverse.
- Hazard kinds are assumed to be heat, blades and wire, the three the constitution names. They are
  physical and craft-agnostic, so a fixed set in the shared vocabulary does not make the engine
  craft-aware the way a fixed set of crafts would.
- Occasions are modelled here although the library that browses by occasion is spec 009. The field
  belongs to the decoration, and adding it later would mean revisiting every decoration written for
  spec 006. The cost now is one field; the cost later is a migration.

## Dependencies

- Spec 001, merged: the layer rules R1 to R5 that keep the engine free of content, the type checking
  that makes the vocabulary meaningful, and the build that this specification hooks validation into.

## Out of Scope

- Internationalisation of content strings, which is spec 003.
- The lesson player and any learner-facing screen, which is spec 004.
- Real course content, which begins with spec 006.
- The image pipeline and asset existence checking, which is spec 012.
- Progress tracking, favourites or any learner state, which appear later in the roadmap.
