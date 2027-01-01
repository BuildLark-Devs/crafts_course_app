# Feature Specification: Interface surfaces

**Feature Branch**: `016-interface-surfaces`

**Created**: 2026-12-31

**Status**: Draft

**Input**: A second pass over the interface so that it looks much closer to the five mockups the
maintainer approved before spec 014 was written — *"widgets, boxes, cajones con colores y todo así
agrupado como en las imágenes. Diagramas circulares de progreso, etc."*

## What this is, and what it is not

Spec 014 built the **information architecture** these mockups imply: the four-destination
navigation, the resume card, the workshop page, the step progress, the momentum figures, the
permanent finished-unit state. It did not build their **surfaces**. That is the whole of this
specification, and it is not a criticism of spec 014: the structure had to exist before it could
be dressed, and a specification that had tried to do both would have been arguing about corner
radii while deciding what a workshop page is for.

**The five mockups in `specs/014-interface-and-momentum/mockups/` are this specification's
reference.** They were approved by the maintainer on 2026-12-31 before spec 014 was written, and
they ship in the repository as JPEGs with the hand-written HTML and `style.css` that produced
them. Where this document and a mockup disagree about an appearance, the mockup is right and this
document is the one that gets corrected.

### The gap, measured rather than estimated

Walked at 375 px against the live deployment `https://crafts-course-buildlark.web.app` on
2026-12-31, reading both the rendered screens and the accessibility tree.

| Screen | The mockup | What ships today |
| --- | --- | --- |
| Every page | An `ES · EN` pill, top right, both languages visible, the current one marked | A bare underlined `English` link, top left |
| Every page with the hub | A distinct drawn figure above each of the four labels | An **empty decorative mark**: a shape carrying no meaning |
| Course | Resume card: cover photograph, lesson name, *Paso 4 de 8 · te quedan 5 pasos, unos 18 min*, one wide filled button | A card with a photograph and `Abrir esta lección` |
| Course | **A circular progress ring reading `32%`**, with three figures set beside it | **Nothing at all** |
| Course | Six unit cards, each with a horizontal bar and either `✓ terminada` or `1 de 3` | **A nested bullet list of nineteen underlined links**, with `Sin empezar` as plain text |
| Step | A segmented bar of eight chips; done ones filled, current one in clay | One thin hairline rule |
| Step | `Anterior` as an outline button beside `Siguiente paso →` as a wide filled one | Three plainly bordered buttons stacked in a column |
| Step | The tip inside a tinted rounded panel | Plain running text |
| Step | A back chip reading `← La rosa enrollada` | A plain heading |
| Workshop | Four rounded white cards in a 2 × 2 grid, numerals very large | Four bare boxes with hairline borders |
| Workshop | A grid of photograph tiles with captions over them, and dashed `+` slots for the empty ones | A raw file-chooser reading `Seleccionar archivo · Ningún archivo seleccionado` |
| Designs | Two rows of filter **chips**, scrolling sideways, the active one filled dark | Two dropdowns, plus a bullet list of six occasion links |
| Designs | A two-column card grid: picture, name, subtitle, edibility chip | One column of plain cards |
| Checkpoint | Options as cards; the chosen one ringed; the answer in a tinted panel | Plainly bordered buttons |
| Checkpoint | The finished-unit state as a panel with a circular `✓` badge | Present, but unstyled |

## Clarifications

### Session 2026-12-31

- Q: If the course page becomes six unit cards, where do the nineteen lessons live? → A: **A page
  per unit.** Each unit card leads to its own address, which holds that unit's lessons. See the
  amendment note below, FR-014, FR-014a to FR-014d, FR-045 and SC-007.
- Q: Do the six occasions stay links to their own pages, or become filters inside the designs
  page? → A: **They stay links.** They may be shaped like chips, and there is therefore no *all*
  chip, because there is no page for it to lead to. FR-026 is confirmed rather than changed.
- Q: Four areas have no mockup — the entry address, a lesson's materials page, the final project
  and the six occasion pages. Are they in scope? → A: **The shared surfaces reach all nine areas;
  the per-screen layouts reach only the five with a mockup.** See FR-000.
- Q: What colour is a precaution's panel, when the tip already has the clay tint? → A: **A third
  tint, derived from the palette already declared, adding no new colour.** See FR-002a and FR-020.
