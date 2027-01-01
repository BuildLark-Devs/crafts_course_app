# Research: Interface and momentum

Decisions taken before anything was built, with what was rejected beside each. Spec 014, branch
`014-interface-and-momentum`.

## D1 — The navigation is rendered by each page, not by a layout

**Decision.** Seven localised page files render the navigation. The entry address and the step page
do not.

**Rationale.** Next.js App Router layouts **nest and cannot be removed by a child**, so "render it
in the localised layout" and "it must be absent from 304 step pages" are not both satisfiable. The
localised layout already owns `<html>`, `<body>` and the skip link, and FR-007 requires the skip
link to stay first; adding the navigation there would put it on every page beneath, step pages
included. Rendering it per page makes the rule visible at each site that obeys it, and a built test
can count the pages that carry it.

**Alternatives considered.** A nested route group branching the lesson subtree, so that the
materials page gets a navigation-bearing layout and the step pages do not. Rejected: the materials
page and the step pages share the `[lessonId]` segment, so the group would have to wrap a single
`page.tsx`, which is more machinery than seven explicit inclusions and hides the rule inside the
directory structure rather than stating it.

**Why the entry address is also excluded.** It has no locale. Its purpose is to choose one, and a
navigation whose four destinations would each need a locale cannot be built there without inventing
one.

## D2 — The personal destination is `/{locale}/workshop`

**Decision.** A new route at `/{locale}/workshop`, taking no parameter, whose
`generateStaticParams` enumerates the locales and nothing else.

**Rationale.** Spec 011's project page is the precedent and it is exact: one page per locale, no
parameter, no decision about which values get a page. *Workshop* is the English half of the
approved *Mi taller* and names the place rather than its contents.

**Alternatives considered.** `/gallery`, rejected because the destination carries counters and the
next lesson as well as photographs, so naming it for one of its parts would be wrong the moment the
others arrived. `/progress` and `/me`, rejected because both name an abstraction; a learner
recognises a workshop.

## D3 — The page formula is untouched, and this was read rather than assumed

**Decision.** `tests/built/built-pages.test.ts` passes with an empty diff.

**Rationale.** Its count walks `out/{locale}/lesson` recursively and adds `out/{locale}.html`,
nothing else — `tests/built/built-pages.test.ts:157-172`. `out/{locale}/workshop.html` is in
neither, exactly as spec 011's project page was, which is what proved the point then. The built
page count goes from 401 to **403** and the formula's own number does not move.

**What does move.** `tests/built/accessibility.test.ts` walks every page, so it examines 403 instead
of 401 and must stay green on both new ones.

## D4 — Each momentum figure is split by layer, and the split is the whole design

**Decision.** `src/app` resolves everything that comes from content into **plain values**; a client
component reads the device after mount and combines the two.

**Rationale.** Spec 009 put a derivation needing both halves into `src/app`, which runs at build
time before any learner exists, and the result appeared only inside the script payload. Specs 010
and 011 recorded the same lesson. `src/app` is also the only layer allowed to import `src/content`,
so the content half cannot be read anywhere else, and a client component cannot receive `Messages`
because it holds functions — spec 004 recorded that too.

| Figure | Build-time half, from `src/app` | Browser half, read after mount |
| --- | --- | --- |
| Steps taken | each lesson's identifier and step count | the union of completed steps |
| Lessons finished | the list of lesson identifiers | which are marked finished |
| Pieces you can make | each lesson's identifier and the decorations it produces, with their names and pictures | which lessons are finished |
| Your photographs | nothing | the gallery's length |
| Resume | each lesson's name, address, step count, estimated minutes and cover | the last visited lesson and step |
| A unit reads finished | each unit's lessons | whether every one is finished |

**Alternatives considered.** Computing in `src/engine` and handing the result down. Rejected: the
engine cannot read a device, and a function that takes a stored record as an argument would move
the reading problem one layer without solving it.

## D5 — A figure that is not yet known renders as nothing, never as zero

**Decision.** The pre-rendered page carries the frame — headings, unit names, lesson links, the
static next lesson — and no figure. Figures appear after the device answers.

**Rationale.** FR-017. A zero that becomes six is a **false statement briefly shown**, and on a slow
device it is shown for a long time. Nothing becoming six is a figure arriving. Spec 012's offline
notice is the precedent for rendering after mount, and its built test proved that what is in the
script payload is not markup.

**Alternatives considered.** Rendering zeroes and correcting them. Rejected on the above. Rendering
a placeholder shape. Rejected as motion-adjacent decoration that says nothing.

