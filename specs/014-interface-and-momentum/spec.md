# Feature Specification: Interface and momentum

**Feature Branch**: `014-interface-and-momentum`

**Created**: 2026-12-31

**Status**: Draft

**Input**: User description: "014 Interface and momentum. A minimalist interface with real navigation, and a methodology that keeps a learner coming back rather than abandoning the course. Five screens were built in code and approved before this specification was written."

## What this specification found before it decided anything

Counts from `main` at `dc1ecdc`, not estimates.

**The roadmap has no entry 014.** Spec 013 is its last. This specification therefore declares its
own entry rather than writing as though one existed, and declares **0 images and $0.00**: the
interface is built in code and nothing here is generated. The roadmap total stays at **283 images
and $2.83**. `imagery/budgets.json` gains `"014": { "images": 0, "usd": 0 }` in the same commit as
the roadmap row, because `check-imagery-budgets.mjs` matches three-digit rows and names the file
that lacks one. Zero is a declared figure, not an omission: if any later decision wants an
illustration, that is a budget raise needing the maintainer's explicit yes.

**There is no persistent navigation anywhere in the application.** Eight routes exist. The only
route between top-level areas is a link in the body text of the course page, so a learner on a step
page cannot reach the design library at all without going back. Forty-five designs and nineteen
lessons now sit behind that gap.

**The momentum layer needs no new stored data, and that is the largest saving available here.**
Spec 007 already stores, per lesson, `{ completed, lastVisited, finished }`; spec 010 stores the
set of questions answered correctly; spec 011 stores the gallery. Steps taken is the size of the
union of `completed`; lessons finished is the count of `finished`; **pieces a learner can make is
the `produces` of every finished lesson**; photographs is the gallery's length. Every figure on the
approved screens is derivable from records that already exist. A new key would be the single most
expensive mistake available in this specification.

**Interpolated numbers in the interface are legitimate, and content is where they are not.**
`scripts/check-claims.mjs` reads `src/content/course` and `src/content/catalogue/decorations.ts`
only. "Step 4 of 8" already ships in the player chrome. This is stated so that nobody later
"corrects" a counter that was never in that check's scope.

**Motion is at exactly zero, and the obligation that arrives with the first animation is already
written down.** `transition`, `animation`, `@keyframes` and `scroll-behavior` are at zero
occurrences once comments are stripped, and `src/app/global.css` names `prefers-reduced-motion` as
the obligation that arrives with the first animation. The first transition this specification adds
activates it.

**Anything read from the learner's device must be read in the browser after mount.** Specs 009, 010
and 011 each learned this by building it the other way: a derivation in `src/app` runs at build
time, before any learner exists. Every page here is a whole page load through plain anchors, so
nothing survives in a module variable. A home screen whose headline figure is "six of nineteen
lessons" is a figure that cannot be pre-rendered.

### What the approved screens did not show

The direction was approved from five screens drawn **with progress already made**. Three gaps
follow from that and this specification must close them rather than inherit them:

1. **The first visit.** No resume card, every counter at zero, an empty gallery. An empty state
   that reads as failure is worse than no empty state, and abandonment begins at the first visit as
   surely as at the tenth.
2. **The moment before the device answers.** The pre-rendered page is what a learner sees first,
   every time, on every page load.
3. **A celebration that goes away.** The approved methodology says a milestone fires when a unit is
   genuinely finished and then stops being shown. **Stopping requires remembering it was seen, and
   remembering is new stored state, which this specification forbids.** That contradiction is real,
   it was found by taking the approved design seriously, and it is resolved by FR-021 in the direction
   that costs nothing: the celebration becomes a permanent quiet state, so there is no moment to
   remember and no key to add.

## Clarifications

### Session 2026-12-31

- Q: A milestone that "goes away" requires remembering it was seen, which is stored state FR-016
  forbids. Which way out? → A: **A permanent quiet state, with no moment and nothing to dismiss.**
