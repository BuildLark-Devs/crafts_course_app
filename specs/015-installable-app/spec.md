# Feature Specification: Installable application

**Feature Branch**: `015-installable-app`

**Created**: 2026-12-31

**Status**: Draft

**Input**: A learner cannot install this course on their phone. The gap was found by deploying it.

## Why this exists

Spec 012 bought **offline availability**: a service worker that stores what a learner visited and
serves it when the network is gone. That is not the same as an **installed application**, and the
difference is visible the moment the site is opened on a phone.

Measured on the live deployment on 2026-12-31, at `https://crafts-course-buildlark.web.app`,
1,890 files published from `out/`:

| What was checked | What was found |
| --- | --- |
| `/manifest.webmanifest` | **404.** No web app manifest exists anywhere in the repository |
| `public/` | Exactly two things: `assets/` and `sw.js`. No icon, no manifest |
| `theme-color`, `apple-touch-icon`, `icon` | **Absent** from both root layouts and from the whole of the source |
| `/sw.js` | **200.** Offline works. It is all that works |

The consequence on a real device: on iPhone, *Add to Home Screen* still succeeds, because Safari
requires no manifest — and produces a screenshot for an icon and a page that opens with the browser
bar across it. On Android, Chrome offers a **shortcut** rather than an install, because there is
nothing to install.

This specification makes the course installable. It adds no content, no stored record, no
dependency and no generated picture.

## Roadmap and imagery

**The roadmap has no entry for 015.** Spec 014 is its last, and spec 014 declared its own. This
specification does the same: a row is added to `docs/ROADMAP.md` and the matching entry
`"015": {"images": 0, "usd": 0}` to `imagery/budgets.json`, in the same commit, because
`check-imagery-budgets.mjs` matches three-digit rows and names the file that lacks one. The totals
stay at **283 images and $2.83**.

**Zero needs arguing here rather than asserting, because this is the first specification that
ships picture files while spending nothing.** Every picture in this course so far was bought from a
provider, optimised, recorded in `imagery/ledger.jsonl` with what it cost, and declared in
`imagery/origins.json`. An application icon is none of those things: it is a mark drawn by hand as
vector artwork in this repository and converted to the sizes a home screen needs by a tool already
installed. Nothing calls a provider, nothing needs a credential and no gate can spend.

**If any decision in this specification later wants a generated picture, that is a budget raise
needing the maintainer's yes, not a rounding of zero.**

## Clarifications

### Session 2026-12-31

- Q: A home screen shows ONE name under one icon, but this course is bilingual and has two root
  documents precisely because the document language must match the text. What is the installed
  course called? → A: **One manifest per locale.** A learner who chose Spanish installs a Spanish
  course that opens in Spanish. Recorded in FR-007, FR-007a and FR-007b, and it amends FR-003.
- Q: What frame does the course open in from its icon, and does a learner on a step page have a
  back button? → A: **Standalone, no browser chrome.** Recorded in FR-016, and FR-017 is what
  makes it survivable rather than a decoration.
- Q: What does the icon show, given that at 48 pixels a silhouette survives and a detail does
  not? → A: **The five-petal blossom and the cutter together**, fitting without crowding and
  reading as an ordinary, unstrange mark. Recorded in FR-008a, with FR-011 unchanged and
  FR-012a added, because this combination is the one option that was flagged as risky at 48
  pixels and the maintainer chose it knowing that.
- Q: Both root layouts declare the same English title on all 403 pages in both languages. Is
  that fixed here? → A: **Yes, the two layout titles and nothing further.** Recorded in FR-028;
  a title per page is named in Out of scope so that nobody reads the fix as the larger change.
- Q: A learner who installs and loses their connection before opening the course meets the
  browser's error page. Leave it failing, or store the launch address at install? → A: **Leave
  it failing and promise nothing.** Recorded in FR-022a; the worker keeps exactly one rule.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Install the course on a phone (Priority: P1)

A learner opens the course in their phone's browser, uses the browser's own *Install* or *Add to
Home Screen* offer, and afterwards finds the course on their home screen with its own icon and its
own name. Tapping it opens the course.

**Why this priority**: It is the whole of the feature. Nothing else in this specification has any
value if this does not happen, and today it does not happen at all.

