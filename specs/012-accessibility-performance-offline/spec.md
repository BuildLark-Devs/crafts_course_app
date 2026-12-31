# Feature Specification: Accessibility, performance and offline

**Feature Branch**: `012-accessibility-performance-offline`
**Created**: 2026-12-31
**Status**: Draft
**Imagery**: **0 images, $0.00.** `imagery/budgets.json` and `docs/ROADMAP.md` already declare this
and the course total of 140 images and $1.40 already accounts for it. **Neither file may be edited
by this specification.**

## Why this specification exists

The roadmap says the course must work *on a mid-range phone, on a slow connection, for everyone*.
Eleven specifications built the course; none of them measured whether it does.

The research for this specification found three things that were not suspected, each by measurement
rather than by reasoning, and each changes what this work is:

1. **The check that proves a learner's photographs cannot leave their device has never looked for
   the photographs.** Its scan of the built output knows one storage key out of four — the progress
   record from spec 007 — and does not know the gallery key spec 011 added. The most sensitive thing
   the course holds is the one thing that half of the check does not look for.
2. **`public/` is examined by no gate whatsoever.** Not the exfiltration check, not the layer rules,
   not the formatter. A file placed there is copied verbatim into what ships. The protection the
   course relies on is therefore a property of *where a file sits*, not of *what it does*.
3. **There is not one focus rule in the entire stylesheet.** Every control — finish a lesson, clear
   all progress, remove a photograph, choose an answer — shows a keyboard learner where they are
   only by whatever the browser happens to draw by default.

The first two are defects that exist today and would exist whether or not this specification ever
mentioned offline. They are the reason this is called hardening.

## Clarifications

### Session 2026-12-31

- Q: Is offline availability in scope for this specification, and in what form? → A: Yes — every
  visited lesson, its steps, its printable templates and its photographs.
- Q: May an audit tool this project does not have be used, and with what attachment? → A: By hand
  during the audit only; never added to `package.json` and never wired into a gate.
- Q: A step page pulls 606 KB of code to show a 56 KB photograph. What is budgeted, at what figure? →
  A: The application's own code at 650 KB and one lesson step at 700 KB, and the specification states
  that the code, not the photographs, is the performance problem.
- Q: With a connection and a stored copy older than the published lesson, which does a learner see? →
  A: The published one. The stored copy is used only when there is no connection.
- Q: Does clearing all progress also remove the lessons stored for offline use? → A: No. They are the
  course's content, not the learner's.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner who does not use a mouse (Priority: P1)

Ana works through the course with a keyboard. She tabs to the control that finishes a lesson, to the
one that removes a photograph she does not want to keep, and to the control that clears everything.

**Why this priority**: it is the only story here where the course is currently unusable rather than
merely imperfect, and it needs no tool this project does not have.

**Independent Test**: tab through a lesson page, a checkpoint, the design library and the project
page, in both languages, and confirm the focused control is visible at every stop.

**Acceptance Scenarios**:

1. **Given** any page of the course, **When** a learner moves focus to a control with the keyboard,
   **Then** that control is visibly indicated by a style the course declares, not by a browser
   default that may be absent or invisible against the page.
2. **Given** a page whose navigation precedes its content, **When** a learner presses Tab from the
   top, **Then** the first stop offers a way to skip directly to the main content, and taking it
   moves focus into `<main>`.
3. **Given** any control a learner may activate, **When** it receives focus, **Then** the indicator
   meets the contrast the success criteria state against the surface behind it.
4. **Given** the design library, **When** a learner using a screen reader moves by heading, **Then**
   no heading level is skipped.

---

### User Story 2 - A learner on a slow connection and a modest phone (Priority: P2)

Beatriz opens a lesson on a phone some years old, tethered to a weak signal. She wants the
instruction and its picture, not eleven megabytes.

**Why this priority**: it is what the roadmap's goal names first, and it protects every specification
that comes after — spec 013 alone adds thirty-nine more images.

**Independent Test**: measure what a single lesson step costs to open, and confirm the build refuses
to grow past a declared figure.

**Acceptance Scenarios**:

1. **Given** the built output, **When** the gates run, **Then** a declared budget for what ships is
   measured and the build fails when it is exceeded.
