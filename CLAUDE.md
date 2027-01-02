# Runtime guidance for agents

Working notes for an AI agent in this repository. **The constitution governs.** Where this file
and [.specify/memory/constitution.md](.specify/memory/constitution.md) disagree, the constitution
wins and this file is the one that gets corrected.

## What this project is

An interactive course for handmade decorations in fondant and cold porcelain. Lessons are typed
data; the engine teaches and knows nothing about any particular craft.

## Non-negotiables

- **One spec, one branch, one pull request.** Never commit to `main`; it is protected and refuses
  direct pushes. The maintainer reviews each pull request before the next spec begins.
- **English everywhere in the codebase**: identifiers, comments, documentation, commit messages,
  branch names, pull requests. The interface is bilingual English and Spanish, and every
  user-facing string goes through the i18n layer from spec 003 onwards.
- **No credential in the repository, ever.** They live in an ignored `.env` or in the hosting
  provider's store. Nothing in CI deploys; publishing is manual.
- **Image generation is authoring, never a product feature.** The published application must not
  call a generation API, and a learner must not be able to trigger one. Every spec declares how
  many images it needs and what they cost, before implementation.
- **No manufactured urgency.** No countdown timers, no invented scarcity, no unverifiable
  testimonials. Decorations state their material and whether they are edible.

## The layers

```text
ui -> engine -> core <- content
```

| Layer | May import |
| --- | --- |
| `src/core` | nothing |
| `src/engine` | `core` |
| `src/content` | `core` |
| `src/ui` | `core`, `engine` |
| `src/app` | all of them, as the composition root |

`src/app` is the only layer allowed to import `src/content`. The rules are enforced by
dependency-cruiser inside `npm run lint`, including through relative paths. Loosening one is a
constitutional amendment, not a configuration change.

## The content model

Added by spec 002. The facts that are easy to get wrong:

- **Crafts and occasions are content, never a union in `core`.** `core` types a reference as an
  open identifier; `src/content` declares what exists with `as const satisfies` and derives the
  union from it. A closed list in `core` would make every new craft an edit to the shared
  vocabulary, which principle I forbids.
- **Edibility is declared on the material** and restated by the decoration. The build rejects a
  decoration marked edible that uses an inedible material, and a substitution that changes
  edibility. The reverse is always allowed: an author may be more cautious than the materials.
- **Hazards are data, not prose.** A step declares `hazards`; declaring one makes `precaution`
  required by the type, not by the validator. Do not relax that union.
- **`tests/types/unrepresentable.ts` holds assertions, not suppressions.** Each
  `@ts-expect-error` fails the type gate if the line below it stops being an error. If one starts
  failing, something unsafe became representable: fix the model, do not delete the directive.
- **Validation runs from `src/app/content.ts` at module scope**, and the page imports it. A
  validation step nothing imports is never in the build graph and validates nothing.
- **The fixture lives in `tests/fixtures`**, not `src/content`, and rule R6 keeps it importing
  `core` only.

## Internationalisation

Added by spec 003. The facts that are easy to get wrong:

- **The resolver is handed one catalogue and cannot reach the other.** A fallback between locales is
  not forbidden, it is unrepresentable, and that is what keeps a Spanish reader from meeting an
  English warning before a blade. Exactly one module, `src/content/messages/index.ts`, maps a locale
  to a catalogue, because something must; `tests/unit/no-locale-fallback.test.ts` enforces that it
  stays the only one.
- **`MESSAGE_KEYS` is the authority both catalogues answer to.** Deriving the key union from the
  English catalogue would make a key present only in English the definition of correct.
- **Every user-facing content text field is `LocalisedText`**, with a required half per locale. A
  missing half is a compile error. A *blank* half is what the validator catches, because a type
  cannot see inside a string.
- **A safety string may never be missing and never be substituted.** `R-HAZARD-NO-PRECAUTION` fires
  per locale. Use `edibilityKey` and `hazardKey`; never assemble a safety label from fragments.
- **A sentence is one translatable unit.** Never join two translated strings, in a template or in
  JSX. `scripts/check-no-hardcoded-text.mjs` catches the visible half of that and says in
  `plan.md` which half it cannot.
- **Two root layouts, in route groups.** Next.js allows one `<html>` per tree and the document
  language must match the text, so the localised pages and the entry address have one each.
- **`npm run check:built` is a second gate.** It builds, then reads `out/`. CI runs it after
  `npm run check`.

## The imagery pipeline

Added by spec 005. The facts that are easy to get wrong:

- **`tools/imagery` is outside the application and must stay there.** Rule R7 forbids `src` from
  importing `tools`; rule R8 forbids `tools` from importing `src/app`, `src/ui` or `src/content`,
  because the tool may share types with the application and nothing else. R8 exists because the
  first draft of the tool imported `src/content/assets.ts` and no rule caught it.
- **The three absence checks are arguments from absence.** `scripts/check-no-generation.mjs` and the
  two layer rules establish that the shipped bytes hold no provider host, no credential and no path
  to one. They are **not** a behavioural test of a learner using the application, and no such test
  exists. Quickstart §6 records what each one printed when it was made to fail.
- **A check that scanned nothing prints that it scanned nothing.** The generation check says
  `out/ NOT SCANNED` rather than passing silently, because a green gate that examined nothing looks
  exactly like a real pass.
- **`src/content/assets.ts` is generated and committed.** Regenerate with
  `npm run imagery:check -- --write`. `imagery:check` parses the committed file and compares it
  field by field with what the disk and the ledger would produce.
- **A ledger entry whose image is gone is reported, not failed.** That asymmetry is FR-023 and it is
  deliberate: deleting an image that turned out wrong must stay cheap, and what was paid for was
  paid for. Five other disagreements do fail.
- **The credential module never reveals any part of a value** — not the value, not its length, not a
  prefix or a hash. Read it from the environment through Node's own `--env-file`; never add dotenv.
- **The manifest is a required field of `ContentBundle`.** Optional would let the asset rule pass by
  examining nothing, which is how `engine-craft-free` passed vacuously for three specs.
- **Nothing in the pipeline runs in a gate.** `npm run check` runs `imagery:check`, which needs no
  credential and cannot spend. `imagery:generate` is typed by a person, quotes the cost, and spends
  only on an explicit yes.
- **The tool's own imports carry `.ts`** because Node's type stripping resolves ESM specifiers
  literally. `src` keeps its extensionless imports.

## The lesson player

Added by spec 004. The facts that are easy to get wrong:

- **The UI is handed ordered blocks, never a step.** `stepBlocks` in the engine puts hazards, then
  the precaution, then the image, then the instruction, then the tip. A component that received a
  step would have a precaution and an instruction to arrange, and arranging them is the decision the
  design removes. `src/ui` exports no component that renders an instruction alone, and
  `tests/unit/player-surface.test.ts` fails when a component is added so that somebody looks.
- **The engine owns order, position and completion; `src/app` owns addresses.** A function
  returning which step comes next has no reason to know what a URL looks like. Addresses carry no
  unit segment: a lesson identifier is unique within its kind, and the unit in the address would
  break every bookmark when a lesson moves.
- **An image cannot exist without alternative text.** `Step.image` is an object with a required
  `asset` and a required `alt` per locale. No union is needed; unlike a precaution, which is
  required *only when* a hazard is declared, this obligation is unconditional.
- **The precaution's place is checked four times, on purpose**: in the engine, in the rendered view,
  in the accessibility tree, and at byte offsets in every built step page in both locales. With the
  blocks reversed, all of them fail; that was confirmed rather than assumed.
- **A client component takes plain values only.** `Messages` holds functions and cannot cross the
  boundary. Resolve the strings and build the addresses in `src/app` and pass those.
- **No gate measures a touch target.** jsdom does no layout. The gates check the class and the
  stylesheet rule; 44 by 44 pixels is checked by hand at 375 pixels, per the quickstart.
- **The materials page offers a resume control and does not redirect**, because redirecting would
  make returning to the materials impossible, which is the one thing FR-013 protects.

## Before asking for review

```bash
npm run check
```

Lint, format, types and tests. All four must pass. They also run on every pull request.

## Toolchain facts that are easy to get wrong

- **Node 24.12.0 is the floor**, and `engine-strict` enforces it. **Rewritten on 2027-01-01.** It
  used to read "Node 22.22.2 is the floor, set by jsdom 31 and not by Next.js", which was true
  until paid access needed a store. `firebase-admin@14.7.0` declares `engines.node >= 22` and
  still would not install: its transitive `@firebase/util@1.15.4` requires `>= 24.12.0`, where
  1.15.3 required `>= 20`. The maintainer chose raising the floor over pinning a transitive
  dependency of a security-relevant SDK or writing Google's authentication by hand, which the
  constitution's ordering puts last. **Verified rather than assumed**: both gates pass under
  24.24.0 and `firebase-admin` then installs in one go. `.nvmrc` carries 24.24.0 and CI reads it.
- **TypeScript 7 removed `baseUrl`** and requires relative `paths` entries. A `tsconfig.json`
  copied from a TypeScript 5 or 6 template will not compile here.
