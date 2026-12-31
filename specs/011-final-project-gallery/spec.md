# Feature Specification: Final project and personal gallery

**Feature Branch**: `011-final-project-gallery`

**Created**: 2026-12-30

**Status**: Draft

**Input**: User description: the roadmap's entry 011 — "a learner finishes with something of their own and can see what they have made" — read against what the repository actually holds at `ac8316e`.

## Context established before this specification was written

Ten facts were verified in the repository rather than assumed. Six of them change what this
specification can say, and two of them change what it must refuse.

### There is nothing at the course level to attach a brief to

`src/core/content/course.ts` declares `Course` as exactly `id`, `title`, `description` and `units`,
and `Unit` as `id`, `title`, `summary`, `difficulty` and `lessons`. There is no field for a project,
a brief, a checklist, or anything a learner finishes with.

**This is the fifth time this exact shape has appeared.** Spec 006 found `Lesson` had no cover, spec
008 found `Decoration` had no size, spec 009 found `Decoration` had no image, spec 010 found there
was no question in the model and nothing called an outcome. It is the same thing again, and the
answer is the same: the model grows a required field, the content is authored in the same
specification that declares it, and no gate is written before the thing it checks exists.

The course today holds **one unit, `the-two-pastes`, of six lessons**, and the catalogue holds six
decorations. The course's own `description` is still the placeholder spec 002 wrote — *"Placeholder
description. The first real unit arrives with spec 006."* Correcting it is FR-041 here, because this
is the first specification since 002 to touch `Course` at all and a brief that sits beside a
placeholder reads as unfinished.

### A learner's photograph is larger than this project's entire photographic library

Both halves of this were measured, not recalled.

**The library.** The 72 photographs in `public/assets/photograph/` total **4,142,662 bytes**, an
average of **57,536 bytes** each, because they are optimised WebP produced by the imagery pipeline.
A photograph from a phone camera is 2 to 5 MB, and base64 — the only way bytes become a string that
`localStorage` can hold — adds about a third again. **One learner photograph is therefore larger
than all 72 of the course's own photographs put together.**

**The ceiling.** `localStorage` was probed in a real Chromium in 1 MiB chunks. It accepted 49 MiB and
refused the fiftieth with `QuotaExceededError: Failed to execute 'setItem' on 'Storage': Setting the
value of 'probe-49' exceeded the quota`. Safari's documented per-origin limit is about 5 MB and
Firefox's is below Chromium's. So the ceiling is somewhere between roughly **5 MB and 49 MB
depending entirely on which browser the learner opens the course in**, and no gate in this repository
can establish which.

**The consequence, which decides this specification.** `write()` in `src/ui/lesson-progress.ts`
(lines 277–288) catches every exception from `setItem` and sets a module flag. It does not throw. So
if a learner's photographs fill the origin's `localStorage` budget, **the next write of their lesson
progress fails silently** and the record spec 007 exists to protect stops being updated, with nothing
but a notice to say so. A gallery that destroys the progress record is worse than no gallery.

**What was decided against that measurement, and the arithmetic that followed.** Photographs are kept
in `localStorage` all the same, beside the record rather than away from it, so FR-016's obligation is
a declared ceiling rather than a separation. The expansion was then measured on a real course file
rather than estimated: `basic-shapes-1.webp`, 56,974 bytes, becomes 75,968 base64 characters — a
ratio of **1.3334**. A 5 MB phone photograph therefore becomes **6.67 MB of characters**, which
exceeds Safari's documented ceiling on its own before the progress record is given a byte, and a 3 MB
one becomes 4.00 MB and fills about four fifths of a budget the two share. The whole 72-photograph
library, encoded the same way, is **5.27 MB**, so the heading above is not a figure of speech. That
arithmetic is why FR-019 now requires a photograph to be reduced before it is stored — the first
draft of this specification forbade exactly that.

### Nothing in this project has ever accepted bytes from a learner

`src/`, `tests/` and `scripts/` were searched for `indexedDB`, `IndexedDB`, `type="file"`,
`FileReader` and `createObjectURL`. **Not one occurrence.** Every byte in the repository was authored,
validated and committed. This feature is the first to take something from the learner's own device,
and the project has no precedent of its own for doing so.

### A learner's photograph is the first picture no gate can see

Every imagery guarantee assumes authored content: `src/content/assets.ts` is generated from disk and
declares 76 assets, `imagery/origins.json` declares each one's origin and the manifest refuses an
asset nobody declared, `imagery/ledger.jsonl` records what was paid, `R-UNKNOWN-ASSET` refuses a
reference no manifest entry holds, and `StepImage` makes a picture without alternative text in both
languages unrepresentable.