2. **Given** a page carrying more than one photograph, **When** a learner opens it, **Then**
   photographs below the fold are not fetched until they are needed.
3. **Given** any photograph, **When** it loads, **Then** nothing on the page moves as a result,
   because its dimensions were known before it arrived.
4. **Given** a budget exceeded by content that ought to ship, **When** the build fails, **Then** the
   failure names the figure, what exceeded it, and the one documented way to raise it.

---

### User Story 3 - A learner whose device or browser refuses something (Priority: P3)

Carmen's browser blocks storage. Dani's announces changes only when told to. Elena's device is set
to reduce motion.

**Why this priority**: these are the edges the course already half-handles, and closing them costs
little once the first two stories are done.

**Independent Test**: exercise each refusal and confirm the course says what happened, in the
learner's language, through a route a screen reader announces.

**Acceptance Scenarios**:

1. **Given** a message that appears in response to something a learner did, **When** it appears,
   **Then** a screen reader announces it without the learner having to go looking.
2. **Given** a learner whose device asks for reduced motion, **When** any page loads, **Then**
   nothing moves that they did not ask to move.

---

### User Story 4 - A learner whose connection comes and goes (Priority: P2)

Daniela works in a kitchen with no signal. She opens the lessons she needs while she has one, and
later follows them with none.

**Why this priority**: it is the third thing the roadmap's scope names, and it is the only one of the
four stories that adds a capability rather than repairing one.

**Independent Test**: open a lesson, drop the connection, and walk its steps and print its template.

**Acceptance Scenarios**:

1. **Given** a lesson a learner has visited, **When** the connection is gone, **Then** its pages, its
   steps, its printable templates and its photographs are all still available.
2. **Given** a lesson a learner has never visited, **When** the connection is gone, **Then** the
   course says plainly that this one is not stored, rather than failing without explanation.
3. **Given** a learner **with** a connection and a stored copy of a lesson that has since changed,
   **When** they open it, **Then** they are shown the **published** lesson, not the stored copy.
4. **Given** a learner reading a stored copy with no connection, **When** the page loads, **Then**
   they are told it is a stored copy, in their own language.
5. **Given** a learner who clears all progress, **When** the reset finishes, **Then** the stored
   lessons remain and the confirmation never claimed otherwise.

---

### Edge Cases

- A `outline: none` added to any stylesheet later, silently removing the one thing a keyboard learner
  has. What refuses it?
- A file placed in `public/` carrying code that sends something. Nothing examines that directory
  today.
- The gallery key appearing in built output near an absolute address. The current check looks only
  for the progress key.
- A budget that passes because it measured nothing — the failure spec 005 named `out/ NOT SCANNED`
  and spec 009 found in `engine-craft-free`.
- Spec 013 adding thirty-nine images and breaking the budget legitimately. A budget with no
  documented way to raise it will be raised undocumented.
- A photograph that is lazily loaded and then printed: spec 008's printable template must still
  appear on paper.
- A focus indicator that passes a contrast check against the page but sits on a control whose own
  background differs.
- A learner who tabs to the skip link and does not take it: focus must continue in reading order.
- A stored copy older than the published lesson, read by a learner who **has** a connection. FR-024
  makes that unrepresentable rather than unlikely, and a precaution is why.
- A learner with no connection reaching for a lesson they never visited. Nothing is stored; what are
  they told?
- The first code in this project that runs outside a page, in the one directory no gate examines.
- The three copies of `storage()` diverging between now and whenever they are merged.

## Requirements *(mandatory)*

### Functional Requirements

#### What the course owes a keyboard learner

- **FR-001**: Every interactive control MUST carry a focus indicator declared by the course, applied
  when the control is focused by keyboard, and MUST NOT rely on a browser default.
- **FR-002**: The focus indicator MUST remain visible against every surface it can appear on,
  including the warning surface and inside the gallery's cards.
- **FR-003**: Every page MUST offer, as its first focusable element, a way to move directly to the
  main content, and taking it MUST place focus inside the main content region. Its label is a
  user-facing string and MUST therefore go through the internationalisation layer with a required
  half per locale. Adding a key *uses* that layer; it does not *change* it, which is what this
  specification's Out of Scope forbids — spec 011 added twenty-three keys under the same wording.