- **`@types/node` must match the runtime's major, which is now 24.** It was pinned to the 22 line
  for fifteen specifications, for the reason that still holds: npm resolves it to a newer major by
  default, which would describe APIs the runtime does not have. The line moved with the floor, to
  `24.19.5`, exact. **The rule did not change; the number did.**
- **Next.js rewrites `tsconfig.json`** on build. That is expected; commit the result.
- **Next.js loads `.env` and inlines `NEXT_PUBLIC_` variables into the browser bundle.**
  `scripts/check-no-secrets.mjs` runs after every build and fails it if a local env value reaches
  `out/`. Do not weaken it.
- **Biome is scoped to `src`, `tests`, `scripts` and root config.** It is kept away from
  documentation and from Spec Kit's own files, whose YAML frontmatter it corrupted.
- **Pages are built at authoring time; a server may now decide who gets one.** **Rewritten by
  constitution v2.0.0**, which redefined the rule this line paraphrased. It used to read "there is
  no server at runtime, so there is nowhere to hide a secret and nothing executes server-side",
  and before spec 012 it read "and no request-time code". All three are now wrong in the same
  direction: looser or stricter than the rule itself.

  What v2.0.0 requires is narrower than "we have a server". Content is still built and validated
  at authoring time and a lesson still says the same thing to everyone; what the server may do is
  **admit or refuse, and nothing else** — it "MUST NOT alter, assemble, reorder or personalise
  what is then served". Read that sentence before writing anything request-time: it is the line
  between a gate and a rendering server, and it is the whole of what was bought.

  Two consequences that will not be obvious. A secret can now exist at runtime, so principle V
  stops being satisfied by the absence of anywhere to put one and starts being a thing to get
  right. And `public/sw.js` still serves bytes built at build time on the learner's own device,
  which v2.0.0 does not merely permit but **requires** for what a learner has paid for: a
  precaution that fails to load in front of a blade is a safety failure, in those words.

## Where things are

| Path | What |
| --- | --- |
| `.specify/memory/constitution.md` | The rules. Read first |
| `docs/ROADMAP.md` | Every planned spec, in order, with its image budget |
| `docs/PENDING-REVIEW.md` | Every by-hand task left across the specs. **Not unfinished code**: what no gate can establish |
| `docs/DEVELOPMENT.md` | Setup, the gates, publishing, dependency justifications |
| `specs/<nnn>-<slug>/` | One spec: spec, plan, research, tasks, contracts |
| `tools/imagery/` | The authoring tool: the only code here that can generate an image |
| `imagery/ledger.jsonl`, `imagery/budgets.json` | What was produced and what it cost; what each spec may spend |

## Learner progress

Added by spec 007. The facts that are easy to get wrong:

- **The shape version lives in the key's NAME**, `crafts-course.progress.v2`, not only in its value.
  A reader therefore only ever opens its own key and never has to decide what to do with a record it
  cannot parse. That is what makes FR-008 — an unreadable record is left byte-for-byte alone —
  structural rather than something the code must remember. A future `v3` writes to its own key.
- **No function replaces a record.** Every write is read-merge-write: `completed` unions, `finished`
  ors. Last-write-wins over a union loses nothing; over a replace it loses everything the other tab
  did. There is deliberately nothing to call wrongly.
- **The reset removes the spec 004 keys too, and must.** They are left in place in every other
  circumstance, so if the reset spared them the next read would migrate them back and resurrect what
  the learner destroyed. There is a test that fails exactly that way when the line is removed.
- **A step is completed by activating the control that leaves it**, never on arrival. A learner who
  opens step 5 by its address has not done steps 1 to 4. A lesson is finished only when the learner
  says so on the last step.
- **This course navigates with plain anchors, so every step is a whole page load.** Anything that
  needs to survive a step change cannot live in a module variable. Research D7 assumed otherwise and
  a real browser disproved it.
- **`summariseLessons` is one function called with different lists**, once per unit and once for the
  course. Two functions could disagree about the same thing.
- **There is no time anywhere in the stored record and FR-006 forbids adding one.** Completed steps
  are a set and sets merge by union. `tests/unit/progress-store.test.ts` scans the stored bytes for
  anything that looks like a date, an epoch or a field named for a clock.
- **`scripts/check-no-exfiltration.mjs` scans `src/`, not `out/`,** for network primitives. Next.js's
  own runtime contains `fetch`, so a scan of the built output would have to pass something it cannot
  distinguish from an exfiltration. It is an argument from absence over this project's own code.

## Printable templates

Added by spec 008. The facts that are easy to get wrong:

- **One user unit is one millimetre, and everything else follows.** A template declares `widthMm`;
  its file declares `width="<n>mm"`, `height="<m>mm"` and `viewBox="0 0 <n> <m>"`. From that single
  line the drawing is provably its declared size at natural scale, the measuring square is literally
  `100` wide, and a declaration that disagrees with its drawing is a string comparison away from
  being caught. Break any of the three and `tests/unit/template-files.test.ts` names the declaration,
  all three file values and which disagreed — in one assertion, because "mismatch" would leave an
  author guessing which of three numbers to change.
- **`svgDimensions` discards units and must not be widened.** It reads the `viewBox` first, which is
  unitless, and otherwise matches `width="(\d+)`, dropping any suffix: `width="120mm"` reads as
  `120`. That is correct for its job — pixel dimensions so a step image cannot move the instruction
  as it loads — and useless here. Widening it would change what `width` means for fifty-four
  photographs to serve four drawings.
- **The size check is a test, not a script, and that is not laziness.** It needs `src/content` and
  the filesystem at once. A script under `scripts/` cannot import content, because Node's type
  stripping resolves specifiers literally; a tool under `tools/` may import `src/core` only, by rule
  R8. A test may do both.
- **The square is drawn into every file and its label is locale-neutral.** Composed at print time it
  would be missing from the copy a learner downloads, which FR-035 forbids. It reads `100 mm` and no
  word: one file serves both locales, and the decimal separator differs — 3.94 against 3,94 — so the
  inches live in the page text where each language writes them its own way.
- **No field holds the verb.** What a learner does with a sheet comes from `kind` out of the message
  catalogue, resolved in `src/app/template-sheet.ts`. There is nowhere an author could write *cut
  around this* on a size guide, which matters because the five basic shapes are rolled between the
  palms. The kind is a closed union in `core` even though spec 002 forbade one for crafts: a new
  craft needs no new code, a new kind needs the interface to do something it does not do.
- **Origin is declared in `imagery/origins.json`, never inferred.** The old inference — paid for
  means generated, unpaid means fixture — could not tell a shipped drawing from a test placeholder.
  `imagery:generate` writes its own declaration before rebuilding the manifest, because the manifest
  refuses an asset nobody declared.
- **The template block goes after the image and before the instruction**, which is after the
  precaution. `tests/built/precaution-order.test.ts` must pass untouched — but **it does not fail
  when the block moves above the precaution**, and cannot: it asserts precaution-before-instruction,
  which moving a template does not disturb. That half lives in
  `tests/built/template-print.test.ts`, which also asserts that a page carrying *both* exists before
  asserting anything about their order. Exactly one step in the course has both — the one that cuts
  a disc with a craft knife — so without that guard the assertion would one day examine nothing.
- **184 × 254 mm** is A4's width and US Letter's height, less a 12.7 mm margin, rounded down. The
  margin in `global.css` and the limits in `numbers.ts` are one decision in two places: change the
  margin alone and `R-TEMPLATE-TOO-LARGE` becomes quietly wrong. A built test asserts the pairing.
- **`@page` names no paper size, ever.** `size: A4` makes a browser scale a Letter sheet to fit it,
  which is the failure this whole spec exists to prevent.
- **Printing hides everything that is not the sheet, and getting that right needed a browser.** The
  first rule hid every direct child of `body` that was not `.print-root`, a class nothing carried, so
  it hid `main` and printing would have produced a blank page. Every other gate was green. The rule
  now asks the question that holds at any depth — hide what is neither a sheet, nor inside one, nor
  an ancestor of one — using `:has()`.
- **The screen stylesheet needs `height: auto !important`.** An inline style beats a stylesheet, so
  the inline millimetre height survived while `max-width: 100%` capped the width, and at 375 pixels
  the drawing rendered squashed. Scoped to `screen`, so paper keeps its millimetres.
- **`specs/002-content-model/data-model.md` is a live registry, not a historical record.**
  `tests/unit/optional-fields-documented.test.ts` reads it and requires a row for every
  `readonly x?:` in `src/core/content`. A new optional field there means a new row in that file.

## The design library

Added by spec 009. The facts that are easy to get wrong:

- **`W-UNUSED-DEFINITION` has never covered decorations, and still does not.** Its three reporting
  loops walk materials, tools and templates; a decoration no lesson produces is invisible to it, and
  it is a *warning* besides, where FR-006 requires a refusal. That is why
  `R-DECORATION-NOT-PRODUCED` is a new error rule in `references.ts` rather than an extension of it.
  Occasions are in the same position and are still uncovered: FR-014 keeps an unreferenced occasion
  out of the interface, and the catalogue half is recorded in the honest table, not checked.