- Q: How many circular rings, and where? → A: **One on the course page and one on each unit page.**
  Both are real proportions. The unit cards keep bars, as the mockup draws them. See FR-010a.
- The maintainer added, in the same session: **the hub's icons are in scope too.** The navigation
  renders a decorative empty mark today, not an icon. See FR-036a to FR-036d.

### The amendment this specification makes, said in those words

**A page per unit is a new address, and a new address is an amendment rather than a detail.** Six
units in two languages is **twelve new pages**, so the built page count goes from **403 to 415**,
and SC-007 is changed to say so.

**It does not reverse spec 004, and the question that proposed it said it did.** That was wrong and
is corrected here. Spec 004 removed the unit segment from a **lesson's** address, because a lesson
identifier is unique within its kind and a unit in its address would break every bookmark when a
lesson moves between units. Lessons keep `/{locale}/lesson/{id}` exactly as they are. What is added
is a page **about** a unit, whose address names the unit because the unit is its subject — which is
the shape spec 009 already established for the occasion pages, and recorded in those terms: a
segment naming a thing that can change was removed, and a segment naming the identifier's kind was
kept. Nothing a learner has bookmarked moves.

**What it does touch**: FR-045's refusal of a new route is narrowed to what it was really
protecting — a fifth destination in the navigation — and `tests/built/site-navigation.test.ts`
gains the unit pages in its list of pages that must carry the navigation, which is a test that
legitimately changes. `tests/built/built-pages.test.ts` does **not** change: it walks
`out/{locale}/lesson` and `out/{locale}.html` only, so a page outside `lesson/` leaves its formula
alone, which is the same guard specs 011 and 014 relied on and is how we know no existing address
moved.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner sees where they are without reading anything (Priority: P1)

A learner opens the course on their phone. Before reading a word they can see how far along they
are: a ring that is part filled, six units of which two are visibly complete, and one card holding
the lesson they were last in, with a single obvious control to go back to it.

**Why this priority**: This is the screen the maintainer's request is mostly about, it is the
screen a returning learner meets first, and it is where the only wholly missing element — the
circular ring — belongs. It is also where the worst of the current presentation is: nineteen
underlined links in a nested bullet list is a table of contents, not a course.

**Independent Test**: Open `/es` and `/en` at 375 px with an empty record, with a part-finished
record, and with every lesson finished. The ring, the unit cards and the resume card must each be
honest in all three states and must never show a figure the learner has not earned.

**Acceptance Scenarios**:

1. **Given** a learner with no stored record, **When** they open the course page, **Then** no ring
   and no figure appears where the learner's own progress would go, and the page shows the first
   lesson as a place to start.
2. **Given** a learner who has finished six of nineteen lessons, **When** the page has read their
   record, **Then** a ring appears showing that proportion, and the same proportion is available
   as text to a screen reader, not only as a shape.
3. **Given** a learner who has finished every lesson in one unit, **When** they look at that
   unit's card, **Then** it is marked finished, and it says so in words as well as by colour.
4. **Given** a learner part-way through a unit, **When** they look at that unit's card, **Then** it
   shows how many of its lessons are done out of how many there are.
5. **Given** any learner, **When** they open the course page, **Then** every one of the nineteen
   lessons is reachable in exactly two steps: the unit's card, then the lesson's row on the unit
   page. No lesson becomes unreachable and no lesson address changes.
6. **Given** a learner who opens a unit page for a unit they have not begun, **When** it loads,
   **Then** it reads as a place to start and carries a way back to the course page.

---

### User Story 2 - A learner works a step with something on their fingers (Priority: P2)

A learner is mid-lesson with fondant on their hands. The step page shows at a glance how far
through the lesson they are, the tip is visibly set apart from the instruction, and the control
that goes forward is the largest thing on the screen and is not easily confused with the one that
goes back.

**Why this priority**: 304 of the 415 built pages are step pages, so this is where a learner
spends nearly all their time — but it is second, because the current step page *works*: the
controls are there, labelled and in the right order. This buys legibility, not capability.

**Independent Test**: Open any step page at 375 px and confirm the forward control is visually
dominant, the tip is inside its own panel, and the position is readable as a shape. Confirm by
measuring that the page's weight has not changed.

**Acceptance Scenarios**:

1. **Given** a learner on step 4 of 8, **When** the page loads, **Then** the position is visible as
   a segmented shape as well as in the words that already say it.
2. **Given** a step that declares a tip, **When** the page loads, **Then** the tip is inside a
   tinted panel distinct from the instruction's running text.
3. **Given** any step page, **When** it is built, **Then** it references no more executable payload than it
   did before this specification.
4. **Given** a step that declares a hazard, **When** the page loads, **Then** the precaution still
   precedes the instruction, and its panel is not the same tint as the tip's.

---

### User Story 3 - A learner browses what they could make (Priority: P3)

A learner opens the designs page to decide what to make for a christening, and the workshop page to
see what they have made. Both read as collections of things rather than as lists of links: pictures
in a grid, filters as chips they can tap, their own photographs as tiles.

**Why this priority**: These two pages are where the mockups differ most from what ships, but a
learner reaches them less often than the course page or a step, and both are navigable today.

**Independent Test**: Open `/es/designs` and `/es/workshop` at 375 px. Confirm the filters are
chips, the designs are a two-column grid, the four workshop figures are cards, and the gallery's
empty slots read as places a photograph goes.

**Acceptance Scenarios**:

1. **Given** a learner on the designs page with scripts disabled, **When** the page loads, **Then**
   no filter control appears at all, and the occasion links still work.
2. **Given** a learner on the designs page with scripts running, **When** the page has mounted,
   **Then** the technique and difficulty filters appear as chips, with the active one visibly
   distinct from the rest.
3. **Given** a learner with three photographs stored, **When** they open the workshop, **Then**
   their three appear as tiles with their captions, and the remaining slots read as empty places
   rather than as an error.
4. **Given** a learner who has done nothing, **When** they open the workshop, **Then** the four
   figures are still four cards, and nothing on the page reads as a reproach.

---

### Edge Cases

- What does the ring show in the instant between the page painting and the record being read?
  Nothing: absent is not the same as empty, and an empty ring is a shape that visibly jumps.
- What does the ring show for a learner who has finished everything? A whole ring, and the words
  must not imply there is more to do.
- What does a unit card show for a unit whose lessons a learner has opened but never finished?
  The same as for one they have never opened: a lesson is finished when the learner says so, and a
  card that counted visits would be counting something the record does not hold.
- What happens to the designs page when a learner picks a technique and a difficulty no design
  answers? The empty result that spec 013 took trouble to keep reachable, and it must still read
  as an answer rather than as a failure.
- What happens on a page that is taller than the screen when the navigation is fixed to the bottom?
  Nothing here changes that; spec 014 settled it and `docs/PENDING-REVIEW.md` T100 asks a person
  to judge it at 1,600 px.
- What happens to a card grid at 320 px, the narrowest phone still in use? Two columns of
  photographs become very small; the specification must not assume 375 px is a floor.
- What happens when a learner's caption is long enough to cover the photograph it sits on?
- What happens to a chip row that is wider than the screen on a device with no visible scrollbar,
  where nothing indicates there is more to the right?
- What does a screen reader announce for a ring? The figure, once, not a decorative shape.
- What does a screen reader announce for a navigation icon? Nothing: the label beside it already
  says where the destination goes, and announcing both would say everything twice.
- What does a unit page show for a unit a learner has not begun? A place to start, and a way back
  to the course page — never an empty result.
- What happens to a learner who lands on a unit page from a search engine, with no history to go
  back through and no browser chrome in the installed application? FR-014b is the answer, and it
  is why the back link is a requirement rather than a courtesy.
- Do the four icons still read as four different things at the size the hub draws them? No gate
  can answer that, and it is the same question spec 015 asked of the application icon.
- What happens when a learner prefers reduced motion? Nothing, because nothing here moves — and
  that is a requirement rather than an accident.
- What happens if the palette drifts? `--paper` is also the installed application's `theme_color`
  and `background_color`, paired by an existing test that names both values.

## Requirements *(mandatory)*

### Scope across the application

- **FR-000**: The **shared surfaces** of FR-001 to FR-005 — cards, tinted panels, the palette,
  colour never carrying a meaning alone, and nothing moving — MUST reach **every area of the
  application**: the entry address, the course page, a unit page, a lesson's materials page, a
  step, a checkpoint, the designs library, an occasion page, the workshop and the final project.
  The **per-screen layouts** of FR-012 onwards reach only the five screens that have an approved
  mockup. A learner passes through a lesson's materials page between the course and every step, so
  leaving it untouched would put a visible seam in the most-walked path in the course.

