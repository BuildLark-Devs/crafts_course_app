# Research: First real unit of content

**Branch**: `006-course-content` · **Date**: 2026-12-27

Decisions taken before implementation, with what each was weighed against. Nothing here re-opens a
decision from specs 001 to 005.

---

## D1 · The choking hazard does not belong in the `Hazard` taxonomy

**Decision**: do **not** add `'choking'` to `Hazard`. Derive the warning from `edible: false` on the
decoration instead, unconditionally, and add one message key so the warning states its reason.

**Rationale**. The question looked like a taxonomy question and is really a question about *whose*
danger it is and *when*.

`heat`, `blade` and `wire` are dangers to the person doing the step, at the moment they do it. That
is why the precaution block is headed *"Read this before you start the step"* and why spec 004 puts
it before the instruction. Choking is a danger to somebody else — often a child — from the finished
object, days later. Putting it in a step's precaution would place a warning about next week in front
of an instruction about now, and would quietly teach every future author that the precaution block is
a general warning bin. The taxonomy's own comment in `src/core/content/taxonomies.ts` says these are
"the ones constitution principle VI names"; principle VI names heat, blades and wire for the step and
*separately* requires a lesson to say which parts must be kept away from food and from small
children. The constitution already draws this line. The model should not blur it.

The better answer costs no new data at all. A decoration already carries `edible`. An inedible
decoration is exactly the thing that must be kept away from food and small children, so the
obligation can be **derived** rather than declared: every inedible decoration shows the warning,
always, with no author decision involved. A field an author must remember to set is a field an author
will forget; a derivation cannot be forgotten.

**What this costs, stated plainly**: FR-021 asks for the choking warning "wherever it teaches
something a child could pick up", and a hard dried *fondant* flower is also something a toddler could
choke on. The derivation covers the inedible case completely and the edible case not at all. That
boundary is deliberate: an edible decoration is food, choking on food is a general risk that this
course is not the right place to teach, and the specific confusion principle VI exists to prevent is
the inedible figure on the birthday cake. Where an edible piece is small and hard, the lesson says so
in its own tip. No gate enforces that, and FR-021 is therefore met for inedible decorations by
construction and for edible ones by authorship.

**Alternatives considered**:

- *Add `'choking'` to `Hazard`.* Fully enforced — `hazardKey` is a total switch, so compilation
  breaks until a key exists and `MESSAGE_KEYS` then breaks both catalogues until each carries the
  sentence. Rejected for the reason above: right machinery, wrong place. It would also have been
  cheap in a misleading way, since it touches nothing in
  `tests/types/unrepresentable.ts` — those assertions use `['heat']` and `['blade']` and keep
  compiling — so the change would have looked free while putting a warning in the wrong block.
- *A new `smallParts` boolean on `Decoration`.* More precise, and forgettable. Author discretion is
  the failure mode this project keeps designing out.
- *Lesson prose only.* Nothing enforces it. The specification rejects that explicitly.

---

## D2 · Cold porcelain is declared both as ingredients and as a paste

**Decision**: declare the ingredients (`white-glue`, inedible; `cornstarch`, already declared and
edible; `mineral-oil`; `lemon-juice`) **and** the paste `cold-porcelain-paste` (inedible). A lesson
that *makes* the paste lists the ingredients; a lesson that *uses* it lists the paste.

**Rationale**. They are different materials in the only sense the model cares about: what a learner
has to have on the table. Collapsing them would make the preparation lesson list a material the
learner is about to create, and splitting them only would make four later lessons recite a recipe
they do not need.

This introduces the first `edible: false` material in shipped content. Everything in `src/content`
today is edible, so the inedible path through the model has never run outside tests.

**The trap this creates, and what answers it**: a cold-porcelain lesson will list **cornstarch,
edible** among its materials, and a learner could read the parts and infer the whole. Three things
answer it, none of them a comment: the decoration restates `edible: false`, which spec 002 requires
and the build checks; the derived warning from D1 appears with it; and FR-018 forbids any text
offering the material's harmlessness as reassurance. Edibility is a property of a material and of a
decoration, never inferred up or down a recipe.

Substitutions stay honest for free: the build already rejects a substitution that changes edibility,
so no inedible material can be offered in place of an edible one. That is unrepresentable rather than
discouraged.

---

## D3 · The keep-away warning is rendered from existing components

**Decision**: show it beside the decoration, wherever the decoration's edibility is already shown —
the lesson's materials view and the step player's `produces` block. Add **one** message key,
`safety.chokingHazard`, and render it after `safety.notEdible` for an inedible decoration. Add no
component.

