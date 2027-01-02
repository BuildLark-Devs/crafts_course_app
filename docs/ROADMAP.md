# Roadmap

The planned specifications for Crafts Course App, in the order they are intended to be built.
Each entry becomes one Spec Kit specification, one branch and one pull request, as required by
[the constitution](../.specify/memory/constitution.md). The order is a plan, not a contract: a
spec may be re-scoped or re-sequenced, but only by amending this file in its own pull request.

## How to read this

- **Goal** — what a learner or a maintainer can do once the spec ships.
- **Scope** — what the spec covers.
- **Depends on** — specs that must land first.
- **Imagery** — generated images the maintainer must produce before implementation, and their
  estimated cost. Estimates only; each spec states its own budget authoritatively.
- **Status** — `planned`, `in progress`, `shipped`.

---

## Phase 1 — Foundations

### 001 · Application scaffold and continuous integration

**Goal** The repository builds, lints, type-checks and tests itself on every pull request, and
can be published.
**Scope** Next.js with TypeScript in strict mode, directory layout reflecting
`ui -> engine -> core <- content`, ESLint and formatter configuration, test runner, a GitHub
Actions workflow running the four quality gates, Firebase hosting configuration,
`docs/DEVELOPMENT.md`, and `CLAUDE.md` as runtime guidance for agents. Publishing is manual from
the maintainer's machine; no deployment credential is stored anywhere.
**Depends on** nothing.
**Imagery** none · $0.00
**Status** in progress — spec written.

### 002 · Core content model and engine contracts

**Goal** Course content can be expressed as typed data that the build validates, with no craft
specific knowledge in the engine.
**Scope** Types and schemas for course, unit, lesson, step, material, tool, template and
decoration; craft and difficulty taxonomies; edible and non-edible marking as required by
principle VI; build-time validation that fails on malformed content; one fixture unit used by
tests.
**Depends on** 001.
**Imagery** none; fixtures use placeholders · $0.00
**Status** planned.

### 003 · Internationalisation, English and Spanish

**Goal** Every interface string and every piece of course content is available in both locales
and switchable at runtime.
**Scope** Locale routing, message catalogues, the language switcher, persistence of the choice,
a lint rule that fails on hardcoded user-facing strings, and the convention for localised
content files.
**Depends on** 001, 002.
**Imagery** none · $0.00
**Status** complete. Spec 002's untranslated placeholder text, recorded in plan 002 as a deviation
expiring with this spec, has ended: the project carries no outstanding deviation.

---

## Phase 2 — The learning experience

### 004 · Lesson player

**Goal** A learner can follow a lesson step by step on a phone with busy hands.
**Scope** Lesson view with ordered steps, step-at-a-time navigation, materials and tools panel
shown before the first step, instructional images with alt text, estimated time and difficulty,
large touch targets, and an option to keep the screen awake.
**Depends on** 002, 003.
**Imagery** none · $0.00 — the eight sample-lesson images are moved to spec 006, because spec 005
builds the imagery pipeline and generating them first would mean doing that work by hand and then
again. The image slot and its alternative text are built here and verified with a committed
placeholder asset, which is a test fixture and not generated imagery.
**Status** complete. Spec 002's rule that the engine names no craft had held vacuously for three
specifications, because `src/engine` was a stub and the test scanned an empty directory; the engine
now carries the course logic and the test fails if it is emptied. One thing this spec could not
prove: no gate measures a 44 by 44 pixel control, because jsdom does no layout. The gates check that
every control carries the shared class and that the class sets the minimum, and the rendered size is
checked by hand.

### 005 · Reference imagery pipeline

**Goal** The maintainer can produce the course's imagery reliably, know what it cost, and ship it
inside the application.
**Scope** The standalone Higgsfield prototype was rewritten as a documented authoring tool in
`tools/imagery`, in English: generation with the cost shown before spending, a ledger recording
model, prompt, request id and cost, a defined location and naming convention for imagery that
ships as course content, and an optimisation step before anything is committed. The published
application cannot call a generation API, and three checks say so. The Spanish-named prototype
scripts are gone.
**Depends on** 001.
**Imagery** pipeline validation and style tests, ~10 images · ~$0.10 — budgeted and **not yet
spent**: the pipeline is ready and was never run against the provider.
**Status** complete.

### 006 · First real unit of content