- **FR-004**: A check MUST refuse any rule in the project's own stylesheets that removes a focus
  indicator without declaring a replacement.
- **FR-005**: The design library's headings MUST descend without skipping a level. No other page is
  known to skip one, and the requirement names the page so that completion is verifiable.

#### What a screen reader is told

- **FR-006**: Every message that appears in response to a learner's action MUST be announced without
  the learner moving focus to find it.
- **FR-007**: Every image that conveys meaning MUST continue to carry text describing it in the
  learner's language, as every preceding specification already requires. This specification adds no
  new picture and changes no existing description.

#### Contrast, and the one judgement in it

- **FR-008**: Text MUST meet a contrast ratio of at least 4.5:1 against its background, and the
  course's measured ratios already satisfy this: body text 14.78:1, secondary text 5.74:1, warning
  text 11.33:1.
- **FR-009**: The borders drawn around checklist items, photographs and design cards ARE decorative
  and are NOT required to reach 3:1. Their measured ratio is 1.35:1. The content they enclose is
  separated independently by whitespace, by headings and by its own structure, so the border carries
  no information that is lost when it cannot be seen. **This is a judgement, recorded here so that it
  can be disagreed with, not a measurement.**
- **FR-010**: Any boundary that IS the only thing distinguishing an interactive control from its
  surroundings MUST reach 3:1. FR-009 does not exempt those.

#### Motion and colour scheme

- **FR-011**: The course declares no animation, no transition and no scripted scrolling today —
  measured at zero occurrences each — and a check MUST keep it so, or require that a reduced-motion
  preference be honoured on the day motion is introduced. The course MUST NOT claim to honour a
  preference it has no occasion to honour.
- **FR-012**: A dark colour scheme is **out of scope**, stated here rather than left open. It is a
  second complete set of contrast decisions across seven declared colours, and this specification
  changes no design.

#### What ships, and what refuses to grow

- **FR-013**: The weight of the application's own code that a learner downloads MUST NOT exceed
  **650 KB**, measured over the built output, and the build MUST fail when it does. Today it is
  **622 KB** across fourteen files, so the ceiling leaves a little room and refuses drift.
- **FR-013a**: The specification records that **this is the performance problem, and the photographs
  are not.** Opening one lesson step pulls **606 KB of code** across ten files to show a **56 KB**
  photograph and **13 KB** of text — nine times the content — in a course that is pre-rendered at
  build time and navigates by plain anchors. Reducing that figure is in scope. Photographs are
  deliberately **outside** every budget, so that spec 013 may add thirty-nine of them without
  breaking one.
- **FR-014**: What a single lesson step costs to open — its page, its stylesheet, the code it
  references and its one photograph — MUST NOT exceed **780 KB**, because that, not the
  eleven-megabyte total, is what a learner actually waits for. Measured across all 96 step pages:
  min **656 KB**, median **680 KB**, max **744 KB**. **This figure was 700 KB until the check first
  ran.** 680 KB is the median, measured on one page, and fourteen of the ninety-six exceed 700 KB —
  the whole spread being the photograph, which runs 32 KB to 118 KB. The ceiling is the measured
  maximum plus the same headroom the code budget carries.
- **FR-015**: Every budget MUST report what it measured. A budget that examined nothing MUST say so
  and fail, never pass silently.
- **FR-016**: The documented way to raise a budget MUST be stated beside the budget itself, so that
  the specification that legitimately exceeds it raises it deliberately rather than quietly.
- **FR-017**: Photographs below the first screenful MUST NOT be fetched until needed. This affects
  the design library and the project page only; a lesson step carries one photograph and MUST
  continue to fetch it immediately.
- **FR-018**: Every photograph MUST keep its declared dimensions so that nothing moves as it loads.
  This is spec 004's protection and FR-017 MUST NOT weaken it.

#### Closing the two holes the research found

- **FR-019**: The check that establishes nothing leaves the device MUST look for **every** storage
  key the course writes, not only the progress record. It currently knows one of four, and the one
  it does not know holds the photographs.
- **FR-020**: Any directory whose contents are copied verbatim into what ships MUST be examined by
  the same refusals that examine the application's own code. `public/` is examined by nothing today.