**Independent Test**: Deploy, open the published address on an Android phone and on an iPhone,
install from the browser's own menu, and confirm an icon with the course's name appears on the home
screen and opens the course.

**Acceptance Scenarios**:

1. **Given** the published course opened in a phone browser, **When** the learner uses the
   browser's own install offer, **Then** the course is added to the home screen with the icon this
   specification ships, and not a screenshot of the page.
2. **Given** the course installed, **When** the learner taps its home-screen icon, **Then** the
   course opens at the address declared as its start, with no address bar to type into.
3. **Given** the course installed, **When** the learner looks at the label under the icon,
   **Then** it reads as the name of a course and not as a web address or a truncated sentence.
4. **Given** a learner who has not installed anything, **When** they use the course in a browser,
   **Then** nothing about their experience changes.

---

### User Story 2 - Move around with no browser chrome (Priority: P2)

A learner working from the installed icon has no address bar and no browser back button. They must
still be able to leave any page they are on — above all a lesson step, which is where they spend
most of their time and which deliberately carries no section navigation.

**Why this priority**: An installed application that strands a learner on a step is worse than no
installed application. It is also the failure that no gate in this project can see, and the one a
person finds within a minute of holding the phone.

**Independent Test**: Install on a phone, open a lesson step, and try to reach the lesson, the
course home and another section using only what is on the screen.

**Acceptance Scenarios**:

1. **Given** the course installed and open on a lesson step, **When** the learner wants to leave
   that step, **Then** a control on the page itself takes them somewhere else, without the
   browser's back button.
2. **Given** the course installed and open on any built page, **When** the learner looks for a way
   onward, **Then** at least one control leading to another page of the course is present.
3. **Given** the course open in an ordinary browser tab, **When** the same pages are used,
   **Then** nothing has been added or taken away to make the installed case work.

---

### User Story 3 - Open it with no connection (Priority: P3)

A learner who has used the course installs it, later opens it on a train with no signal, and the
course opens.

**Why this priority**: It is the pairing that makes an installed course worth installing, and it is
also where this specification must be most careful not to promise what it cannot deliver. It is
third because the machinery already exists; what is missing is that the launch address be among
what was stored.

**Independent Test**: Install on a real phone, use the course online, enable aeroplane mode — not
the browser's offline toggle — and launch from the home screen.

**Acceptance Scenarios**:

1. **Given** the course installed and opened at least once with a connection, **When** the learner
   launches it from the home screen with the device offline, **Then** the course opens rather than
   an error.
2. **Given** the course installed but never opened with a connection, **When** the learner launches
   it offline, **Then** they meet the browser's own failure and **nothing in this course has
   claimed otherwise**.

---

### Edge Cases

- **A learner whose browser offers no install at all.** Some browsers, and some configurations of
  Safari, do not. Nothing in the course may be broken or visibly missing for them.
- **A learner installs both languages.** Two manifests mean two installable courses from one origin,
  so two icons can sit side by side on one home screen. They must not collide, and they must not be
  indistinguishable.
- **A learner looks for the install offer on the entry address**, which declares no locale and
  therefore offers none. What they meet is a language choice, and the install offer on the page they
  reach next.
- **A learner installs, then the site is redeployed.** The installed entry must keep pointing at the
  same course and must not become a second, duplicate installation.
- **A learner installs from a deep address** — a lesson step, say, reached from a bookmark. What is
  installed must be the course, not that step.
- **The learner's device draws the icon inside a circle**, or a rounded square, or a squircle, and
  crops whatever falls outside. An icon designed to the full square loses its edges.
- **A learner launches the installed course with no connection, having never opened it online.**
- **A learner rotates the phone**, or props it against something while their hands are covered in
  paste.
- **A stray picture is added to the directory that ships verbatim**, by somebody who saw the icon
  there and assumed the directory was open.
- **Somebody proposes push notifications**, because that is what an installable application is
  associated with.
- **An installed application on a step page with no navigation and no browser chrome** — the
  intersection of this specification with spec 014's FR-008.

## Requirements *(mandatory)*

### Functional Requirements

#### What is declared

- **FR-001**: The published application MUST serve a web app manifest at a stable address, so that
  a browser can offer to install it.