### The shared surfaces

- **FR-001**: The interface MUST present its grouped content as **cards**: a contained block with a
  background distinct from the page, a rounded corner and a visible but quiet edge. This replaces
  the hairline-bordered boxes and bare lists that ship today.
- **FR-002**: The interface MUST use **tinted panels** to set apart a passage of text whose role
  differs from the text around it — a tip, a precaution, an answer, a finished-unit state. The tint
  MUST come from the palette already declared and MUST carry a meaning consistently: the same
  colour MUST NOT mean *be careful* in one place and *well done* in another.
- **FR-002a**: A precaution MUST have a **tint of its own**, distinct from a tip’s and from a
  correct answer’s, derived from the palette already declared without adding a colour to it. The
  approved mockups give the clay tint to a tip and the sage tint to a correct answer and to a
  finished unit, and **no mockup shows a step that declares a hazard**, so this is decided here
  rather than read off a picture. Three lessons declare a blade or wire; *be careful* MUST NOT
  share a surface with *here is a handy hint*.
- **FR-003**: The palette MUST be the one already declared in the application's stylesheet. No new
  colour is introduced by this specification.
- **FR-004**: Every surface MUST meet the contrast the project already requires of its text, and a
  colour MUST NEVER be the only thing carrying a meaning: a finished unit says *finished* in words,
  a selected chip is distinguishable without relying on hue alone.
- **FR-005**: Nothing in this specification MAY introduce a transition, an animation, a keyframe or
  a scroll behaviour. The project has none, which is why it honours no reduced-motion preference;
  the first one to arrive brings that obligation with it, and this specification declines to be it.

### The circular progress ring

- **FR-006**: The interface MUST offer a **circular progress ring**: a closed ring, partly filled
  in proportion to a whole, with its figure written in its centre.
- **FR-007**: A ring MUST carry its figure as text that a screen reader announces. A ring that is
  only a shape is not acceptable, and the text MUST say what the proportion is *of*, not only a
  bare percentage.
- **FR-008**: A ring whose value depends on the learner's own record MUST render **nothing at all**
  until that record has been read. Not an empty ring, not a ring at zero, not a placeholder: an
  empty container is a shape that visibly jumps when the device answers.
- **FR-009**: A ring MUST NOT animate, grow, sweep or count up. See FR-005.
- **FR-010**: On the course page, the ring MUST show **how many lessons the learner has finished,
  out of how many the course has**, which is what the approved mockup shows.
- **FR-010a**: On a unit page, a ring MUST show **how many of that unit's lessons the learner has
  finished, out of how many it holds**. These two are the only rings in the interface.
- **FR-010b**: A unit **card** on the course page keeps a horizontal bar, not a ring, because that
  is what the approved mockup draws and because six rings in a column would say six times what
  the one ring above them already says.
- **FR-010c**: The workshop MUST NOT gain rings. Its four figures are counts, not proportions, and
  a ring for *steps taken* would be a proportion of nothing — which FR-007 forbids, since a ring
  must say in words what it is a proportion of.
- **FR-011**: There MUST be exactly one ring in the interface's vocabulary, reused on both screens
  that carry one, rather than one per screen.

### The course page

- **FR-012**: The course page MUST present its six units as **cards**, one per unit, replacing the
  nested bullet list that ships today.
- **FR-013**: A unit card MUST show the unit's name, a **horizontal bar** proportional to how many
  of its lessons the learner has finished, and a state in words: not started, some number finished
  of the number it holds, or finished.
- **FR-014**: A unit card MUST link to **a page for that unit**, which holds that unit’s lessons.
  The nineteen lessons therefore leave the course page, and every one of them MUST be reachable
  in exactly two steps from it.
- **FR-014a**: A unit page MUST exist for each of the six units, in both languages, at an address
  that names the unit. **Lesson addresses do not change**: a lesson stays at its own address and
  nothing a learner has bookmarked moves.
- **FR-014b**: A unit page MUST carry the unit’s name, a ring showing how many of its lessons the
  learner has finished, its lessons as rows, and the shared navigation. It MUST carry a link back
  to the course page, because with the installed application there is no browser back button.
