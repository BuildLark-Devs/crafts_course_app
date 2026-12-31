# Research: Final project and personal gallery

**Spec**: [spec.md](./spec.md) · **Branch**: `011-final-project-gallery` · **Date**: 2026-12-31

Eleven decisions. The five clarifications of 2026-12-31 are closed and are not re-opened here; what
follows settles what they left open. Three facts I carried into this plan were **wrong** and were
corrected by reading the repository — they are marked where they bite.

---

## D1 · Where the final project attaches

**Decision.** `Course.finalProject`, a required field of type `FinalProject`.

**Rationale.** FR-001. It is the fifth time the model has had nothing to attach a new idea to, and
the fourth time the answer has been *required, not optional*: spec 009's `Decoration.image` and spec
010's `Lesson.checkpoint` both chose required because an optional field lets a check pass by
examining nothing, which is the failure `engine-craft-free` repeated vacuously for three
specifications. A required field makes forgetting it a compile error.

**Alternatives rejected.** One project per unit — with one unit it is the same thing wearing a larger
model, and it would make "the course's final project" a derivation rather than a declaration. A
separate top-level collection — it would need its own reference rule to connect to anything, and
nothing would stop a course having none.

---

## D2 · The content model, and whether anything is optional

**Decision.** Four interfaces in a new `src/core/content/final-project.ts`. `examples` is a
**required non-empty tuple**, not an optional field.

```text
FinalProject   id · title · brief · image · produces(1+) · edible · checklist(1+) · examples(1+)
ChecklistItem  lesson · contribution
WorkedExample  id · stage · image
```

**Rationale, and the one place this plan is stricter than its spec.** FR-002a says a project **MAY**
declare worked examples. Declared optional, `readonly examples?:` would need a row in
`specs/002-content-model/data-model.md`, because `tests/unit/optional-fields-documented.test.ts`
reads that file and matches every `readonly x?:` under `src/core/content`. Declared required, it
needs none. This plan requires it, which narrows FR-002a from *may* to *does*, for the reason D1
gives: an optional list of worked examples is a list a check can walk without finding anything. That
is a deviation and it is in the table at the foot of plan.md rather than left to be noticed.

**The consequence, stated because it was asked for explicitly: no field this feature adds is
optional.** `specs/002-content-model/data-model.md` needs **no new row** and
`tests/unit/optional-fields-documented.test.ts` must stay green **with an empty diff**. A learner's
caption *is* optional, but it is runtime data in `src/ui`, not vocabulary in `src/core/content`, and
that test's `VOCABULARY` constant is `src/core/content` — so it is outside its scope by
construction, not by exemption.

**`image` reuses `StepImage`.** It is already the type of `Lesson.cover`, `Decoration.image` and
`ComparisonOption.image`. A fifth use of a type whose name is now wrong for four of its five uses;
`Decoration.image`'s own comment settled that renaming it would touch every test in specs 004, 006,
008 and 010 and change nothing a learner can see.

---

## D3 · What the type system refuses, and what it cannot

**Decision.** Six states become unrepresentable, each asserted by a `@ts-expect-error` in
`tests/types/unrepresentable.ts`:

| State | The construct that forbids it |
| --- | --- |
| A project with no checklist item | `checklist: readonly [ChecklistItem, ...ChecklistItem[]]` |
| A project that produces nothing | `produces: readonly [EntityId, ...EntityId[]]` |
| A project with no worked example | `examples: readonly [WorkedExample, ...WorkedExample[]]` |
| A checklist item that says nothing | `contribution` required |
| A worked example with no picture | `image` required |
| Any picture without alternative text per locale | `StepImage`, unchanged |

**Rationale.** Spec 002's `HazardousStep.hazards` and spec 010's `Checkpoint.questions` are the
precedent for the non-empty tuple. Those directives are **assertions, not suppressions**: each fails
the type gate if the line below it stops being an error, so a directive that stops erroring means
something unsafe became representable, and the fix is the model and never the directive.

---

## D4 · The validation rules, and which loops grow

**Decision.** **One** new rule, three existing loops grow, and one rule correctly does **not** grow.

