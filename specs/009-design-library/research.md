# Research: Design library by occasion

Ten decisions, each with what was rejected. Every one was checked against the repository rather than
reasoned from the specification alone.

## D1 — A decoration's picture reuses `StepImage`

**Decision.** `Decoration` gains `readonly image: StepImage`, required. No new type.

**Rationale.** `StepImage` is already an object with a required `asset` and a required `alt` per
locale, and spec 004 made it that shape precisely so an image without words describing it cannot be
expressed. **`Lesson.cover` is already a `StepImage`**, so a thing that is not a step already uses it;
a decoration doing the same breaks no precedent, it follows one. A third type of identical shape
would be a third place to forget alternative text.

**Rejected.** A `DecorationImage` of the same shape: duplication with no distinction to justify it.
Renaming `StepImage` to something neutral: it would touch every test in specs 004, 006 and 008 and
change nothing a learner can see. **The name is now wrong for two of its three uses, and that is a
recorded wart rather than a thing being fixed here.**

**What a gate can check about the picture, and what it cannot.** FR-002a and FR-002b describe what is
in the frame. A gate can check that the asset exists, that it is declared in the manifest with a
stated origin, that it has alternative text in both locales, and **that the six share one aspect
ratio** — which is a necessary condition of "a consistent distance" and nowhere near a sufficient one.
Whether the picture shows the right decoration, alone, on a plain background, with no cake and no
hand, is a person's judgement. Both go in the honest table.

## D2 — The engine takes a `Course` and a `Catalogue`, not a bundle

**Decision.** `designEntries(course: Course, catalogue: Catalogue): readonly DesignEntry[]`, in a new
`src/engine/designs.ts`, exported from `src/engine/index.ts`.

**Rationale.** It is `lessonOutlines`'s shape — the engine receives core content and returns ordered
summaries carrying identifiers and no addresses. Two named arguments say exactly what the function
reads. **`ContentBundle` is declared in `src/core/validation/types.ts`**, exists to be validated, and
carries an asset manifest this function has no use for; handing it to the engine would make the engine
depend on the validator's vocabulary for nothing.

**Rejected.** `designEntries(bundle)`: see above. `designEntries(decorations, lessons)`: flattest, but
src/app would have to flatten the course first, duplicating what `lessonOutlines` already does, and
the function would lose the course order that FR-008a depends on.

**The entry carries identifiers, not entities**, for the lessons — matching `LessonOutline`, which
carries `lessonId` and `unitId` so that src/app owns the address. It carries the `Decoration` itself,
because the UI needs its name, craft, materials, edibility and picture, and re-deriving those in
src/app would move content shaping out of the engine for no gain.

**One pass, then a short second.** Walking the lessons in course order and appending each produced
decoration the first time it is seen yields FR-008a's ordering for free, and the same walk accumulates
every producing lesson so FR-005's easiest-difficulty is a `compareDifficulty` reduction over what was
collected. A second short pass turns that index into entries and attaches the templates.

**A decoration nothing produces never enters the index, so the engine silently omits it.** That is the
vacuous-pass shape specs 005 and 008 were bitten by, so it is not left to the rule alone: a test
asserts that the number of entries equals the number of decorations for the real catalogue, which
fails loudly if the rule below ever stops firing.

## D3 — `R-DECORATION-NOT-PRODUCED`, a new rule in `references.ts`

**Decision.** A new rule, severity error, in `src/core/validation/rules/references.ts`.

**Rationale.** **`W-UNUSED-DEFINITION` does not cover decorations.** It walks the lessons collecting
used materials, tools and templates, and reports catalogue entries nothing requires — for those three
kinds only. A decoration nothing produces is invisible to every one of the twenty-two rules. And the
existing rule is a *warning*: FR-006 says the build must refuse, so extending it could not satisfy the
requirement whatever else it did.

`references.ts` rather than `structure.ts` because this is a relationship between the course and the
catalogue, exactly like `R-TEMPLATE-NOT-FOR-LESSON` which already lives there. A structure rule reads
one entity; this one needs the course walked.