- **`designEntries` takes a course and a catalogue, never a `ContentBundle`.** The bundle is declared
  in `src/core/validation/types.ts` and carries an asset manifest this function has no use for;
  taking it would make the engine depend on the validator's vocabulary for nothing. The engine
  imports it nowhere, and that is worth keeping.
- **The engine omits a decoration nothing produces silently**, which is why
  `tests/unit/design-entries.test.ts` asserts the *count* against the catalogue before asserting
  anything else. Remove the rule from the list and that one assertion fails while the other ten pass.
  The same guard spec 008 added before asserting an order.
- **The filter controls render only after mount, and a built test asserts their absence.** Filtering
  is client-side work over data already on the page, so without scripts the state can never change,
  and a control a learner can click that does nothing is worse than no control. `<select>` in the
  built bytes *is* such a control. Rendering them the ordinary way makes
  `tests/built/design-library.test.ts` fail, which is how we know the assertion is load-bearing.
- **FR-014 narrows each list on its own and never the pairs.** A learner can therefore still choose a
  combination no single design answers — cold porcelain and beginner, today — and that is exactly
  what the empty result is for. Narrowing the pairs too would leave FR-015 describing nothing. One
  consequence: cold porcelain cannot be asked for on the wedding page at all.
- **The made mark is read in the browser, and research D8 said otherwise.** D8 put the derivation in
  `src/app`; that layer runs at build time, before any learner exists, so the flag would be `false`
  for everyone forever — confirmed by building it that way and finding the label only inside the
  script payload. `src/app` owns the mapping from a design to the lessons that teach it; the
  component owns the reading. Nothing here writes: spec 007 owns the key, the merging and the
  clearing, and `tests/unit/progress-store.test.ts` must keep passing untouched.
- **A template has no address, so the library links to a fragment.** `TemplateSheet`'s root carries
  `id={id}` — the template's own identifier out of the content — and the library builds
  `/{locale}/lesson/{lesson}#{template}` from the same declaration. The heading keeps
  `template-${id}` for `aria-labelledby`, because two elements cannot share one identifier. This is
  the one thing spec 009 changed outside its own files.
- **The address keeps an `occasion/` segment, and that does not contradict spec 004.** Spec 004
  removed a segment naming a thing that can *change* — the unit a lesson sits in. This one names the
  identifier's *kind*, which cannot, and without it a future page per design would collide with an
  occasion of the same name in the same slot.
- **`generateStaticParams` enumerates the occasions some design declares**, not the catalogue's
  occasions. An occasion nothing references gets no page. That cannot be tested against the real
  content — every declared occasion is referenced today, so such a test would examine nothing — so
  `tests/unit/design-occasions.test.ts` uses a fixture and says why in the test.
- **The budget arithmetic leaves the total alone.** Spec 009 went from 45 images and $0.45 to **6 and
  $0.06**, and the other 39 and $0.39 moved to a new roadmap entry, **013 · Design catalogue
  growth** — they were counted twice, once here and once as content that does not exist. The total
  stays **140 images and $1.40**. `imagery/budgets.json` and the table in `docs/ROADMAP.md` move
  together or `check-imagery-budgets.mjs` names the specification and the file that lacks it. It
  matches three-digit rows only, so the `**Total**` row is invisible to it and is kept by hand.
- **`decoration.image` is required and reuses `StepImage`.** A third type of the same shape would be
  a third place for the same obligation. Required rather than optional because an optional picture
  would let a check pass by examining nothing — and it needs no row in
  `specs/002-content-model/data-model.md`, which registers optional fields only.

## Practice checkpoints

Added by spec 010. The facts that are easy to get wrong:

- **The answer is named by the option's identifier, so two classes of mistake have no shape.** A
  question declares `answer: EntityId`; there is no correctness flag to set on none or on all, which
  removes *no correct answer* and *every answer correct* at once and leaves exactly one rule,
  `R-ANSWER-NOT-AN-OPTION`, for a name that matches nothing. Four more states are unrepresentable the
  same way: no question, fewer than two options, a comparison with other than two, and a comparison
  option with no picture. Do not add a flag.
- **The record is a set of identifiers under its own key, deliberately outside
  `crafts-course.progress.`** That prefix is swept by spec 007's `legacyKeys` and read by
  `migrateLegacy` as spec 004 lesson records, so a checkpoint record there would be read as a
  lesson's position or swept away depending only on its suffix. `crafts-course.checkpoints.v1` holds
  the questions answered **correctly** and nothing else: no chosen option, no attempts, no score, no
  clock. A wrong answer has nowhere to go, which is what makes FR-019 a property of the data.
- **`checkpoint-answers.ts` keeps its own copy of `storage()`, and the direction is forced.** FR-030d
  puts the guarantee inside `clearAllProgress`, so `lesson-progress.ts` imports this module's
  clearer; importing back would be a cycle the dependency gate refuses. A parity test pins the two
  copies to the same answer and says in its own body that it cannot make a future fix reach both.
- **`tests/unit/progress-store.test.ts` cannot prove the reset clears this record.** Its
  `never touches a key belonging to another version` calls `clearAllProgress` and knows nothing
  about the new key, so it passes whether the line is there or not — confirmed by removing the line
  and watching it stay green. `tests/unit/checkpoint-answers.test.ts` is the test that fails.
- **`R-CHECKPOINT-NO-COMPARISON` arrived two phases after the other four, and the gap was the
  point.** Until the twelve pictures existed no checkpoint had a comparison, so the rule would have
  failed every build in between. Spec 007's lesson: a check unable to resolve anything yet cannot
  join lint before the thing it checks.
- **The chooser renders only after mount, and the built assertion is scoped to the checkpoint's own
  region.** A page-wide *no `<button>`* would be hostage to whatever the layout adds next — a lesson
  page already carries a keep-awake button and a finish control — and would be loosened by whoever
  hit it. The region is matched by the CSS-module class **suffix**, because Next.js hashes the name:
  the built page carries `Koo-BG_checkpoint`. Proven load-bearing by rendering the chooser the
  ordinary way and watching the failure name `<button`.
- **`StorageNotice` is silent on a checkpoint page and always will be.** It reads
  `progressWriteFailed()`, a module variable set only by spec 007's own writes, and every page here
  is a whole load. Nothing on a checkpoint calls those, so the flag starts false. `CheckpointView`
  therefore reads `canStore()` and renders `storage.cannotSave` itself — the same sentence, passed
  in as a plain value, never re-worded. **The quickstart found this; every gate was green.**
- **The answered mark is read in the browser, never in `src/app`.** Spec 009 proved by building it
  that a derivation there runs before any learner exists. The page hands the component a lesson
  identifier; the component reads the record.
- **The address carries no unit segment and no question position**, and `generateStaticParams`
  enumerates **every** lesson with no filtering, because the field is required. That is the second
  dividend of required over optional: spec 009's occasion route needed `occasionsWithDesigns()` to
  keep an unreferenced occasion from getting a page, and there is no analogue here.
- **Spec 004's page-count formula changed and stayed a formula.**
  `2 × (1 + 2 × lessons + steps)`, because every lesson now has a checkpoint page. A literal count
  would have been "corrected" by whoever next hit it, with nothing saying which pages the extra
  twelve were.
- **Every candidate fault overlapped a text question already written, and the maintainer was told
  before choosing.** The shortlist and the twelve questions came from the same source — what each
  lesson's steps and tips warn about — so in `basic-shapes` and `simple-figure` a learner meets the
  same fault twice, once in words and once in a picture. Recorded in `faults.md`, not discovered
  later.
- **No question names a hazardous step, so FR-022 has nothing to bite on yet.** Three lessons declare
  a hazard; none of the eighteen questions names one. The test is written as a count that fails the
  day one does, with the vacuity stated rather than dressed up as coverage.

## The final project and the personal gallery

Added by spec 011. The facts that are easy to get wrong:

- **`Course.finalProject` is required, and no field this feature adds is optional.** That is the
  fourth time the answer has been *required* — spec 006's lesson cover, 009's decoration picture,
  010's checkpoint — and it is what keeps `specs/002-content-model/data-model.md` needing no new row
  and `tests/unit/optional-fields-documented.test.ts` green with an empty diff. FR-002a says a
  project *may* declare worked examples; the type says *does*, which is a deviation recorded in
  `plan.md` and not an oversight.
- **`R-DECORATION-NOT-PRODUCED` must never grow to include the project.** Its message says a learner
  cannot make what nothing *teaches*, and a final project teaches nothing — it is what a learner
  attempts once the lessons are behind them. Adding `finalProject.produces` to its produced set would
  let a decoration that only the project names pass a rule whose entire purpose is that no lesson
  teaches it. The reason is a comment in the rule itself, not only here.
- **The asset loop and the text loop have each now been found short FOUR times** — lesson covers in
  006, decoration pictures in 009, comparison pictures in 010, the project's five pictures now. In
  009 the build accepted an unknown asset and a blank Spanish alternative text until the loops were
  grown. Each loop records its own count, because that is where somebody adding a reference will read
  it.
