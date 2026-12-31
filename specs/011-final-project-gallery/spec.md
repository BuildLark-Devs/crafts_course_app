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
but a notice to say so. A gallery that destroys the progress record is worse than no gallery. This is
why FR-016 forbids a photograph from ever occupying `localStorage`.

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
larger than the declared limit and confirm it is refused with a reason; remove one and confirm it is
gone after a reload.

**Acceptance Scenarios**:

1. **Given** a learner on the gallery with scripts running, **When** they choose a photograph from
   their device, **Then** it appears in the gallery and is still there after a reload.
2. **Given** a learner adding a file that is not an image, or an image above the declared size,
   **When** they choose it, **Then** it is refused and the page says which limit it exceeded, in
   their own language.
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
3. **Given** a photograph with no caption, **When** the gallery shows it, **Then** it still carries a
   description for anyone not looking at the screen, from the course's own words rather than from
   silence.

### Edge Cases

- **A photograph larger than the declared limit.** Refused before anything is stored, with the limit
  named. Never silently resized, because resizing a learner's photograph without saying so changes
  what they chose to keep.
- **A file that is not an image at all**, or an image in a format the browser cannot decode. Refused
  with the same wording as a size refusal; the gallery does not try to guess.
- **The device's storage refuses mid-way.** The photograph is not added, the learner is told, and
  **nothing already stored is lost** — in particular, spec 007's progress record is untouched,
  because FR-016 keeps photographs out of its budget entirely.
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
- **A photograph whose orientation is carried in its metadata.** Shown as the browser shows it. The
  feature does not read, strip or rewrite metadata, and FR-026 records that it therefore does not
  remove any either.

## Requirements *(mandatory)*

### Functional Requirements

**The final project as content**

- **FR-001**: A course MUST declare exactly one final project. The field is **required**, not
  optional, for the same reason spec 009 made `Decoration.image` required and spec 010 made
  `Lesson.checkpoint` required: an optional field lets a check pass by examining nothing, and a
  required one makes forgetting it a compile error rather than a silence.
- **FR-002**: A final project MUST declare a title, a brief, a picture of the finished piece, at
  least one decoration it produces, and at least one checklist item.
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
  They MUST NOT be kept anywhere that shares a storage budget with that record, however full the
  gallery becomes. *Why this is a requirement and not a precaution is in the Context above: one phone
  photograph exceeds the course's entire 72-photograph library, the measured ceiling of the place
  the record lives varies between roughly 5 MB and 49 MB by browser, and the record's writer swallows
  a refusal rather than reporting it. The three together mean photographs in that budget would stop
  progress being recorded and say nothing.*
- **FR-017**: Photographs MUST be kept in a store intended for files of their size, under this
  feature's own name, which spec 007 neither reads nor writes.
- **FR-018**: Each photograph MUST be subject to a declared maximum size, and the gallery to a
  declared maximum number. Both figures MUST be stated in one place and shown to the learner before
  they meet them.
- **FR-019**: A photograph above the limit, or a file that is not an image the browser can decode,
  MUST be refused before anything is stored, with the limit it exceeded named in the learner's own
  language.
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
- **FR-026**: The feature MUST NOT read, rewrite or strip a photograph's embedded metadata, and MUST
  record that it therefore removes none either. A photograph may carry a location; it stays on the
  device, where it already was.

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
- **FR-034**: Every photograph MUST carry a description for anyone not looking at the screen. Where
  the learner has written a caption it is theirs; where they have not, the course MUST supply one
  from its own catalogue in both languages. **A photograph with no description at all is not
  acceptable**, and this is the one place in the course where that obligation cannot be met by the
  type system, because there is nobody to write the words at build time.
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
- **Gallery entry**: one photograph a learner added, with an optional caption of their own. Lives on
  the learner's device, outside spec 007's record and outside `localStorage`. Has no manifest entry,
  no declared origin, no ledger line, and no author-written alternative text — the first picture in
  this course of which all four are true.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The course declares exactly one final project, and a course declaring none does not
  compile.
- **SC-002**: A final project with no checklist item, or producing nothing, does not compile.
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
  readable, still writable, and unchanged — and no photograph occupies the place that record lives
  in.
- **SC-015**: A photograph above the declared size, and a file that is not a decodable image, are
  both refused before anything is stored, with the limit named.
- **SC-016**: Adding a photograph in one tab leaves a photograph added in another in place.
- **SC-017**: An unreadable stored photograph is reported and left byte for byte unchanged.
- **SC-018**: Clearing all progress removes every photograph, and the confirmation says so before the
  learner confirms.
- **SC-019**: A caption containing characters that look like markup is shown as those literal
  characters and is interpreted nowhere.
- **SC-020**: Every photograph carries a description in both languages, whether or not the learner
  wrote a caption.
- **SC-021**: No photograph, caption, file name, dimension or count appears anywhere a value travels
  or is retained outside the gallery's own store — an address, anything appended to one, a stored
  marker a request would carry, or a log.
- **SC-022**: This project's own code contains no means of sending a photograph anywhere, established
  by a check that states in its own header that this is an argument from absence and **not** a
  demonstration that no photograph ever leaves a device.
