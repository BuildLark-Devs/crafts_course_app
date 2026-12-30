# Implementation Plan: Design library by occasion

**Branch**: `009-design-library` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)
**Input**: Forty-four requirements, thirteen success criteria, five user stories, five clarifications.

## Summary

A learner browses the designs the course teaches, narrows them by occasion, craft and difficulty, and
goes from any of them to the lesson that teaches it and to its printable sheet. Six decorations gain a
picture; a new validation rule makes a design nothing teaches impossible to ship; the engine gains one
function that turns a course and a catalogue into ordered entries; and the roadmap's budget is
corrected from forty-five images to six, with the difference moved to a new entry of its own.

## Technical Context

**Language**: TypeScript 7.1.2, strict, `noUncheckedIndexedAccess`
**Runtime**: Node 22.23.1; Next.js 16.5.3 with `output: 'export'`
**Testing**: Vitest 5.1.2 with jsdom 31; a second built-output configuration
**New dependencies**: none, and none is needed
**Images**: six, one per design, $0.06. See research D10 for the budget correction
**Baselines on this branch**: `check` 17,590 ms, `check:built` 6,952 ms; 690 unit tests, 99 built

**Resolved before planning, in [research.md](./research.md)**: the picture's type (D1), the engine's
signature (D2), the new rule and its file (D3), which half of FR-014 the real content can exercise
(D4), the addresses (D5), how refinement survives having no scripts (D6), the template lookup's
direction (D7), where progress is derived (D8), the message keys and the one that is reused (D9), and
the budget arithmetic (D10). No `NEEDS CLARIFICATION` remains.

## Constitution Check

| Principle | How this feature satisfies it |
| --- | --- |
| I — Content-Engine Separation | The engine learns nothing about fondant. `designEntries` takes a course and a catalogue and returns ordered entries; occasions and crafts stay open identifiers declared in content |
| II — English Codebase, Bilingual Interface | Twelve new keys in both catalogues, one reused. Every string resolved through the i18n layer; the empty-result sentence is one translatable unit with parameters |
| III — Spec-Driven Delivery, One PR per Spec | One branch, one pull request, nine phases, each leaving both gates green |
| IV — Tested Before Merge | Both gates on every phase. Every negative check broken on purpose and restored, with what it printed recorded |
| V — Secrets Never Enter the Repository | No credential is read or written. Generation runs from the authoring tool, which reads the key through Node's own `--env-file` |
| VI — Honest and Safe Instruction | **FR-009 was in breach and clarification caught it**: it listed the craft where the principle requires the material. Every entry now states its materials and its edibility, and an inedible design carries the choking warning spec 006 already wrote, derived and never re-worded. No count is framed as scarcity or promise |