A photograph a learner takes has **no manifest entry, no declared origin, no ledger line, and no
alternative text in either language**, and there is nobody to write one. Every one of those
guarantees simply does not reach it. That is stated here rather than discovered during
implementation, and it is the first row of this specification's honest table.

### "Nothing is uploaded" is already a check, and it is an argument from absence

`scripts/check-no-exfiltration.mjs` scans `src/` for `sendBeacon`, `fetch(`, `XMLHttpRequest`,
`EventSource`, `new WebSocket` and absolute `http(s)` URLs, and allows exactly three runtime
dependencies. Its own header records what it does not establish: nothing about the framework, because
Next.js's client runtime contains `fetch`, which is why it scans `src/` and not `out/`.

A learner's photograph is a far more serious thing to leak than a list of completed step numbers, and
there are ways bytes leave that no pattern in that list matches: a `<form>` with an enctype, an
anchor carrying a `download`, an object URL handed to something that navigates, a drag target. FR-023
grows the check; FR-024 states the limit that remains after it has grown.

### "Completion" already means something, and a certificate is forbidden

Spec 007 stores `finished: boolean` per lesson, set only when a learner says so on the last step, and
`summariseLessons` in `src/engine/position.ts` answers both a unit's question and the course's.
`src/ui/ProgressSummary.tsx` carries the rule in its own comment: with nothing recorded it reads *not
started*, never "0 of 8", and nothing suggests the learner is behind, late or failing — "a course for
somebody making decorations at their kitchen table has no deadline to be late for".

A completion checklist is the natural place to break that, and the roadmap's phrase "a learner
finishes with something of their own" is the natural place to invent a certificate. This
specification refuses both: the checklist **derives** from what spec 007 already records and stores
nothing of its own, and the course issues nothing.

---

## Clarifications

### Session 2026-12-31

- Q: Where is a photograph a learner adds to their gallery kept? → A: In the same facility the
  progress record lives in, under this feature's own key name — not in a separate store intended for
  files.
- Q: If photographs share the progress record's storage budget, a 5 MB phone photograph occupies
  6.67 MB as text and does not fit on Safari; what gives? → A: The course reduces a photograph to a
  declared stored size before keeping it, and says on the page that it does so. The refusal of an
  oversized photograph is replaced by a reduction the learner is told about.
- Q: How many images does this specification commission, and at what cost? → A: Five and $0.05 — the
  picture of the finished project and four worked examples of intermediate stages. The roadmap's
  figure and `imagery/budgets.json` stand as they are; nothing moves and no new roadmap entry is
  created.
- Q: May a learner write a caption, and who describes the photograph for somebody not looking at the
  screen? → A: A learner may write one and it is shown as visible text; the course supplies the
  description from its own catalogue in both languages **always**, and a caption is never used as
  that description.
- Q: Does clearing all progress take the photographs too? → A: Yes, and the confirmation says so
  before the learner confirms.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read what the final project is (Priority: P1)

A learner who has worked through some or all of the lessons opens the final project and reads what
they are being invited to make, what it is made of, and which lessons contribute what.

**Why this priority**: the brief is the only part of this feature that exists for every learner on
every device, scripts or no scripts, storage or no storage. It is also the only part that is
authored content and therefore the only part the build can fully check. Everything else is built on
top of it.

**Independent Test**: open the final project's address in both languages with scripts disabled and
confirm the title, the brief, the picture of the finished piece, what it produces and every checklist
item are all present and readable.

**Acceptance Scenarios**:

1. **Given** a learner on the course's opening page, **When** they look for what comes after the
   lessons, **Then** the final project is offered by name, and the offer does not claim they have
   finished anything.
2. **Given** a learner reading the final project, **When** they read the brief, **Then** it states
   what to make, what it is made of, and whether it is edible, in their own language.
3. **Given** a learner with scripts disabled, **When** they open the final project's address,
   **Then** the brief, the picture, the materials and every checklist item are present in the page
   as served.
4. **Given** a learner who has completed no lesson at all, **When** they open the final project,
   **Then** nothing is withheld and nothing suggests they are not ready.

### User Story 2 - See which lessons the project draws on (Priority: P2)

A learner reads the checklist and sees which of the lessons they have marked finished, so they can
tell what they have already practised and what they have not.

**Why this priority**: it is the roadmap's "completion checklist", and it is the part that most
easily becomes a judgement. It depends on US1 for the items themselves and on spec 007 for what is
ticked.

**Independent Test**: mark three of the six lessons finished, open the final project, and confirm
exactly those three items are marked, that the three unmarked ones say nothing about being behind,
and that nothing anywhere states a count, a fraction or a percentage.

**Acceptance Scenarios**:

1. **Given** a learner who has marked four lessons finished, **When** they read the checklist,
   **Then** those four items are marked and the rest are not.
2. **Given** a learner who has marked nothing, **When** they read the checklist, **Then** no item is
   marked and the page says what the project needs, never what the learner lacks.