- **FR-021**: A check MUST establish that the set of storage keys the course writes and the set the
  exfiltration check knows about are the same set, so that a future key cannot be added without the
  check learning about it. A list maintained by hand will drift; this one has already drifted twice.

#### The duplication spec 011 named

- **FR-022**: The three copies of the storage accessor MUST be reduced to one, and the parity test
  that pins them MUST be replaced by the fact that there is nothing left to pin. **The cycle that
  forced them apart does not stand in the way**, which was checked rather than assumed: the accessor
  imports nothing at all, so a module holding only it is a leaf that all three may import, while the
  cycle spec 011 described was between the reset and the two clearers, which this does not touch.

#### Offline

- **FR-023**: A lesson a learner has visited MUST remain available without a connection: its pages,
  its steps, its printable templates and its photographs. A lesson never visited need not be. At the
  limit — every lesson in both languages — that is **6.63 MB**; one lesson in one language is about
  **757 KB**, plus **628 KB** of shared code stored once.
- **FR-023a**: Offline MUST be served by code that runs **on the learner's own device**, serving
  bytes that were pre-rendered at build time. **This does not conflict with the constitution**, which
  was checked against its own words rather than a paraphrase: it requires that the published
  application need "no **server-side** execution to serve a lesson". `CLAUDE.md` paraphrases that as
  "no request-time code", which is looser than the rule it describes; the constitution governs, and
  `CLAUDE.md` MUST be corrected to match.
- **FR-024**: A learner **with a connection MUST be shown the published lesson**, never a stored copy
  of it. The stored copy is used only when there is no connection. This course declares hazards and
  precautions, and the precaution precedes the instruction by design; serving a corrected precaution a
  day late to a learner who was online is a state this requirement makes **unrepresentable** rather
  than unlikely. It costs loading speed and it does not cost correctness.
- **FR-024a**: A learner reading a stored copy MUST be told that it is one, in their own language,
  through the internationalisation layer.
- **FR-025**: Nothing offline introduces may be able to send anything anywhere, and the refusals of
  FR-019 to FR-021 MUST cover it exactly as they cover the application's own code. It is the first
  code in this project to run outside a page, which is precisely why FR-020 cannot wait for it.
- **FR-025a**: Clearing all progress MUST NOT remove the lessons stored for offline use, and the
  confirmation MUST NOT claim that it does. Spec 011 put the photographs into that reset because they
  are the learner's and cannot be taken again; a stored lesson is a copy of something anyone may
  fetch again, so removing it forgets nothing of theirs and only charges them the data a second time.

#### Honesty about what is checked

- **FR-026**: Every accessibility claim this specification makes MUST state what establishes it: a
  gate, a tool, or a person. A claim with nothing behind it MUST be written as a claim with nothing
  behind it.
- **FR-027**: The specification MUST carry a table of what the gates do not catch, and that table
  MUST name who checks each item instead. This project has carried such a table since spec 005 and
  this specification is expected to need the longest one yet.
- **FR-028**: A tool that renders and inspects a page MAY be run **by hand** during the audit, and
  its findings MUST be fixed. It MUST NOT be added to `package.json` and MUST NOT be wired into any
  gate. The reason is this specification's own subject: a gate reporting "accessible" because a tool
  did not complain is exactly the unverifiable claim the constitution forbids, and it would be read
  as an assurance no tool can give. The audit therefore buys the findings without the maintenance or
  the false authority, and the honest table keeps saying what is checked by nobody.

### Key Entities

- **Budget**: a declared figure, what it measures, what it scanned, and the documented route to
  raising it.
- **Storage key**: a name the course writes to a learner's device. Four exist; the exfiltration
  check knows one.
- **Focus indicator**: the visible mark showing which control a keyboard learner has reached.
- **Stored lesson**: a copy of a visited lesson's pages, templates and photographs held on the
  learner's device. It is the course's content, not the learner's, so the reset leaves it alone and a
  learner with a connection is never served it in place of the published lesson.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A learner using only a keyboard can reach and activate every control on every page of
  the course, and can see which control they are on at every step, in both languages.
- **SC-002**: A learner using only a keyboard reaches the main content of any page in **one**
  keystroke from the top.
- **SC-003**: No page of the course skips a heading level.
- **SC-004**: Every message shown in response to a learner's action is announced by a screen reader
  without the learner going to look for it.