**Gate: passed.** No violation, nothing to justify in Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/009-design-library/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── prompts.md              # written before anything is generated
├── contracts/
│   └── design-library.md
├── quickstart.md
├── tasks.md                # /speckit-tasks
└── checklists/requirements.md
```

### Source Code

```text
src/core/content/decoration.ts        # gains image: StepImage
src/core/validation/rules/references.ts  # gains R-DECORATION-NOT-PRODUCED
src/engine/designs.ts                 # new: DesignEntry, designEntries
src/engine/index.ts                   # exports both
src/ui/DesignLibrary.tsx              # new, client; sixteen names become seventeen
src/ui/designs.module.css             # new
src/ui/TemplateSheet.tsx              # gains an id on its root, for the fragment
src/app/(localised)/[locale]/designs/page.tsx                    # new
src/app/(localised)/[locale]/designs/occasion/[occasionId]/page.tsx  # new
src/app/(localised)/[locale]/page.tsx # gains the link into the library
src/app/designs.ts                    # new: resolves strings, addresses, made set
src/content/catalogue/decorations.ts  # six pictures declared
src/content/assets.ts                 # regenerated
src/content/messages/{en,es}.ts       # twelve keys
imagery/{origins.json,ledger.jsonl,budgets.json}
docs/ROADMAP.md
```

## Phases

Each leaves both gates green. The order obeys two lessons: spec 006's, that a phase declaring what
nothing uses trips `W-UNUSED-DEFINITION`; and spec 007's, that a check which cannot resolve anything
yet cannot join lint before the thing it checks exists.

**Phase 1 — The rule that makes the promise real.** `R-DECORATION-NOT-PRODUCED` in `references.ts`,
with its fixture tests. Needs no picture and no interface. Lands first because every later phase rests
on the guarantee that a listed design can be made. No story.

**Phase 2 — The engine.** `src/engine/designs.ts`: `DesignEntry`, `designEntries`, the single walk
that yields course order and the producing-lesson index, the `compareDifficulty` reduction, the
template scan. Tested against the fixture only. Nothing imports it yet, which is safe because an
unused *function* is not an unused *definition* — `W-UNUSED-DEFINITION` reads the catalogue, not the
code. No story.

**Phase 3 — The budget, and the stop.** The three edits of research D10 in one commit, the new
roadmap entry, and `specs/009-design-library/prompts.md` with six prompts. **This phase ends by
putting the six prompts and the $0.06 in front of the maintainer and stopping.** Nothing is generated
until they say yes. No story.

**Phase 4 — The pictures and the field.** On an explicit yes: generate six, declare them in
`origins.json` as generated, regenerate `src/content/assets.ts`, then add `image` to `Decoration` as
required and give all six decorations theirs. **The field and the content land together** — a required
field added before the pictures exist would be a red type gate with nothing to fix it, and an optional
field would let the library's checks pass by examining nothing, which is the mistake specs 005 and 008
both recorded. No story.

**Phase 5 — The library and the occasions.** `designEntries` wired through `src/app/designs.ts`, the
two routes, `DesignLibrary` rendering the grid with picture, name, craft, materials, edibility,
difficulty and the choking warning, the link from the home page, and the surface test's list going
from sixteen to seventeen. **US1 and US2.**

**Phase 6 — The refinement.** The controls, rendered after mount; the offered values computed in
src/app; the empty result and its way out. **US3.**

**Phase 7 — The links.** The lesson link, the sheet link, the identifier on `TemplateSheet`'s root,
and the rule that the control exists exactly where a sheet does. **US4.**

**Phase 8 — What a learner has made.** The derivation in src/app over spec 007's reader, the mark in
the grid, and the tests that nothing is written. **US5.**

**Phase 9 — Polish.** The honest table's manual rows, `CLAUDE.md`, the deviations, the gates against
the baselines, and the optional-field registry in `specs/002-content-model/data-model.md` if the
picture turns out to need a row there.

**If a generated picture is not good enough**, phase 4 regenerates it in place and the seventh image
is a seventh charge against a budget declared for six. Raising that figure is a visible edit to two
files and the maintainer's decision, never something the phase absorbs quietly.

## What the gates will not catch

The honest table FR-031 and FR-032 require. Each row says who checks the remainder and how.

| Claim | What the build establishes | What it cannot | Who checks it |
| --- | --- | --- | --- |
| A picture shows the design it is labelled with | The asset exists, is declared with a stated origin, and has alternative text in both locales | That the image is of *that* decoration. A picture of the wrong one passes every check | The maintainer, by eye, against the quickstart's list |
| A picture is framed as FR-002a requires | That the six share one aspect ratio — necessary, nowhere near sufficient | That the piece is alone, on a plain background, with no cake and no hand | The maintainer, by eye |
| A design's difficulty is a fair description | That it equals the easiest producing lesson's declared difficulty | That the declaration was right in the first place | The maintainer |
| The Spanish carries the same force as the English | That both halves exist and neither is blank | That they say the same thing with the same care | The maintainer, reading both |
| A sentence is not assembled from two translated strings | Only one spelling of it. `check-no-hardcoded-text.mjs` reports `{t(a)}{' '}{t(b)}` — two translated calls separated by a literal — and says nothing about `{t(a)} {t(b)}`, the same mistake with the literal removed. T068 put the empty-result sentence in the page in that second spelling and `npm run check` exited 0, printing `No hardcoded user-facing text.` with 751 unit tests green. Specs 003, 007 and 008 each recorded the same pass | That a sentence was assembled at all, once the pieces reach the element as variables. `src/ui` holds no `.t(` call to match: every string arrives as a prop, so the whole component is outside what this check can see. Nor does any gate notice that JSX drops the newline between two expressions, so the two fragments render with no space between them | The maintainer's eye; no task here claims otherwise |
| FR-014 over occasions and crafts | Only against a fixture. Today every declared occasion and craft is referenced, so a test over the real catalogue would examine nothing | That the real content ever exercises it | A fixture test, and this row |
| The roadmap's Total row | Nothing. The budget script matches three-digit rows only, so a stale total is invisible to it | Whether 140 and $1.40 still add up | Corrected by hand in phase 3; arithmetic in research D10 |
| An occasion nothing references | Nothing. `W-UNUSED-DEFINITION` covers materials, tools and templates, not occasions | That the catalogue holds no orphan occasion | FR-014 keeps it out of the interface; the catalogue half is recorded for a later specification |

## Complexity Tracking

One thing is worth naming rather than leaving for review to find.

| Decision | Why it is more than the minimum | Why the minimum was rejected |
| --- | --- | --- |
| `DesignLibrary` holds the grid, the controls, the empty state and the warning | It does more than any single component in `src/ui` does today | Splitting the controls out would put FR-014's rule and FR-015's empty state in two places — the markup and the stylesheet — and one would eventually disagree. Lifting state into src/app is impossible: it is a server component (research D6) |
| The address keeps an `occasion` segment that spec 004 would have removed | One extra segment per occasion address | Spec 004 removed a segment naming a thing that can change. This one names the identifier's *kind*, which cannot, and without it a future page per design would collide with an occasion in the same slot — unfixable without breaking the addresses this feature creates (research D5) |