3. **Given** a learner who has marked every lesson finished, **When** they read the checklist,
   **Then** the course acknowledges it in plain words and issues nothing — no certificate, no badge,
   no score, no date.
4. **Given** a learner whose browser cannot store anything, **When** they read the checklist,
   **Then** the items are all present and unmarked, and the page says in the course's existing
   sentence that this browser cannot save their place.

### User Story 3 - Add a photograph of what they made (Priority: P3)

A learner who has made the project, or any of the decorations, chooses photographs from their own
device and sees them in a gallery that belongs to them.

**Why this priority**: it is the heart of "see what they have made", and it is the only part that
takes anything from the learner. It is third because it is the only part that can be absent — on a
browser without scripts, or without storage — while the feature still delivers the brief and the
checklist.

**Independent Test**: add two photographs, reload the page, confirm both are still there; add one
larger than the declared stored size and confirm it is reduced and kept, with the page having said
beforehand that the course reduces photographs; add a file that is not an image and confirm it is
refused with a reason; remove one and confirm it is gone after a reload.

**Acceptance Scenarios**:

1. **Given** a learner on the gallery with scripts running, **When** they choose a photograph from
   their device, **Then** it appears in the gallery and is still there after a reload.
2. **Given** a learner adding a photograph larger than the declared stored size, **When** they
   choose it, **Then** it is reduced to that size and kept, and the page had already said that the
   course reduces photographs; **and given** a file that is not an image the browser can decode,
   **Then** it is refused with the reason named, in their own language.
3. **Given** a learner with photographs in their gallery, **When** they remove one, **Then** it is
   gone from the gallery and from the device's storage after a reload, and the others are untouched.
4. **Given** a learner with scripts disabled, **When** they open the gallery, **Then** they are told
   plainly that adding a photograph needs scripts, and **no control to choose or remove a file is
   present in the page as served**.
5. **Given** a learner who has added photographs, **When** they clear all progress, **Then** the
   photographs go with it, and the page says before they confirm that the photographs will go too.

### User Story 4 - Say what a photograph is (Priority: P4)

A learner writes a short caption for a photograph they have added, so the gallery is a record of what
they made and not an unlabelled grid.

**Why this priority**: it is what turns a gallery into something a learner returns to, and it is the
only place in the whole course where a learner's own words reach the interface. It is last because
the gallery works without it and because it carries the only text in this project that no gate can
check.

**Independent Test**: caption a photograph with text containing `<script>`, reload, and confirm the
caption is shown as the literal characters the learner typed and is nowhere treated as markup.

**Acceptance Scenarios**:

1. **Given** a learner with a photograph in their gallery, **When** they write a caption, **Then** it
   is shown with the photograph and is still there after a reload.
2. **Given** a learner who writes a caption containing characters that look like markup, **When** the
   gallery shows it, **Then** those characters appear as themselves and nothing is interpreted.
3. **Given** any photograph in the gallery, with a caption or without one, **When** the gallery
   shows it, **Then** it carries a description in both languages from the course's own words, and a
   caption where there is one is shown beside that description rather than in place of it.

### Edge Cases

- **A photograph larger than the declared stored size.** Reduced to it and kept, with the page
  having said beforehand that the course reduces photographs. Never reduced silently: what makes
  reduction acceptable is that the learner was told, not that the change was small.
- **A file that is not an image at all**, or an image in a format the browser cannot decode. Refused
  with the same wording as a size refusal; the gallery does not try to guess.
- **The device's storage refuses mid-way.** The photograph is not added, the learner is told in
  words rather than by a flag nobody sees, and **nothing already stored is lost**. The progress
  record is still writable afterwards, which is what FR-016's declared ceiling exists to buy and what
  SC-014 checks.
- **Two tabs, both adding photographs.** Both survive. Nothing replaces a gallery wholesale.
- **A stored photograph the gallery cannot decode**, because the browser changed or the record was
  written by something else. It is reported in place and left byte for byte alone, following spec
  007's FR-008 rather than inventing a second rule.
- **A learner opens the final project before any lesson.** Nothing is withheld, nothing is locked and
  nothing says they are not ready.
- **A learner clears all progress with photographs in the gallery.** They go, and the confirmation
  says so beforehand. This is the one case where clearing destroys something irreplaceable: a step
  number can be walked again, a photograph cannot be retaken.
- **A learner whose browser has no storage at all.** The brief and the checklist are complete; the
  gallery says plainly that this browser cannot keep photographs, in the sentence the course already
  has.
- **A caption of nothing but whitespace.** Treated as no caption; the photograph keeps the course's
  own description.
- **A very long caption.** Capped at a declared length, with the cap stated before the learner
  reaches it rather than after.
- **The learner's own file name.** Never shown and never stored. A file name can carry a person's
  name, a place or a date, and nothing in this feature needs it.
