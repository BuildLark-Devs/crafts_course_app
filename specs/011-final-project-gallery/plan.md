# Implementation Plan: Final project and personal gallery

**Branch**: `011-final-project-gallery` | **Date**: 2026-12-31 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/011-final-project-gallery/spec.md`

## Summary

A course declares one final project — a brief, a picture of the finished piece, the decorations it
produces, four worked examples of intermediate stages, and a checklist naming the lessons it draws
on. The checklist **derives** from spec 007's `finished` and stores nothing. A learner may add up to
eight photographs of what they made; each is reduced before it is kept, lives in `localStorage`
beside the progress record under a ceiling that leaves that record room to be written, and never
leaves the device by any means this project's own code contains.

Everything a learner reads is pre-rendered. Everything a learner *does* is client-side work over
pre-rendered data, and no control to do any of it reaches the page as served.

## Technical Context

**Language/Version**: TypeScript 7 strict with `noUncheckedIndexedAccess`; Node 22.23.1 floor

**Primary Dependencies**: `next` 16.5.3, `react` 19.3.1, `react-dom` 19.3.1. **No new dependency.**
Reduction uses the browser's own decoding, canvas and encoding — facilities, not packages.

**Storage**: `localStorage`, key `crafts-course.gallery.v1`, outside spec 007's
`crafts-course.progress.` prefix. Three declared figures: 280,000 characters a photograph, 8
photographs, 2,240,000 characters in total, related by an equality (research D7).

**Testing**: Vitest + jsdom 31 (`vitest.config.ts`), built-output tests (`vitest.built.config.ts`),
`tsc` as a gate, and a hand walkthrough in a real browser for what jsdom cannot reach.

**Target Platform**: Fully pre-rendered static export. No server at runtime, so nowhere to send
anything and no request-time code.

**Project Type**: Static web application, layered `ui -> engine -> core <- content`.

**Performance Goals**: Both gates stay green and neither grows disproportionately. Measured on this
branch at `5fe3a03`: `npm run check` **21,323 ms**, exit 0, **872** tests, 198 modules and 728
dependencies cruised with no violations; `npm run check:built` **7,960 ms**, exit 0, **154** tests,
**131** HTML files in `out/`.

**Measured again at the end of the work**, with everything this spec adds in place:

| | Baseline at `5fe3a03` | Finished | Moved |
| --- | --- | --- | --- |
| `npm run check` | 21,323 ms | **18,747 ms** | **−2,576 ms**, and it does more |
| unit tests | 872 | **940** | +68 |
| modules cruised | 198 | **214** | +16 |
| dependencies cruised | 728 | **798** | +70 |
| `npm run check:built` | 7,960 ms | **7,119 ms** | **−841 ms** |
| built tests | 154 | **176** | +22 |
| HTML files in `out/` | 131 | **133** | +2 — one project page per locale |

Both gates exit 0 and **both got faster while doing more**, so the timings are machine noise rather
than a trend: nothing here should be read as this feature having made the build quicker. What
matters is that neither grew disproportionately, which was the goal. The two extra HTML files are
exactly `out/en/project.html` and `out/es/project.html`, which is why
`tests/built/built-pages.test.ts` passes unchanged — it walks `out/{locale}/lesson` and
`out/{locale}.html` and neither of those is one of them.

**Constraints**: A full gallery occupies 2,240,000 characters against Safari's documented ~5 MB,
leaving about 2.76 MB for a progress record that needs a few kilobytes. Base64 expands by a
**measured 1.3334**.

**Scale/Scope**: 1 unit, 6 lessons, 48 steps, 76 assets, 6 decorations, 29 validation rules across
9 files, 84 message keys, 14 exported components, 4 storage keys in use.

## Constitution Check

*GATE: passed before Phase 0 research; re-checked after Phase 1 design.*

| Principle | How this feature satisfies it |
| --- | --- |
| I — content, not code | A new craft needs no new code. The final project is declared data; the engine resolves it and knows nothing about fondant. |
| II — one spec, one branch, one PR | Branch `011-final-project-gallery`; no commit to `main`. |
| III — English codebase, bilingual interface | Every string through the i18n layer with a required half per locale. A learner's caption is **data, not content** — one language by definition — and FR-036 says so rather than leaving it to be argued. |
| IV — no credential in the repository | Nothing added. `imagery:generate` reads the credential through Node's own `--env-file` and it is never seen, printed, logged or committed. |
| V — generation is authoring | Five pictures authored before the build. The published application calls no generation API and a learner cannot trigger one; `scripts/check-no-generation.mjs` is unchanged and still passes. |
| VI — edibility is declared | `FinalProject.edible` is required with no default, and `R-PROJECT-EDIBLE-FROM-INEDIBLE` refuses a project claiming edible while producing an inedible decoration. The reverse is accepted. |
| VII — no manufactured urgency | No count, fraction, percentage, score, streak, rank, time or date anywhere. With nothing marked the checklist reads as what the project needs. With everything marked the course **issues nothing**. |

**Post-design re-check: passed.** One thing the design changed: FR-023 asks for a refusal of *an
anchor that downloads*, and a blanket refusal would have failed the build on spec 008's printable
template, which is an intended feature. The check pins that exception by name instead. That is a
narrowing of a requirement by a verified fact, recorded in the deviation table, not a loosening of a
principle.

## Project Structure

### Documentation (this feature)

```text
specs/011-final-project-gallery/
├── plan.md                        # This file
├── research.md                    # Phase 0 — D1 to D11
├── data-model.md                  # Phase 1 — the content model and the stored record
├── quickstart.md                  # Phase 1 — ten scenarios, four of which no gate can replace
├── contracts/
│   └── final-project.md           # Phase 1 — C1 to C7, twelve numbered refusals
├── checklists/
│   └── requirements.md            # 16/16
└── tasks.md                       # Phase 2 — /speckit-tasks, NOT created here
```

### Source code

```text
src/core/content/final-project.ts        NEW  FinalProject, ChecklistItem, WorkedExample
src/core/content/course.ts               +1   Course.finalProject, required
src/core/content/index.ts                +    re-exports
src/core/i18n/keys.ts                    +    the new message keys
src/core/validation/rules/edibility.ts   +    R-PROJECT-EDIBLE-FROM-INEDIBLE
src/core/validation/rules/assets.ts      +    loop site 4 — the project and worked-example pictures
src/core/validation/rules/structure.ts   +    loop site 4 — every new LocalisedText
src/core/validation/rules/references.ts  +    loop site — checklist lesson, produced decoration
                                              R-DECORATION-NOT-PRODUCED deliberately NOT grown