- **No new reference rule was needed, which was a surprise.** `kindsOf` in `references.ts` already
  registers `lesson` and `decoration`, so growing one loop made `R-DANGLING-REF` cover both halves of
  FR-004. A separate `R-CHECKLIST-LESSON-UNKNOWN` would have been a second rule saying what one
  already says.
- **`crafts-course.gallery.v1` sits outside the `crafts-course.progress.` prefix**, so spec 007's
  sweep cannot reach it — which is exactly why FR-022 needs an explicit `clearGallery()` line in
  `clearAllProgress` and could never have been a consequence of the sweep. That line and its import
  are the only change this feature makes to spec 007's code.
- **`progress.cannotBeUndone` could not be re-worded, and the plan said to re-word it.** Both clear
  controls pass it — the lesson-scoped one on every lesson page and the everything-scoped one on the
  course page — so re-wording it to mention the photographs would have made the lesson control claim
  something false. `progress.cannotBeUndoneWithGallery` is a new key used only where the scope is
  everything. `ClearProgress.tsx` is untouched; it already took `warning` as a plain string prop.
- **`addPhotograph` RETURNS whether it kept the photograph.** Spec 010's quickstart found that a
  module flag cannot survive a whole page load, which every page here is, so a page that never writes
  never sees one. A caller that uses a return value cannot miss it.
- **This is the THIRD copy of `storage()`, and the direction is forced the same way it was for spec
  010.** `clearAllProgress` imports this module's clearer, so importing back would be a cycle the
  dependency gate refuses. A parity test pins all three to the same answer and says in its own body
  that it cannot make a future fix reach all three. Extracting them is spec 012's work.
- **The three figures are an EQUALITY, not a bound.** `MAX_PHOTOGRAPHS × MAX_PHOTOGRAPH_CHARS ===
  MAX_GALLERY_CHARS` exactly, and the assertion names all three values and which pair disagreed, in
  one assertion, because "mismatch" would leave an author guessing which of three numbers to change.
  Spec 008 paired the margin and the limits the same way. They are in characters, not bytes, because
  characters are what `localStorage` counts; a byte figure would need the measured 1.3334 applied at
  every comparison.
- **The three figures are deliberately NOT exported from `src/ui/index.ts`.**
  `tests/unit/player-surface.test.ts` lists every export whose name begins with a capital, because
  that is what a component name looks like, and a SCREAMING_SNAKE constant entered that list as
  though it rendered something. Widening that filter would weaken the one check that makes adding a
  component visible. Import `./gallery-limits` directly.
- **An order assertion written as *returned equals declared* silently subsumes its count guard.**
  T054 was meant to drop a checklist item and fail the count alone; it failed the order assertion
  too, twice, until that assertion was narrowed to *relative* order. A guard that another assertion
  subsumes can never be shown to be load-bearing.
- **The gallery's controls render only after mount, and the built assertion is scoped to the
  gallery's own region** by CSS-module class **suffix**, because Next.js hashes the name. A page-wide
  *no `<input`* would be hostage to whatever the layout adds next and would be loosened by whoever hit
  it. Proven load-bearing by rendering them the ordinary way and watching the failure name `<input`.
- **`download` was already a shipped feature, and a blanket refusal would have failed the build on
  it.** `TemplateSheet.tsx` renders `<a download href={src}>` for spec 008's printable template. So
  `check-no-exfiltration.mjs` pins it by file **and by count** — a second anchor inside that same file
  passes the file check and is caught by the count alone, which is why the count exists. Found by
  running a grep, not by reasoning about it.
- **The reduction cannot be tested by a gate and nothing pretends otherwise.** jsdom does no canvas
  rendering, as it does no layout for spec 008's touch target. A gate establishes that a file over the
  limit is routed to the reducer, that a result still over it is refused, and that the figures agree.
  Whether the reduced photograph is still a recognisable picture is quickstart §3. Decoding, canvas
  and encoding are browser facilities; no dependency was added.
- **There is deliberately no `project.checklist.notYet` key.** A word for *not done* is precisely where
  FR-013 would break — the checklist must read as what the project needs, never as what the learner
  lacks — and the surest way to stop it being written is to leave nowhere to write it.
- **The address `/{locale}/project` takes no parameter**, so `generateStaticParams` enumerates the
  locales and nothing else. Every other localised route here needed a decision about which values get
  a page; spec 009's occasion route needed `occasionsWithDesigns()`. There is one final project.
- **`tests/built/built-pages.test.ts` passes UNCHANGED, and that is the guard.** It walks
  `out/{locale}/lesson` and `out/{locale}.html` only, so the project page sitting outside `lesson/`
  leaves its formula alone — and an unchanged `2 × (1 + 2 × lessons + steps)` is what proves no
  existing address moved.
- **Which stage each worked example shows was chosen before any prompt existed.** `stages.md` offered
  eleven candidates for four places, each naming the step it comes from; the maintainer chose A, G, J
  and F on 2026-12-31, and `prompts.md` was written from that. A picture of the wrong stage passes
  every automated check there is.

## Accessibility, performance and offline

Added by spec 012. The facts that are easy to get wrong:

- **Three times in one spec, prose was counted as code.** A storage key mentioned only in a comment
  passed the key-parity test; the words *transition* and *animation* in a stylesheet comment counted
  as motion; and the worker's own header, which explains that `fetch(` is counted, made the file
  violate itself. Every check that counts occurrences in this project now strips comments first. A
  check that cannot tell prose from code either fires on nothing or fires on everything.
- **`public/` is examined by `check-public-shipped.mjs`, and before spec 012 by nothing at all.**
  Not the exfiltration check, whose `SOURCE_DIR` is `src`; not dependency-cruiser; not Biome. That
  made the network prohibition a property of *where a file sits* rather than of what it does. Assets
  are identified **positively** from the manifest, never by extension — an allow-list passes a
  `.webp` nothing declares, which is what spec 009's build did.
- **`fetch(` is pinned to `public/sw.js` by file AND by count.** Spec 011 invented that shape for
  `download` in `TemplateSheet.tsx`; the count exists because a second occurrence in the pinned file
  passes the file check alone. It caught the real worker on its first run.
- **The exfiltration check knew ONE storage key of four until spec 012**, and the one it did not
  know held the photographs. Its header had claimed otherwise since spec 011: the `src/` half was
  true, the built-output half never learned. `src/ui/storage-keys.ts` is now the one declaration and
  `tests/unit/storage-keys-known.test.ts` fails with **the key that is missing**, never a count.
- **The parity test could not be deleted, because it was never a file.** It is a `describe` block
  inside `gallery-store.test.ts`. It stayed, as contract C7's refusal 18, and lost its limitation:
  `storage()` has one copy now, in `src/ui/storage.ts`, which imports nothing — a leaf is not in the
  cycle between `clearAllProgress` and the two clearers. `globalThis.localStorage` appears in
  exactly one file in `src/`.
- **The performance problem is the framework, not the course, and FR-013a was narrowed on the
  record.** Every page references 598–606 KB of JavaScript; the spread across the whole application
  is **8 KB**; the only chunk holding a storage key is 39 KB. The constitution names Next.js as the
  stack, so the available reduction is a fraction of 8 KB. **No reduction was attempted**, because
  the only way to make that number fall would be to change what is measured.
- **The per-step budget was set from a sample and the check caught it on its first run.** 700 KB
  came from one page measuring 680 KB. Across all 96 steps: min 656, median 680, **max 744**, with
  fourteen over 700 — the whole spread being the photograph, 32 KB to 118 KB. It is 780 KB now. That
  is a figure corrected before it landed, **not a budget raised to pass a build**, and the script's
  header says so in those words.
- **The focus check refuses removal, not `outline: none`.** A blanket refusal is the check that gets
  loosened by the first person with a legitimate reason, and a check loosened once protects nothing.
  Refusal 13 asserts that `outline: none` **with** a replacement is accepted — that half is what
  proves it is not blunt. Its first version passed a control with no indicator at all, because
  `outline\s*:\s*(?!none|0)` backtracks `\s*` to zero and puts the lookahead in front of a space.
- **`TemplateSheet`'s `h3` was NOT correct, and the plan said it was.** The built test named six
  pages going h1 then h3: the three steps that carry a template, in both locales. A step with no
  template has only an h1. The course skipped a level on **seven** pages, not one. Its `id` is
  untouched — spec 009 needs `template-${id}`, and the level is part of neither that nor the
  fragment the design library links to.
- **A skip link pointing at nothing focuses nothing.** The link is rendered by two layouts; the
  target is `id="main-content"` on the `<main>` of **eight** pages, and the layouts render no
  `<main>`. Two decisions in two places — spec 008's margin-and-limits shape — and the unpaired
  failure is worse than a mismatch, because a learner presses a key, is told nothing, and is worse
  off than with no link. `out/404.html` and `out/_not-found.html` are excluded **by name**: they are
  the framework's own pages, outside both layouts.