- **FR-002**: The manifest MUST declare a name for the course, a short name for the space under a
  home-screen icon, a start address, a scope, a display mode, a theme colour, a background colour
  and a set of icons.
- **FR-003**: Each manifest MUST declare a stable identity for the installed application, so that a
  later change to its start address updates the existing installation rather than creating a second
  one beside it. **Amended by the clarification of FR-007**: there are two manifests, and their two
  identities MUST be distinct. If they are not, a browser treats the Spanish course and the English
  course as the same installation, and installing one replaces the other with no warning.
- **FR-004**: The manifest MUST NOT declare an orientation. A learner may prop a phone at any angle
  while their hands are occupied, and taking that choice away buys nothing.
- **FR-005**: The manifest's theme colour and background colour MUST be the same two colours the
  stylesheet already declares for the page surface, and the pairing MUST be checked rather than
  maintained by memory: they are one decision recorded in two places, and a drift makes the frame
  around an installed page a colour the course never uses.
- **FR-006**: The manifest MUST NOT carry an account identifier, an analytics identifier, a
  credential or any value derived from one.
- **FR-007**: There MUST be **one manifest per locale**, each declaring its name and short name in
  that locale's own language, and each MUST be a user-facing string with a required half per locale
  like every other. A learner who chose Spanish installs a course that is called, and opens in,
  Spanish. This is the only arrangement consistent with why this application has two root documents
  at all: the alternative was one English name carried by a Spanish learner on the one surface of
  this course they see every day.
- **FR-007a**: Each manifest's start address MUST be its own locale's address, so that launching
  from the icon opens the course in the language it was installed in and does not ask again. The
  entry address, which declares no locale and exists to ask which language, MUST therefore offer no
  install of its own: **installing is something a learner can do once they have chosen a language**,
  and that is a consequence of this decision rather than an oversight.
- **FR-007b**: If one manifest per locale turns out not to be producible without server-side
  execution, **the plan MUST say so and come back to this decision** rather than silently shipping a
  single manifest instead. A static export emitting more than one manifest has not been verified and
  is the first thing research must settle.

#### The icon

- **FR-008**: The application MUST ship icons at the sizes a home screen and an install prompt
  require, covering both of the phone platforms this course is used on.
- **FR-008a**: The icon MUST show **the five-petal blossom together with the cutter**. The two MUST
  fit without crowding and MUST read as an ordinary mark rather than a puzzle: the blossom says what
  this course makes and the cutter says that it is made by hand, which matters because the course
  teaches cold porcelain as well as fondant and is not only floral. **This combination was chosen
  with its risk stated**: two overlapping shapes are exactly what loses definition first at the size
  a home screen draws an icon, which is why FR-011 is unchanged and FR-012a exists.
- **FR-009**: At least one icon MUST be drawn so that it survives being cropped to a circle or a
  rounded square: everything that identifies the course MUST sit inside the safe area such a crop
  leaves, and the artwork MUST fill the square to its edges so that no transparent border appears
  against a device's own icon shape.
- **FR-010**: The icon MUST contain no text. A word cannot be translated once it is a picture, and
  at the size a home screen draws an icon it cannot be read in any language.
- **FR-011**: The icon MUST remain legible at 48 × 48 pixels, which is the size a crowded home
  screen gives it.
- **FR-012**: The icon MUST NOT be a photograph, and MUST NOT be produced by an image generation
  provider. It is drawn as vector artwork in this repository.
- **FR-012a**: The icon MUST be shown to the maintainer, rendered at the size a home screen draws
  it, **before it ships**. No gate in this project renders anything, so whether the blossom and the
  cutter both survive at 48 pixels is a judgement, and spec 014's precedent is that five screens
  were approved before anything was built. If the two elements cannot both be legible, **the
  specification says so rather than shipping a muddle**, and the decision returns to the maintainer.
- **FR-013**: The shipped icon files MUST be produced from that artwork by a repeatable step that
  needs no credential, spends nothing, and can be run by anybody who has the repository. The
  produced files MUST be committed, in the same way the generated asset manifest is committed, so
  that a build never depends on the step having been run.

#### Where the files live

