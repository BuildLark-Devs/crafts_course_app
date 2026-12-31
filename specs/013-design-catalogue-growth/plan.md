# Implementation Plan: Design catalogue growth

**Branch**: `013-design-catalogue-growth` | **Date**: 2026-12-31 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/013-design-catalogue-growth/spec.md`

## Summary

Thirty-nine new decorations in thirteen new lessons, three pieces to a lesson, taking the design
library from six designs to forty-five across six occasions, both crafts and all three difficulties.
**182 pictures ship for $1.82**; about **215 generations for $2.15** once this project's recorded
eighteen per cent discard rate is allowed for.

This is a content specification. It adds no field to the model, no rule to the validator, no
component to the interface and no dependency to the toolchain. What it adds is thirteen lessons of
craft instruction in two languages, thirty-nine catalogue entries, four occasions, two materials,
three tools, one printable sheet and 182 photographs — and one unit structure, because the course
has exactly one unit today and its title cannot honestly hold a lesson on holly.

Two things shape every decision below:

1. **A picture must exist before the content that names it can be committed.** `R-UNKNOWN-ASSET`
   fails the build when content names an asset the manifest does not declare, and the manifest is
   generated from the disk and the ledger. So the maintainer's yes to $2.15 comes **before** the
   content lands, not after, and the phases are arranged around that rather than around the
   narrative order of the feature.
2. **Almost nothing here is machine-checkable.** A gate can count designs, resolve references,
   refuse an edible thing made of inedible material and place a precaution before an instruction. No
   gate can see whether thirteen lessons teach good craft, whether 182 pictures show what their text
   claims, or whether the Spanish reads as Spanish. The honest table below is the longest this
   project has written, and three new unit tests exist precisely to move three claims out of it.

## Technical Context

**Language/Version**: TypeScript 7 (strict, `noUncheckedIndexedAccess`), Node 22.23.1

**Primary Dependencies**: unchanged — Next.js 16.5.3 with `output: 'export'`, Biome 2.6.12, Vitest
with jsdom 31, dependency-cruiser. **No dependency is added.**

**Storage**: none new. The learner's four `localStorage` keys are untouched.

**Testing**: Vitest unit and built suites. Three new unit tests; no existing test's assertions
change.

**Target Platform**: statically exported site, pre-rendered at build time.

**Project Type**: content growth inside an existing layered application.

**Performance Goals**: every step page stays inside spec 012's 780 KB limit; the application's own
code budget of 650 KB is untouched, because content does not enter it.

**Constraints**: 182 pictures, $1.82 shipped and about $2.15 spent; no new craft; no change to the
content model, the i18n layer, the imagery pipeline's spending controls, or the records of specs
007, 010 and 011.

**Scale/Scope**: 6 → 19 lessons, 48 → 152 steps, 6 → 45 decorations, 2 → 6 occasions, 7 → 9
materials, 10 → 13 tools, 4 → 5 templates, 18 → 57 checkpoint questions, 77 → 259 photographs,
133 → 401 published pages, 1 → 6 units.

## Constitution Check

*GATE: passed before Phase 0 research; re-checked after Phase 1 design.*

| Principle | How this feature satisfies it |
| --- | --- |
| I · Content-engine separation | Nothing is added to `core`, `engine` or `ui`. Four occasions, two materials and three tools are declared in `src/content` and the unions derive from them, exactly as spec 002 designed. **A new craft would need no engine edit either**, which is why principle I is satisfied by growth that touches no layer but content. |
| II · English codebase, bilingual interface | Every text field carries both halves. The Spanish is authored as Spanish, not translated from the English — that was spec 006's decision and it holds for thirteen lessons as it did for six. No sentence is assembled from two translated strings. |
| III · One spec, one branch, one pull request | One branch, one pull request, reviewed before spec 014. |
| IV · Tested before merge | Both gates green at every commit; three new unit tests; nine existing tests pass with an empty diff. |
| V · Secrets never in the repository | The credential is read from the environment by the authoring tool, never printed and never committed. |
| VI · Honest and safe instruction | Every one of the thirty-nine decorations states its materials and its edibility, and three of them are **inedible fondant** because they are wired — the wire is the inedible material and `R-EDIBLE-FROM-INEDIBLE` enforces the consequence. Every step that uses a blade, heat or wire carries its precaution in both languages, before the instruction. No urgency, no scarcity, no claim this specification cannot support. |
| Pre-rendered, no server-side execution | Every new page is pre-rendered. No request-time code is added. |
| Image budgets | Declared before implementation: **182 shipped, $1.82; about 215 generated, $2.15**, allowing for discards at this project's recorded rate. Quoted again at the money stop and spent only on an explicit yes. |
| Design library | The library is unchanged in behaviour and grows in content, which is the point. |
| Accessibility and performance | Every new picture carries alternative text in both languages, explicit dimensions and the same format and quality. Spec 012's deferral rules apply unchanged. |

**No violation. One deviation from the spec's own Out of Scope, recorded below.**

## Project Structure

### Documentation (this feature)

```text
specs/013-design-catalogue-growth/
├── spec.md
├── plan.md              # This file
├── research.md          # D1 to D12
├── data-model.md        # The thirty-nine pieces, the thirteen lessons, the vocabulary
├── prompts.md           # The 182 prompts, written before any generation
├── quickstart.md        # What only a person can check
├── contracts/
│   └── content-growth.md  # C1 to C7, with the numbered refusals
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks output
```

### Source code

```text
src/content/
├── catalogue/
│   ├── items.ts            # +4 occasions, +2 materials, +3 tools
│   ├── decorations.ts      # +39 decorations
│   └── templates.ts        # +1 template
├── course.ts               # +5 units, each naming its lessons
├── course/
│   ├── <existing six>.ts   # UNTOUCHED
│   └── <thirteen new>.ts   # one file per new lesson
└── assets.ts               # GENERATED: 81 → 263 entries