- **FR-014c**: Unit cards MUST NOT collapse. A control that opens one would do nothing before
  scripts run, which this project refuses elsewhere, and remembering which are open is stored
  state FR-044 forbids — and every page here is a whole load, so it would forget anyway.
- **FR-014d**: A unit that a learner has not begun MUST still have a page, and that page MUST read
  as a place to start rather than as an empty result.
- **FR-015**: The resume card MUST become the visually dominant element of the course page when
  there is something to resume: its cover photograph, the lesson's name, the position and what
  remains, and **one** wide filled control.
- **FR-016**: The figures beside the ring — lessons finished, steps taken, pieces the learner can
  make — MUST be the ones spec 014 already computes. This specification adds no new figure and
  introduces no new arithmetic about a learner.

### The step page

- **FR-017**: The step page MUST show its position as a **segmented bar**, one segment per step,
  with the completed ones, the current one and the remaining ones visually distinct.
- **FR-018**: The segmented bar MUST be built from the position and total that are already in the
  pre-rendered bytes. It MUST NOT read the learner's record, and it MUST NOT mark which individual
  steps have been completed, because that would require a client component on the thinnest-budget
  page in the course.
- **FR-019**: A step's tip MUST be rendered inside a tinted panel.
- **FR-020**: A step's precaution MUST keep its position before the instruction and MUST carry the
  tint FR-002a reserves for it, which is neither a tip’s nor a correct answer’s. A learner must
  never have to work out which tinted panel is the one about a blade — **and a learner who cannot
  tell the two hues apart at all MUST still be able to, which is why FR-004 requires a second
  signal that is not colour.**
- **FR-021**: The control that goes forward MUST be visually dominant over the control that goes
  back, and the two MUST be distinguishable by shape and weight rather than by colour alone.
- **FR-022**: The link back to the lesson MUST read as a control rather than as running text.
- **FR-023**: **The step page MUST gain no executable payload whatsoever from this specification.** Every
  surface it gains is styling over markup that already ships.

### The designs page

- **FR-024**: The technique and difficulty filters MUST become **chips** — one tappable control per
  value, the active one visibly distinct — replacing the two dropdowns.
- **FR-025**: The filter chips MUST NOT appear in the built markup. They filter data already on the
  page, so without scripts their state can never change, and a control a learner can tap that does
  nothing is worse than no control. This is the guarantee an existing built test already holds for
  the dropdowns, and turning them into chips MUST NOT weaken it.
- **FR-026**: The occasion links MUST remain ordinary links that work without scripts, because they
  are navigation to other addresses rather than a filter over this one. They MAY be presented as
  chips, but they MUST remain links, and the six occasion pages spec 009 built MUST keep something
  linking to them.
- **FR-026a**: There MUST therefore be **no *all* chip** beside the occasions, although the
  approved mockup draws one. An *all* chip is a filter state and these are destinations; there is
  no page for it to lead to, and a chip that leads nowhere is the defect FR-045 exists to prevent.
  **This is the one place this specification knowingly departs from a mockup**, and it is recorded
  here rather than discovered later.
- **FR-027**: The designs MUST be presented as a **grid of cards**, each with its picture, its
  name, what it is for, and its edibility stated as a chip rather than as a sentence.
- **FR-028**: A chip row wider than the screen MUST be scrollable sideways and MUST be reachable by
  keyboard, and the fact that there is more to the right MUST be discoverable.

### The workshop page

- **FR-029**: The four figures MUST be presented as four **cards** in a two-column grid, with the
  numeral as the dominant element of each.
- **FR-030**: The gallery MUST present stored photographs as **tiles** carrying their captions, and
  the remaining capacity as empty slots that read as places a photograph goes.
- **FR-031**: The control that chooses a photograph MUST remain a real file chooser underneath. Its
  appearance may be replaced; the control itself MUST NOT be, because nothing else can open a
  device's picture library.
- **FR-032**: The gallery's controls MUST continue not to appear in the built markup, as they do
  not today.

### The checkpoint page

- **FR-033**: A checkpoint's options MUST be presented as cards, with the chosen one visibly
  marked, and the answer and its reasons inside a tinted panel.