**New: `R-PROJECT-EDIBLE-FROM-INEDIBLE`**, in `src/core/validation/rules/edibility.ts`, severity
`error`. Fires when a project marked edible produces a decoration declared inedible. It composes
with the existing `R-EDIBLE-FROM-INEDIBLE` rather than duplicating it: that rule already establishes
each decoration's `edible` against its own materials, so this one needs a single hop and not two.
The reverse is accepted, as everywhere else — an author may be more cautious than the materials
require, never less.

**Loops that grow.** All three were verified by reading the code, not assumed:

- `assetsExist` in `assets.ts` → the project's picture and its four worked-example pictures. The
  file's own comment says every new asset reference anywhere in the model is a new loop here. **This
  is the fourth occurrence**, after lesson covers in 006, decoration pictures in 009 and comparison
  pictures in 010 — and in 009 the build passed with an unknown asset until the loop was added.
- `emptyText` in `structure.ts` → `title`, `brief`, every `contribution`, every `stage`, and every
  `alt`. **Also the fourth occurrence**, for the same reason and with the same history.
- `resolvableReferences` in `references.ts` → a checklist item's `lesson` and each produced
  decoration. **This needed no new rule, which I expected to need one.** `kindsOf` already registers
  `lesson` and `decoration` as kinds, so `R-DANGLING-REF` covers both halves of FR-004 once the loop
  walks the project. A separate `R-CHECKLIST-LESSON-UNKNOWN` would have been a second rule saying
  what one already says.

**The rule that must not grow: `R-DECORATION-NOT-PRODUCED`.** Spec 009 added it because
`W-UNUSED-DEFINITION` has never covered decorations. Its message reads *a learner cannot make what
nothing teaches*. A final project is not teaching, so adding its `produces` to that rule's
`produced` set would let a decoration that **only** the final project names pass a rule whose whole
point is that no lesson teaches it. The loop stays as it is, deliberately, and the reason is in the
rule's comment rather than only here.

**Also added, and not required by any requirement: `R-DUPLICATE-EXAMPLE`.** Two worked examples
sharing an identifier would collide as list keys and as fragment targets. `R-DUPLICATE-OPTION` and
`R-DUPLICATE-QUESTION` are spec 010's precedent for exactly this. It is named here as an addition
the plan makes so the maintainer can strike it rather than discover it.

**A correction to carry forward.** There are **29** rule identifiers across the nine files, not the
30 I was given. The count matters only because tasks tend to quote it.

---

## D5 · The engine

**Decision.** A new `src/engine/final-project.ts` exporting

```text
projectChecklist(course: Course): readonly ChecklistEntry[]
projectProduces(project: FinalProject, catalogue: Catalogue): readonly Decoration[]
```

`ChecklistEntry` carries the item's `lesson`, its `contribution` and the lesson's own `title`,
resolved, in declared order. **It does not carry whether the item is marked.**

**Rationale.** Spec 009's `designEntries(course, catalogue)` takes two plain arguments rather than
the `ContentBundle` declared in `src/core/validation/types.ts`, because that type carries an asset
manifest the function has no use for; the same reasoning applies twice here. `projectChecklist`
needs only the course, because a checklist item names a lesson and nothing else.

**Where the mark is read, and why not in `src/app`.** In the browser, by the component, from spec
007's record. Spec 009 proved by building it that a derivation in `src/app` runs before any learner
exists — the made-mark was `false` for every design and the label appeared six times inside the
script payload of `out/en/designs.html` and never once in the markup. Spec 010 repeated the finding.
`src/app` owns the mapping from a checklist item to the lesson it names; the component owns the
reading. Nothing here writes: spec 007 owns the key, the merging and the clearing.

---

## D6 · The stored record, and the third copy of `storage()`

**Decision.** Key `crafts-course.gallery.v1`, in a new `src/ui/gallery-store.ts`, holding

```text
{ photographs: [ { id, image, caption? } ] }
```

where `image` is the reduced photograph as a data URL and `caption` is absent when the learner wrote
none.

**Why that name cannot be swept.** Spec 007's `legacyKeys` collects keys beginning
`crafts-course.progress.` whose suffix is not `/^v\d+$/`, and its migration reads the same prefix.
`crafts-course.gallery.v1` is outside that prefix, so neither reaches it — which is exactly why
FR-022's removal has to be an **explicit line** in `clearAllProgress` rather than a consequence of
the sweep. It is the same position spec 010's record was in, and the version lives in the key's name
for spec 007's reason: a reader only ever opens its own key.