- **A photograph whose orientation is carried in its metadata.** Reducing it re-encodes it, and an
  orientation flag does not survive that, so a photograph the camera marked as rotated may appear
  rotated in the gallery. The feature neither reads the flag nor corrects for it; FR-026 records this
  as a consequence of reducing rather than as a protection the feature performs.
- **A learner who has added nothing.** The gallery says what it is for, in the course's own words,
  and never that it is empty, late or waiting — the same rule FR-013 applies to an unmarked
  checklist.
- **A learner removing one photograph.** Confirmed before it goes, in the pattern the course already
  uses for clearing progress, because a photograph is the one thing here that cannot be retaken.

## Requirements *(mandatory)*

### Functional Requirements

**The final project as content**

- **FR-001**: A course MUST declare exactly one final project. The field is **required**, not
  optional, for the same reason spec 009 made `Decoration.image` required and spec 010 made
  `Lesson.checkpoint` required: an optional field lets a check pass by examining nothing, and a
  required one makes forgetting it a compile error rather than a silence.
- **FR-002**: A final project MUST declare a title, a brief, a picture of the finished piece, at
  least one decoration it produces, and at least one checklist item.
- **FR-002a**: A final project MAY declare worked examples of intermediate stages, each with its own
  picture and a line in both languages saying which stage it shows. This specification declares
  **four**, and their pictures obey FR-005 like any other.
- **FR-002b**: Which stage each of the four shows MUST be chosen and recorded before any prompt is
  written, by the maintainer, against what the lessons actually teach. Spec 010 established the
  reason: a picture of the wrong thing passes every automated check there is, and twelve pictures
  were nearly commissioned against subjects nobody had named.
- **FR-003**: A final project with no checklist item, or that produces nothing, MUST be
  **unrepresentable** rather than merely refused, by the same construct spec 002 used for
  `HazardousStep.hazards` and spec 010 used for `Checkpoint.questions`.
- **FR-004**: Every decoration a final project produces MUST be one the catalogue declares, and
  every checklist item MUST name a lesson the course has. Neither can be made unrepresentable,
  because both cross an identifier and the type system cannot follow one; both MUST fail the build
  by name.
- **FR-005**: A final project's picture MUST reuse the existing image type, so that a picture without
  alternative text in both languages stays unrepresentable. No third type of the same shape.
- **FR-006**: A final project MUST state whether what it produces is edible, and MUST do so by the
  same rule spec 002 settled: a project claiming edible while producing anything inedible fails the
  build; the reverse is always allowed.
- **FR-007**: A checklist item MUST say what its lesson contributes to the project, in both
  languages. An item that names a lesson and says nothing is a list of lesson titles, which the
  course already has.
- **FR-008**: The course's placeholder description MUST be replaced with a real one. It has read
  *"Placeholder description. The first real unit arrives with spec 006"* since spec 002.

**The checklist, and what it refuses to be**

- **FR-009**: The checklist MUST derive entirely from what spec 007 already records. It MUST store
  nothing of its own, declare no key, and add no field to spec 007's record.
- **FR-010**: An item MUST be marked when, and only when, its lesson is marked finished in spec 007's
  record — the flag a learner sets themselves on the last step, never arrival at a page.
- **FR-011**: No item MUST be required. Nothing about the final project is withheld, locked, greyed
  or deferred on account of an unmarked item.
- **FR-012**: The checklist MUST NOT state a count, a fraction, a percentage, a score, a mark, a
  grade, a streak, a rank, a time taken or a date. Nothing anywhere in this feature may.
- **FR-013**: With nothing marked, the checklist MUST read as what the project needs, never as what
  the learner lacks.
- **FR-014**: With everything marked, the course MUST acknowledge it in plain words and **issue
  nothing** — no certificate, no badge, no diploma, no award, no downloadable token of any kind.
- **FR-015**: Where a browser cannot store anything, the checklist MUST be complete and unmarked, and
  the page MUST say so in the sentence the course already has for exactly this, re-used word for
  word and never re-worded.

**Where a photograph lives**

- **FR-016**: Adding photographs MUST NOT be able to stop a learner's progress from being recorded.
  Photographs share the facility that record lives in, so this obligation MUST be met by a declared
  ceiling on what the gallery may occupy in total — low enough that the record can still be written
  against the smallest ceiling any supported browser offers — and never by trusting that a learner
  will add few. *Why this needs a requirement rather than a precaution is in the Context above: the
  measured ceiling varies between roughly 5 MB and 49 MB by browser, base64 expands a photograph by a
  measured 1.3334, and the record's writer swallows a refusal rather than reporting it. The three
  together mean an unbounded gallery would stop progress being recorded and say nothing.*