**Goal** The content model is proven by real teaching material rather than fixtures.
**Scope** The opening unit authored end to end in both locales: paste preparation and
conservation, colouring, tools, and the basic shapes every figure is built from, for both
fondant and cold porcelain, with substitutions stated explicitly.
**Depends on** 004, 005.
**Imagery** about six lessons of roughly eight steps, plus covers, ~60 images, plus the eight the
lesson player's sample lesson needed and did not generate, ~68 images · ~$0.68
**Status** planned.

### 007 · Learner progress

**Goal** A learner can leave and come back without losing their place, with no account.
**Scope** Local-first persistence of step and lesson completion, resume, per-unit and per-course
progress indicators, and a clear reset. Designed so that a future sync is additive.
**Depends on** 004.
**Imagery** none · $0.00
**Status** planned.

---

## Phase 3 — What makes this course different

### 008 · Printable templates

**Goal** A learner prints a guide and works on top of it, to scale, instead of modelling by eye.
**Scope** Template assets bound to lessons and decorations, print stylesheet rendering at true
scale on A4 and US Letter, a printed calibration reference, black-and-white legibility, and a
download route.
**Depends on** 002, 004.
**Imagery** none; templates are line art, not photography · $0.00
**Status** planned.

### 009 · Design library by occasion

**Goal** A learner browses what they could make, then jumps to how to make it.
**Scope** A catalogue of decorations independent of the course order, filters by occasion,
craft and difficulty, and links from each design to its lesson and its templates.
**Depends on** 002, 005, 008.
**Imagery** one image per design the course teaches, 6 images · $0.06. Thirty-nine were moved
to spec 013: they were counted twice. See that entry
**Status** planned.

### 010 · Practice checkpoints

**Goal** A learner can check their understanding before spending materials on a mistake.
**Scope** Short checks tied to lesson outcomes, immediate feedback with the reason, and
contribution to progress without gating the next lesson.
**Depends on** 004, 007.
**Imagery** visual comparison questions, ~12 images · ~$0.12
**Status** planned.

---

## Phase 4 — Completion

### 011 · Final project and personal gallery

**Goal** A learner finishes with something of their own and can see what they have made.
**Scope** A final project brief per course, a completion checklist, and a local gallery of the
learner's own photographs. Images stay on the device; nothing is uploaded.
**Depends on** 006, 007.
**Imagery** project briefs and worked examples, ~5 images · ~$0.05
**Status** planned.

---

## Phase 5 — Hardening

### 012 · Accessibility, performance and offline

**Goal** The course works on a mid-range phone, on a slow connection, for everyone.
**Scope** A WCAG 2.1 AA audit with fixes, performance budgets enforced in CI, image pipeline
tuning, and offline availability of visited lessons and their templates.
**Depends on** every preceding spec.
**Imagery** none · $0.00
**Status** planned.

---

---

## Phase 6 — Growth

### 013 · Design catalogue growth

**Goal** The library holds enough designs that browsing it is worth a learner's time.
**Scope** New decorations, each with the lesson that teaches it and the picture that shows it.
How many, and which occasions they serve, is that specification's to decide.
**Depends on** 006, 009.
**Imagery** 182 images · $1.82. **Corrected by spec 013**: the thirty-nine moved here from 009 was
a count of pictures mistaken for a count of decorations. A decoration taught by its own lesson costs
twelve — one lesson cover, eight step photographs, two comparison pictures and its own catalogue
picture — so thirty-nine decorations in thirteen lessons of three pieces each is 13 × 11 + 39 = 182.
About 215 generations and $2.15 once discards are allowed for
**Status** planned.

**Why this entry exists.** Spec 009 was budgeted at forty-five images on the assumption that the
catalogue held forty-five designs. It holds six, each taught by exactly one lesson, so the library
specification needed six pictures and not forty-five. The other thirty-nine were not wrong about the
ambition — they were **counted twice**: the picture of a decoration that does not exist yet belongs
to whichever specification authors that decoration and the lesson teaching it, not to the library
that lists it afterwards. Moving them here kept the roadmap's total at 140 images and $1.40
unchanged, which was the plainest possible statement that nothing was abandoned.

**And the figure was still wrong, which spec 013 found by counting what a lesson costs.** Thirty-nine
was a count of **pictures** mistaken for a count of **decorations**. Moving the catalogue picture
left the lesson's eleven behind, so the entry inherited a budget that bought three decorations rather
than thirty-nine. The total is now **283 images and $2.83**: nothing was abandoned then and nothing is
being added now beyond what the designs always cost.