- Q: Does the navigation appear on a step page, which is 304 of the 401 built pages? → A: **No. The
  step owns the screen.**
- Q: Does the personal destination get an address of its own? → A: **Yes.** 401 built pages become
  403.
- Q: Does the resume control open the last visited step or the first uncompleted one? → A: **The
  last visited step.**
- Q: What does the course screen offer when every lesson is finished? → A: **The final project, and
  an entry point for creating your own designs** — whose content is a later specification's, and is
  deliberately not designed here.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A learner comes back and is one tap from where they stopped (Priority: P1)

Somebody did three steps of the rolled rose on Tuesday. On Thursday they open the course. The first
and largest thing on the screen is a photograph of the step they were on, the lesson's name, how
much is left in steps and minutes, and one control that takes them straight there.

**Why this priority**: Abandonment begins when returning requires a decision. This is the single
highest-value change in the specification and it is independently shippable: the resume card alone,
on an otherwise unchanged interface, would reduce the cost of coming back.

**Independent Test**: With a stored position, open the course address and confirm the resume
control carries the lesson, the step, the remaining steps and the remaining minutes, and that
activating it arrives at that exact step. With nothing stored, confirm what appears instead.

**Acceptance Scenarios**:

1. **Given** a learner who left at step 4 of 8 of a lesson, **When** they open the course address,
   **Then** the resume control names that lesson, states the position, states how many steps remain
   and activating it opens that step.
2. **Given** a learner with nothing stored, **When** they open the course address, **Then** no
   resume control is shown and what replaces it invites a first lesson rather than reporting an
   absence.
3. **Given** a learner whose device refuses storage, **When** they open the course address,
   **Then** the course is fully usable and the interface says once that progress cannot be saved.

---

### User Story 2 - A learner can reach every part of the course from anywhere in it (Priority: P2)

Somebody halfway through a lesson wonders what else they could make. Today there is no route from a
step to the design library. After this specification there is a persistent navigation control on
every localised page.

**Why this priority**: It is the structural gap, and the library and the final project are
effectively hidden without it. It ranks below the resume card because a learner who never comes
back never uses it.

**Independent Test**: From each of the eight routes, confirm every navigation destination is
reachable in one activation, that the control marks where the learner currently is, and that it
never precedes the skip link in the tab order.

**Acceptance Scenarios**:

1. **Given** a learner on any localised page, **When** they look at the interface, **Then** a
   navigation control is present and marks the destination they are currently in.
2. **Given** a learner using a keyboard, **When** they tab from the top of any page, **Then** the
   skip link is reached before the navigation control, and the skip link still moves focus to the
   page's main content.
3. **Given** a learner on a phone, **When** they reach for any navigation target, **Then** it
   measures at least 44 by 44 pixels.

---

### User Story 3 - A learner sees what they have built up, and it never goes down (Priority: P3)

A personal destination gathers what somebody has actually done: pieces they can now make, steps
taken, lessons finished, and their own photographs of their own work. Nothing on it ever decreases.

**Why this priority**: It is the strongest honest motivator this course has, because it is the
learner's own work rather than a number the course invented. It ranks third because it is
meaningless on a first visit and valuable only once there is something in it.

**Independent Test**: With a known stored record, confirm each figure matches what the record
implies, and that no figure can fall when the learner does nothing.

**Acceptance Scenarios**:

1. **Given** a learner who has finished six lessons, **When** they open the personal destination,
   **Then** it states the pieces those lessons teach, the steps taken, the lessons finished and the
   number of their own photographs.
2. **Given** a learner who has done nothing, **When** they open it, **Then** every figure reads as
   a starting point and the screen offers a first lesson.
3. **Given** any learner, **When** any amount of time passes with no activity, **Then** no figure
   on this screen is lower than it was.

---

### Edge Cases

- **A learner who has finished every lesson.** Answered by FR-013a: the final project takes the
  resume card's place.