- **FR-016a**: This feature's own writes MUST report a refusal rather than swallow one. Where storage
  refuses, the learner MUST be told in words that the photograph was not kept; the feature MUST NOT
  set a flag nobody sees and continue, as spec 007's writer does. Spec 007's writer is not changed by
  this — the requirement binds the new code only.
- **FR-017**: Photographs MUST be kept under a name of this feature's own, which spec 007 neither
  reads nor writes, and which neither spec 007's reset nor its migration can reach except where
  FR-022 requires. *Spec 010 recorded why this needs saying: spec 007 sweeps and migrates by name
  prefix, so a gallery named under that prefix would be destroyed or misread depending only on how
  its name ended.*
- **FR-018**: The stored size of one photograph, the greatest number of photographs the gallery
  holds, and the total the gallery may occupy MUST each be declared, stated in one place, and shown
  to the learner before they meet them. The three MUST agree with each other: the number multiplied
  by the stored size MUST NOT exceed the declared total, and the total MUST leave the progress record
  room to be written against the smallest supported ceiling.
- **FR-019**: A photograph larger than the declared stored size MUST be reduced to it before it is
  kept, and the page MUST say that the course does this **before** the learner adds one rather than
  after. Reduction is never silent; what makes it acceptable is that the learner was told, not that
  it was small. A file that is not an image the browser can decode is a different case and MUST be
  refused outright, before anything is stored, in the learner's own language.
- **FR-020**: Adding a photograph MUST NOT replace the gallery. Every write MUST leave every other
  photograph exactly as it was, so that two tabs cannot lose each other's work — spec 007's
  read-merge-write rule, applied to a different store.
- **FR-021**: A stored photograph that cannot be read MUST be reported in place and left byte for
  byte alone, following spec 007's FR-008 rather than inventing a second rule for the same situation.
- **FR-022**: Clearing all progress MUST remove the photographs too, and the confirmation MUST say so
  **before** the learner confirms. This is the only thing in the course that cannot be done again.

**Nothing leaves the device**

- **FR-023**: The check that establishes that nothing is sent anywhere MUST be extended to the ways
  bytes could now leave that its current patterns do not match, including a form that submits
  elsewhere, an anchor that downloads, an object URL handed to something that navigates, and a drop
  target.
- **FR-024**: What that check establishes and what it does not MUST be stated in its own header and
  in this specification's honest table. It is an argument from absence over this project's own code:
  it establishes that nothing here contains the means to send a photograph anywhere. **It does not
  establish that no photograph ever leaves a learner's device**, and no gate in this repository can.
- **FR-025**: No photograph, caption, file name, dimension, byte count or count of photographs may be
  placed in a URL, a query string, a fragment, a cookie, a header or a log.
- **FR-026**: The feature MUST NOT read a photograph's embedded metadata, and MUST NOT present
  itself as removing it on purpose. Reducing a photograph re-encodes it, and re-encoding discards
  embedded metadata as a side effect — including any location, any capture time and any orientation
  flag. That MUST be stated plainly rather than claimed as a protection: the photograph never left
  the device, so there was nothing to protect it from, and what the learner keeps is a re-encoded
  copy of what they chose.

**Without scripts, and what reaches the built page**

- **FR-027**: The brief, the picture, what the project produces and every checklist item MUST be
  present in the page as served, reachable with no scripts at all.
- **FR-028**: **No control to choose, add, caption or remove a photograph may be present in the page
  as served.** A control a learner can click that does nothing is worse than no control — settled by
  spec 009's filter controls and spec 010's chooser, each proven by building it the ordinary way and
  watching the built assertion fail.
- **FR-029**: A learner without scripts MUST be told plainly, in the page as served, that adding a
  photograph needs scripts — not left with a silence where a gallery would be.
- **FR-030**: The final project MUST have an address of its own, pre-rendered in both languages, and
  no existing address may change.

**A learner's own words**

- **FR-031**: A learner MAY write a short caption for a photograph. It is their text, in their
  language, and the course MUST NOT translate it, correct it, or treat it as content it authored.
- **FR-032**: A caption MUST be shown as the literal characters the learner typed. Nothing in it may
  ever be interpreted as markup, a style, a link or an address.
- **FR-033**: A caption MUST be capped at a declared length, with the cap stated before the learner
  reaches it.
- **FR-034**: Every photograph MUST carry a description for anyone not looking at the screen, and
  that description MUST come from the course's own catalogue, in both languages, **always** —
  whether or not the learner wrote a caption. A caption MUST NOT be used as that description. A
  learner using a screen reader therefore receives the course's words and, where there is one, the
  learner's caption beside them: never less than the course can say, and more wherever the learner
  wrote something. **A photograph with no description at all is not acceptable**, and this is the one
  place in the course where that obligation cannot be met by the type system, because the picture
  does not exist at build time.