**Rationale**. Spec 004's `tests/unit/player-surface.test.ts` asserts the exact list of components
`src/ui` exports and fails when one is added, so that somebody looks. Nothing here needs looking at:
this is a string in a place that already renders strings about the same decoration. A new component
would have been the lazy shape and would have tripped a gate built to catch exactly that.

One new key rather than a longer `safety.keepFromFood`, because `src/core/content/labels.ts` already
argues the case: one key per fact. *Keep this away from food and from children* and *small dried
pieces are a choking hazard* are two facts, and a reader deserves the reason, not just the rule.

---

## D4 · The claims register is a table in the spec folder, with a structural check

**Decision**: `specs/006-course-content/claims.md`, one markdown table, columns: `id`, `claim`,
`where`, `tier`, `source`, `checked`, `resolution`. A new `scripts/check-claims.mjs` runs in `lint`.

**What the check establishes**:

- every row parses, and no two rows share an `id`;
- every `where` resolves to content that exists — the lesson identifier is real and the step position
  is within that lesson's range;
- a `measured` or `corroborated` row carries a source and a check date;
- an `unsupported` row carries a non-empty `resolution`, which is how FR-010 leaves a trail;
- the register holds fifty rows or fewer, which is FR-015.

**What it does not establish, and cannot**: that the sentence in the content says what the row says.
Both are prose, and comparing them is reading. It also cannot see the converse direction — **a claim
the author never recorded is invisible to it**. That is the real hole, and it is the one worth naming
twice.

**Partial answer to the hole**: the same script scans learner-facing prose — step instructions, tips
and lesson objectives — for digits, and fails when a digit appears at a location no register row
points at. A number in an instruction is nearly always a claim: a duration, a quantity, a
temperature. This catches the common case of an unrecorded claim at the cost of some noise, which the
author answers by recording the claim or rephrasing. **It catches digits only.** A claim written in
words — "leave it overnight", "about a handful" — passes untouched, and that is stated here rather
than discovered later.

**Alternatives considered**:

- *Claims in the content model.* Rejected: FR-014 keeps the register away from learners, and a
  citation field on every text would be baggage the engine must carry and ignore.
- *Nothing mechanical at all.* Defensible, and weaker than it needs to be. The structural check is
  cheap and the digit scan closes the most likely hole.
- *An allowlist for digits that are not claims.* Rejected: an allowlist is where enforcement goes to
  die. An author who thinks a number is not a claim records it as one with a resolution, which takes
  the same effort and leaves a trail.

---

## D5 · FR-010 is enforced where it can be and reviewed where it cannot

**Decision**: the check enforces that every *recorded* unsupported claim has a resolution. Whether
the content then honours that resolution is read by the maintainer. The review surface is the
register's unsupported rows: each says what was done, and the maintainer confirms it.

**Rationale**. "No unsupported claim appears as a factual assertion" requires reading prose for
meaning. Nothing in this repository does that, and nothing should pretend to. What the project can do
is make the exceptions enumerable: an unsupported claim that was dropped or rewritten leaves a row
explaining which, and a reviewer checking ten such rows is doing bounded work.

The expected shape of those rows, from what the sources actually support: cold porcelain has almost no
measured data, so its durations and shelf lives will mostly resolve to **observable tests** — *ready
when it no longer sticks to your hands*, *dry when it no longer feels cool to the touch*. That is
better teaching than a number nobody measured, and the constraint is what produced it.

---

## D6 · Imagery runs in two batches, and three texts describe each picture

**Decision**: generate the first lesson's eight step images as one run, stop, and have the maintainer
accept the style. Then the remaining forty-eight steps and six covers plus the eight the player's
sample lesson needed. Prompts are written in advance in
`specs/006-course-content/prompts.md`, one row per asset identifier.

**Rationale on batching**: a style that is wrong is wrong for every image. Discovering it after
sixty-eight costs the whole budget and a second run; discovering it after eight costs eight cents.
The pipeline from spec 005 refuses a run that exceeds the declared budget, so a second run after a
rejected first would need the budget raised in two files and a reviewer seeing it — which is the
system working, and a reason to avoid needing it.

**Rationale on the three texts**: an instruction, a prompt and an alternative text describe the same
picture for three different readers, and none should be derived from another.

- The *instruction* is an imperative to a learner: "knead until it stops cracking".
- The *prompt* is a description of an image to a generator, with a fixed style preamble so sixty-eight
  pictures look like one course: lighting, surface, framing, no hands unless the step is about hands.
- The *alternative text* is what a learner who cannot see the image needs: what is in it, not what to
  do about it.