- **Offline is network-first, and that is a safety decision rather than a preference.** Three
  lessons declare hazards and the precaution precedes the instruction by design, checked at four
  points including byte offsets. A corrected precaution reaching an online learner late would defeat
  all four, so that state is **unrepresentable**, not merely unlikely. It costs a faster first
  paint, always. **No ceiling and no eviction**: the course is finite, unlike spec 011's gallery.
  **Re-measured by spec 013: 34.0 MB**, where spec 012 measured 6.63 MB — 16.6 MB of photographs and
  drawings, 13.7 MB of markup across 401 pages, and 671 KB of shared code stored once. Spec 013's own
  specification estimated about 16 MB and was wrong by a factor of two, because it counted the added
  photographs and forgot that the HTML and the route payloads grow with the PAGES. The decision is
  unchanged and the reasoning is restated rather than inherited: 34.0 MB is still a known maximum,
  which is what distinguishes it from a gallery a learner can always add to.
- **No gate in this project runs the service worker.** jsdom has no Cache Storage and no network, so
  it never executes in any check — unlike spec 011's reduction, where a gate could at least
  establish routing. What is checked: it ships, it is network-first, it writes nothing unsuccessful,
  it holds no key and no foreign host, and `clearAllProgress` does not name the cache.
- **The after-mount assertion is scoped by CSS-module class SUFFIX, and its first version named all
  131 pages.** `serviceWorker.register` is in the script payload of every page, which is how the
  component runs at all; the payload is not markup. It now looks for a rendered `_offlineNotice`
  class, and carries a **counterpart** asserting that `_skipLink` *does* appear on 100+ pages — so a
  change in the hashing convention cannot make it match nothing and prove nothing.
- **`images: { unoptimized: true }` is not debt and spec 001's row is closed.** A static export has
  no server, so request-time optimisation cannot run; `tools/imagery/optimise.ts` already encodes
  WebP at quality 82, and the 77 photographs run 24–118 KB, median 52 KB. The roadmap's "image
  pipeline tuning" was already true. There was nothing to tune.
- **Reduced motion is a guard, not a fix.** `transition`, `animation`, `@keyframes` and
  `scroll-behavior` are at zero once comments are stripped, so a `prefers-reduced-motion` block
  would honour a preference there is no occasion to honour — the unverifiable claim principle V
  forbids. The check names that media query as the obligation arriving with the first animation.

## The design catalogue

Added by spec 013, the largest content change this project has had: six designs to **45**, six
lessons to **19**, one unit to **six**, 77 pictures to **259**. The facts that are easy to get wrong:

- **A decoration taught by its own lesson costs TWELVE pictures, not one, and the roadmap's 39 was a
  count of pictures mistaken for a count of decorations.** Every lesson file declares exactly eleven
  assets — one cover, eight step photographs, two comparison pictures — and the decoration adds a
  twelfth. Spec 009 moved the catalogue picture here and left the lesson's eleven behind, so the
  entry inherited a budget that bought three decorations. Thirty-nine in thirteen lessons of three
  pieces each is 13 × 11 + 39 = **182**, and the roadmap total went from 140 and $1.40 to **283 and
  $2.83**.
- **Three pieces to a lesson is a ratio a reader can VERIFY, not a `produces` list grown to fit a
  budget.** A rosebud is a rose stopped at step 4; a filler blossom is the same cutter at half the
  size. `R-DECORATION-NOT-PRODUCED` cannot tell a lesson that teaches a piece from one whose list was
  lengthened, so the only defence is that the steps really work each piece — which is a row in the
  honest table and a person's job in the quickstart.
- **`W-UNUSED-DEFINITION` is PROVEN not to walk occasions.** Phase 1 declared four unreferenced
  occasions and the gate stayed silent; the same phase's two materials and three tools produced five
  warnings and turned it red. So an occasion nothing serves is reported by nothing at all and simply
  gets no page, which is why FR-012's floor had to be `tests/unit/catalogue-coverage.test.ts` and not
  a rule.
- **A warning turns the gate red even though it stops no build.** `assertContentValid` throws on
  errors only, and research D4 concluded from that it was safe to declare vocabulary before the
  lessons that use it. `tests/integration/real-content.test.ts` asserts the real content has no
  errors **and no warnings**, and nobody can skip it. Every material and tool therefore lands in the
  phase whose lessons use it: `foam-pad` and `leaf-cutter` in unit 2, `scissors` in unit 3,
  `floral-wire` and `acrylic-paint` in unit 6.
- **`floral-wire` is why three FONDANT decorations are inedible, and the paste is exactly what will
  make somebody reach for `true`.** Edibility is declared on the material and restated by the
  decoration. The reason is a comment on the material itself, not only here.
- **`R-SUBSTITUTE-EDIBILITY` fired five times, on the same reflex each time.** Writing
  `substitutes: ['cold-porcelain-paste']` under a fondant lesson is natural and it is a **promise
  that the result can still be eaten**. The tip saying the technique also works in cold porcelain
  stays: advice is not a substitution.
- **FR-015 is no longer reachable from the whole library, and that is this specification working.**
  Spec 009 named cold porcelain with beginner as the combination nothing answers; a beginner lesson
  in cold porcelain now answers it three times over, and every other offered pair is answered too.
  The empty result survives on an **occasion page**, where each list is narrowed to that page's
  designs and the pairs still are not. `tests/unit/design-filters.test.ts` searches the whole library
  and then every occasion and fails if no surface anywhere can produce it.
- **`engine-craft-free` matched SUBSTRINGS, and two ordinary nouns broke it.** A `Star` and a `Bell`
  in the catalogue made it find "star" in `start` and "bell" in `aria-labelledby`, reporting four
  files that know nothing about any craft. It matches word boundaries now, case-sensitively so
  camelCase is still caught, and it was re-proven load-bearing by appending `fondantPaste` and
  `'cold-porcelain'` to `src/engine/position.ts`. **The content was not renamed to suit a check.**
  This is the fourth check here that could not tell an ordinary English word, or prose, from code.
- **Six literal count guards could not survive growth.** Six lessons, six comparisons, twelve
  pictures, six decorations, four sheets. A literal has to be raised once per unit, and each raise is
  indistinguishable from one that hides a comparison that went missing, so they are derived now with
  the floor the literal was really setting. `content-edibility` fails **with the decoration's name**.
- **A lesson that teaches three pieces appears under three cards**, so its name is no longer unique
  on the design library page and `getByText` found multiple elements. The guard is unchanged — the
  name links to that lesson's address — and no longer depends on one design per lesson.
- **The letter sheet is a SIZE GUIDE, where the plan said outline.** An outline carries one letter and
  a learner's initial is their own, so the A would be help for one learner in twenty-six. What every
  letter needs is the height and the stroke width, held against a piece rather than cut around, which
  is the distinction `kind` exists to carry. The plan's prediction that
  `tests/unit/template-files.test.ts` would need a new case was wrong: it is `describe.each(TEMPLATES)`
  and picked the fifth sheet up with no edit.
- **Spec 010's vacuous FR-022 assertion came due.** It read `expect(hazardous).toEqual([])` and its
  own comment promised to fail "the day a question names a hazardous step". Five of the new lessons
  declare a blade or wire and two of their questions name such a step, so no option may now reproduce
  its step's precaution, in either language, with a non-empty guard. It sees a **copy**, never a
  paraphrase, and nothing here can see a paraphrase.
- **`check-claims` counts a digit in learner-facing text as a claim about the world**, so a
  checkpoint reason saying "step 2" is a defect. It cannot tell a step reference from a measurement
  and should not try; write "this lesson" or "at the start".
- **The content model needed NOTHING.** `git diff --stat main -- src/core src/engine src/ui src/app
  scripts tools` is empty across the whole specification, and no optional field was added — the
  seventh consecutive specification for which `tests/unit/optional-fields-documented.test.ts` passes
  with an empty diff.
- **A test asserted the inference the constitution forbids, and had done since spec 006.**
  `content-edibility` read `decoration.craft === 'cold-porcelain' ? false : true`. Edibility belongs to
  a MATERIAL; deriving it from the craft is what principle VI rules out. It was true of every
  decoration while every fondant piece was made only of food, so it passed for four specifications
  while asserting the wrong thing. The three wired pieces are the counterexample, and the assertion
  now guards its own non-vacuity by requiring one to exist.
- **The first version of `catalogue-coverage` was VACUOUS and the refusal run caught it.** Its
  difficulty floor compared the difficulties some design answers against the difficulties the LESSONS
  declare — the same source, one step apart — so demoting both advanced lessons left nothing
  "declared" that was unanswered. It would have passed on `main`, against the very defect this
  specification exists to fix. The floor is `DIFFICULTY_ORDER`, the closed union in `core`.