- **FR-035**: A learner's file name MUST NOT be shown or stored.

**What the interface says, and in which language**

- **FR-036**: Every string this feature shows MUST go through the i18n layer with a required half per
  locale, and no sentence may be assembled from two translated strings. A learner's caption is not
  such a string: it is data, in one language by definition.
- **FR-037**: The sentence for a browser that cannot save MUST be the one the course already has,
  re-used and never re-worded — spec 009's FR-010b and spec 010's FR-021a, a third time.
- **FR-038**: No safety caution may be restated in this feature's own words. Where the project
  involves anything the lessons warn about, the warning comes from the lesson's own declaration.

**Honesty about the gates**

- **FR-039**: This specification MUST carry a table stating, for each thing it claims, what the build
  establishes, what it does not, and who checks the remainder. No check may be written that appears
  to verify more than it does.
- **FR-040**: Where a check cannot resolve anything yet, it MUST NOT join the gates before the thing
  it checks exists — spec 007's lesson, and the reason spec 010's comparison rule arrived two phases
  after the other four.
- **FR-041**: Any check whose subject could be empty MUST assert that it found something to examine
  **before** it asserts anything about it — spec 008's guard, spec 009's count, spec 010's three.

### Key Entities

- **Final project**: what a learner is invited to make once the lessons are behind them. Declares a
  title, a brief, a picture of the finished piece, the decorations it produces, whether it is edible,
  and its checklist. Exactly one per course, required.
- **Checklist item**: one line of the project's checklist. Names a lesson the course has and says
  what that lesson contributes. Carries no state of its own; whether it is marked is read from spec
  007's record at the time of reading.
- **Gallery entry**: one photograph a learner added, reduced to the declared stored size, with an
  optional caption of their own. Lives on the learner's device, under this feature's own key name
  beside spec 007's record rather than away from it, and within a declared ceiling that leaves that
  record room to be written. Has no manifest entry, no declared origin, no ledger line, and no
  author-written alternative text — the first picture in this course of which all four are true. Its
  description comes from the course's catalogue always, never from its caption.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The course declares exactly one final project, and a course declaring none does not
  compile.
- **SC-002**: A final project with no checklist item, or producing nothing, does not compile.
- **SC-002a**: The final project declares four worked examples of intermediate stages, each with a
  picture and a line in both languages naming the stage it shows, and which stage each shows is
  recorded before any prompt for it is written.
- **SC-003**: A checklist item naming a lesson the course does not have fails the build by name, and
  so does a produced decoration the catalogue does not declare.
- **SC-004**: Every text the final project declares has a required half per locale, and a blank half
  fails the build per locale, naming the field and the language.
- **SC-005**: A final project claiming to be edible while producing anything inedible fails the
  build; the reverse is accepted.
- **SC-006**: The course's description is no longer a placeholder.
- **SC-007**: With scripts disabled, the brief, the picture, the produced decorations and every
  checklist item are present in the page as served, in both languages.
- **SC-008**: With scripts disabled, no control to choose, add, caption or remove a photograph is
  present in the page as served, and the page says plainly that adding one needs scripts.
- **SC-009**: No existing address changed, and the final project has one of its own in both
  languages.
- **SC-010**: An item is marked when and only when its lesson is marked finished; marking three of
  six marks exactly three.
- **SC-011**: Nothing in this feature stores anything under spec 007's key, and spec 007's own tests
  pass untouched.
- **SC-012**: No string this feature adds contains a digit, and nothing it shows states a count, a
  fraction, a percentage, a score, a streak, a rank, a time or a date.
- **SC-013**: With every lesson marked finished, the course issues no certificate, badge, diploma,
  award or downloadable token of any kind.
- **SC-014**: With the gallery filled to its declared maximum, a learner's progress record is still
  readable, still writable and unchanged, and a write made after that point succeeds.
- **SC-014a**: Where storage refuses a photograph, the learner is told in words that it was not
  kept, and nothing about it is left half-written.
- **SC-015**: A photograph larger than the declared stored size is reduced to it and kept, with the
  page having said beforehand that the course reduces photographs; a file that is not a decodable
  image is refused before anything is stored, with the reason named.
- **SC-016**: Adding a photograph in one tab leaves a photograph added in another in place.
- **SC-017**: An unreadable stored photograph is reported and left byte for byte unchanged.
- **SC-018**: Clearing all progress removes every photograph, and the confirmation says so before the
  learner confirms.
- **SC-019**: A caption containing characters that look like markup is shown as those literal
  characters and is interpreted nowhere.
- **SC-020**: Every photograph carries a description from the course's own catalogue in both
  languages, whether or not the learner wrote a caption, and no caption is ever used as that
  description.
- **SC-020a**: The feature reads no embedded metadata, and the fact that reducing a photograph
  discards it is recorded rather than claimed as a protection.