- **FR-014**: An application icon MUST NOT be declared as course content. The content asset
  manifest is generated from the imagery ledger, and a ledger entry is a record of something that
  was paid for; an icon that was drawn by hand has no place in either.
- **FR-015**: The existing guarantee that **every file shipping verbatim is either a declared
  course asset or the one pinned service worker** MUST NOT be weakened. Whatever arrangement this
  specification chooses, a stray picture added beside the icons MUST still fail the build and MUST
  still be named in the failure.

#### Behaviour of the installed application

- **FR-016**: The display mode MUST be **standalone**: the installed course opens with no browser
  chrome at all. Both phone platforms honour it, which the alternative cannot claim — a minimal
  chrome keeps a back control on one platform and is ignored entirely on the other, and a guarantee
  that holds on half the devices is the shape of promise this project has refused before. The cost
  is that there is **no browser back button anywhere**, and FR-017 is what pays it.
- **FR-017**: Every built page MUST carry at least one control leading to another page of this
  course, so that no page is a dead end when there is no browser chrome. This MUST hold for lesson
  step pages, which deliberately carry no section navigation. **FR-016 makes this load-bearing
  rather than tidy**: with standalone chosen, this requirement is the only thing standing between a
  learner and a step page they cannot leave. What a step page carries today is its own back link to
  the lesson and its previous and next controls; whether that is *enough* is row 14 of the honest
  table and no gate can answer it.
- **FR-018**: Launching the installed application MUST open the course itself, whatever address the
  learner happened to install it from.
- **FR-019**: Nothing about the course MUST change for a learner who does not install it, and
  nothing MUST be broken or visibly missing for a learner whose browser offers no install.
- **FR-020**: Installing MUST require no account, no sign-in and no permission prompt of any kind.

#### Offline, and what is not promised

- **FR-021**: After the course has been opened once with a connection, launching the installed
  application offline MUST show the course rather than an error.
- **FR-022**: The course MUST NOT claim, anywhere in its interface, that it works offline before it
  has been opened with a connection. A learner who installs and immediately goes offline meets the
  browser's own failure, and **the honest answer is to promise nothing rather than to style that
  page**.
- **FR-022a**: The launch address MUST NOT be stored at install time. Storing it would make the
  course open from its icon even on a device that had never reached it, and the safety argument that
  made the worker network-first does not reach that case, because a course home carries no
  precaution. It is refused anyway: **spec 012 gave the worker exactly one rule — a page is stored
  because it was visited — and a second rule is a second thing that can be got wrong**, in the one
  file in this project that no gate executes. The honest failure is kept, and FR-022 is what keeps
  it honest.
- **FR-023**: The service worker's existing behaviour MUST NOT be changed from network-first. Three
  lessons declare a hazard, a precaution precedes its instruction by design, and a corrected
  precaution arriving late at a connected learner is the state that decision makes unrepresentable.

#### What is refused

- **FR-024**: The application MUST NOT request, register for, or ship any code capable of
  **push notifications**. They need a server and a subscription endpoint this project does not have
  and will not get, and a notification asking a learner to come back is manufactured urgency, which
  principle VI forbids in the same words as countdown timers and invented scarcity. Spec 014
  refused a streak for that reason and wrote down why, because a streak is the first thing anybody
  proposes adding later. **This is the second, and it is written down for the same reason.**
- **FR-025**: The application MUST NOT ship a custom install control. The event a custom button
  depends on is fired by one browser family and not by others, so the control would be present for
  some learners and absent for others with nothing explaining the difference — which is the
  condition spec 014's FR-013b already refuses. The browser's own offer is the install affordance.
- **FR-026**: This specification MUST NOT add a dependency. No icon package, no progressive-web-app
  plugin, no service-worker toolkit. Spec 012's worker is 5 KB written by hand and is not replaced.
- **FR-027**: This specification MUST NOT add any stored record, key or field on the learner's
  device, and MUST NOT change the stored shapes of specs 007, 010 or 011.

#### The title this found

- **FR-028**: Both root layouts currently declare the same untranslated English title on every built
  page in both languages, never passing through the message catalogues, and the check that catches
  hardcoded text does not see it because it examines visible text in markup. The manifest's name is
  the same defect one level up, which is why it surfaces here. **It is fixed in this specification**:
  each root layout's title becomes a translated string with a required half per locale, like every
  other user-facing string, because that is literally the same plumbing the manifest's name needs
  and it is being added anyway.