- **A guard is a NET UNDER a rule, not a detector of its absence.** The plan expected that removing
  `R-DECORATION-NOT-PRODUCED` would make `design-entries`' count guard fail. It does not: with the
  content consistent, every decoration is still produced and the count still matches. Disabling the
  rule **and** adding an unproduced decoration fails three checks at once, which is the combination
  that matters. Refusals 1 and 2 — a decoration dropped from its lesson's `produces`, and one no
  lesson names at all — are what catch the rule going quiet, and both fail naming the decoration.
- **The stored course is 34.0 MB, and the specification estimated 16.** It counted the added
  photographs and forgot that the markup grows with the PAGES: 16.6 MB of pictures against 13.7 MB of
  HTML and route payloads across 401 pages. Spec 012's own figure is left where it was measured
  rather than rewritten, with a pointer to the new one, because falsifying a record is not a
  correction.

## Interface and momentum

Added by spec 014. The facts that are easy to get wrong:

- **The navigation is rendered by each page that carries it and NEVER by a layout, and that is
  forced rather than preferred.** Next.js layouts nest and cannot be removed by a child, so a
  navigation in the localised layout reaches every page beneath it — including the 304 step pages
  FR-008 excludes, which is 304 of the 403 this course builds. Research D1 settles it; T001 verified
  it by reading the layout, and refusal 3 proved it by putting the component there and watching two
  separate assertions fail at once.
- **`/{locale}/workshop` shipped in the SAME PHASE as the navigation, not with its contents.** A
  navigation whose four destinations include one that is not built is a control that leads nowhere —
  which is what FR-013b forbids for a section that does not exist yet, and is no better for one that
  does. Phase 2 shipped the page; phase 3 filled it.
- **Every momentum figure has two halves and the split is in the TYPES.** The catalogue's half is
  resolved in `src/app` into plain values; the learner's half is read after mount. Spec 009 put a
  derivation needing both into `src/app`, which runs before any learner exists, and shipped a flag
  that was false for everyone forever; 010 and 011 each recorded the same lesson. **This is the
  fourth time.**
- **A figure not yet known renders as NOTHING, and absent is not the same as empty.** Refusal 8
  renders a counter at build time and refusal 9 renders the container with nothing in it, and they
  fail on **different assertions**. Only one of the two is the requirement; an empty element is a
  shape that visibly jumps when the device answers.
- **`StepProgress` reads no record, which is a deviation from the plan.** Marking the completed
  steps needs a client component on the thinnest-budget page in the course. FR-008 keeps the
  navigation off exactly those pages to protect about 36 KB of headroom, so spending it to re-say
  what the position already says would undo the saving inside one specification. Position and total
  are content facts, so the bar is honest in the pre-rendered bytes and never changes after mount.
  It is `aria-hidden` because `StepNavigation` already says "Step 4 of 8" in words.
- **A finished unit is a permanent quiet state, and that is what makes FR-016 survivable.** A
  celebration that goes away has to remember being seen, and remembering is stored state the same
  document forbids. Nothing here is transient, so there is no key, no reader, no writer, no line in
  `clearAllProgress` and no test. It is also the only option where the interface never says anything
  it could not still mean on the hundredth visit.
- **TWO GUARANTEES THIS PROJECT BELIEVED IT HAD WERE HELD BY NOTHING, and a refusal that did not
  fail is how both were found.** Refusal 11 made the finished state dismissible by reading
  `crafts-course.milestone.seen` straight from `globalThis.localStorage`, and **the entire gate
  stayed green — 1,689 tests**. Nothing refused a second direct reader of `localStorage`, though
  spec 012's note states as a fact that there is exactly one; and nothing refused a storage key that
  `STORAGE_KEYS` never declared. `tests/unit/storage-single-reader.test.ts` now refuses both and
  fails naming **the file** and naming **the key**. Separately, nothing established that the skip
  link precedes the navigation: `accessibility.test.ts` pairs the link with its target and says
  nothing about order, which is the whole of what a skip link is for.
- **A refusal that passes is a finding about the check, and a refusal that passes for the wrong
  reason is a finding about the refusal.** The first attempt at refusal 7 computed `Date.now()` into
  an unused variable and `progress-store` stayed green — correctly, because it scans the STORED
  BYTES and a clock that is not stored is not a clock. The break was wrong, not the test.
- **The streak assertion MOVES THE CLOCK**, because calling twice in the same millisecond cannot
  tell a clock-reading figure from an honest one. `tests/unit/momentum-figures.test.ts` asks for the
  same answer a year later with the record untouched. Principle VI forbids manufactured urgency in
  those words, and a streak is the first thing anybody will propose adding later.
- **The arithmetic is a pure exported function with a lower-case name, on purpose.**
  `momentumFigures` takes a record and returns an answer, because *no figure ever falls* is a
  statement about two records and cannot be observed in a component. Lower-case because
  `player-surface` lists every export beginning with a capital, and spec 011 recorded that widening
  that filter would weaken the one check that makes adding a component visible.
- **FR-013b ships no markup whatsoever, so the only checkable property is how many destinations are
  really there.** The assertion counts four. A fifth — even disabled, even greyed — fails it, and
  also fails the dead-destination assertion, which reads the hrefs out of the navigation's own
  markup rather than from a list written in the test. A list in the test would be a second copy of
  the four, and a second copy agrees with the first until somebody changes one.
- **The dead-destination assertion's first version swept up spec 008's template downloads.** It
  sliced from the page's first `aria-label`, which on three lesson pages is not the navigation, and
  reported ten `.svg` files as dead destinations. A whole page is the wrong unit for a question
  about one component.
- **The plan predicted three tests would change; one did.** `accessibility` and `offline` both have
  EMPTY diffs — the first walks `out/` rather than asserting a count, so it examined the two new
  pages with no edit, and the second enumerates nothing route-shaped. Two it did not predict did
  change: `final-project`, whose gallery assertions moved page, and `checkpoint-questions`, whose
  `toHaveLength(11)` a twelfth key turned red. That literal is a floor now, for the reason spec 013
  recorded six times: a raise cannot be told apart from one that hides a key going missing.
- **The interface ate part of the headroom and the numbers are worth knowing before the next
  component.** Code **638 KB of 650**; heaviest step **759 KB of 780**, where 744 and about 36 KB of
  headroom was the figure before. Both gates pass. The stored course is **35.5 MB**, from 34.0.
- **109 message keys, not the 118 the specification stated**, and this added 28 against an estimate
  of about 26. 137 now. The count in the spec was of something else.
- **The two counts on the resume card pluralise with the i18n layer's own functions.** The figure is
  known only in the browser, so the whole sentence cannot be resolved in `src/app`; the two forms
  and the locale cross instead, exactly as `ProgressSummary` does. The first draft put a number
  beside a word with a space between them, which breaks the moment a language puts the number
  somewhere else.
- **`global.css` said a reduced-motion block would honour a preference "the unverifiable claim
  principle V forbids".** V is secrets; VI is Honest and Safe Instruction, where "Claims MUST be
  truthful" lives. Corrected by spec 014, which made the same slip in its own brief and caught it
  before the specification was written. This is the second time this file has been corrected against
  the constitution rather than extended.

## The installable application

Added by spec 015. The facts that are easy to get wrong:

- **The framework's own manifest convention FAILS this build, and that was established by running
  it.** A root `src/app/manifest.ts` under `output: 'export'` stops the build with
  `export const dynamic = "force-static" ... not configured on route "/manifest.webmanifest"`
  followed by `Failed to collect page data`. It also emits exactly one file, and a home screen shows
  one name for one installed origin while this course is bilingual. What works is a statically
  exported route handler at `src/app/(localised)/[locale]/manifest.webmanifest/route.ts` with
  `GET`, `generateStaticParams` and `dynamic = 'force-static'`, which emits two ordinary files. The
  route's own header carries that, so the next person does not try the convention again.
- **`id` and `start_url` hold the same string and are declared separately on purpose.** A browser
  recognises an installation by `id`; equal ids mean installing Spanish replaces English with **no
  warning and no error anywhere**. `scope` is `/`, deliberately WIDER than `start_url`, because a
  scope narrowed to the locale would throw a learner out of the installed application the moment
  they used the language switcher. No `orientation`: a learner props a phone at whatever angle
  their hands allow, and the absence is asserted rather than assumed.
- **The entry address links no manifest, and that absence is written into the layout itself.** It
  declares no locale and exists to ask which language; pointing it at either manifest picks a
  language for a learner on the one page whose purpose is not to. Linking one is the reflex, which
  is why `out/index.html` carrying zero `rel="manifest"` is a built assertion.
- **FR-028 said the untranslated title stood on "every built page", and it stood on TWENTY-ONE.**
  Counting the built pages by their real title: 403 total, 21 carrying the layout's, 382 carrying
  their own already-translated title from page-level metadata. The defect was real and a
  twentieth the size stated. The requirement is left as written, because falsifying a record is not
  a correction.
- **Nothing in this project catches a hardcoded document title, and refusal 17 proved it twice
  over.** `check-no-hardcoded-text.mjs` passes, because it examines visible text in markup and a
  `<title>` is neither. The gate did go red — on `lint/correctness/noUnusedVariables`, because the
  now-unused `messages` variable was left behind. That is an accident of the new code's shape, not
  a check on the title: on `main` the same string passed everything, for fourteen specifications.
