# Implementation Plan: Application Scaffold and Continuous Integration

**Branch**: `001-app-scaffold-ci` | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-app-scaffold-ci/spec.md`

## Summary

Turn an empty repository into a working project: a pre-rendered Next.js application in strict
TypeScript, four quality gates runnable locally and automatically on every pull request, the
layered directory structure the constitution requires with its dependency direction enforced by a
tool rather than by review, written setup and deployment documentation, and runtime guidance for
agents. The feature ships a placeholder page and no course content.

The approach favours few dependencies: one tool for linting and formatting instead of two
ecosystems, the TypeScript compiler for the type gate, one test runner, and one rule-checker for
the architecture. Publishing is a local command; nothing in the repository can deploy on its own,
and no credential is stored anywhere.

## Technical Context

**Language/Version**: TypeScript 7.1 (strict), Node.js 22.22.2 or later

**Primary Dependencies**: Next.js 16.5 · React 19.3 · Biome 2.6 (lint + format) · Vitest 5.1 with
jsdom 31 and Testing Library 16.3 · dependency-cruiser 18.9 · firebase-tools 16.0 (local only)

**Storage**: none in this feature

**Testing**: Vitest in a jsdom environment, with Testing Library for component tests

**Target Platform**: static files served by Firebase Hosting; mid-range mobile browsers

**Project Type**: pre-rendered web application, single project

**Performance Goals**: the four gates complete locally in under 2 minutes and report on a pull
request within 5 minutes; a clean clone reaches a running application in under 15 minutes

**Constraints**: no server-side execution in the published output; no credential in the
repository or in CI; every added dependency justified in writing; all source in English

**Scale/Scope**: one placeholder route, four layers, four gates, one CI workflow. No course
content, no interface strings beyond the placeholder, no imagery.

## Constitution Check

*Checked against constitution v1.2.0.*

| Principle | Gate | Verdict |
| --- | --- | --- |
| I · Content-Engine Separation | Layout expresses `ui -> engine -> core <- content` and the direction is machine-enforced | **Pass** — dependency-cruiser rules fail the lint gate on a violation |
| II · English codebase, bilingual interface | All source English; user-facing strings localised | **Deviation, justified below** — the placeholder page carries untranslated text |
| III · One pull request per spec | Work on `001-app-scaffold-ci`, delivered as a single pull request | **Pass** |
| IV · Tested before merge | Four gates exist, run locally and in CI, and are proven able to fail | **Pass** — this feature is that gate |
| V · Secrets never enter the repository | No credential committed; no deployment credential in CI | **Pass** — publishing is a local command; `.firebaserc` holds a project id, which is not a secret |
| VI · Honest and safe instruction | No course content, no urgency mechanics | **Pass** — not applicable, nothing is taught here |
| Image budget | Declared before implementation | **Pass** — zero images, $0.00 |
| Pre-rendering | No server-side execution to serve a page | **Pass** — `output: 'export'` |

**Post-design re-check**: unchanged. The design adds no server, no credential and no
unjustified dependency. The single deviation is recorded below and expires with spec 003.

**Post-implementation re-check (T045, 2026-12-26)**: still passing, and the two deviations below
are still the only ones. One control was added that the plan did not foresee:
`scripts/check-no-secrets.mjs` fails the build if any local env value reaches the published
output, because Next.js loads `.env` automatically and inlines `NEXT_PUBLIC_` variables into the
browser bundle. It strengthens principle V rather than deviating from it.

### Measured against the success criteria

| Criterion | Budget | Measured |
| --- | --- | --- |
| SC-001 clean clone to running | 15 min | **30 s**, verified by cloning the branch into an empty directory and following only the documentation |
| SC-003 four gates locally | 2 min | **4.1 s** |
| SC-004 gates reported on a pull request | 5 min | **44 s**, with the failing step identifiable by name |
| SC-005 each gate proven able to fail | all four | all four, plus both layer-rule cases |
| SC-006 published and reachable | — | <https://crafts-course-buildlark.web.app>, checked at a phone viewport |
| SC-007 no credential anywhere | — | no value in tracked files, no commit touches `.env`, none in `out/` |

## Project Structure

### Documentation (this feature)

```text
specs/001-app-scaffold-ci/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   ├── scripts.md       # The commands the project exposes
│   └── layers.md        # The dependency rules between layers
├── checklists/
│   └── requirements.md
└── tasks.md             # Created by /speckit-tasks, not by this command
```

### Source Code (repository root)

```text
src/
├── app/                 # Next.js App Router. Composition root: the only layer allowed to
│   │                    # know about content, because something must register it
│   ├── layout.tsx
│   └── page.tsx         # Placeholder page, replaced by the lesson player in spec 004
├── ui/                  # Presentational components. May import engine and core
├── engine/              # Craft-agnostic course logic. May import core only
├── core/                # Types, contracts and pure helpers. Imports no other layer
└── content/             # Course content modules. May import core only

tests/
├── unit/                # Pure functions and layer rules
└── integration/         # Rendering a route end to end

docs/
└── DEVELOPMENT.md       # Setup, the four gates, publishing

.github/workflows/
└── ci.yml               # The four gates on every pull request

CLAUDE.md                # Runtime guidance for agents, subordinate to the constitution
biome.json               # Lint and format configuration
.dependency-cruiser.cjs  # Layer rules
next.config.ts           # Static export configuration
firebase.json            # Hosting configuration, points at out/
vitest.config.ts
tsconfig.json
.nvmrc · .npmrc          # Pin and enforce the Node version
```

**Structure Decision**: single project, four source layers plus the App Router. `src/app` is the
composition root and the only place permitted to import `src/content`; this resolves the question
the constitution's diagram leaves open, which is who wires content into the engine without
letting the engine learn about any particular craft. Tests live outside `src` so that no test
helper can be imported by production code.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Placeholder page carries user-facing text that is not localised, against principle II | The feature must prove the application runs, and a blank page proves nothing. Internationalisation arrives in spec 003 and the page itself is replaced in spec 004 | Building the i18n layer here would pull spec 003 forward into a scaffold, making this pull request far larger and delaying the gates that every later spec depends on. The deviation is time-boxed: spec 003 removes it |
| `next/image` optimisation disabled | Static export requires either a custom loader or `images.unoptimized`, and no image is shipped by this feature | A build-time image pipeline is real work with no images to process yet. Recorded as a known debt for spec 012, which owns the image pipeline. **CLOSED by spec 012, by explanation rather than by work**: a static export has no server, so request-time optimisation cannot run and this is the only correct setting; optimisation happens at authoring time and already does, `tools/imagery/optimise.ts` encoding WebP at quality 82 with the 77 photographs at 24–118 KB, median 52 KB. There was nothing to tune |