- **FR-034**: The finished-unit state MUST be presented as a panel with a circular mark, as the
  approved mockup shows. It remains permanent and remains dismissible by nothing, which spec 014
  settled.
- **FR-035**: The chooser MUST continue not to appear in the built markup, as it does not today.

### The language switcher

- **FR-036**: The language switcher MUST present **both languages**, with the current one marked
  and the other one a link, as a single control at the top of the page.
- **FR-036a**: Each of the four navigation destinations MUST carry **an icon**. Today each renders
  an empty decorative mark, which is a shape with no meaning; the approved mockups draw a distinct
  figure above every label.
- **FR-036b**: The icons MUST be drawn by hand and MUST ship inside the application, as spec 015’s
  application icon was. **No icon package** (FR-043), and no picture file per icon either: they
  appear on every page that carries the navigation, in both languages.
- **FR-036c**: An icon MUST take its colour from the text beside it, so the current destination’s
  icon and label change together and no colour is declared twice.
- **FR-036d**: An icon MUST be **decorative to a screen reader**. Every destination already has its
  name in words, and announcing both would say everything twice.
- **FR-037**: The skip link MUST still come before the language switcher, and before everything
  else, in the order a keyboard reaches them.

### Strings

- **FR-038**: Every string this specification adds MUST go through the message catalogue with a
  required half per locale.
- **FR-039**: A count MUST NOT be joined to a word by a template. Both plural forms and the locale
  cross together, as the resume card already does, because a figure known only in the browser
  cannot have its sentence resolved at build time.
- **FR-040**: No string added here may state a time, a rate or any other claim about the world that
  the content does not already declare.

### Weight

- **FR-041**: The application's own code MUST stay within its declared ceiling, and the heaviest
  lesson step MUST stay within its own. Both MUST be measured after the change and **reported as
  figures**, not as a gate that passed.
- **FR-042**: If any decision here cannot be made within those ceilings, the specification **comes
  back to the maintainer** rather than taking the headroom or raising the ceiling. `T103` in
  `docs/PENDING-REVIEW.md` asks exactly this question, and this specification answers it with
  FR-023: it spends none of the step page's headroom.

### What this specification refuses

- **FR-043**: No new dependency. No CSS framework, no component library, no icon package, no
  charting library for the rings, no animation library.
- **FR-044**: No new stored record, no new storage key, and no change to the shapes specs 007, 010
  and 011 declare.
- **FR-045**: **No fifth destination in the navigation.** *Create your own designs* stays reserved
  with no markup at all, which an existing built test holds by counting exactly four. This
  requirement originally refused a new **route** as well; the clarification session narrowed it to
  what it was really protecting, because the unit pages FR-014a adds are reached from the course
  page and not from the navigation. No destination is added and no control leads nowhere.
- **FR-046**: No generated image. Every surface here is drawn by the stylesheet over pictures that
  already ship.
- **FR-047**: No dark theme, and no change to the installed application's declared colours.

### Bookkeeping this specification carries

- **FR-048**: The roadmap gains an entry for this specification and `imagery/budgets.json` gains
  its zero, **in the same change**, because the budget check matches three-digit rows and names the
  file that lacks one. The roadmap's reserved `016 · Create your own designs` moves to **017** with
  a line recording that it has now been renumbered **twice**. The project total stays unchanged.
- **FR-049**: Two statements that local `main` was *fifteen commits behind* `origin/main` — in
  `CLAUDE.md` and in spec 015's deviations table — MUST be corrected to **one**, saying what they
  used to say. The finding itself stands: `main` lacked spec 014, so comparing against it showed
  four untouched test files as new. The merged pull request and the commit message are history and
  are **not** touched, because falsifying a record is not a correction.

## Success Criteria *(mandatory)*

- **SC-001**: A person opening the course page at 375 px can say how far through the course they
  are **without reading a sentence**.
- **SC-002**: The course page presents six unit cards and no nested bullet list of lessons, and all
  nineteen lessons are still reachable from it.
- **SC-003**: A ring appears on the course page only after the learner's record has been read, and
  nothing occupies its place beforehand.
- **SC-004**: The proportion a ring shows is available as text to a screen reader on every screen
  that carries one.
- **SC-005**: The built step pages reference **the same number of bytes of executable payload** as
  they did before this specification.