- **A refusal exposed a defect in a check written four hours earlier.** Declaring an icon as a
  course asset made `check-public-shipped.mjs` report `4 application icons are pinned and 3 were
  found. Missing: ` — with an empty list. The counter was incremented inside the file loop, after
  the declared-asset branch had already `continue`d, so an icon that was also an asset counted as
  an asset and the failure said "missing" about a file that was present. It counts by membership
  now and names the contradiction on its own line. **The seventeen refusals are the only reason
  anybody looked.**
- **Nothing refused push, and FR-024 was a sentence until refusal 12.** Adding
  `Notification.requestPermission()` and `pushManager.subscribe()` to `src/ui/` passed the entire
  gate. `check-no-exfiltration.mjs` now carries five push patterns beside spec 011's six, because a
  push subscription registers an endpoint with a third party and hands it a key — it belongs there
  on its own terms, not only as the thing principle VI forbids. This is the **third** time a
  guarantee this project believed it had was held by nothing; spec 014 found two in one refusal.
- **The stored course is 31.1 MB, and the 34.0 and 35.5 MB this project has quoted since spec 012
  measured OCCUPANCY.** Summing the files' lengths gives 31.13 MB; rounding each of 1,896 files up
  to a 4 KB cluster gives 35.71 MB, which is where 35.5 came from. A Cache Storage holds bytes, not
  clusters, so 31.1 MB is the figure that describes a learner's device. The earlier measurements
  are left where they were made; `docs/PENDING-REVIEW.md` T117 is corrected, because it asks a
  person to judge that number.
- **`git diff main` in this repository can compare against a branch that lacks a whole**
  **specification.** Local `main` sat at `dc1ecdc` while `origin/main` carried spec 014 at
  `3c2d4c8`, so four untouched test files appeared as `new file` and the must-pass-untouched check
  looked broken. Use the merge base with `origin/main`; all fourteen are EMPTY against it.
  **Corrected by spec 016: this entry said "fifteen commits behind".** Measured after the merge,
  `git rev-list --count dc1ecdc..3c2d4c8` is **1** — one squash merge, which is why a single commit
  could hide fourteen specifications’ worth of work and why the wrong number looked plausible. The
  finding stands; the figure did not. Spec 015’s merged pull request and commit message still say
  fifteen and are left alone, because falsifying a record is not a correction.
- **No component was added and `src/ui/index.ts` is untouched at twenty-four.** That is the
  expected outcome rather than luck: a manifest renders nothing, FR-025 refuses an install control,
  and the two `<link>` elements come from the metadata API. Worth saying out loud, because a
  specification that adds an interface feature without adding a component is what somebody would
  later cite to call `player-surface.test.ts` noise.
- **XML forbids `--` inside a comment, and this project's colour tokens are named `--clay` and
  `--paper`.** Explaining the icon's colours in its own SVG comment made the file invalid, and
  `sharp` reported it as a corrupt header. The sixth time here that prose and code could not be
  told apart.
- **`tests/built/no-dead-ends.test.ts` walks every built page and found nothing**, which is the
  expectation holding rather than the finding. All 401 non-framework pages already carry a way out.
  It proves an anchor EXISTS and never that it is the one a learner wants: a page could satisfy it
  with a single link to the language switcher and still strand somebody on step 4 of 8.
- **Neither budget moved.** Code 638 KB of 650 and heaviest step 759 KB of 780, identical before
  and after; 403 pages; both manifests together are 1,379 bytes and the four icons 54 KB, none of
  which is JavaScript or lands in a page.

## Interface surfaces

Added by spec 016. The facts that are easy to get wrong:

- **The approved mockups shipped a WORKING STYLESHEET, and this is the first specification in this
  project with a reference implementation.** `specs/014-interface-and-momentum/mockups/style.css`
  is 7.5 KB of hand-written CSS that produced the five pictures the maintainer approved, and
  `_tabs.html` holds the hub's four icons as real SVG. Most of `research.md` was **read off those
  files rather than decided**, including the ring's radius, stroke and dash arithmetic. Read them
  before inventing a value.
- **The precaution's third tint ALREADY EXISTED, was already used, and already had its contrast
  recorded.** FR-002a asked for one to be "decided here rather than read off a picture", because
  no mockup shows a hazardous step — but `--warning-ink`, `--warning-paper` and `--warning-edge`
  have been in `global.css` since spec 012, `player.module.css` has rendered all three since spec
  004, and `global.css:217` already carried the 13.50:1. The clarification question asked the
  maintainer to choose a third tint and the option they chose was the one already in the code.
  **Nobody knew when the question was written.** Check before asking.
- **Tinting the tip REVERSES A DELIBERATE SPEC 004 SAFETY DECISION, and the reversal is written
  into `player.module.css` rather than recorded only here.** The rule it replaced said in so many
  words: *a tip is quiet and plain, so it cannot be mistaken for the box above* — and the box above
  is the precaution. Three lessons declare a blade or wire. What keeps them apart is now three
  signals and only the first is colour: hue, the precaution's 4 px edge, its uppercase label.
  **Whether that is enough is quickstart scenario 2 and no gate here can answer it.**
- **Replacing the navigation's dot with an icon NEARLY REMOVED A GUARANTEE NOTHING WOULD HAVE
  CAUGHT.** The dot was filled for the current destination and hollow for the others, which was the
  whole non-colour signal for *which section am I in*. An icon is the same icon whether or not you
  are standing in it. Nothing in this repository measures a colour or renders a layout, so the
  gate would have stayed green. A heavier stroke and a heavier label replace it.
- **The hub's four icons cost ZERO against the 650 KB code budget**, because `SiteNavigation.tsx`
  carries no `'use client'` and is therefore pre-rendered. 807 bytes for all four, 15.0 KB of HTML
  across nineteen pages. That measurement is what chose inline SVG over a sprite in `public/`,
  which would have needed a third pin in `check-public-shipped.mjs`. They were **copied from
  `_tabs.html`, not drawn**.
- **A page per unit does NOT reverse spec 004, and the clarification question that proposed it said
  it did.** Spec 004 removed the unit segment from a **lesson's** address, because a lesson
  identifier is unique within its kind and a unit above it would break every bookmark when a lesson
  moves. Lessons keep `/{locale}/lesson/{id}`. This is a page **about** a unit — the shape spec 009
  established for the occasion pages. 403 pages became **415**.
- **`ProgressMeter` is ONE component where the plan said two, and it is called a meter because it
  draws both shapes.** `ProgressSummary` and `UnitProgress` already read the learner's half per
  unit, so a unit card was missing only its bar, which is the ring's proportion drawn flat. The
  reading was **extracted** into `src/ui/progress-reading.ts`, never copied: three copies of
  `storage()` took three specifications to undo.
- **THREE REFUSALS DID NOT FAIL, AND EACH WAS A FINDING ABOUT THE CHECKS.** Turning an occasion
  chip into a `<button>` — which builds six pages and links to none of them — passed the entire
  gate at 455 tests. Adding an *all* chip that leads nowhere passed at 457. Deleting the unit
  page's back link outright passed at 457, because the assertion meant to catch it was finding
  `href="/es"` **in the navigation bar**. Two new assertions in `design-library.test.ts` and one
  rescoping in `unit-pages.test.ts` close all three. This is the fourth specification running to
  find a guarantee held by nothing; spec 014 found two in one refusal and spec 015 found push.
- **Refusal 10 did not fail either, and that answers `docs/PENDING-REVIEW.md` T103.** Making
  `StepProgress` a client component that reads the record cost **1 KB** — code 640 → 641 KB, the
  step page unmoved at 763 KB — and both budgets still passed. So FR-023 is a **policy and not
  something the budgets enforce at this size**. The next component will not be stopped by a gate.
- **`built-pages.test.ts` counts FILES, not links.** Refusal 7 pointed every lesson link at a
  nonexistent address and it stayed green, correctly: its formula proves no page **moved**. Three
  other assertions caught the broken links, including `checkpoint-pages` and the new unit-page
  one. Do not ask it a question about hrefs.
- **A string handed to a client component is in the SCRIPT PAYLOAD, which is not markup — the third
  time here.** A new assertion searched a unit page for `Terminada` and found it as
  `"finishedLabel":"Terminada"`, a prop, while nothing a learner could see carried the word. Spec
  012 hit this with `serviceWorker.register` on 131 pages and spec 014 hit it again. Scope to
  `<main>` and match the CSS-module class **suffix**, because Next.js hashes the name.
- **`npx biome check --write` applies MORE than `npm run check` verifies.** It sorted imports and
  exports in six files nobody had edited, including `src/engine/index.ts`, which this
  specification declares untouched. All six were restored from the merge base. Check
  `git diff --stat` after running it with `--write`.
- **The shared surfaces are GLOBAL classes, not a CSS module, and that departs from the pattern on
  purpose.** A card, a panel and a chip appear on nine areas; as modules each would be re-declared
  per component, and six copies of one shape disagree the first time one is changed.