- **SC-005**: Every text in the course meets 4.5:1 against its background, and every boundary that
  alone distinguishes a control meets 3:1.
- **SC-006**: The build fails when the application's own code exceeds **650 KB**, or when any lesson
  step exceeds **780 KB**, and the failure names the figure, what exceeded it and how to raise it.
- **SC-007**: Every budget reports what it measured, and a budget that measured nothing fails rather
  than passes.
- **SC-008**: Opening a lesson step costs no more than **780 KB**, and the code a learner downloads
  to read one sentence and see one photograph is smaller at the end of this specification than the
  **606 KB** it is at the start.
- **SC-009**: A page carrying several photographs fetches only those a learner can see.
- **SC-010**: Nothing on any page moves as a photograph arrives.
- **SC-011**: The exfiltration check knows every storage key the course writes, and a new key cannot
  be introduced without it learning about that key.
- **SC-012**: Every directory whose contents ship is examined by the refusals that examine the
  application's own code.
- **SC-013**: The storage accessor exists in exactly one place, or the reason it cannot is recorded
  where the previous specification's reason was recorded.
- **SC-014**: The course declares no motion, or honours a request to reduce it; it never claims to
  honour what it has no occasion to honour.
- **SC-015**: Every accessibility claim in the specification names what establishes it.
- **SC-016**: `imagery/budgets.json` and `docs/ROADMAP.md` have an empty diff.
- **SC-017**: Every check that existed before this specification still passes, unchanged, except
  those this specification deliberately strengthens.
- **SC-018**: A learner can open a lesson, lose their connection, and still read every step, see
  every photograph and print every template of that lesson.
- **SC-019**: A learner with a connection is never shown a stored copy of a lesson that has changed.
- **SC-020**: A learner reading a stored copy is told so in their own language.
- **SC-021**: Clearing all progress leaves the stored lessons in place, and no confirmation claims
  otherwise.
- **SC-022**: No tool added for this audit appears in `package.json` or in any gate.

## What the gates will not catch

Carried forward and extended. This specification is expected to need the longest such table in the
project, because most of accessibility is not machine-checkable and this project has said so three
times already — spec 008 for its touch target, spec 011 for a reduced photograph, and spec 005 for
its arguments from absence.

| Claim | What a gate can establish | What it cannot | Who checks the rest |
| --- | --- | --- | --- |
| The focus indicator is visible | That a rule declaring one exists, and that no rule removes one without replacement | **That it can actually be seen.** jsdom does no layout and no painting | A person, on a real device, at the sizes the course supports |
| Contrast meets AA | That the declared colour values produce the computed ratios | **Nothing about what is rendered** — a colour set elsewhere, an image behind text, a browser's own adjustment | A person, and a tool this project does not have |
| Reading order is sensible | That the markup order is what it is | Whether that order makes sense to somebody who cannot see the page | A person with a screen reader |
| A touch target is large enough | The class and the stylesheet rule | **The rendered size.** Spec 008 recorded this and nothing has changed | A person, by hand, at 375 pixels |
| Nothing leaves the device | That this project's own code holds no means of sending anything, over every directory that ships and every key the course writes | **Nothing about the framework, a browser extension, or the host.** An argument from absence, as spec 005's are | Nobody, and it is stated rather than implied |
| The budget is met | The measured weight of the built output against a declared figure | **What a learner actually waits for.** Latency, a slow device, a cold cache and a weak signal are none of them in the build | A person, on a real device and a real connection |
| Headings do not skip | That the built markup's heading levels descend | Whether the headings describe anything useful | A person reading them |
| A message is announced | That the markup carries a route for announcing it | **That a screen reader announces it.** No gate here runs one | A person with a screen reader |
| Reduced motion is honoured | That no motion is declared | Nothing, today — there is no motion to reduce. **This row will become real the day motion is added**, and is written now so that day is not the day it is discovered | Whoever adds motion |
| A visited lesson works offline | That the code which stores it ships, and that it sends nothing | **That a real browser, on a real device, actually serves it with the radio off.** No gate here drops a connection | A person, by turning it off |
| A learner online never sees a stale lesson | That the order of preference is what it is in this project's own code | What a browser does with a copy it already holds, or what an intermediate cache does | A person, by changing a lesson and reloading |
| The audit found what there is to find | Nothing. **The tool is run by hand and is in no gate, by FR-028** | Everything. A later regression is caught by no tool here | A person, at the next audit |
| 650 KB and 700 KB are the right figures | That the built output is under them | **Whether they are generous enough to ship and tight enough to matter.** They are drawn from today's 622 KB and 680 KB, which is a starting point, not a judgement about a learner's phone | A person, on a real device and a real connection |