Deriving the prompt from the instruction automatically would produce pictures of imperatives, and
deriving alternative text from the prompt would describe the style preamble to a blind reader.

**Who checks that an image shows its step**: the maintainer, at review. **No gate does, and none is
planned.** `imagery:check` confirms a file exists, is declared, is accounted for in the ledger and is
in a format that ships. It never looks at the picture.

---

## D7 · Spanish is authored first, and the translation is not self-verifiable

**Decision**: author Spanish first, write English as its own text, and present every safety string's
two halves side by side in the pull request for the maintainer to read together.

**Rationale**. The craft's vocabulary is Spanish — *porcelanicrón*, *bisturí*, *boquilla* — and the
maintainer reads Spanish. Writing English first would produce Spanish that reads like a translation,
which FR-024 forbids.

**The honest part**: I write both halves, so any check I run on my own translation is circular. A
back-translation by the same author who wrote the text proves nothing. FR-025 — that each safety
string's halves carry the same meaning *and the same force* — therefore rests entirely on the
maintainer, who reads both languages. The pull request's job is to put the two halves on the same
screen so that reading them together is easier than not. That is a review surface, not a check, and
the plan records it as such.

---

## D8 · Six lessons, each ending in something real

**Decision**:

| # | Lesson | Craft | Produces | Introduces |
| --- | --- | --- | --- | --- |
| 1 | Fondant: conditioning and keeping it | fondant | fondant disc | storage, water activity |
| 2 | Cold porcelain: making it and keeping it | cold porcelain | cold-porcelain disc | **heat** (if cooked), first inedible material |
| 3 | Colour | either | coloured strip, ×2 | how colour behaves differently in each paste |
| 4 | Tools, and cutting cleanly | either | cut-out flower, ×2 | **blade** |
| 5 | The five basic shapes | either | shape set, ×2 | ball, teardrop, log, disc, cone |
| 6 | One simple figure, start to finish | either | simple figure, ×2 | assembling the shapes |

**Rationale**. Every lesson produces a decoration, because the model requires at least one and
because a preparation lesson that ends with nothing in your hands teaches badly. Lessons 1 and 2 are
material-specific and say so, which FR-004 requires; lessons 3 to 6 work with either paste, so a
learner who owns one material can do five of the six.

**The consequence worth having**: an either-material lesson produces **two** decorations, one per
craft — a coloured fondant strip, which is edible, and a coloured cold-porcelain strip, which is not.
They sit side by side with opposite `edible` values on the same page. That is the clearest statement
of the distinction this unit exists to teach, and it falls out of the model rather than being written
into prose. Ten decorations in total, where one would have been fewer and vaguer.

---

## D9 · The placeholder leaves last, and both wrong orders fail loudly

**Decision**, in this order: author the real content so nothing refers to `placeholder-step`;
generate and commit the real images, regenerating the manifest; then remove
`public/assets/line-art/placeholder-step.svg` and regenerate the manifest again.

**Rationale**. The two wrong orders both fail, and it is worth knowing which failure to expect:

- *Remove the file while content still refers to it.* The manifest is generated from the disk, so the
  asset disappears from it, and `R-UNKNOWN-ASSET` fails the build naming the step.
- *Remove the file after content stops referring to it, without regenerating.* `imagery:check` fails
  with `asset "placeholder-step" is declared at assets/line-art/placeholder-step.svg, where there is
  no file`.

Neither can pass quietly, which is why the order is a convenience rather than a risk.

`tests/fixtures/sample-course.ts` declares its own asset manifest and keeps referring to
`placeholder-step` there. That is correct and stays: rule R6 keeps the fixture importing `core` only,
its manifest is independent of the shipped one, and no file needs to exist for it.

---

## D10 · The pull request leads with the claims, not the diff

**Decision**: the pull request body carries, in this order, the claims register as a table, the safety
strings side by side in both languages, and the ten decorations with their edibility. The content diff
comes last.

**Recommended review order**, which the pull request states: the register first, then the safety
strings, then the images against their steps, then the prose. An error in the first two is a safety
failure; an error in the last is a typo. A reviewer who starts at the diff will be tired before
reaching the part that matters, which is the specification's own warning about lesson five.

---

## Two corrections folded in

- `src/content/catalogue/items.ts` has a doc comment whose continuation lines lost their leading
  asterisks, so two lines of it are not part of the comment block as far as a reader is concerned.
- `src/core/content/step.ts` says of `StepImage.asset` that "whether the file exists is spec 008's
  check, not ours". Spec 005 made that false: `R-UNKNOWN-ASSET` fails the build, and the built-output
  test confirms the file is served. The comment is corrected to say so.