- **SC-021**: No photograph, caption, file name, dimension or count appears anywhere a value travels
  or is retained outside the gallery's own store — an address, anything appended to one, a stored
  marker a request would carry, or a log.
- **SC-022**: This project's own code contains no means of sending a photograph anywhere, established
  by a check that states in its own header that this is an argument from absence and **not** a
  demonstration that no photograph ever leaves a device.
- **SC-023**: Both gates stay green and the dependency list is unchanged.

### What the build establishes, and what it does not

FR-039 requires this table. Nine rows, five of which are new in kind rather than new in subject —
nothing in the ten previous specifications has had to say any of them. Two were added after the
clarification session: keeping photographs beside the progress record and reducing them before
storing them each buy something the build cannot check.

| Claim | What the build establishes | What it does not | Who checks the rest |
| --- | --- | --- | --- |
| A learner's photograph never leaves their device | That this project's own code contains no network primitive, no absolute URL, no submitting form, no downloading anchor and no runtime dependency whose purpose is to send | **Nothing about the framework, the browser, an extension, the hosting provider or a future dependency.** It is an argument from absence over `src/`, as spec 005's three checks are | Nobody, and that is stated rather than implied. The guarantee rests on there being no server at runtime and no code that could reach one |
| A photograph is a photograph of what the learner made | Nothing whatsoever | Everything. A learner may add a photograph of anything at all, and that is their business | Nobody. The gallery is theirs |
| A caption is appropriate, accurate or in the learner's own language | That it is shown as literal characters and interpreted nowhere | Whether it says anything true, whether it is in either of the course's languages, or whether it is text at all | Nobody, by design. It is the learner's own writing and the course does not read it |
| Every photograph carries a description | That the course supplies one in both languages for every photograph, with or without a caption, and that no caption is ever used as that description | Whether the course's own words describe **that** photograph. They are the same words for every picture in the gallery, because the course cannot see any of them | Nobody, and nobody can. The caption shown beside the description is the learner's own and is the only thing that could describe the picture — which is why the clarification session moved it beside the description rather than leaving it in place of one |
| The declared size, number and total keep the progress record writable | That with the gallery filled to its declared maximum the record is still readable, writable and unchanged, and that a write after that point succeeds | **Whether the figures hold on a browser whose ceiling nobody here has measured.** Chromium was probed and refused at 49 MiB; Safari's roughly 5 MB is documented, not measured, and Firefox's neither. The ceiling is a judgement against one measured number and one read one | The maintainer, by filling the gallery on a real device in each browser they care about and then using the course |
| What reducing a photograph costs | That the feature reads no embedded metadata and writes none | **What the re-encoding discards**: an orientation flag, a location, a capture time, and some picture quality. No gate compares a learner's file with what the gallery kept, because the original is never stored to compare it against | Nobody. It is stated in FR-026 and shown to the learner rather than measured |
| A photograph survives a reload | That it is written to and read from a store, in a test environment | **Whether a real browser keeps it.** A browser may evict storage under pressure, and private-browsing modes discard it on close | The maintainer, by hand, in each browser they care about |
| The checklist is not a judgement | That no string contains a digit and that no count, fraction or percentage is rendered | Whether the **wording** reads as a verdict. *"Still to do"* has no digit in it | The maintainer, reading every new string in both languages — the same row spec 010 carried, for the same reason |
| The picture of the finished piece, and the four worked examples, show what they claim | That five pictures exist, are declared, have alternative text in both languages, and resolve to files | What is in any of them. A photograph of the wrong thing, or of the wrong stage, passes every check | The maintainer, looking at each beside the brief and the stage it names — spec 009's and spec 010's row, a third time, and the reason FR-002b fixes the four subjects before a prompt exists |

## Assumptions

Each records what was chosen and what was rejected.

- **The project attaches to the course, as one required field.** Rejected: one per unit, which with a
  single unit would be the same thing wearing a larger model; and a separate top-level collection,
  which would need its own reference rule to connect to anything. One course has one final project,
  and a second course would bring its own.
- **The checklist names lessons, not outcomes.** Rejected: a new notion of outcome, which spec 010
  already looked for and did not find, and inventing one here would make this specification a content
  model change wearing a gallery. A lesson is the unit a learner already recognises and already
  marks finished.
- **The checklist derives and stores nothing.** Rejected: a record of its own, which would be a second
  meaning of completion sitting beside spec 007's `finished` and able to disagree with it. Deriving
  means the two can never diverge, because there is only one.