## D6 — Five components are added, and each is named because the surface is deliberately hard to grow

**Decision.** `SiteNavigation`, `ResumeCard`, `MomentumPanel`, `UnitProgress`, `StepProgress`.
Twenty exported components become twenty-five.

**Rationale.** `tests/unit/player-surface.test.ts` lists every export beginning with a capital and
fails when one is added, so each of these is a deliberate, reviewable decision rather than a
by-product. `ResumeCard` is one component and not two: the course home shows either the lesson in
progress or the next lesson or the final project, and those are three states of one card rather
than three components, which is also what keeps the first-visit state from being an afterthought.

**What is NOT added.** No component for the milestone, because FR-021 made a finished unit a state
of `UnitProgress` rather than a thing that appears. No component for the reserved *create your own
designs* place, because D10 ships nothing there.

## D7 — No motion is introduced, and that is a decision rather than an omission

**Decision.** `transition`, `animation`, `@keyframes` and `scroll-behavior` stay at zero. The
progress ring and the bars render at their final value.

**Rationale.** `src/app/global.css` names `prefers-reduced-motion` as the obligation that arrives
with the first animation. A ring that fills on load buys a learner nothing they need and costs an
accommodation, a media query and a check. Keeping the zero keeps the obligation unowed.

**This is written down so that the next person does not add polish without the accommodation.** The
moment any motion lands, the `prefers-reduced-motion` block lands in the same change.

## D8 — Two accents, each with a non-colour companion

**Decision.** A clay accent for the primary action and a sage for completion. Added tokens:
`--clay`, `--clay-soft`, `--sage`, `--sage-soft`, `--card`, `--radius`, `--radius-small`.

**Rationale.** FR-023 forbids a state signalled by colour alone. Completion always carries a **tick
mark and a word**; the primary action is distinguished by **position and weight** — it is the
largest control and the only filled one — not by being the coloured one. Contrast ratios are
measured by spec 012's existing accessibility gate rather than asserted here.

## D9 — Above a phone, the navigation is centred rather than stretched

**Decision.** `--measure: 34rem` keeps governing the reading column. The navigation stays fixed to
the bottom edge, and its row of destinations is capped at the same measure and centred.

**Rationale.** One behaviour at every width is one behaviour to get right, and four destinations
spread across a 1,600-pixel window is a worse thing than a centred bar. The approved screens were
drawn at 375 pixels and nothing about them argues for a second layout.

**Alternatives considered.** Moving the navigation to the top at wide widths. Rejected: it is a
second layout, a second focus order and a second thing the quickstart must check, for a learner who
is not the one this course is designed around.

## D10 — "The place is reserved" means nothing renders

**Decision.** FR-013b ships **no markup**: no label, no card, no disabled control.

**Rationale.** A disabled control is still a control a learner can see and be disappointed by, and
FR-013b's own words forbid shipping something that leads nowhere. The reservation lives in this
plan and in roadmap entry 015, which is where a reservation belongs. SC-014 is satisfied by absence.

## D11 — About twenty-six new strings, and the cross-locale check constrains them

**Decision.** Roughly twenty-six new keys in `MESSAGE_KEYS` and both catalogues. 118 become
about 144.

**Rationale.** Every user-facing string goes through the catalogues with a required half per locale;
a missing half is a compile error and a blank half is what the validator catches. Adding keys to
`src/content/messages/` **is not a content change** in the sense the specification excludes — the
exclusion is about lessons, decorations and the catalogue of craft vocabulary — and this is stated
here so nobody reads it too literally and puts a string somewhere else.

**The constraint that is easy to miss.** `tests/built/built-pages.test.ts` asserts that no value
from the other locale's catalogue appears in a page, and for multi-word values it checks the whole
file **including scripts**. So a navigation label must reach a client component already resolved
for that page's locale; handing a component both halves would ship the other language in the
payload and fail that test. `scripts/check-no-hardcoded-text.mjs` catches the visible half of a
joined sentence; **it cannot catch a sentence joined inside a client component from two props**,
and that is a reviewer's job.

## D12 — The approved mockups are copied into the specification

**Decision.** The five screens and their stylesheet are copied to
`specs/014-interface-and-momentum/mockups/`.

**Rationale.** The specification cites an approval of five screens on 2026-12-31. They were built in
a temporary directory that a reboot can clear, and a reviewer cannot check a claim against a path
that may not exist. They are a **record of what was approved**, not a source the build reads.