public/assets/photograph/   # +182 WebP
public/assets/line-art/     # +1 SVG

imagery/
├── budgets.json            # 013: 39 → 182
├── ledger.jsonl            # +~215 entries
└── origins.json            # +183 declarations

tests/unit/
└── catalogue-coverage.test.ts   # NEW: the three floors

docs/ROADMAP.md             # the 013 row and the total
CLAUDE.md                   # a new section, and the 6.63 MB restated
```

**No file under `src/core`, `src/engine`, `src/ui`, `src/app`, `scripts/` or `tools/` is edited.**
That is the strongest single statement this plan makes, and task T0xx checks it with a diff rather
than asserting it.

## The thirteen lessons and the thirty-nine pieces

The full table — every identifier, both names, craft, materials, occasions, edibility, the lesson
that teaches it and the step that makes it — is in [data-model.md](./data-model.md). The shape:

| Unit | Lessons | Craft | Difficulty | Pieces |
| --- | --- | --- | --- | ---: |
| 1 · The two pastes *(existing)* | 6 | both | beginner | 6 |
| 2 · Flowers and leaves | 3 | fondant | beginner → intermediate | 9 |
| 3 · Letters, bows and small signs | 3 | fondant | beginner → intermediate | 9 |
| 4 · Keepsakes in cold porcelain | 3 | cold porcelain | beginner → intermediate | 9 |
| 5 · Pieces for Christmas | 2 | cold porcelain | beginner → intermediate | 6 |
| 6 · Wire and relief | 2 | one each | **advanced** | 6 |

Every lesson has **eight steps**, matching the six that exist, which is what makes eleven pictures
per lesson the figure the budget rests on: one cover, eight step photographs, two comparison
pictures.

### The three floors, and the arithmetic that meets them

| Floor | Requirement | After |
| --- | --- | --- |
| Five designs per occasion | FR-011 | birthday 12, wedding 18, christening 16, Christmas 11, baby shower 12, graduation 13 |
| One design per difficulty | FR-013a | beginner 19, intermediate 20, **advanced 6** |
| Ten designs per craft | FR-013b | fondant 26, cold porcelain 19 |

A decoration declares exactly one craft, so the craft figures are a split of the forty-five. It may
declare several occasions, which is what makes six occasions affordable — and FR-012a forbids giving
one an occasion it does not suit in order to reach a floor, which is a rule for a person and not for
a gate.

**These three floors are checked by a new test and by nothing else that exists.**
`tests/unit/catalogue-coverage.test.ts` reads the real content and fails naming the occasion, the
difficulty or the craft that is short. The alternative was three new validation rules, and the spec
forbids a rule the content does not need: a floor of five is a judgement about this catalogue, not a
property of the model, and encoding a judgement as a build error would make it the next
specification's problem to argue with.

## Phase order

The order is forced by `R-UNKNOWN-ASSET`, not chosen for narrative.

| Phase | What | Pictures | Gates |
| ---: | --- | ---: | --- |
| 1 | Vocabulary: **the four occasions only** — see deviation 5 | 0 | green |
| 2 | The content design frozen: `data-model.md` and all 182 prompts in `prompts.md` | 0 | green; no code changes |
| 3 | **THE MONEY STOP** — 182 pictures, $1.82 shipped, ~215 generations, ~$2.15, quoted and waiting for an explicit yes | 0 | — |
| 4 | Unit 2, Flowers and leaves: generate 42 pictures, then the three lessons and nine decorations | 42 | green at the commit |
| 5 | Unit 3, Letters, bows and small signs, plus the one printable sheet | 42 | green |
| 6 | Unit 4, Keepsakes in cold porcelain | 42 | green |
| 7 | Unit 5, Pieces for Christmas | 28 | green |
| 8 | Unit 6, Wire and relief | 28 | green |
| 9 | The coverage test, the re-measurement, the budget reconciliation, the records | 0 | green |
| 10 | By hand: the quickstart | 0 | — |

Phases 4 to 8 each generate that unit's pictures first, write the content second and commit once,
so **every commit on this branch has a green build**. A unit of three lessons costs 3 × 11 + 9 = 42
and a unit of two costs 2 × 11 + 6 = 28, so 42 + 42 + 42 + 28 + 28 = **182**. The per-unit arithmetic
is restated in data-model.md and checked there against the per-lesson figure.

Nothing is generated before phase 3 returns a yes. `imagery:generate` quotes the cost and spends
only on an explicit confirmation, and that control is not touched here.

## Deviations

| # | What the spec or a prior decision says | What this plan does | Why |
| ---: | --- | --- | --- |
| 1 | Spec 013's Out of Scope: "any new unit" | **Five new units** | That line was written before the count was known, when three decorations still looked possible. The course has exactly one unit, `the-two-pastes`, "The two pastes" / "Las dos pastas", and thirteen lessons on roses, mortarboards, booties and holly cannot sit under that title without the course page telling a learner something false. The alternative — one enormous unit of nineteen lessons — would make the course page a list with no structure at all. Recorded here rather than by editing the spec, per the project's convention. |
| 2 | The spec's FR-013c leaves templates to need | **One new printable sheet**, for the cut letters | A letter cut freehand is a letter that looks freehand; this is the clearest genuine case in the thirteen. The mortarboard, which is a square a learner measures, and everything else are left without one, because a sheet invented to round a number is a drawing a learner has no use for. This makes `tests/unit/template-files.test.ts` gain a case rather than pass untouched, and that is stated in the must-not-change table below instead of hidden. |
| 3 | Spec 012's `plan.md`, `CLAUDE.md` and `public/sw.js` say the course is finite at 6.63 MB | The figure is **re-measured and rewritten in all three places** | FR-018. A justification that rests on a measured figure does not survive the figure changing. The decision it supports — unbounded, no ceiling, no eviction — is unchanged, and FR-018a records that both alternatives were refused and why. |
| 4 | Spec 009 budgeted six pictures for the library and a seventh was later judged possibly needed (T089, `docs/PENDING-REVIEW.md`) | **Absorbed here**, as one of the 182 if the maintainer wants it, and struck from the register either way | FR-025. Carrying a single unresolved picture across two more specifications costs more attention than settling it. |
| 5 | This plan's own phase 1, and research D4, said all nine new declarations could land before the lessons that use them, because warnings never stop a build | **Only the four occasions land in phase 1.** Each material and tool lands in the phase whose lessons use it: `foam-pad` and `leaf-cutter` in phase 4, `scissors` in phase 5, `floral-wire` and `acrylic-paint` in phase 8 | **Found by running the gate, not by reasoning.** `tests/integration/real-content.test.ts` asserts the real content has no errors **and no warnings**, and it failed with five. A warning stops nothing at build time and stops everything at gate time, and the gate is what nobody can skip. Research D4a records what it printed. It also proves the asymmetry this specification already relied on: four unreferenced occasions produce **zero** warnings, two materials and three tools produce **five** |

## What the gates will not catch

Longer than spec 012's twenty-two rows, because this feature is content and content is where
automated checking is weakest. Each row is a claim this specification makes and a statement of what
establishes it.

| # | What is claimed | What a gate establishes | What a person must do |
| ---: | --- | --- | --- |
| 1 | Thirteen lessons teach good craft | Every field is present, the steps are ordered and contiguous, precautions precede instructions | Read the 104 new steps. Nothing else can tell correct instruction from plausible instruction |
| 2 | Each lesson's steps teach each of its three pieces | That the lesson names three produced decorations and the catalogue declares them | Read the steps and find where each piece is made. FR-004 and FR-005 are prose and a reader, by design |
| 3 | 182 pictures show what their text claims | The asset exists, is declared, ships, is in the format and size band, and has alternative text in both languages | Look at all 182 |
| 4 | The Spanish reads as Spanish | Both halves exist and neither is blank | Read 182 alternative texts, 13 titles, 13 objectives, 104 instructions, 39 names and 57 questions |
| 5 | The advanced lesson earns the word | That its `difficulty` is `advanced` | Judge whether wiring a spray is harder than assembling a figure |
| 18 | Whether an option RE-WORDS a precaution instead of reproducing it | That no option contains the precaution's own words, per locale | Read the two questions that name a hazardous step. FR-022's check sees a **copy**, and nothing here can see a paraphrase |
| 19 | Whether 34.0 MB on a learner's phone is worse than a ceiling would be | Nothing. No gate in this project runs the service worker | Fill a real phone with aeroplane mode on, per the quickstart. If the answer is yes, FR-018a was **wrong** and is reversed rather than defended |
| 6 | Five designs read as a choice for an occasion | The count, by the new coverage test | Open each occasion page and see whether it looks like a set |
| 7 | Thirty-nine pieces are distinct designs rather than a longer list | Nothing. Identifier uniqueness is not distinctness | Look at the library as a whole |
| 8 | A picture of the wrong stage | Nothing — the build sees a file, an origin and two alt texts | Spec 011 recorded exactly this for its four worked examples |
| 9 | The 182 pictures are consistent with the 77 that exist | The format, the quality band and the size range | Judge lighting, distance and surface across 259 photographs |
| 10 | Keeping the stored copy unbounded is still right at the new size | Nothing. **No gate in this project runs the service worker**: no Cache Storage and no network in the test environment | Fill a phone and see |
| 11 | The new materials' edibility is correctly declared | That nothing edible is made of something inedible | Know that floral wire and acrylic paint are not food |
| 12 | Two new tools and two new materials are actually used | `W-UNUSED-DEFINITION`, for materials, tools and templates | — *(this row is covered, and is listed because occasions are **not**: see row 13)* |
| 13 | Six occasions are each referenced | Nothing in the validator. `W-UNUSED-DEFINITION`'s three loops walk materials, tools and templates; an unreferenced occasion is invisible to it and simply gets no page | The new coverage test closes this one — the only row in this table that a new test moves out of the "nothing" column |
| 14 | The unit titles describe what is in them | Nothing | Read six unit titles against nineteen lessons |
| 15 | The one printable sheet is useful at true scale | Spec 008's three-way declaration check, the measuring square, the size limits | Print it and cut a letter |
| 16 | A learner can finish a new lesson on a phone | Nothing new. Spec 012's gates cover the focus ring, the skip link, headings and the budgets | The quickstart, at 375 px |
| 17 | 401 pages still build and both gates still run in a time somebody will tolerate | The measured durations | Decide whether the built check is still worth running |

Rows 1 to 4 are the whole of this specification's risk, and all four are read by a person or not at
all. That is not a weakness of the gates; it is what a content specification is.

## Which existing tests must pass untouched

Each with an empty `git diff --stat`, and a reason this specification cannot legitimately need to
change it.

| Test | Why it cannot change |
| --- | --- |
| `tests/unit/optional-fields-documented.test.ts` | No field is added to `src/core/content`. **The sixth consecutive specification for which that is true** |
| `tests/built/built-pages.test.ts` | `2 × (1 + 2 × lessons + steps)` is derived from the content, so growth moves the number from 122 to 382 and leaves the assertion alone. An edit here would mean an address moved |
| `tests/unit/progress-store.test.ts` | Spec 007's record is out of scope |
| `tests/unit/checkpoint-answers.test.ts` | Spec 010's record is out of scope. Thirty-nine new questions are new identifiers in an existing shape |
| `tests/unit/gallery-store.test.ts` | Spec 011's gallery is out of scope |
| `tests/built/precaution-order.test.ts` | Nothing reorders a block. New hazardous steps are new instances of a guarantee already checked at four points |
| `tests/built/accessibility.test.ts` | Headings, the skip link, the focus indicator and the lazy-loading rules are unchanged. It walks every page, so it will examine 401 instead of 133 and must stay green |
| `tests/built/offline.test.ts` | The worker is unchanged. Only its **comment** changes, and the test reads the fetch ordering and the key list, not the prose |
| `tests/unit/design-entries.test.ts` | Its guard — entries equal decorations — must hold at 45 as it held at 6. **If it fails, `R-DECORATION-NOT-PRODUCED` stopped firing** |
| `tests/unit/design-occasions.test.ts` | It uses a fixture, because spec 009 found that every declared occasion was referenced and a test against the real content would have examined nothing. That is still true after this specification, so the fixture stays |
| `tests/unit/player-surface.test.ts` | No component is added. Its list of twenty stays twenty |
| `tests/integration/real-content.test.ts` | **The twelfth, added by deviation 5.** It asserts the real content has no errors *and no warnings*, so every material and tool must be referenced by a lesson in the same commit that declares it. It is the gate that caught the original phase 1 |

**One exception, declared**: `tests/unit/template-files.test.ts` gains a case for the new letter
sheet. It is the only test among these **twelve** whose diff is not empty, and deviation 2 says why.

### Found while implementing

| # | The plan said | What landed | Why |
| --- | --- | --- | --- |
| 6 | The one printable sheet is an **outline** for `fondant-initial` | A **size guide** | An outline carries ONE letter and a learner's initial is their own, so the A would be help for one learner in twenty-six. What every letter and number needs is the height to cut to and the stroke width that still holds together, and those are held against a piece rather than cut around — which is exactly the distinction `kind` exists to carry, and the reason the verb comes from `kind` and not from a field of the template |
| 7 | Deviation 2: `tests/unit/template-files.test.ts` gains a case for the new sheet | **It needed no edit at all** | It is `describe.each(TEMPLATES)`. The fifth sheet joined it with no change, so the one declared exception to the must-not-change list turned out not to be one: **all thirteen protected checks are byte-identical to `main`** |
| 8 | The stored course grows from 6.63 MB to **about 16 MB** | **34.0 MB, measured** | The estimate counted the added photographs and forgot that the markup grows with the PAGES. 16.6 MB of pictures against 13.7 MB of HTML and route payloads across 401 pages. The decision — unbounded, no ceiling, no eviction — is unchanged and restated against the measurement; spec 012's own figure is left where it was measured, with a pointer, because falsifying a record is not a correction |
| 9 | 39 decorations serving 82 design-occasion pairs, wedding at 18 | 39 decorations serving **83** pairs, wedding at **19** | Arithmetic, found by counting the authored content rather than the table. Every floor still clears by a wide margin |

| 10 | Refusal 14: removing `R-DECORATION-NOT-PRODUCED` from the rule list makes `design-entries`' guard fail | **It does not, and that framing was backwards.** With the rule disabled and the content still consistent, all eleven of its assertions pass: `designEntries` derives one entry per PRODUCED decoration, every decoration is produced, so the count still matches. The guard is a **net under the rule**, not a detector of its absence. Disabling the rule *and* adding an unproduced decoration fails **three** checks — `design-entries`, the new `catalogue-coverage` and `design-library` — and `design-entries`' own message is the one that reads *a short list means a rule stopped firing*. Refusals 1 and 2 are what catch the rule going quiet, and both were run and both failed as promised |

## Complexity Tracking

| # | What | Why it is accepted |
| ---: | --- | --- |
| 1 | Five new units where the spec said none | Deviation 1. A course page that groups nineteen lessons honestly is worth a structural change the spec did not foresee |
| 2 | 182 pictures, the largest single generation in the project, at $1.82 shipped and ~$2.15 spent | The roadmap always intended the catalogue to grow; what changed is the discovery that a decoration costs twelve pictures and not one |
| 3 | The money stop comes before the content rather than after | Forced by `R-UNKNOWN-ASSET`. The alternative is placeholder assets, which spec 008 recorded as the thing `origins.json` exists to prevent |
| 4 | ~4,200 lines of authored content in two languages | It is the feature. There is no smaller form of thirteen lessons |
| 5 | The built check will examine 401 pages instead of 133 | Measured and reported rather than budgeted. If it becomes slow enough that somebody stops running it, that is said with the figure |
| 6 | A seventeen-row honest table | Content is where automated checking is weakest, and saying so is cheaper than pretending otherwise |
| 7 | Two new materials and three new tools | Each is used by at least one lesson, and `W-UNUSED-DEFINITION` would warn if not. Wire brings an edibility consequence with it, which is principle VI working rather than an inconvenience |
| 8 | One new printable sheet, and the only non-empty diff among eleven protected tests | Deviation 2 |