src/engine/final-project.ts              NEW  projectChecklist, projectProduces
src/content/course.ts                    +    the declared project; description placeholder replaced
src/content/messages/en.ts, es.ts        +    the new strings; progress.clear.warning re-worded
src/content/assets.ts                    REGEN  76 -> 81 assets
src/app/(localised)/[locale]/project/page.tsx   NEW  the address
src/app/final-project.ts                 NEW  resolves every string into plain values
src/ui/gallery-limits.ts                 NEW  the three figures and the caption cap
src/ui/gallery-store.ts                  NEW  the record, its own storage(), clearGallery
src/ui/ProjectChecklist.tsx              NEW  client; items at build, marks after mount
src/ui/PersonalGallery.tsx               NEW  client; controls ONLY after mount
src/ui/project.module.css                NEW
src/ui/index.ts                          +    14 -> 16 components
src/ui/lesson-progress.ts                +1   ONE line: clearGallery() in clearAllProgress
scripts/check-no-exfiltration.mjs        +    four refusals, one pinned exception
imagery/origins.json                     +    5 entries
imagery/ledger.jsonl                     +    what was paid
```

**Untouched, and each is a thing a task may be tempted to touch**: the i18n resolver and
`tests/unit/no-locale-fallback.test.ts`; the engine's blocks, outline and position modules; the
player's navigation; spec 007's record, its shape, its key and its tests; spec 010's
`checkpoint-answers.ts` and its tests; the validator's entry point; layer rules R1 to R8; the imagery
pipeline's spending controls; spec 008's printable sheets; `imagery/budgets.json`;
`docs/ROADMAP.md`; the npm `overrides` block from PR #11; and `src/ui/ClearProgress.tsx`, which
already takes its warning as a plain string prop so FR-022 needs **no change to that component** —
only to the string `src/app` resolves.

**Structure Decision**: the existing five layers, unchanged. `src/app` is the only importer of
`src/content`; `src/ui` imports `core` and `engine`; the new engine module imports `core` only.

## Phases

Each phase leaves both gates green and is one commit. **The money has exactly one stopping point,
at the end of phase 5.**

| # | What | Story | Gate at the end |
| --- | --- | --- | --- |
| 1 | The content model and the declared project, together | — | `check` |
| 2 | The validation rules and the three grown loops | — | `check` |
| 3 | The three figures and the stored record, with the one line in the reset | — | `check` |
| 4 | The engine, the address, the route, the links, the message keys, both components | US1–US4 | `check` + `check:built` |
|   | *(the 122-page formula must pass **unchanged**: the project page sits outside `lesson/`)* | | |
| 5 | **The four stages chosen, the cost quoted, and the turn ends** | — | `check` |
| 6 | The five pictures and the worked examples | US1 | `check` + `check:built` |
| 7 | Polish, the walkthrough, CLAUDE.md, the deviations | — | both |

**Phase 1 writes the model and the content in one commit, deliberately.** A phase that makes
`Course.finalProject` required while no course declares one does not compile; a phase that declares
a project before the type exists does not either. Spec 006 learned that a phase declaring what
nothing uses trips `W-UNUSED-DEFINITION`, and spec 007 that a check which cannot resolve anything yet
cannot join lint before the thing it checks exists. The two halves are one commit because the branch
has no green state between them.

**Phase 1 writes the project with placeholder pictures** — existing assets, reused — so the content
compiles before anything is generated. Phase 6 replaces them. Any other order spends money before
the model that consumes it is known to work.

**Phase 5 ends the turn.** It puts in front of the maintainer which stage each of the four worked
examples shows, and the cost of five pictures at **$0.05**, and stops. No task writes a prompt, no
task prepares a run, and phase 6 does not open until the maintainer has answered. FR-002b requires
the choice to be recorded **before any prompt exists**, in `stages.md`, following spec 006's and
spec 010's `faults.md`.

**If a generated picture is not good enough**, phase 6 says so and stops rather than shipping it.
The ledger keeps what was paid — `imagery:check` reports a ledger entry whose image is gone rather
than failing, which is FR-023 of spec 005 and is deliberate — and a replacement is a new quote and a
new yes.

**`imagery:generate` has no `--yes` flag and its confirmation reads stdin.** Spec 009 ran it six
times in a non-terminal where it read EOF, printed that it had declined, and **exited 0**, so six
runs looked successful while nothing was generated and nothing spent. The run is made as
`echo y | npm run imagery:generate -- …` with the maintainer's answer in chat as the authority for
that yes. If the cost comes out different from the quote, the implementer says so plainly rather
than continuing.

**The budget needs no edit.** `imagery/budgets.json` already declares 011 as 5 images and $0.05,
`docs/ROADMAP.md` carries the same row, and the total of 140 images and $1.40 already includes it.
Nothing moves. `scripts/check-imagery-budgets.mjs` matches three-digit rows only, so the total row is
invisible to it and is kept by hand — nothing here relies on the script to prove the total.

## What the gates will not catch

**Fourteen rows, and the table is closed.** The spec's own table carried nine; three more arrived
from the design, the first of them found by running a grep rather than by reasoning about it; and
**two more were found by building the thing**, which is the same way spec 009 found two of its nine.

Every row below was re-read against the finished code. The twelve that were there are unchanged and
still true; what the quickstart confirmed by hand is recorded in `quickstart.md` beside each
scenario, not claimed here.

| Claim | What the build establishes | What it does not | Who checks the rest |
| --- | --- | --- | --- |
| A photograph never leaves the device | No network primitive, no absolute URL, no form, no `FormData`, no object URL, no drop target, and no downloading anchor outside spec 008's template | Nothing about the framework, the browser, an extension or the host. An argument from absence over `src/` | Nobody, and it is stated rather than implied |
| A reduced photograph is a picture of what the learner chose | That a file over the limit is routed to the reducer and a result over it is refused | **That anything was drawn.** jsdom does no canvas rendering, so no gate ever reduces a real photograph | The maintainer, quickstart §3, comparing the result with the original |
| The three figures keep the record writable | That a full gallery leaves the record readable, writable and unchanged, and that the three constants satisfy an equality | **Whether the figures hold on a browser nobody here measured.** Chromium was probed at 49 MiB; Safari's ~5 MB is documented, Firefox's is neither | The maintainer, quickstart §5, in each browser they care about |
| What reducing costs | That the feature reads no embedded metadata | That re-encoding discards an orientation flag, a location, a capture time and some quality. The original is never stored, so nothing can compare | Nobody. Stated in FR-026 and shown, not measured |
| A `download` anchor is only ever spec 008's | That `download` appears in `src/ui/TemplateSheet.tsx` and nowhere else, by file and by count | Whether a future anchor in that same file is the template's. The exception is pinned to a file, not to an intention | The maintainer, reviewing any change to that file |
| Three copies of `storage()` agree | That all three answer `undefined` where `localStorage` throws on the property itself | **That a future fix to one reaches the other two.** Spec 010's parity test said this of two copies; it is now three | Nobody, until spec 012 extracts them. Named in the deviations |
| A photograph is of what the learner made | Nothing whatsoever | Everything. Their gallery, their business | Nobody |
| A caption is appropriate or accurate | That it is shown as literal characters and interpreted nowhere | Whether it says anything true, or is in either of the course's languages | Nobody, by design |
| Every photograph carries a description | That the course supplies one in both languages for every photograph, and that no caption is used as one | Whether the course's words describe **that** photograph. They are the same words for every picture | Nobody, and nobody can |
| A photograph survives a reload | That it is written and read back, in a test environment | **Whether a real browser keeps it.** Storage is evicted under pressure; private browsing discards it | The maintainer, by hand, per browser |
| The checklist is not a judgement | That no string contains a digit and no count, fraction or percentage is rendered | Whether the **wording** reads as a verdict. *"Still to do"* has no digit in it | The maintainer, reading every new string in both languages — spec 010's row, for the same reason |
| The five pictures show what they claim | That five exist, are declared, have alternative text in both languages, and resolve to files | What is in any of them. A picture of the wrong stage passes every check | The maintainer, each beside the stage it names — spec 009's and spec 010's row, a fourth time |
| No control a learner cannot use reaches the built page | That **the gallery's own region** carries no `<input` and no `<button`, in both locales, scoped by CSS-module class suffix | **Nothing about the rest of the project page.** The scope is deliberate — a page-wide assertion would be hostage to whatever the layout adds next — but a control added outside that region is not covered by it | The maintainer, reviewing anything added to the project page. Found by writing the assertion and asking what it did not reach |
| The gallery notices that storage is unavailable | That `canStoreGallery()` and `galleryUnreadable()` answer correctly when asked | **That they are asked again.** Both are read once at mount, because every page here is a whole load; storage revoked mid-session is not noticed until the next load | Nobody. Acceptable because a learner's next action reloads, and stated rather than discovered |

## Complexity Tracking

> Four deviations. None is a constitution violation; each is a place where this plan is stricter
> than, or narrower than, what the specification literally says.

| Deviation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| `examples` is **required**, where FR-002a says a project **MAY** declare worked examples | An optional list is a list a check can walk without finding anything — the failure `engine-craft-free` repeated vacuously for three specs, and the reason specs 009 and 010 both chose required | Optional would need a row in `specs/002-content-model/data-model.md` and would let the asset and text loops pass by examining nothing. Making it required keeps **no field this feature adds optional**, so that registry needs no row at all |
| `download` is pinned to one file rather than refused, where FR-023 asks for *an anchor that downloads* to be caught | Spec 008 ships one at `src/ui/TemplateSheet.tsx:164` so a learner can keep a printable template. A blanket refusal fails the build on an intended feature on its first run | Refusing it outright would have to be reverted immediately. Narrowing the pattern to blob and data URLs would not catch an anchor pointed at a stored data URL, which is exactly the risk |
| A **third** copy of `storage()` rather than extracting the shared four lines | `clearAllProgress` must import this feature's clearer and importing back would be a cycle the dependency gate refuses — the direction spec 010 recorded, forced again | Extracting would edit `src/ui/checkpoint-answers.ts`, which this spec's Out of Scope puts beyond reach, and rewrite a parity test. It is spec 012's work and is named as such rather than smuggled in here |
| `R-DUPLICATE-EXAMPLE`, which no requirement asks for | Two worked examples sharing an identifier collide as list keys and as fragment targets, and `R-DUPLICATE-OPTION`/`R-DUPLICATE-QUESTION` are spec 010's precedent | Leaving it out means the collision is found by a learner rather than by the build. Named here so the maintainer can strike it rather than find it |


### Found during implementation, not planned

> Six more. Each is a place where the repository contradicted the plan and the plan was corrected,
> rather than the repository being bent to it.

| Deviation | Why Needed | What the plan had said |
|-----------|------------|------------------------|
| `progress.cannotBeUndoneWithGallery` is a **new key**, and `progress.cannotBeUndone` is untouched | That key is passed by **both** clear controls — the lesson-scoped one on every lesson page and the everything-scoped one on the course page. Re-wording it would have made the lesson control claim it removes photographs, which it does not | T060 said to re-word `progress.clear.warning` in both catalogues. The key does not exist under that name, and the one that does is shared |
| **22** message keys, taking the catalogue to **106**, not 20 to 104 | The extra is the warning key above, plus `project.link` for the course page's link, which the count had not allowed for | The tasks said twenty keys and 84 → 104 |
| The three figures are **not** exported from `src/ui/index.ts` | `tests/unit/player-surface.test.ts` lists every export whose name begins with a capital, so a SCREAMING_SNAKE constant entered the component list as though it rendered something. Whoever needs them imports `./gallery-limits` directly | T038 said to export them from the barrel. Doing so failed a check that must fail exactly once, and for the components |
| `ProjectProduced` is declared in `src/app/final-project.ts`, not `src/ui` | The page renders those pictures itself; no component takes them. A type in the UI barrel that no component uses would be vocabulary with nothing to say | Implied by the plan's structure section, which put every view type in `src/ui` |
| The fixture's project is `edible: false` and carries **two** checklist items | `R-PROJECT-EDIBLE-FROM-INEDIBLE` made spec 002's *accepts a decoration marked inedible however it is made* fail — a **true positive** about a bundle that case had made inconsistent in a second way it never meant to. And one checklist item made T054's demonstration degenerate | Phase 1 declared one item and `edible: true`. The fix was the fixture, not either test |
| The engine test's order assertion states **relative** order, not completeness | Written as *returned ids equal declared ids* it silently subsumed the count guard, so dropping an entry failed both and the guard could never be shown to be the thing that catches it | T053 said only "assert the order". The obvious phrasing destroys T054 |