- **SC-023**: Both gates stay green and the dependency list is unchanged.

### What the build establishes, and what it does not

FR-039 requires this table. Eight rows, four of which are new in kind rather than new in subject —
nothing in the ten previous specifications has had to say any of them.

| Claim | What the build establishes | What it does not | Who checks the rest |
| --- | --- | --- | --- |
| A learner's photograph never leaves their device | That this project's own code contains no network primitive, no absolute URL, no submitting form, no downloading anchor and no runtime dependency whose purpose is to send | **Nothing about the framework, the browser, an extension, the hosting provider or a future dependency.** It is an argument from absence over `src/`, as spec 005's three checks are | Nobody, and that is stated rather than implied. The guarantee rests on there being no server at runtime and no code that could reach one |
| A photograph is a photograph of what the learner made | Nothing whatsoever | Everything. A learner may add a photograph of anything at all, and that is their business | Nobody. The gallery is theirs |
| A caption is appropriate, accurate or in the learner's own language | That it is shown as literal characters and interpreted nowhere | Whether it says anything true, whether it is in either of the course's languages, or whether it is text at all | Nobody, by design. It is the learner's own writing and the course does not read it |
| Every photograph carries a description | That the course supplies one in both languages where the learner wrote no caption | Whether a learner's caption **describes the picture**. A caption reading *"finally!"* satisfies every gate and describes nothing to somebody who cannot see it | Nobody. This is the one accessibility obligation in the course that cannot be met at build time, because the words do not exist until a learner writes them |
| The size and count limits are the right ones | That a photograph above the limit is refused and the limit is stated | Whether the figures are generous enough to be useful or small enough to be safe on a five-year-old phone | The maintainer, by adding photographs on a real device until something gives |
| A photograph survives a reload | That it is written to and read from a store, in a test environment | **Whether a real browser keeps it.** A browser may evict storage under pressure, and private-browsing modes discard it on close | The maintainer, by hand, in each browser they care about |
| The checklist is not a judgement | That no string contains a digit and that no count, fraction or percentage is rendered | Whether the **wording** reads as a verdict. *"Still to do"* has no digit in it | The maintainer, reading every new string in both languages — the same row spec 010 carried, for the same reason |
| The picture of the finished piece shows the finished piece | That a picture exists, is declared, has alternative text in both languages, and resolves to a file | What is in it. A photograph of the wrong thing, or of nothing, passes every check | The maintainer, looking at it beside the brief — spec 009's and spec 010's row, a third time |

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
- **Photographs are kept in storage meant for bytes, not in `localStorage`.** Rejected, and this is
  the specification's central rejection: base64 in `localStorage`, which the measurements show would
  put one photograph past the whole course's image library, against a ceiling that varies by browser
  between roughly 5 MB and 49 MB, in a budget shared with the progress record whose writer swallows
  the failure. Also rejected: keeping nothing, which makes "see what they have made" false; and
  keeping photographs only for the current visit, which makes a gallery a slideshow.
- **A declared cap on size and on number, refusing rather than resizing.** Rejected: silently
  shrinking a learner's photograph, which changes what they chose to keep without telling them; and
  no cap at all, which turns the first very large photograph into a storage failure the learner
  cannot interpret.
- **A learner may caption a photograph, and the caption is data rather than content.** Rejected:
  forbidding captions, which leaves a grid nobody can read; and treating a caption as content, which
  would demand a half per locale from somebody who speaks one language and has no reason to supply
  two.
- **Where there is no caption, the course describes the photograph from its own catalogue.** Rejected:
  no description at all, which leaves a learner using a screen reader with an unlabelled image; and
  generating a description from the file name, which would mean reading and keeping a file name
  FR-035 forbids.
- **The file name is never shown and never stored.** It can carry a person's name, a place or a date,
  and nothing here needs it.
- **Metadata is neither read nor stripped.** Rejected: stripping it, which sounds protective and is
  not — the photograph never leaves the device, so there is nothing to protect it from, and stripping
  would mean rewriting a learner's file. What is recorded instead is that nothing is removed.
- **Clearing all progress takes the photographs, and says so first.** Rejected: sparing them, which
  would mean a learner who asked to be forgotten is not; and taking them silently, which would
  destroy the only irreplaceable thing in the course without warning.
- **One picture, one cent.** The roadmap and `imagery/budgets.json` both declare **5 images and
  $0.05**. Checked against the content, this specification needs **one**: a photograph of the
  finished project, which is what the learner is aiming at. The gallery needs no authored picture by
  definition — it holds the learner's own — and worked examples of intermediate stages duplicate what
  six lessons of eight steps already photograph fifty-four times over. So **1 image and $0.01**, with
  **4 images and $0.04 moved to a new roadmap entry** rather than deleted, exactly as spec 009 moved
  39 images and $0.39 to entry 013. **The total stays 140 images and $1.40**, and the total row is
  kept by hand because the budget script matches three-digit rows only.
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
- Any editing of a photograph: no crop, no rotate, no filter, no resize.
- Anything that scores, ranks, certifies or compares one learner with another.