**Which test proves the removal.** A new `tests/unit/gallery-store.test.ts`. It cannot be
`never touches a key belonging to another version` in `tests/unit/progress-store.test.ts`: spec 010
established by removing the line and watching it stay green that this test knows nothing about a key
it was not told about, and it will know nothing about this one either. **Both
`tests/unit/progress-store.test.ts` and `tests/unit/checkpoint-answers.test.ts` must pass untouched
with an empty `git diff`.**

**The third copy of `storage()`, and why this plan duplicates again.** Spec 007 keeps it private;
spec 010 duplicated it because `clearAllProgress` must import that module's clearer and importing
back would be a cycle the dependency gate refuses. The direction is forced here the same way, so a
third copy of the same four lines is what keeps this feature's footprint to one line of spec 007's
code. **Extracting all three into a shared module is the better engineering and it is not this
spec's work**: it would edit `src/ui/checkpoint-answers.ts`, which this spec's Out of Scope puts
beyond reach, and it would rewrite a parity test whose own body says what it cannot do. Recorded as
spec 012's, named in the deviation table, and the limit — now three copies behind one parity test —
is a row in the honest table rather than a silence.

**FR-020's read-merge-write, for large entries.** Every write reads the current record, replaces or
appends exactly one photograph by `id`, and writes the whole back. The union is by identifier, so
two tabs adding different photographs keep both, which is spec 007's rule applied to a different
store. What remains is the few microseconds between read and write, and `localStorage` offers no
compare-and-swap — spec 007's research D3 recorded the same and it is not re-litigated.

**FR-016a, where spec 007 sets a flag.** `addPhotograph` **returns** whether the photograph was
kept, rather than setting a module variable. Spec 010's quickstart found that the flag approach
fails silently across a page load: `progressWriteFailed()` is a module variable set only by spec
007's own writes, every page here is a whole load, so a page that does not write never sees it. A
returned value cannot be missed by a caller that uses it, and the caller is in the same turn as the
learner's click.

---

## D7 · The three declared figures of FR-018

**Decision.** Three constants in one module, `src/ui/gallery-limits.ts`, with the relation between
them asserted by a unit test:

| Constant | Value | What it is |
| --- | --- | --- |
| `MAX_PHOTOGRAPH_CHARS` | `280_000` | the stored size of one photograph, in characters |
| `MAX_PHOTOGRAPHS` | `8` | the greatest number the gallery holds |
| `MAX_GALLERY_CHARS` | `2_240_000` | the total the gallery may occupy |

**The arithmetic, which FR-018 requires to agree.** `8 × 280_000 = 2_240_000` **exactly**, so the
relation is an equality a test asserts rather than an inequality it approximates — and a change to
one constant that is not matched in another fails that test by name. Spec 008's precedent is the
12.7 mm margin in `global.css` and the limits in `numbers.ts` being one decision in two places with a
built test asserting the pairing.

**Why it is safe at roughly 5 MB.** Base64 expands by a **measured 1.3334**, so 280,000 characters
is about 210,000 bytes of image — a 1,280-pixel long edge re-encoded, which is an ordinary
150–250 KB photograph. A full gallery occupies 2,240,000 characters against Safari's documented
~5 MB, leaving about 2.76 MB. The authored records together — `crafts-course.progress.v2`,
`crafts-course.checkpoints.v1`, `crafts-course.locale` — are a few kilobytes, so the headroom is
three orders of magnitude more than they need. On the Chromium that was probed and refused at
49 MiB, a full gallery is under five per cent of the ceiling.

**Alternatives rejected.** A larger per-photograph size with fewer photographs — a gallery of three
is not a gallery. A total expressed in bytes — `localStorage` counts what it stores, and the stored
thing is characters, so a byte figure would need the 1.3334 applied at every comparison and would
drift the moment somebody forgot.

---

## D8 · Reduction, and the part no gate can reach

**Decision.** Decode the chosen file, draw it onto a canvas with its long edge at 1,280 pixels,
re-encode, and step the long edge down until the result is within `MAX_PHOTOGRAPH_CHARS`. **No new
dependency**: decoding, canvas and encoding are browser facilities, not packages.