**Rejected.** Extending `W-UNUSED-DEFINITION` to decorations: it would report the same fact at two
severities, and the warning half would be noise once the error exists. The name matches the field —
`produces` — so that somebody grepping for the failure finds the declaration.

## D4 — What `R-NO-OCCASION` means for FR-014, and the guard that cannot fire

**`R-NO-OCCASION` already exists** in `structure.ts`, so a decoration cannot be declared without at
least one occasion. The set of occasions some design declares is therefore never empty while any
decoration exists.

FR-014 says a filter offers only values something actually has. Against today's content:

| Dimension | Can a declared value have nothing? | Live today? |
| --- | --- | --- |
| Difficulty | Yes — `advanced` is in the union and **no lesson is advanced** | **Yes** |
| Occasion | Yes — the catalogue may declare an occasion no decoration references | No: both are referenced |
| Craft | Yes — likewise | No: both are referenced |

So **only the difficulty half of FR-014 is exercised by the real content.** The occasion and craft
halves are reachable but currently untriggered, which means a test written against the real catalogue
would pass without examining them. They are tested against a fixture instead, and the honest table
says which half the real content proves.

**An observation, not this feature's work:** `W-UNUSED-DEFINITION` does not cover occasions either, so
an occasion nothing references is invisible to the build. FR-014 keeps it out of the interface, which
is what this feature owes a learner, but the catalogue would still carry it. Recorded for a later
specification rather than widened into this one.

## D5 — Addresses, and why this one keeps a segment spec 004 removed

**Decision.** The library is `/{locale}/designs`. An occasion is
`/{locale}/designs/occasion/{occasionId}`.

**Rationale.** Spec 004 removed the unit segment from a lesson's address because the unit a lesson
sits in can change, and the address would break every bookmark when it did. **That reasoning does not
apply here and its opposite does.** `occasion` does not name a thing that can change; it names the
*kind* the identifier belongs to. Keeping it costs one segment and keeps the address space open: a
page per design is out of scope today, and without the segment `/designs/wedding` and
`/designs/fondant-rose` would be two kinds of identifier in one slot, which is a collision nobody can
fix later without breaking the addresses this feature creates.

`generateStaticParams` enumerates, per locale, the occasions at least one decoration declares — not
every occasion in the catalogue, which is FR-014 again. An occasion that stops being declared stops
being built, and its address stops existing; on a fully pre-rendered site that is the honest outcome
and there is nothing to redirect from.

## D6 — The refinement renders only after mount

**Decision.** One client component, `DesignLibrary`, receives plain values and renders the grid
always. **It renders the filter controls only after mount.**

**Rationale.** FR-017 requires the whole library with no scripts running, and FR-015 forbids a dead
end. In a statically exported Next.js application a `'use client'` component is still rendered to HTML
at build time, so controls written the ordinary way **would appear in the static HTML and be dead
without scripts** — worse than absent, because a learner would click them. Rendering them after mount
means the built page contains the complete library and no controls at all, and the controls appear
exactly when they can work. Spec 007 already renders progress-dependent interface this way.

State lives in the component. Not the address — FR-013. Not storage — a saved filter is out of scope,
and FR-022 forbids writing to the record. Which values are offered is computed in src/app from the
entries and passed in as plain values, so the component derives nothing from content and spec 004's
rule that a client component takes plain values only is kept.

**Rejected.** A server-rendered grid with `data-` attributes and a small client component toggling a
class: it keeps the grid on the server, but FR-014's rule and FR-015's empty state would then live in
two places — the markup and the stylesheet — and one of them would eventually disagree.

**One exported component, not two.** `DesignLibrary` does more than any single component in `src/ui`
does today: grid, controls, empty state and the choking warning. Splitting the controls out would
require passing the grid through them or lifting state into src/app, which is a server component.
The cost is recorded rather than hidden.

## D7 — The template lookup runs from the decoration, and a sheet has no address

**Decision.** The engine finds a design's sheets by scanning `catalogue.templates` for templates whose
`decoration` is this decoration. The entry carries `templateIds`. FR-020's control exists exactly when
that list is non-empty.

**Rationale.** Spec 008 put `decoration` on the template, so the lookup is direct and needs no index.
`Lesson.templates` also exists but runs the wrong way for this question and would answer a different
one: which sheets a lesson offers, not which sheets exist for a design.