- **A learner mid-lesson whose last visited step no longer exists**, because the lesson was
  shortened by a later specification. The resume control must not offer an address that is not
  built.
- **A learner who has finished a lesson but not the unit.** The unit is partly complete; the
  milestone must not fire.
- **A learner who finishes a unit's last lesson and then re-opens the same page.** Covered by
  FR-021: there is no moment to repeat, because the unit simply reads as finished.
- **A learner whose device refuses storage.** Every figure is zero and will stay zero. The
  interface must say so once, as spec 010's checkpoint already does, and must not present the
  zeroes as the learner's record.
- **A learner on a very narrow screen**, below 320 pixels, where four navigation destinations and
  their labels may not fit.
- **A learner on a wide screen.** Everything is centred at 34rem today; a navigation control fixed
  to the bottom of a 1,600-pixel window is a different proposition from one on a phone.
- **A learner who prefers reduced motion**, if any motion is introduced at all.
- **A learner who has bookmarked the final project page.** That address still exists under FR-025;
  what changes is that a section is no longer on it.
- **The moment before the device answers**, on every page load, for every figure.

## Requirements *(mandatory)*

### What this specification spends

- **FR-001**: The roadmap MUST gain an entry `014 · Interface and momentum` declaring **0 images
  and $0.00**, leaving the total at **283 images and $2.83**.
- **FR-002**: `imagery/budgets.json` MUST gain `"014": { "images": 0, "usd": 0 }` in the same
  commit as the roadmap row, because the two move together or the budget check names the file that
  lacks one.
- **FR-003**: No image MAY be generated by this specification. A later wish for an illustration is
  a budget raise requiring the maintainer's explicit yes, never a rounding of zero.

### The navigation