**Where the asynchrony begins and ends.** It begins when the learner chooses a file and ends when
the data URL is in hand; the write itself and every read stay synchronous. **Nothing spec 007 or
spec 010 reads becomes asynchronous** — that is the dividend of the maintainer's choice of store,
and it is worth stating because the rejected alternative would have made every gallery read
asynchronous in a layer where every reader is not.

**What a gate can establish and what it cannot.** jsdom does no canvas rendering, exactly as it does
no layout for spec 008's 44-by-44 touch target. A unit gate can establish that a file above the
limit is routed to the reducer, that a result above the limit is refused rather than stored, and
that the three constants agree. **It cannot establish that the reduced photograph is a recognisable
picture of what the learner chose**, because nothing in the test environment draws. That is a row in
the honest table and a quickstart step in a real browser, not a test that appears to cover it.

---

## D9 · Addresses

**Decision.** `/{locale}/project`, pre-rendered in both locales, with no parameter and therefore no
`generateStaticParams`.

**Rationale.** Spec 004 settled that an address carries no segment naming a thing that can change;
there is exactly one final project per course and nothing about it varies, so the address takes no
identifier at all. Spec 009's `occasion/` segment named an identifier's *kind*, which this has none
of.

**The page count formula does not change, and I expected it to.** I carried in the belief that a new
address changes `2 × (1 + 2 × lessons + steps)` = 122. Reading
`tests/built/built-pages.test.ts` shows why it does not: that test walks `out/{locale}/lesson` and
the locale's own `out/{locale}.html`, and **nothing else**. That is why spec 009's designs pages left
the formula at 122 while adding eight pages to `out/`.

So `out/{locale}/project.html` sits outside the formula's reach, exactly as `designs.html` does, and
the formula is **untouched** — which is itself the guard that no existing address changed: 48 step
pages and 6 lesson pages per locale must still be found, and if the project page had landed inside
`lesson/` that count would fail.

The project page gets its **own** built test, following spec 009's `design-library.test.ts`, which
asserts `join(OUT, locale, 'designs.html')` by path rather than by count.

---

## D10 · The interface, and what reaches the built bytes

**Decision.** **Two** new exported components, taking the surface list from **14 to 16** — not from
18, which was the figure I was given and which is wrong; `tests/unit/player-surface.test.ts` asserts
fourteen names today and the list is `.sort()`ed, so each new name goes in alphabetical and not
chronological position.

| Component | Client? | Why it earns its place |
| --- | --- | --- |
| `ProjectChecklist` | yes | the items and their text render at build; only the **mark** is read after mount, because D5 settled that `src/app` runs too early |
| `PersonalGallery` | yes | the whole of it is the learner's own device; the controls render **only** after mount |

**What the built bytes MUST contain** (FR-027): the brief, the picture, the produced decorations, and
every checklist item with its contribution, in both languages, with no scripts.

**What they MUST NOT contain** (FR-028): no `<input`, no control to add, caption or remove. Plus the
sentence FR-029 requires, saying plainly that adding a photograph needs scripts.

**How the assertion will be proven load-bearing.** By rendering the chooser the ordinary way, running
`npm run check:built`, confirming the failure names `<input`, and putting the after-mount rendering
back. Spec 009's T066 and spec 010's T073 are the precedent, and in both cases the assertion was
found to be load-bearing only because somebody broke it on purpose.

**Why the assertion is scoped to the feature's own region.** A page-wide *no `<input>`* would be
hostage to whatever the layout adds next, and would be loosened by whoever hit it — spec 010's
reasoning, where a lesson page already carried a keep-awake button and a finish control. The region
is matched by the CSS-module class **suffix**, because Next.js hashes the name.

---

## D11 · What leaves, and the pattern that would have failed the build

**Decision.** `scripts/check-no-exfiltration.mjs` grows four refusals and **not** a fifth that the
requirement's wording invites.

| Added | Occurrences in `src/` today |
| --- | --- |
| `createObjectURL` | 0 |
| `FormData` | 0 |
| a form element or any `action=` / `formAction` | 0 |
| a drop target — `onDrop`, `ondrop`, `onDragOver` | 0 |

All four are at zero today, verified by grep, so adding them fires on nothing this project already
does. `createObjectURL` is worth forbidding outright rather than narrowing: a gallery that keeps
photographs as data URLs renders them with `src={...}` and has no use for an object URL at all, so
its absence is a real constraint and not a formality.

