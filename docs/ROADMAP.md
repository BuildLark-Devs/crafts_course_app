# Roadmap

The planned specifications for Crafts Course App, in the order they are intended to be built.
Each entry becomes one Spec Kit specification, one branch and one pull request, as required by
[the constitution](../.specify/memory/constitution.md). The order is a plan, not a contract: a
spec may be re-scoped or re-sequenced, but only by amending this file in its own pull request.

## How to read this

- **Goal** — what a learner or a maintainer can do once the spec ships.
- **Scope** — what the spec covers.
- **Depends on** — specs that must land first.
- **Status** — `planned`, `in progress`, `shipped`.

---

## Phase 1 — Foundations

### 001 · Application scaffold and continuous integration

**Goal** The repository builds, lints, type-checks and tests itself on every pull request, and
deploys to Firebase.
**Scope** Next.js with TypeScript in strict mode, directory layout reflecting
`ui -> engine -> core <- content`, ESLint and formatter configuration, test runner, a GitHub
Actions workflow running the four quality gates, Firebase project configuration,
`docs/DEVELOPMENT.md`, and `CLAUDE.md` as runtime guidance for agents.
**Depends on** nothing.
**Status** planned.

### 002 · Core content model and engine contracts

**Goal** Course content can be expressed as typed data that the build validates, with no craft
specific knowledge in the engine.
**Scope** Types and schemas for course, unit, lesson, step, material, tool, template and
decoration; craft and difficulty taxonomies; edible and non-edible marking as required by
principle VI; build-time validation that fails on malformed content; one fixture unit used by
tests.
**Depends on** 001.
**Status** planned.

### 003 · Internationalisation, English and Spanish

**Goal** Every interface string and every piece of course content is available in both locales
and switchable at runtime.
**Scope** Locale routing, message catalogues, the language switcher, persistence of the choice,
a lint rule that fails on hardcoded user-facing strings, and the convention for localised
content files.
**Depends on** 001, 002.
**Status** planned.

---

## Phase 2 — The learning experience

### 004 · Lesson player

**Goal** A learner can follow a lesson step by step on a phone with busy hands.
**Scope** Lesson view with ordered steps, step-at-a-time navigation, materials and tools panel
shown before the first step, instructional images with alt text, estimated time and difficulty,
large touch targets, and an option to keep the screen awake.
**Depends on** 002, 003.
**Status** planned.

### 005 · First real unit of content

**Goal** The content model is proven by real teaching material rather than fixtures.
**Scope** The opening unit authored end to end in both locales: paste preparation and
conservation, colouring, tools, and the basic shapes every figure is built from, for both
fondant and cold porcelain, with substitutions stated explicitly.
**Depends on** 004.
**Status** planned.

### 006 · Learner progress

**Goal** A learner can leave and come back without losing their place, with no account.
**Scope** Local-first persistence of step and lesson completion, resume, per-unit and per-course
progress indicators, and a clear reset. Designed so that a future sync is additive.
**Depends on** 004.
**Status** planned.

---

## Phase 3 — What makes this course different

### 007 · Printable templates

**Goal** A learner prints a guide and works on top of it, to scale, instead of modelling by eye.
**Scope** Template assets bound to lessons and decorations, print stylesheet rendering at true
scale on A4 and US Letter, a printed calibration reference, black-and-white legibility, and a
download route.
**Depends on** 002, 004.
**Status** planned.

### 008 · Design library by occasion

**Goal** A learner browses what they could make, then jumps to how to make it.
**Scope** A catalogue of decorations independent of the course order, filters by occasion,
craft and difficulty, and links from each design to its lesson and its templates.
**Depends on** 002, 004, 007.
**Status** planned.

### 009 · Practice checkpoints

**Goal** A learner can check their understanding before spending materials on a mistake.
**Scope** Short checks tied to lesson outcomes, immediate feedback with the reason, and
contribution to progress without gating the next lesson.
**Depends on** 004, 006.
**Status** planned.

---

## Phase 4 — Supporting features

### 010 · AI reference gallery

**Goal** A learner generates and keeps visual references for a decoration they are planning.
**Scope** Porting the standalone Higgsfield prototype into the application: server-side
generation, a recorded ledger of model, prompt, request id and cost, the cost shown before
spending, and a gallery view. The prototype scripts at the repository root are retired by this
spec.
**Depends on** 001, 008.
**Status** planned.

### 011 · Final project and personal gallery

**Goal** A learner finishes with something of their own and can see what they have made.
**Scope** A final project brief per course, a completion checklist, and a local gallery of the
learner's own photographs. Images stay on the device; nothing is uploaded.
**Depends on** 005, 006.
**Status** planned.

---

## Phase 5 — Hardening

### 012 · Accessibility, performance and offline

**Goal** The course works on a mid-range phone, on a slow connection, for everyone.
**Scope** A WCAG 2.1 AA audit with fixes, performance budgets enforced in CI, image pipeline,
and offline availability of visited lessons and their templates.
**Depends on** every preceding spec.
**Status** planned.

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
Introducing them requires a constitutional amendment, not a specification.