- **FR-004**: A persistent navigation control MUST be present on every localised page except the
  step pages FR-008 excludes, carrying the course, the design library, the personal destination and
  the final project. *(This wording was corrected by the plan: the first draft said "every
  localised page", which contradicted FR-008 in the same document.)*
- **FR-005**: The control MUST indicate which of its destinations the learner is currently within,
  by something other than colour alone.
- **FR-006**: Every navigation target MUST measure at least 44 by 44 pixels, the figure already
  declared once in `--touch-min`.
- **FR-007**: The control MUST NOT displace the skip link's target, MUST NOT precede the skip link
  in the tab order, and every page MUST keep exactly one main-content target that the skip link
  reaches.
- **FR-008**: The navigation control MUST NOT appear on a **step** page. The step owns the screen.
  A step page is 304 of the 401 built pages, already carries a step counter, progress segments, a
  photograph, an instruction, a tip, two movement controls, a keep-awake control and sometimes a
  finish control, and its whole purpose is the control that advances it. A learner still leaves a
  step through the routes the player already provides. This also protects the roughly 36 KB of
  headroom at the worst step page, which is where it is thinnest.
- **FR-008a**: The absence of the navigation on step pages MUST be the only such exception, so that
  the rule a reader has to remember is one sentence rather than a list.

### The momentum layer, and what it must never become

- **FR-009**: The interface MUST NOT present a streak, a countdown, a deadline, an expiring
  opportunity, or any figure that falls through inactivity. **Principle VI** forbids manufactured
  urgency in those words. A broken streak punishes and a live one pressures; this is stated as a
  requirement because a streak is the first thing anybody will propose adding later.
- **FR-010**: Every figure the interface presents as the learner's own progress MUST be monotonic:
  it may rise and MUST NOT fall except when the learner themself clears their progress.
- **FR-011**: The course screen MUST offer a resume control naming the lesson, the position within
  it, the steps remaining and the estimated minutes remaining, and activating it MUST arrive at
  that step.
- **FR-011a**: The resume control MUST offer the **last visited** step, not the first uncompleted
  one. A step is marked completed by activating the control that leaves it, so the two almost
  always agree; where they differ it is because the learner went to a step deliberately, and
  returning them there respects that decision rather than overriding it. The control says
  *continue where you left off* and must mean it literally.
- **FR-012**: Progress MUST be expressed in steps as well as lessons, because a step is reachable
  now and a lesson is not.
- **FR-013**: The interface MUST offer a named next lesson with its picture, its step count and its
  estimated minutes, never an unnamed exhortation to continue.
- **FR-013a**: When every lesson is finished there is no step to resume, and the course screen MUST
  offer the **final project** in that place.
- **FR-013b**: The course screen MUST also carry an entry point for **creating your own designs**.
  What that destination contains is **deliberately not specified here** and belongs to a later
  specification; it is recorded in the roadmap so that it is not lost. **This specification MUST
  NOT render a control that leads nowhere**: the entry point ships only once its destination
  exists, and until then the place is reserved and nothing is promised that the course cannot yet
  deliver.
- **FR-014**: The checkpoint screen MUST state that it does not grade and that mistakes are not
  kept. This is already true of the stored data and has never been said to the learner.
- **FR-015**: A personal destination MUST gather the pieces a learner can make, the steps taken,
  the lessons finished and the learner's own photographs.
- **FR-016**: This specification MUST add no storage key, no field and no record. Every figure MUST
  be derived from what specs 007, 010 and 011 already store, and the stored shapes and their tests
  MUST be unchanged.

### What is shown before anything is known

- **FR-017**: Every pre-rendered page MUST be meaningful before any device read resolves, and MUST
  NOT show a figure that will change once it does without that figure being marked as not yet
  known.
- **FR-018**: Every screen carrying a figure MUST define what it shows to a learner with nothing
  stored, and that state MUST read as a beginning rather than as an absence or a failure.
- **FR-019**: Where storage is refused by the device, the interface MUST say so once and MUST NOT
  present the resulting zeroes as the learner's record.

### What a milestone is

- **FR-020**: A milestone MUST fire only when a unit is genuinely complete — every lesson in it
  finished — and MUST NOT fire on partial completion.
- **FR-021**: A completed unit MUST read as finished wherever units are listed, as a **permanent
  quiet state** rather than a celebration that appears and is dismissed. There is no transient
  moment, nothing to dismiss and nothing to remember.
- **FR-021a**: The interface MUST NOT say anything about a milestone that it could not still mean
  on the learner's hundredth visit. **This resolves the contradiction rather than working around
  it**: a celebration that goes away would have required remembering it was seen, and remembering
  is stored state FR-016 forbids. The alternatives were weighed and rejected on the record —
  repeating the congratulation on every visit is the likeliest thing to read as patronising, and a
  new stored value would have cost a versioned key outside spec 007's prefix, its own reader, its
  own writer, its own line in the clearer and its own tests, which is exactly what spec 011's
  gallery needed and could never inherit from the sweep. **FR-016 and SC-003 stand unamended**,
  which was the point.

### The visual system

- **FR-022**: The interface MUST extend the existing tokens rather than replace them: the warm
  paper and ink already declared stay, and what is added is declared in the same single place.
- **FR-023**: A completion colour and an accent colour MUST each carry a non-colour companion —
  a mark, a label or a position — so that no state is signalled by colour alone.
- **FR-024**: Behaviour at widths above a phone MUST be defined rather than inherited, since
  everything is centred at a single measure today and the approved screens were drawn at 375 pixels.
- **FR-025**: The personal destination MUST become an address of its own, taking the built page
  count from 401 to **403**. **No address breaks**, and an earlier draft of this specification
  overstated that risk: the final project's address continues to exist and what moves out of it is
  a section. The formula that guards addresses walks the lesson subtree and the entry pages only —
  spec 011 proved exactly this when its project page sat outside its lesson subtree and left the
  formula alone. The alternative, a navigation target pointing into the middle of another page, was
  rejected: a learner would arrive under a heading about something else, which is the condition
  that made the gallery invisible in the first place.

### Motion

- **FR-026**: If any motion is introduced, a `prefers-reduced-motion` accommodation MUST arrive in
  the same change, never afterwards. If no motion is introduced, the zero MUST stay zero and the
  obligation stays where `global.css` already records it.

### What must not break

- **FR-027**: Every address that exists today MUST continue to exist. FR-025 adds two and removes
  none.
- **FR-028**: The application's own code MUST stay inside its declared budget and a lesson step
  page inside its own, both measured rather than assumed, with roughly 36 KB of headroom at the
  worst step page today.
- **FR-029**: Every new user-facing string MUST pass through the message catalogues with a required
  half per locale, and no sentence MAY be assembled from two translated strings.
- **FR-030**: No dependency MAY be added. The interface MUST be built with what the project
  already has.
- **FR-031**: Every component added MUST be a deliberate addition to the interface's declared
  surface, and the check that lists that surface MUST be updated with intent rather than
  incidentally.

### Key Entities

This specification introduces **no new entity and no new stored record**. It reads three that exist:

- **Lesson progress** (spec 007): per lesson, the steps completed, the step last visited, and
  whether the lesson was finished. Source of steps taken, lessons finished, the resume position and
  the pieces a learner can make.
- **Checkpoint answers** (spec 010): the set of questions answered correctly, and nothing else — no
  score, no attempts, no chosen option. Source of the claim that nothing is graded.
- **Personal gallery** (spec 011): the learner's own photographs. Source of the photograph count
  and of the personal destination's contents.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A returning learner reaches the step they left from the course address in **one
  activation**, with no scrolling on a 375-pixel screen.
- **SC-002**: Every one of the four navigation destinations is reachable in **one activation** from
  every localised page on which the navigation appears.
- **SC-003**: Every figure presented as the learner's progress is derived from an existing stored
  record: **zero** new storage keys, fields or records.
- **SC-004**: **Zero** occurrences of a streak, a countdown, a deadline or any figure that falls
  through inactivity.
- **SC-005**: Every screen that carries a figure has a defined and reviewed state for a learner with
  nothing stored: **no screen is undefined on a first visit**.
- **SC-006**: Every interactive target measures at least **44 by 44 pixels** at 375 pixels in both
  languages.
- **SC-007**: Every state signalled by colour carries a second, non-colour signal.
- **SC-008**: The application's own code stays within its declared budget and every one of the 152
  step pages within its own, measured after the change.
- **SC-009**: Every new string exists in both catalogues with a non-blank half, and **zero**
  sentences are assembled from two translated strings.
- **SC-010**: **Zero** new dependencies.
- **SC-011**: The stored records of specs 007, 010 and 011 and their tests are **byte-identical**.
- **SC-012**: A learner with no connection still reaches every visited lesson, and the navigation
  works there too.
- **SC-013**: The built page count is **403**, two more than today, and every address that existed
  before still exists.
- **SC-014**: **Zero** controls ship that lead to a destination which does not exist.

## What the build can establish, and what it cannot

This specification is almost entirely about how something looks and feels, which is where automated
checking is weakest. The table is honest about that rather than dressed up.

| # | The claim | What a gate can establish | What only a person can |
| --- | --- | --- | --- |
| 1 | The interface is good-looking | Nothing | Look at all eight routes in both languages and say whether it is something somebody wants to open |
| 2 | The methodology keeps a learner from abandoning the course | Nothing. There are no learners, no analytics and no telemetry, and this project collects none | Nothing either, honestly. This is a **judgement about people** that this project has no instrument to measure. It is stated as a belief with its reasoning, never as a measured outcome |
| 3 | A milestone reads as earned rather than patronising | That it fires only on true unit completion | Read it after genuinely finishing a unit |
| 4 | 44 by 44 pixels is really hit | The declared class and the stylesheet rule. **jsdom does no layout**, as spec 008 recorded for templates and spec 012 for touch targets | Measure at 375 pixels, by hand |
| 5 | The Spanish half of a promise means what the English half promises | That both halves exist and neither is blank | Read them. "Nothing here ever goes down" is a **promise**, and a mistranslation makes the course lie |
| 6 | Nothing falls through inactivity | That no stored figure can decrease, and that no new key exists | Confirm the reading, since monotonicity is a property of the derivation and not of a string |
| 7 | The empty state reads as a beginning | That the state exists and renders | Decide whether it feels like an invitation or a reproach |
| 8 | The pre-rendered page is meaningful before the device answers | That the built bytes carry the page without the figure | Look at it on a slow device, where that moment is long |
| 9 | The navigation does not compete with the step control | Nothing | Work a lesson on a phone with fondant on your fingers |
| 10 | The colour pairs are distinguishable | Contrast ratios, as spec 012 established | Judge the pairs spec 012 recorded as decorative, which were exempted by reading markup rather than by covering them up |
| 11 | The budgets still hold | Both budgets, exactly, by measurement | Nothing |
| 12 | No address moved and two were added | The page count, exactly: 401 becomes 403, and the formula that guards the lesson subtree is untouched | Confirm a real bookmark for the final project still opens, since a section left that page |
| 16 | The place reserved for "create your own designs" promises nothing | That no control ships pointing at a destination that does not exist | Judge whether reserving the place reads as a plan or as a gap |
| 13 | The interface works offline | That the worker ships and is network-first. **No gate in this project runs the service worker** | Fill a phone, turn on aeroplane mode |
| 14 | Reduced motion is honoured | That the accommodation exists, if motion exists | Set the preference and watch |
| 15 | A learner whose device refuses storage is not misled | That the sentence renders | Read the screen with storage refused and judge whether the zeroes read as a record |

## Assumptions

- **The approved direction is settled and is not reopened.** Five screens were built in code and
  approved on 2026-12-31: a course home with a large resume card, a step screen, a personal
  workshop, the design library with filter chips, and a checkpoint with a unit milestone. What this
  specification decides is everything those screens left open, not whether they were right.
- **Light only.** No dark theme is introduced. The course's warm paper is its identity, the printed
  template sheets are paper, and spec 012 recorded that local documents always render light. A dark
  theme is a separate specification with its own contrast work, not a token swap.
- **The existing content is untouched.** No lesson, decoration, catalogue entry, template or
  photograph changes. The seventh consecutive specification to add no optional field would become
  the eighth.
- **Icons are drawn inline, and styling uses what is already here.** An icon package, a utility
  framework, a component library and an animation library are each a dependency, and FR-030 forbids
  one. Every screen so far has been styled with the stylesheet facilities the project already uses.
- **The figures on the approved screens were illustrative.** "18 pieces" was drawn against six
  finished lessons; the first unit's six lessons produce one piece each, so the real figure would be
  six. The derivation is the requirement; the drawn numbers are not.
- **Nothing is measured about learners.** No analytics, no telemetry, no event stream. The
  methodology is argued, not A/B tested, and row 2 of the honest table says so.
- **The pre-rendered page is what everybody sees first**, on every load, because the site is a
  static export navigated by plain anchors.

## Out of Scope

- Any change to the content, the content model, or what a lesson teaches.
- Any change to the i18n layer itself, as distinct from adding keys to the catalogues.
- Any change to the imagery pipeline or its spending controls, and any generated image.
- Any change to the **stored shapes** of spec 007's progress, spec 010's checkpoints or spec 011's
  gallery. FR-021 was settled in the direction that needs none, so this exclusion is now absolute.
- Any new validation rule, unless the interface genuinely needs one.
- Any account, server, upload or synchronisation.
- A dark theme.
- **What "create your own designs" contains.** FR-013b reserves the place and records the work in
  the roadmap; designing that destination is a later specification's, and this one ships no control
  that leads to it before it exists.
- Anything that would make the published application need server-side execution.