- **SC-006**: Both budgets are reported as figures after the change: the application's code against
  its ceiling, and the heaviest of the 304 lesson steps against its own.
- **SC-007**: The built page count is **415**: the 403 that exist today plus twelve unit pages,
  six units in two languages. **It was 403 before the clarification session** and the figure is
  changed here rather than quietly met. No existing address moves, which the unchanged page-count
  test is what establishes.
- **SC-007a**: Every one of the nineteen lessons is reachable from the course page in two steps,
  and no lesson address changed.
- **SC-007b**: Each of the four navigation destinations carries a distinct drawn icon, in both
  languages, and no package was added to provide one.
- **SC-008**: No filter chip, no checkpoint option control and no gallery control appears in the
  built markup.
- **SC-009**: Every occasion link on the designs page still navigates with scripts disabled.
- **SC-010**: The count of motion declarations in the stylesheet, comments stripped, is still zero.
- **SC-011**: Every new string has a non-blank half in both languages, and no sentence is assembled
  from two translated fragments.
- **SC-012**: The number of components exported from the interface layer is reported, each new one
  is named, and each is justified against why it could not have been styling.
- **SC-013**: The real count of message keys is reported, rather than the estimate being met.
- **SC-014**: A person who has seen the five approved mockups can put each of the five live screens
  beside its mockup and say they are the same design.
- **SC-015**: No gate that exists today and is not named in this specification changes.

## Key Entities

This specification introduces no new stored data and no new content. The entities it touches
already exist: the **unit** and its lessons, the **lesson** and its steps, the **decoration** and
its picture, the learner's **progress record**, and the learner's **gallery**. What changes is how
each is presented.

## Assumptions

- **Pull request #18 is merged**; this branch is cut from `main` at `af5fc71`, which carries spec
  015's installable application. The budgets this specification inherits are the ones measured
  there: **638 KB of 650** for the application's code and **759 KB of 780** for the heaviest of
  304 lesson steps. They are facts rather than a conditional.
- **The time estimate already exists and is already correct.** `estimatedMinutes` is declared by
  the author on each lesson in the content, and spec 014 already prorates it by the steps
  remaining. The mockup's *unos 18 min* is therefore a figure this course already produces, not
  one this specification invents — which is why no requirement here derives a duration. It was
  checked rather than assumed, because a minute figure is a claim about the world.
- **The mockups are in Spanish and the interface is bilingual.** Every string they show needs an
  English half that means the same thing, and the Spanish half is not a translation of the English
  one but half of the content.
- **375 px is the design width and 320 px is the floor.** The mockups were drawn at 375; nothing
  here may break below it.
- **A unit card leads to a unit page; it does not hold or collapse its lessons.** Settled in the
  clarification session on 2026-12-31, against the recommendation that the card hold them. The
  consequence is twelve new pages and a page count of 415, recorded as an amendment above.
  Collapsing was refused: it would need a control that does nothing before scripts run, or a
  record of what is open, and every page here is a whole load.
- **Light only.** A dark theme is a separate specification with its own contrast work, settled by
  spec 014 and unchanged here.
- **Nothing in a gate can spend.** This specification generates no image, so no gate here needs a
  credential and none can cost anything.

## Out of scope

- Any change to the content, the content model, what a lesson teaches, the internationalisation
  layer itself, or the imagery pipeline.
- Any change to the stored shapes of spec 007's progress, spec 010's checkpoints or spec 011's
  gallery, and any new stored record of any kind.
- Any change to spec 015's manifests, icons or service worker.
- Any new **destination** in the navigation. The four sections stay four. One new **route** is
  added — a page per unit — and it is reached from the course page, never from the navigation;
  see the amendment note under Clarifications.
- A dark theme. A title per page.
- Any animation, transition or reduced-motion handling.
- Changing which figures the interface shows, or adding one. Spec 014 chose them.
- The twelve by-hand tasks spec 015 left, and spec 013's and 014's before them. They stay open.

## What the build can establish, and what it cannot

**This is the least checkable specification this project has written.** jsdom does no layout, no
painting, no measurement of anything. A card grid, a chip row, a ring and a tinted panel are all
appearance, and appearance is the one thing no gate here can see. The table is long because the
honest account is long, not because it has been padded.