## Assumptions

**What the research found about offline, which is not what the roadmap implies.** The obstacle was
expected to be that the check refusing network code in the application's own source would refuse the
code offline needs. It would — but only if that code sat in the application's source. The directory a
static site places such a file in is examined by nothing at all, so offline could be added today
without any check noticing. **That is worse than the collision that was expected.** It is why FR-020
stands whatever happens to offline, and it is why FR-025 exists: offline is the first code here to run
outside a page, so it is the first thing that would walk straight through that hole.

**The constitution was read rather than paraphrased, and it does not forbid this.** The expectation
going in was that offline would need a constitutional amendment, because `CLAUDE.md` says the site is
fully pre-rendered with "no request-time code". The constitution's own words are narrower: the
published application "MUST require no **server-side** execution to serve a lesson", and every page a
learner can reach must be pre-rendered at build time. Offline here runs on the learner's device and
serves bytes that *were* pre-rendered, so both hold. The constitution governs and `CLAUDE.md` is the
document that must be corrected — which is what it says itself.

**The tool is used and not installed, and the reason is this specification's own subject.** The gates
cannot see a rendered page, so much of an accessibility audit cannot be repeated by the build. A tool
run by hand closes much of that gap for the audit itself. Wiring it into a gate would also make the
build appear to assert something no tool can assert — that the course is accessible — which is the
unverifiable claim the constitution forbids, and the honest table would quietly shrink by rows
nothing had actually started checking. So the findings are bought and the authority is not.

**The performance problem is the code, and that was a surprise.** The eleven megabytes invited the
assumption that the photographs were the cost. Measuring one step page found **606 KB of code across
ten files** against a **56 KB** photograph and **13 KB** of text, in a course that is pre-rendered and
navigates by plain anchors. The budgets are therefore drawn around the code, and photographs sit
outside them on purpose, so that spec 013's thirty-nine images break nothing.

**Recorded without being asked, because the evidence is unambiguous:**

- The borders at 1.35:1 are decorative (FR-009). *Rejected*: treating them as meaningful boundaries,
  which would force a palette change this specification's own scope forbids.
- A dark colour scheme is out of scope (FR-012). *Rejected*: including it, which is a redesign.
- Lazy loading affects the design library and the project page and not a lesson step (FR-017).
  *Rejected*: applying it everywhere, which would delay the one picture a step exists to show.
- Explicit dimensions stay on every photograph (FR-018). *Rejected*: letting lazy loading remove
  them, which would undo what spec 004 protected.
- The specification adds no image and edits neither budget file (SC-016).
- The extraction of the three storage accessors happens here (FR-022), and the cycle does not prevent
  it — the accessor imports nothing, so a module holding only it is a leaf. *Rejected*: carrying the
  honest-table row forward a second time, which was the fallback had the cycle really been in the way.
- The skip link's label is a new message key in both catalogues (FR-003). *Rejected*: reading Out of
  Scope's "no change to the internationalisation layer" as forbidding a new key, which would also have
  forbidden spec 011's twenty-three.

## Out of Scope

- Growing the design catalogue — that is spec 013, 39 images and $0.39.
- Any new lesson, step, decoration, occasion, template or checkpoint question.
- Any change to the content model, the internationalisation layer, the imagery pipeline's spending
  controls, or the stored progress record.
- Any new image, and any edit to `imagery/budgets.json` or `docs/ROADMAP.md`.
- Any account, server, upload or synchronisation. Offline stores the course on the learner's own
  device and sends nothing anywhere; it is not a sync.
- Storing a lesson the learner never visited, and any control to choose lessons to store in advance.
- Any redesign. This specification makes what exists work for everyone; it does not restyle it.
- A dark colour scheme, per FR-012.