**A template has no address of its own and this feature does not give it one.** Spec 008 renders a
sheet on the producing lesson's materials page and inside the step that uses it. So the library links
to the materials page with a fragment naming the sheet, which means **`TemplateSheet` gains an
identifier on its root element** — the one change this feature makes to spec 008's work, and the only
thing it touches outside its own files.

**Rejected.** A page per template: it would duplicate the materials page for one drawing, and a
learner who arrived there would have no materials list, which is the thing spec 008's FR-013 protects.

## D8 — Progress is derived in src/app from what spec 007 already stores

**Decision.** src/app reads the stored record with spec 007's existing reader, maps finished lessons
to the designs they produce through the entries' `lessonIds`, and passes a plain set of made design
identifiers into `DesignLibrary`.

**Rationale.** `src/ui` may not import content, and the store is client-side, so the derivation cannot
live in the component and must not live in the engine, which knows nothing of a learner. Spec 007
already provides the reader, the shape version and the clearing; this feature adds no storage code at
all. FR-021a — any producing lesson finished means made — is the same reduction as FR-005's easiest
difficulty, over the same `lessonIds`.

**Nothing is written.** FR-022 and SC-009 are unconditional, and spec 007's test that scans the stored
bytes for anything resembling a clock is left untouched and must keep passing.

## D9 — Message keys, and the one that must not be added

**Added**, both locales: `designs.title`, `designs.intro`, `designs.filterCraft`,
`designs.filterDifficulty`, `designs.filterAny`, `designs.noMatches`, `designs.clearFilters`,
`designs.made`, `designs.openLesson`, `designs.openTemplate`, `designs.madeOf`, `designs.forOccasion`.

**Reused, never re-worded**: `safety.chokingHazard` for FR-010a, which spec 006 already wrote and the
materials page already renders. FR-010b forbids a second wording of a caution the course already has,
so this is a reuse and not an addition. Edibility wording likewise reuses what spec 006 declared.

**The sentence somebody would be tempted to assemble** is the empty result: *nothing matches this
craft and this difficulty* reads naturally as two translated fragments joined by a conjunction, and
must not be. It is one unit with parameters, like spec 008's `template.checkSquare`. Spec 003 recorded,
and specs 007 and 008 each confirmed by running it, that `check-no-hardcoded-text.mjs` does **not**
catch a sentence joined from two translated strings. That half is the maintainer's eye and is in the
honest table; no task here claims the script catches it.

## D10 — The budget arithmetic, and the files that must move together

`scripts/check-imagery-budgets.mjs` reads the table between the two markers in `docs/ROADMAP.md` and
compares it with `imagery/budgets.json`, **row by row, matched on a three-digit specification number**.
It does not read the ledger, so it enforces agreement between two documents and nothing about spending.

The change is three edits that must land in one commit:

| File | Edit |
| --- | --- |
| `imagery/budgets.json` | `009` becomes 6 images / $0.06; a new `013` key declares 39 / $0.39 |
| `docs/ROADMAP.md` table | the `009` row becomes 6 / $0.06; a new `013` row says 39 / $0.39 |
| `docs/ROADMAP.md` body | a new `### 013 · Design catalogue growth` entry, and the Total line |

**The arithmetic is the argument.** 140 images and $1.40 today; 009 drops by 39 to 6; 013 adds exactly
those 39 back. **The total does not change**, which is the clearest possible statement that the
forty-five was counting twice rather than being wrong about the ambition: the picture of a decoration
that does not exist belongs to whichever specification authors that decoration, not to the library
listing it afterwards.

If the three disagree the script names the specification number and which file lacks it, and lint is
red. The Total row is not matched by its pattern, so **the script will not catch a stale total** — it
is corrected by hand, and that is in the honest table.

**If a generated picture is not good enough**, the phase regenerates it, and the seventh image is a
seventh charge against a budget declared for six. That is deliberate: raising the figure is a visible
edit to two files and a decision the maintainer makes, not something an implementation absorbs
quietly. The roadmap's own note that discards should be planned for at half as many again is a
planning convention, not a licence this specification takes.