- **FR-028a**: A title per page is **not** in scope. Giving each page its own title is a larger
  change carrying a decision about what every kind of page is called, and it reaches all 403 pages.
  FR-028 fixes the two layout titles and stops, and Out of scope names the rest so that nobody reads
  the fix as the larger change.

### Key Entities

- **Application manifest**: the declaration a browser reads to decide that this site can be
  installed and what the installed thing is called, looks like and opens. It is not course content
  and is not part of the content model.
- **Application icon**: the mark identifying the course on a home screen. Vector artwork in the
  repository, plus the raster sizes produced from it. Not a course asset, not in the ledger, never
  generated.
- **Installed identity**: the stable handle a browser uses to recognise an already-installed course,
  so that redeploying updates it rather than duplicating it. There are **two**, one per locale, and
  they must differ.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On a phone, a learner can install the course using only the browser's own menu, with
  no typing, no account and no permission prompt — **zero prompts of any kind**.
- **SC-002**: The installed course appears on the home screen with the icon this specification
  ships, not a screenshot of a page.
- **SC-003**: **100% of built pages** carry at least one control leading to another page of the
  course, lesson step pages included.
- **SC-004**: With the device offline and the course opened at least once before, launching from the
  home screen shows the course rather than an error.
- **SC-005**: The icon contains **no text** and its identifying artwork lies entirely within the
  safe area a circular crop leaves.
- **SC-006**: The manifest's theme and background colours are **identical** to the two colours the
  stylesheet declares for the page surface, and a disagreement between them fails the build naming
  both values.
- **SC-007**: The number of built pages is **unchanged**. This specification adds no address a
  learner can visit.
- **SC-008**: Both published budgets are still met and both figures are **reported as measured**,
  not inferred: the application's own code against 650 KB, and the heaviest single lesson step
  against 780 KB.
- **SC-009**: **Zero** new dependencies, shown by an empty difference in the dependency files rather
  than by review.
- **SC-010**: **Zero** new stored records, keys or fields on the learner's device.
- **SC-011**: Nothing a learner who does not install the course can see has changed.
- **SC-012**: The published application still makes **no network request to any host but its own**,
  and still needs no server-side execution to serve a lesson.
- **SC-013**: A learner who chose Spanish installs a course whose home-screen label is in Spanish,
  and a learner who chose English one whose label is in English. **No learner ever sees the other
  language's name under their icon.**
- **SC-014**: The two installed identities are **different values**, and a disagreement fails the
  build naming both.

## Assumptions

- **Spec 014 is merged and this branch carries it.** This specification was written while pull
  request #17 was still open, against a branch cut from `main` at `dc1ecdc`. #17 merged on
  2026-12-31 as `3c2d4c8` and this branch was rebased onto it, so the interface, the four-destination
  navigation and the workshop are all present. That is a correction of the premise rather than a
  change of scope: the two specifications touch the same two root layouts, and the conflict this
  assumption existed to flag did not arise.
- **FR-017 is therefore easier than it was when it was written, and it is still not free.** The
  navigation spec 014 added reaches seven localised pages and deliberately **not** the 304 lesson
  step pages, which is exactly where a learner with no browser chrome has least to work with. What a
  step page carries is its own back link and its previous and next controls. FR-017 asks whether
  that is enough, and no gate can answer it.
- **The budget figures are now facts rather than a conditional.** The ceilings are 650 KB for the
  application's own code and 780 KB for one lesson step. Measured on `main` after the interface
  landed: code **638 KB of 650**, leaving 12 KB, and the heaviest of 304 lesson steps
  **759 KB of 780**, leaving 21 KB. That is the headroom this specification spends from. A manifest
  is bytes rather than executable code and icons are separate files, so neither budget is expected
  to move — but SC-008 requires measuring rather than expecting.
- **A tool capable of turning vector artwork into the raster sizes a home screen needs is already
  installed**, as a dependency of the framework, declared explicitly, and already used by the
  authoring tool for exactly one job. FR-026 is possible because of that and for no other reason.