- **Photographs are kept in `localStorage`, beside the progress record, within a declared ceiling.**
  Decided in the clarification session against the measurement rather than in ignorance of it, and
  recorded here with what it costs. Rejected: a store intended for files, which would have kept
  photographs out of the record's budget entirely at the price of this project's first asynchronous
  code and its first store outside spec 007's module. What the chosen store costs instead is a
  ceiling low enough to be safe where a browser offers roughly 5 MB, a photograph reduced rather
  than kept as the learner took it, and a gallery measured in a handful of pictures rather than a
  hundred. Also rejected: keeping nothing, which makes "see what they have made" false; and keeping
  photographs only for the current visit, which makes a gallery a slideshow.
- **A declared stored size, number and total, reducing rather than refusing.** The first draft
  forbade resizing and refused anything too large. The arithmetic made that untenable once the store
  was settled: a 5 MB phone photograph is 6.67 MB of characters and would have been refused on every
  browser, which is a gallery that accepts almost nothing. Rejected therefore: refusing an oversized
  photograph, now that nearly every phone photograph is one; reducing without saying so, which
  changes what a learner chose to keep behind their back; and no cap at all, which turns the first
  very large photograph into a storage failure the learner cannot interpret.
- **A learner may caption a photograph, and the caption is data rather than content.** Rejected:
  forbidding captions, which leaves a grid nobody can read; and treating a caption as content, which
  would demand a half per locale from somebody who speaks one language and has no reason to supply
  two.
- **The course describes every photograph from its own catalogue, always, and a caption never serves
  as that description.** Rejected, and this was the first draft's rule: using the caption as the
  description wherever the learner wrote one, which sounds respectful and is strictly weaker — a
  caption reading *"finally!"* then becomes the only thing a learner using a screen reader is given,
  where showing it as visible text beside the course's own description gives them both. Also
  rejected: no description at all, which leaves an unlabelled image; and deriving one from the file
  name, which would mean reading and keeping a name FR-035 forbids.
- **The file name is never shown and never stored.** It can carry a person's name, a place or a date,
  and nothing here needs it.
- **Metadata is neither read nor deliberately stripped, and reducing discards it anyway.** Rejected:
  claiming the feature strips metadata protectively, which would be a protection against nothing,
  since the photograph never leaves the device; and claiming it preserves metadata, which reducing
  makes false. What is recorded instead is the consequence: the learner keeps a re-encoded copy, and
  an orientation flag, a location or a capture time does not survive it.
- **Clearing all progress takes the photographs, and says so first.** Rejected: sparing them, which
  would mean a learner who asked to be forgotten is not; and taking them silently, which would
  destroy the only irreplaceable thing in the course without warning.
- **Five pictures, five cents, exactly as already declared.** The roadmap and `imagery/budgets.json`
  both declare **5 images and $0.05** for this entry, and the clarification session kept the figure
  rather than reducing it: a photograph of the finished project, and four worked examples of
  intermediate stages. **Nothing moves, no new roadmap entry is created, and the total stays 140
  images and $1.40** — the budget script needs no change and the total row stays as it is, which it
  would not have done under the alternative. Rejected: one picture and $0.01, with four and $0.04
  moved to a new entry as spec 009 moved 39 and $0.39 to entry 013, on the reasoning that six
  eight-step lessons already photograph the stages fifty-four times over. A worked example of a whole
  project was judged a different thing from a step of one lesson. What is **not** yet decided is
  which stage each of the four shows: FR-002b keeps that in front of the maintainer before a prompt
  exists, rather than leaving it to whoever writes one.
- **Removing one photograph is confirmed first.** Assumed rather than asked, on the pattern the
  course already has for clearing progress and because a photograph cannot be retaken. Rejected: a
  single click that destroys it, which is faster and irreversible; and an undo, which would mean
  keeping a photograph the learner asked to be rid of.
- **The course's placeholder description is replaced in this branch.** Not asked in the
  clarification session, which spent its five questions on decisions that change the size of the
  work; kept on the ground that this is the first specification since 002 to touch `Course` at all,
  and that a placeholder six specifications have shipped past will otherwise ship past a seventh.
  Rejected: leaving it, which costs nothing now and means FR-008 and SC-006 come out together.
- **Nothing about accessibility beyond this feature's own obligations.** Spec 012 is the audit;
  pre-empting it here would be two specifications in one branch.

## Out of Scope

- Hardening — accessibility audit, performance budgets, offline — which is spec 012.
- Growing the design catalogue, which is spec 013.
- Any new lesson, step, decoration or occasion. The project produces decorations the catalogue
  already declares.
- Any change to the layer rules, the i18n layer, the imagery pipeline's spending controls, spec 008's
  printable sheets, or spec 010's checkpoints.
- Any version of spec 007's progress record, and any migration of it.
- Any account, any server, any upload, any sync, any sharing of a learner's photograph with anyone,
  including with another of their own devices.
- Any editing of a photograph beyond the reduction FR-019 requires: no crop, no rotate, no filter,
  no correction of any kind.
- Anything that scores, ranks, certifies or compares one learner with another.