| # | Claim | Who can establish it, and what a gate really does |
| --- | --- | --- |
| 1 | **The interface looks like the approved mockups** | **A person, with the five JPEGs open beside the five screens.** This is SC-014 and it is the whole point of the specification. No gate can compare an appearance to a picture |
| 2 | A card is a card | Nothing. A gate can assert a class name is present and that a rule for it exists in the built stylesheet. Whether the result reads as a contained block is a person looking |
| 3 | **A touch target is 44 × 44 px** | **A person with a ruler at 375 px.** jsdom does no layout, which spec 012 recorded for this exact check. Chips are the smallest controls this project has ever shipped and are the most likely to fail it |
| 4 | The ring shows the right proportion | A gate can check the arithmetic as a pure function. Whether the arc drawn matches the number is geometry in a stylesheet and an attribute, and nothing here renders SVG |
| 5 | **The ring renders nothing before the record is read** | A gate can assert it is absent from the built markup. That it does not *flash* on a real device is a person, on a real device |
| 6 | No filter control ships in the markup | **A gate, and a load-bearing one.** An existing built test fails when a dropdown reaches the built bytes, and the same assertion must hold for chips. This is one of the few things here that is genuinely checked |
| 7 | The step page gains no executable payload | **A gate, by measurement.** The budget check walks the built output and reports bytes. This is the strongest guarantee in the specification |
| 8 | Contrast is sufficient | **Nobody here.** No gate in this project measures contrast, and none is proposed. The palette is unchanged, so the risk is a new pairing of two existing colours — which is exactly what tinted panels are |
| 9 | A colour is never the only carrier of meaning | A person reading the markup. A gate cannot tell that *finished* appears in words as well as in green |
| 10 | The chip row is discoverable when it overflows | **A person, on a device with no visible scrollbar.** This is the defect most likely to ship unnoticed, because it looks correct on every desktop |
| 11 | Two columns of cards work at 320 px | A person, at 320 px. The mockups were drawn at 375 |
| 12 | A long caption does not cover its photograph | A person, with a long caption. No gate has an opinion about text length |
| 13 | A screen reader announces the ring once, as a figure | **A person with a screen reader.** A gate can assert the text exists in the accessibility tree; whether it is announced sensibly, and not twice, is not the same question |
| 14 | Nothing moves | **A gate**, by counting motion declarations with comments stripped — and spec 012 recorded that counting them *without* stripping comments made the words in a comment into a violation |
| 15 | The palette did not drift | **A gate**, for one value: an existing test pairs the surface colour with the installed application's declared colours and names both when they disagree. The other six tokens are paired with nothing |
| 16 | Every new string has both halves | **A gate**, by the type system for presence and by the validator for blankness |
| 17 | **The Spanish half means what the English half promises** | A person who reads both. Unchanged from every specification since 003 |
| 18 | The four destinations are still four | **A gate**, which counts them in the built markup of every page that carries the navigation |
| 19 | The skip link still comes first | **A gate**, which spec 014 added after finding that nothing established it |
| 20 | No new component slipped in | **A gate**, which lists every export beginning with a capital and fails when one is added |
| 21 | The page count is 415, twelve more than before | **A gate**, and the unchanged walk over the lesson pages is what says no existing address moved |
| 21a | **The four navigation icons are distinguishable from each other at the size they are drawn** | **A person, on a phone.** This is the same question spec 015 asked of the application icon and answered with a quickstart scenario. A gate can assert four icons exist and differ byte for byte; whether a learner can tell a workshop from a project at that size is a person looking |
| 21b | A unit page is reachable and leaves somewhere | **A gate**, for both halves: the dead-end walk covers every built page, and the page-count check covers the twelve new ones. **Whether two steps to a lesson is better than one long page is not checked by anything** — it was the maintainer’s call, against the recommendation, and it is recorded as such |
| 22 | **A learner finds the new interface clearer than the old one** | **Nobody.** There are no learners, no analytics and no telemetry. This is a belief with its reasoning, and it must never become a claim the build appears to make |
| 23 | The mockups themselves were a good design | **Nobody now.** The maintainer approved them on 2026-12-31 before spec 014; this specification treats that approval as settled and does not reopen it |
| 24 | **The gap table above is complete** | A person. It was compiled by walking five screens at one width in one language on one day. A sixth difference that nobody noticed is not in it, and nothing would report that |