- **Light only.** Spec 014 settled that a dark theme is a specification of its own with its own
  contrast work, not a token swap. The manifest declares the light surface.
- **The phone platforms in scope are the two a learner is likely to hold.** Desktop installation is
  not refused and will work if the browser offers it; it is simply not what this is for.
- **No analytics, no telemetry, and therefore no way to know how many learners install.** This
  project collects nothing and this specification does not change that. Any claim about installation
  rates would be unverifiable, which principle VI forbids.
- **The course is finite and the worker has no ceiling and no eviction.** Spec 013 re-measured the
  whole stored course at 34.0 MB and spec 014 at 35.5 MB. An icon adds kilobytes.

## Out of scope

- Any change to the content, the content model, or what a lesson teaches.
- Any change to the internationalisation layer itself.
- Any change to the imagery pipeline, the ledger, the origins declaration or the asset manifest.
- The stored shapes of spec 007's progress, spec 010's checkpoints and spec 011's gallery.
- Any change to spec 014's interface decisions beyond what installing genuinely requires.
- A title per page. FR-028 fixes the two layout titles; naming each kind of page is its own change.
- A dark theme.
- Push notifications, refused explicitly by FR-024 rather than merely omitted.
- Any account, server, upload, synchronisation or store listing.
- Anything that would make the published application need server-side execution.

## What the build can establish, and what it cannot

This specification has the widest gap yet between what a gate can see and what matters, and the
reason is structural: **no gate in this project installs anything.** The test environment has no
manifest parser, no install flow, no home screen, no Cache Storage and no layout engine. Almost
everything that makes an installed application good is a person with a phone.

| # | Claim | Who can establish it |
| --- | --- | --- |
| 1 | A manifest is served, and declares every member FR-002 requires | A gate, reading the built output |
| 2 | The declared colours match the stylesheet's | A gate, comparing the two |
| 3 | No icon is declared as a course asset | A gate |
| 4 | A stray file beside the icons still fails the build, naming itself | A gate, proven by adding one |
| 5 | Every built page carries a control to another page | A gate, walking the built output |
| 6 | No push code ships, and no install control ships | A gate, scanning what is published |
| 7 | No dependency was added | A gate, by difference |
| 8 | Both budgets are met | A gate, by measurement |
| 9 | The page count is unchanged | A gate |
| 10 | **A browser actually offers to install it** | **A person, on a phone.** Every gate here can pass while a browser declines |
| 11 | **The icon reads at 48 pixels on a crowded home screen** | **A person.** No gate renders anything |
| 12 | **The label under the icon is not truncated mid-word** | **A person**, per platform, per language |
| 13 | **The icon survives this device's crop** | **A person.** The safe area can be respected and still look wrong |
| 14 | **The installed course is navigable with no browser chrome** | **A person.** FR-017 checks a control exists, never that it is the one a learner wants |
| 15 | **iOS honours what was declared** | **A person.** Safari reads a different subset and changes it between versions |
| 16 | **Launching offline from the home screen works** | **A person, in aeroplane mode.** Spec 012 recorded that the browser's offline toggle is not the same thing |
| 17 | **The Spanish half of any new sentence means what the English half promises** | **A person who reads both.** No gate can see a mistranslation |
| 18 | **Whether the installed name is the right name**, in a language that is not the learner's | **A person**, and only once FR-007 is settled |
| 19 | **Whether an installed course is something a learner keeps on their home screen** | **Nobody here.** There are no learners, no analytics and no telemetry. This is a belief with a reason, and must never become a claim the build appears to make |
| 20 | **Whether the first offline launch failing is acceptable** | **A person.** FR-022 makes it honest, not pleasant |
| 21 | **Whether the blossom and the cutter both still read once combined at 48 pixels** | **A person, before it ships.** This was the one icon option flagged as risky and it was chosen knowing that; FR-012a is the check, and it is a pair of eyes |
| 22 | **Whether two icons for one course, one per language, confuse a learner who installed both** | **A person.** A gate can establish that the two identities differ and nothing about what a home screen then looks like |
| 23 | **Whether installing only after choosing a language reads as sensible or as a missing button** | **A person.** FR-007a makes the entry address offer no install, which is correct and may still feel like an absence |