---

### 014 · Interface and momentum

**Goal** The course looks like something a person wants to open, and somebody who starts a lesson
comes back to finish the course.
**Scope** A minimalist interface with persistent navigation across all eight routes, and a
methodology that works against abandonment. What the navigation carries, where the personal gallery
lives and how a milestone stops being shown are that specification's to decide.
**Depends on** 004, 007, 009, 010, 011, 012.
**Imagery** 0 images · $0.00. The interface is built in code and nothing here is generated. Zero is
a **declared figure, not an omission**: a later wish for an illustration is a budget raise needing
the maintainer's explicit yes
**Status** planned.

**Why this entry exists, and why it was not planned from the start.** Every specification to 013
added capability — a player, progress, templates, a library, checkpoints, a project, hardening,
content — and each one dressed its own addition in the plainest markup that would carry it. That
was the right order: an interface over a course with six designs would have been an interface over
almost nothing. At nineteen lessons and forty-five designs the course has the opposite problem.
There is **no persistent navigation anywhere in the application**, so forty-five designs sit behind
a single link in the body text of one page, and the entire motivation layer is one sentence
reporting a count.

**And this entry costs nothing to produce, which is itself the finding.** The maintainer offered to
pay for generated pictures of the proposed interface. Generated pictures of an interface render
illegible text, so they cannot show navigation honestly — and since the interface is built in code
anyway, the truthful mockup is a photograph of that code. Five screens were built and approved on
2026-12-31 for **$0.00**, and what was approved is what gets built rather than an impression of it.

---

### 015 · Installable application

**Goal** A learner can install the course on their phone and open it from the home screen like an
application.
**Scope** One web app manifest per locale, so a learner who chose Spanish installs a course that is
called and opens in Spanish; four hand-drawn icons; `display: standalone`; a translated document
title in place of the English one on all 403 pages; and a guarantee that no page is a dead end now
that there is no browser back button. **Push notifications are refused explicitly**, not omitted.
**Depends on** 003, 012, 014.
**Imagery** 0 images · $0.00, and here that figure is **argued rather than asserted**: this is the
first specification to ship picture files while spending nothing. The icon is drawn by hand as
vector artwork and rasterised by a tool already installed. An application icon is **not a course
asset** and must never become one, because the asset manifest is generated from a ledger and a
ledger entry records something that was paid for
**Status** planned.

**Why this entry was not planned from the start.** It was found by **deploying**. Every gate was
green, the service worker shipped, the course worked offline — and `/manifest.webmanifest` returned
404, so no phone could install it. Offline availability and installability look alike from inside
the repository and are not the same thing, and nothing here could tell them apart.

---

### 016 · Interface surfaces

**Goal** The interface looks like the five mockups the maintainer approved, rather than only
being arranged like them.
**Scope** Cards, tinted panels, filter chips, horizontal bars and **circular progress rings**,
across the course page, the step page, the designs library, the workshop and the checkpoint. The
nested bullet list of nineteen lessons becomes six unit cards; the two filter dropdowns become
chips; the four workshop figures become cards; the gallery gains photograph tiles. The step page
gains surfaces and **no executable payload at all**, which is how it answers T103.
**Why this entry was not planned from the start.** Spec 014 bought the information architecture
and was right to stop there: a specification doing both would have argued about corner radii while
deciding what a workshop page is for. The gap was found the same way spec 015’s was — by looking at
the deployed application next to the approved pictures.
**Depends on** 014, 015.
**Imagery** 0 images, $0.00, and the zero is argued rather than asserted: every surface here is
drawn by the stylesheet over the 259 photographs that already ship. The second consecutive
specification that spends nothing
**Status** planned.

---

### 017 · Paid access

**Goal** The course stops being free to read. A stranger lands on a page that says what the course
teaches and what it costs, pays once, and is let in; everybody else is refused.
**Scope** A server that admits or refuses and contributes nothing else; a landing page, a sign-in
page and a payment-result page per locale; payment on the provider's own hosted page; entitlement
recorded only from a verified server-to-server event; one session at a time, opened by a code sent
by email; and the repair of the eight systems fifteen specifications built on the assumption that
every page is public. **Most of this specification is repair.**
**Undoes what earlier work built, deliberately.** The static export goes, because Next.js lists
cookies, redirects, headers, rewrites and a request-time gate as unsupported under it. That is not
a preference reversed; it is the documentation closing the door.
**Depends on** 012, 014, 015, 016, and **constitution v2.0.0**, which was amended in its own pull
request before any of this was written.
**Imagery** 0 images, $0.00. A page that sells a craft course should show the course's own work,
and 259 photographs already ship. The third consecutive specification that spends nothing, and the
fourth overall
**Status** planned.