**The fifth, which FR-023 names and which cannot be added as written.** FR-023 asks for *an anchor
that downloads*. **`download` already appears nine times in `src/`, and one of them is a shipped
feature**: `src/ui/TemplateSheet.tsx:164` renders `<a className={styles.download} download href={src}>`
so a learner can keep spec 008's printable template. A blanket refusal would fail the build on an
intended feature on the first run.

So the check instead **pins the exception by name**: a `download` attribute is permitted in
`src/ui/TemplateSheet.tsx` and refused anywhere else, with the count asserted so a second one in
that same file is refused too. An authored download of a file the repository itself serves is not
the risk; an anchor pointed at a learner's photograph is, and that is what the refusal catches.

**This was found by running a grep rather than by reasoning about it**, which is how spec 009 found
two of its nine honest rows. It is the plan's first finding and it would otherwise have been
discovered by a red gate in the phase that touched the script.

**FR-024's header.** The script's header already states what it establishes and what it does not, in
those words. It gains the photograph: an argument from absence over this project's own code,
establishing that nothing here contains the means to send one, and **not** that no photograph ever
leaves a device. No gate in this repository can establish the second, and the header must keep
saying so.

---

## D12 · The message keys, and the three that must be re-used

**Decision.** **Twenty** keys added, taking the catalogue from 84 to 104, and **four groups reused
without re-wording**.

### Added

| Key | What it says |
| --- | --- |
| `project.heading` | the section the brief sits under |
| `project.produces` | the heading over what the project makes |
| `project.examples` | the heading over the four worked examples |
| `project.checklist` | the heading over the checklist |
| `project.checklist.done` | the mark on an item whose lesson is finished |
| `project.complete` | the plain acknowledgement when every lesson is finished (FR-014) |
| `project.link` | the link to the project from the course page |
| `gallery.heading` | the heading over the learner's own photographs |
| `gallery.empty` | what the gallery is for, said to somebody who has added nothing |
| `gallery.add` | the control that chooses a photograph |
| `gallery.limits` | the three figures, **one sentence with the values inside it** |
| `gallery.reduces` | that the course reduces a photograph before keeping it (FR-019) |
| `gallery.refused.notAnImage` | a file the browser cannot decode |
| `gallery.refused.full` | the gallery already holds its greatest number |
| `gallery.refused.storage` | storage refused it, said in words (FR-016a) |
| `gallery.caption.add` | the control that writes a caption, with its cap |
| `gallery.description` | the course's own description of a learner's photograph (FR-034) |
| `gallery.needsScripts` | that adding a photograph needs scripts (FR-029) |
| `gallery.remove` | the control that removes one |
| `gallery.remove.confirm` | the question asked before it goes |

**There is deliberately no `project.checklist.notYet`.** An unmarked item carries **no** label at
all. A word for *not done* is where FR-013 would break — the checklist must read as what the project
needs, never as what the learner lacks — and the surest way to keep it from breaking is to give it
nowhere to be written.

**`gallery.limits` is one translatable unit.** `Messages.t(key, values)` interpolates and
`Messages.count(base, amount, values)` pluralises, both verified in `src/core/i18n/resolve.ts`. Spec
007 settled that *"3 of 8 steps done"* is one unit because it does not divide the same way in
Spanish; three figures in one sentence divide even less well. FR-036 forbids assembling it from
parts.

### Re-used, never re-worded

| Key | Why it is re-used |
| --- | --- |
| `storage.cannotSave` | FR-037. The sentence the course already has for a browser that cannot save. Spec 009's FR-010b and spec 010's FR-021a, a **third** time. |
| `edibility.*` | FR-038 and principle VI. Whether what the project makes can be eaten is said in the words the course already uses, not in this feature's own. |
| `safety.*`, `hazard.*` | FR-038. No safety caution is restated here. Where the project involves anything the lessons warn about, the warning comes from the lesson's own declaration. |

### Changed, and it is not a component change

`progress.clear.warning` is **re-worded in both catalogues** so the confirmation says the
photographs will go too (FR-022, SC-018). `src/ui/ClearProgress.tsx` takes `warning` as a plain
string prop already — verified — so **the component itself is untouched**, and the only thing that
changes is the string `src/app` resolves. This is the difference between a one-string change and a
second cross-feature component change, and it was worth checking before claiming either.