- **Thirteen of the fourteen must-pass-untouched checks have EMPTY diffs.** The fourteenth,
  `built-pages`, is one line: it samples the course page's heading as *a word in this page's own
  language*, and the heading's key was renamed when the page stopped listing lessons. **Its
  page-count assertion does not appear in the diff at all.**
- **Figures after this specification**: 145 message keys, from 141; **415** pages, from 403; code
  **640 KB of 650**, from 638; heaviest step **763 KB of 780**, from 759; 25 components, from 24;
  the stored course **32.12 MB** of bytes, from 31.13.

## Paid access

Added by spec 017, the first specification here with a server and the first to hold data about a
person. The facts that are easy to get wrong:

- **Next.js 16 renamed Middleware to Proxy, and the file is `src/proxy.ts`.** It defaults to the
  Node runtime. Writing `middleware.ts` gets no gate and no warning.
- **The static export was IMPOSSIBLE, not undesirable.** Next.js's own documentation lists Cookies,
  Redirects, Headers, Rewrites and Proxy as unsupported under `output: 'export'`, which is the gate
  in its entirety. `output: 'standalone'` replaced it; `out/` became `served/`, assembled by
  `scripts/assemble-served.mjs`, and fifteen built test files were repointed through one shared
  module. **The fifteenth was not predicted**: `tests/unit/check-no-generation.test.ts` fabricates
  the output directory, so the rename made its sandbox invisible and the script reported a clean
  pass over nothing.
- **"No new dependency" was never the constitution's rule, and the shorthand was retired here.** The
  rule is *"Dependencies MUST be justified: prefer the platform over a package, and a package over a
  bespoke implementation."* Fifteen specifications needed none, so the shorthand held. **In the end
  this one added none either** — not for Wompi, whose Web Checkout is a form and whose event is a
  SHA-256 of a concatenation, and not for email, because a provider's REST API reached with the
  platform's own `fetch` *is* the platform.
- **One session at a time is ONE FIELD ON ONE DOCUMENT**, never a registry. `currentSessionId`, with
  `previousSessionId` beside it so the displaced device can be told why rather than being
  indistinguishable from a stranger. The stated limit is that only the most recent displacement is
  recognisable.
- **The five session states of `data-model.md` §3 are FOUR.** A browser with no cookie cannot be
  told from a stranger, so a `signed-out` refusal would be a branch nothing could produce.
- **Removal cannot keep the entitlement document.** It is named by the address, and a blanked
  document named for a person still names them. The proof of purchase moves to a record named by
  the payment.
- **`fetch` FOLLOWS redirects, which is the sharpest line in `public/sw.js`.** A signed-out request
  for a lesson comes back as the landing page with `ok === true`; storing it files the sign-in wall
  under the lesson's own address, and the fallback then serves that to a learner who has paid,
  offline, for ever. `response.redirected` is what tells them apart — the status is long gone by the
  time the promise resolves.
- **The worker is now RUN by a gate, which spec 012 recorded that nothing did.** `self`, `caches`
  and `fetch` are handed in and the fetch handler is driven. It is still not a browser: `redirected`
  is set by the fake, so what is proven is that the worker *branches* on it.
- **The documented Web Checkout form cannot sit on a pre-rendered page.** A reference baked into
  those bytes is the same reference for every buyer, and the signature beside it signs that one
  reference. The button posts to `/api/buy`, which mints a reference, signs it and redirects —
  `method="GET"` puts a form's inputs in the query string, so it is the same request. Three
  dividends: the public key never reaches a browser, the signature is per attempt, and there is no
  client component.
- **Neither Wompi signature is an HMAC.** Both are a plain concatenation hashed with SHA-256, and
  `createHmac` is what anybody who has integrated a payment provider before will reach for.
- **`signature.properties` is read from the event and never hard-coded.** The provider says the list
  can change; a copy here would reject every genuine event from that day on, silently, the only
  symptom being that nobody who pays gets access.
- **The claim comes before the grant.** Two concurrent retries both granting is the failure that
  matters. Claiming last is safe only because `grantEntitlement` is itself idempotent by address,
  and relying on two things being idempotent when one ordering makes it one thing is how a defect
  waits.
- **`docs/PENDING-REVIEW.md` NUMBERS EACH SPECIFICATION'S TASKS FROM ITS OWN SEQUENCE, so an identifier
  is not unique in that file.** `T117` names one thing under spec 013 and another under spec 017. An edit
  that finds a row by its identifier alone lands in the first section that has one, which is the oldest,
  and **nothing reads that file**, so it lands silently — three of spec 013's records were overwritten
  that way and recovered from git. **Scope an edit to the section, never to the identifier.** The ids
  cannot be made unique: numbering per specification is what lets a specification's tasks match its own
  `tasks.md`.
- **`check-no-secrets.mjs` has no allowance for the public key and must not get one.** T067 planned
  it; the redirect being server-side means the key lands in no built file, and it is not
  `NEXT_PUBLIC_` so nothing inlines it. An exemption that exempts nothing today is a hole waiting
  for a value somebody puts there tomorrow.

### What the twenty-two refusals found

**Five did not fail, and four of those are findings about the checks.** That is the fifth
consecutive specification to find a guarantee held by nothing.

- **Refusal 1 passed: NOTHING ASSERTED THE MATCHER.** Excluding `es/lesson` from
  `config.matcher` would have left every Spanish lesson public with no gate in front of it, and all
  eighteen gate assertions stayed green, because every one of them calls `proxy()` directly. The
  matcher is compiled and asked of each path now.
- **Refusals 2 and 4 passed: a null `location` and a 200 do not mean the request was passed
  through.** Returning a body, or rewriting to a *different* pre-rendered page, has both.
  `NextResponse.next()` sets `x-middleware-next: 1` and nothing else, which was established by
  asking it. That one header is the test of v2.0.0's sentence.
- **Refusal 9 HUNG rather than failing**, and a hang is worse than either colour. The assertion
  walked `MAX_ATTEMPTS - 1` wrong guesses, so its loop bound came from the constant it was checking.
  A guard whose bound is taken from the thing it guards cannot catch that thing being removed.
- **Refusal 16 passed: NOTHING REFUSED A CARD FIELD.** The constitution says card details never
  enter this application; `<input name="card-number">` passed the entire gate. The pattern that
  refuses it asks what an *attribute* looks like, because its first version fired on
  `className="card"` on five pages — `className` contains `name`.
- **Refusal 22 passed, as predicted, and the demonstration is worth more than the prediction.** A
  value shaped exactly like a live credential shipped into `served/en/welcome.html` and four other
  files, and the check reported *"No local env value appears in either surface"*. It compares against
  the values in the local `.env` and nothing else, which its own header says. **There is no
  allowance to be a list of names**, because no allowance was added.
- **Refusal 17 built.** Next.js polyfilled `node:crypto` into the browser rather than erroring, and
  the refusal was caught by `check-budgets.mjs` — **1069 KB of 650, naming the chunk**. The budget
  did a security job it was not written for. What did *not* catch it was `check-no-secrets.mjs`,
  for refusal 22's reason.
- **Refusal 20 failed at the type checker, not at the assertion named.** Moving `lesson/` to
  `lessons/` stopped the build with the missing module, so `built-pages`' assertion 27 never ran.
- **Refusals 15 and 21 failed DIFFERENTLY, which is what the pair is for.** A second form inside
  the pinned file was caught by the COUNT, naming both numbers, while the file check passed; an
  unpinned `fetch(` elsewhere was caught by the FILE check, naming the line.
- **My own assertion missed a percent-encoded address.** Refusal 3 put `buyer@example.com` in the
  refusal's query string, where it arrives as `buyer%40example.com`, so `not.toContain('@')` saw
  nothing wrong. It was caught by the parameter count instead — the weaker of the two, which would
  have gone quiet the day a second legitimate parameter arrived. It decodes first now.

### Figures after this specification

- **622 KB of 650** for code, from 640. **It FELL**, which no specification here has managed before:
  `src/app/(entry)/page.tsx` was a client component resolving BOTH catalogues to render two links,
  so 202 keys twice sat in every page's bundle. Spec 012 went looking for exactly this reduction,
  measured the spread at 8 KB, and concluded there was none to find — it searched the chunk for a
  storage key and not for a sentence.
- **764 KB of 780** for the heaviest of 304 steps, from 763.
- **421 pages**, from 415: `/{locale}/welcome`, `/{locale}/sign-in` and `/{locale}/payment`.
- **211 message keys**, from 145. The tasks file estimated 145 because that was the figure *before*;
  this specification added **66**.
- **32.32 MB** of bytes stored, from 32.12, and **36.90 MB** rounded to 4 KB clusters. Spec 015's
  distinction stands: a Cache Storage holds bytes, not clusters.
- **Twenty-eight components**, from twenty-five. `GateNotice`, `EntryRedirect` and `BuyAccess`;
  `tests/unit/player-surface.test.ts` is the one must-pass-untouched check that legitimately
  changed, by 26 lines, which is exactly what it exists to make somebody write down.