---

### 018 · Create your own designs

**Goal** A learner who has finished the course can go on making, instead of reaching the end of it.
**Scope** Not yet specified. The maintainer asked on 2026-12-31 for a "create your own designs"
destination and said its content would be decided later; spec 014 reserves the place on the course
screen and ships no control pointing at it until it exists.
**Renumbered THREE TIMES now, and that has stopped being a curiosity.** It was 015 until
2026-12-31, when the installable-application work took that number; 016 until later the same day,
when the interface-surfaces work took that one; and 017 until 2027-01-01, when paid access took
that. Spec 014's artefacts say "roadmap entry 015", spec 015's say 016 and spec 016's say 017;
all three mean this entry, all three are left exactly as they were written, because falsifying a
record is not a correction, and this line is the pointer instead. **Three renumberings is no
longer an observation about one placeholder — it is a finding about reserving numbers.** Every
specification that has actually been written has overtaken this one, because work with a
specification behind it always arrives before work with none. Reserve a place in the roadmap;
do not reserve a number for it.
**Depends on** 013, 014, 016, 017.
**Imagery** Not yet declared, and therefore deliberately absent from the budget table below. A
figure invented for unspecified work would be a false declaration, and the budget check compares
that table with `imagery/budgets.json` row by row
**Status** not yet specified.

---

## Imagery budget for the whole roadmap

<!-- BUDGET TABLE: checked against imagery/budgets.json. Do not reformat. -->
| Spec | Images | Estimated cost |
| --- | ---: | ---: |
| 001 · Scaffold and CI | 0 | $0.00 |
| 002 · Content model | 0 | $0.00 |
| 003 · Internationalisation | 0 | $0.00 |
| 004 · Lesson player | 0 | $0.00 |
| 005 · Imagery pipeline | 10 | $0.10 |
| 006 · First real unit | 68 | $0.68 |
| 007 · Learner progress | 0 | $0.00 |
| 008 · Printable templates | 0 | $0.00 |
| 009 · Design library | 6 | $0.06 |
| 010 · Practice checkpoints | 12 | $0.12 |
| 011 · Final project | 5 | $0.05 |
| 012 · Hardening | 0 | $0.00 |
| 013 · Design catalogue growth | 182 | $1.82 |
| 014 · Interface and momentum | 0 | $0.00 |
| 015 · Installable application | 0 | $0.00 |
| 016 · Interface surfaces | 0 | $0.00 |
| 017 · Paid access | 0 | $0.00 |
| **Total** | **283** | **$2.83** |
<!-- END BUDGET TABLE -->

Costed at $0.01 per image, the published rate for Muse Image 2.0, which charges the same for 1K
and 2K output. These figures count images that ship. Discarded candidates are billed too: plan
for roughly half as many again, so about **$4.25** across the whole roadmap. Each specification
restates its own budget before implementation, and that figure governs.

---

## Reference products

Two existing products informed this plan. Neither is reproduced; what follows is what each one
taught us.

**A professionally produced craft course** (Domestika, sugar-paste character modelling)
confirmed the teaching structure: units containing lessons of declared length, materials and
tools listed before the learner starts, a stated difficulty level, downloadable resources, a
final project, a gallery of what other learners made, and genuine multi-language support. Its
lesson taught us that self-paced learning with unlimited repetition is the core of the format,
not a feature of it.

**A direct-sale fondant pack** (mini cake megapack) contributed the single most valuable product
idea: printable templates for shapes, sizes and proportions, so beginners stop modelling by eye.
It also showed the worth of a catalogue of designs organised by occasion, and of a practical
linear path from preparing the paste to finishing the piece.

What we deliberately reject from the second: countdown timers, invented scarcity, inflated bonus
valuations and testimonials that cannot be verified. Principle VI exists because of it.

---

## Out of scope

User accounts, payments and any form of monetisation are outside the scope of this project.
Learner-facing image generation is out of scope too: imagery is produced by the maintainer before
a release and ships inside the application. Introducing any of these requires a constitutional
amendment, not a specification.
