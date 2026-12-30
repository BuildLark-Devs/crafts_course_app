# Development

Everything needed to work on this project. If a step you needed is missing here, that is a
defect: the specification requires a first-time contributor to get running without asking anyone
(SC-002).

## Prerequisites

| Requirement | Why |
| --- | --- |
| **Node.js 22.22.2 or later** | jsdom 31, used by the test runner, requires `^22.22.2`. Next.js itself would accept less |
| npm 10 or later | Ships with Node 22 |
| A Firebase account, for publishing only | Not needed to develop or to run the gates |

With a version manager, `.nvmrc` pins the version: run `nvm use` in the project root.

## Install

```bash
npm install
```

Dependencies are pinned to exact versions, and `.npmrc` sets `save-exact=true`, so a new package
is recorded without a caret. Reproducibility matters more here than automatic patch updates.

## Run locally

```bash
npm run dev
```

The site is served at <http://localhost:3000>.

## The four quality gates

The constitution requires all four to pass before review is requested. Each runs on its own.

| Command | Checks |
| --- | --- |
| `npm run lint` | Biome rules **and** the layer boundaries |
| `npm run format` | Formatting, without writing |
| `npm run typecheck` | Types, in strict mode |
| `npm run test` | The test suite |
| `npm run check` | All four, in that order |
| `npm run format:fix` | Rewrites files to the project format |

Run `npm run check` before opening a pull request. The same four run automatically on every pull
request; a red gate blocks review, not just merge.

## The layer rules

Source is divided into five layers and imports may only flow one way:

```text
ui -> engine -> core <- content
```

| Layer | May import |
| --- | --- |
| `src/core` | nothing |
| `src/engine` | `core` |
| `src/content` | `core` |
| `src/ui` | `core`, `engine` |
| `src/app` | all of them |

`src/app` is the composition root: it is the only place allowed to import `src/content`, because
something must wire content in and if the engine did it, the engine would learn the name of a
specific craft and the architecture would be broken.

These rules are enforced by dependency-cruiser inside `npm run lint`, including when a relative
path such as `../../content/x` is used to dodge the alias. They restate a constitutional
principle, so loosening one requires a constitutional amendment, not a configuration change.

## Writing course content

Content is typed source under `src/content`, reviewed through pull requests like any other code.
There is no editing interface and no server: the site is pre-rendered, so content changes when it is
authored, not when it is read.

### Where things go

| What | Where |
| --- | --- |
| Crafts, occasions, materials, tools, templates | `src/content/catalogue/items.ts` |
| Decorations | `src/content/catalogue/decorations.ts` |
| The course, its units and lessons | `src/content/course.ts` |
| The vocabulary everything is typed against | `src/core/content/` |

Declare catalogue entries with `as const satisfies`. `satisfies` checks the entry against the
vocabulary; `as const` keeps the literal types, which is what lets the declared identifiers be
derived into a union. Drop either and references stop being checked.

### Adding a craft

Edit `src/content` and nothing else. The engine must not learn that your craft exists; a test
fails if any craft, material, occasion or decoration name appears in `src/core`, `src/engine` or
`src/ui`.

### What the build will not let you publish

Two things are refused by the compiler, before any validator runs:

- a material that does not say whether it is edible;
- a step that declares a hazard and carries no precaution.

Everything else is checked by the validator, which runs during `npm run build` and in the test
gate. These fail the build:

| Rule | What it means |
| --- | --- |
| `R-DUP-ID` | Two items of the same kind share an identifier |
| `R-DANGLING-REF` | Something refers to an item nothing defines |
| `R-EMPTY-COURSE`, `R-EMPTY-UNIT`, `R-EMPTY-LESSON` | A container that teaches nothing |
| `R-STEP-ORDER` | Step positions repeat, skip, or do not start at 1 |
| `R-EMPTY-TEXT` | A required title, objective or instruction is blank |
| `R-NO-MATERIAL` | A decoration or lesson made of nothing |
| `R-NO-OCCASION` | A decoration that suits no occasion |
| `R-EDIBLE-FROM-INEDIBLE` | A decoration marked edible uses a material declared inedible |
| `R-SUBSTITUTE-EDIBILITY` | A substitution changes whether the result can be eaten |
| `R-SUBSTITUTE-SELF` | A material is offered as a substitute for itself |
| `R-HAZARD-NO-PRECAUTION` | A declared hazard with no precaution |
| `R-NONPOSITIVE-QUANTITY`, `R-NONPOSITIVE-TIME` | A quantity or time of zero or less |
| `R-EMPTY-ASSET` | A template that names no asset |

`W-UNUSED-DEFINITION` is a warning: a material, tool or template no lesson requires is reported
and does not fail the build, because a catalogue may legitimately run ahead of the lessons.

A failure reads like this, and is meant to be actionable without reading the validator:

```text
content: R-SUBSTITUTE-EDIBILITY
  at  course "crafts-course" › unit "getting-started" › lesson "fondant-disc-lesson"
  why lesson "fondant-disc-lesson" offers material "cold-porcelain-paste" in place of material
      "fondant-paste", but material "cold-porcelain-paste" is declared inedible. A substitution
      may not change whether the result can be eaten.
```

### Edibility

Declare it once, on the material. A decoration restates it so the content says the safety claim out
loud rather than leaving a reader to work it out, and the build checks the two agree.

A decoration may be marked inedible whatever it is made of. It may never be marked edible if any of
its materials is not. The same rule governs substitutions, because fondant and cold porcelain are
worked the same way and look alike when finished, and only one of them is food.

## Build and preview

```bash
npm run build      # produces the static site in out/
npm run preview    # serves out/ locally, so you see what will be published
```

The site is fully pre-rendered. There is no server at runtime.

`build` runs `scripts/check-no-secrets.mjs` afterwards, which fails the build if any value from a
local `.env` file appears anywhere in `out/`. Next.js loads `.env` automatically and inlines any
`NEXT_PUBLIC_` variable into the browser bundle, so one mis-prefixed name would publish a
credential to anyone who opens the site. The check is the net under that mistake.

## Producing imagery

Spec 005. Generation is **authoring**: it runs when a maintainer types a command, never in a gate,
never in a build, and never in the published application.

### Making an image

```bash
npm run imagery:generate -- --spec 006 --asset sugar-rose-01 --prompt "a sugar rose, overhead" --count 3
```

It quotes before it spends:

```text
This run would request:

  Images     : 3
  Model      : muse-image
  Cost       : $0.03
  Charged to : spec 006
  Asset      : sugar-rose-01

Spend this? [y/N]
```

Anything but an explicit `y` declines, and declining writes nothing. Add `--dry-run` to see the
quote and stop; a dry run is free, needs no credential beyond its presence, and is how to check a
command before committing to it. Use `--kind line-art` for a template: line art is passed through
rather than re-encoded, because a template a learner prints at a measured scale must not be resampled.

### What it refuses, before anything is sent

| Refused when | Because |
| --- | --- |
| The model's rate is unknown | Guessing a price is guessing with somebody else's money |
| The asset identifier already exists | Overwriting silently would leave the ledger describing a picture that is gone |
| The credential is absent or malformed | Nothing about its value is shown, deliberately |
| The run would exceed the specification's declared budget | A warning that can be ignored is not a budget |
| The specification has no declared budget | A run charged to a spec nobody declared is a run nobody agreed to |

Budgets live in `imagery/budgets.json` and must agree with the table in `docs/ROADMAP.md`;
`npm run lint` fails when they drift, so raising one means editing both in a single commit where a
reviewer sees it.

### When a run fails part-way

Every outcome is recorded, including failures and requests the provider accepted and never answered.
The report prints the **incurred** cost beside the quoted one, and a partly failed run exits non-zero.
An unresolved request is the case worth knowing about: the provider may have charged for it, so its
request identifier goes in the ledger and the report says in words that money may have been spent.
Take that identifier to the provider's own record to dispute a charge.

If a result arrived and was worse than the input, `npm run imagery:optimise -- --asset <id>` re-encodes
the original without spending anything — as long as the original is still in `imagery/originals/`,
which is ignored by git and yours to clear. Once it is gone, regenerating costs about a cent.

### Accounting

```bash
npm run imagery:check
```

Runs inside `npm run check` and in CI. No credential, no build, no network. It fails when a declared
file is missing, when a file is undeclared, when a generated asset has no ledger entry, when a
fixture has one, when a format is neither `.webp` nor `.svg`, or when `src/content/assets.ts` is not
what the disk and the ledger would generate — regenerate that with `npm run imagery:check -- --write`.

It **reports and passes** for one case: a ledger entry whose image is gone. Deleting an image that
turned out wrong should stay cheap, and what was paid for was paid for.

### What the gates prove, and what they do not

Three checks establish that the published application cannot generate: rule R7 (`src` may not import
`tools`), rule R8 (`tools` may not import the application), and `scripts/check-no-generation.mjs`,
which asserts the production dependency list is exactly `next`, `react`, `react-dom` and scans
`out/` for the provider's host, the credential variable and any path to the tool. Each was made to
fail during implementation; `specs/005-imagery-pipeline/quickstart.md` §6 records what each printed.

**They argue from absence.** They show the shipped bytes hold no endpoint, no credential and no path
to one. They are **not** a behavioural test of a learner using the application, and no such test
exists or is planned. A generation path reaching the output by a route none of them examines — a
third-party script, a redirect, an endpoint assembled at runtime — would not be noticed.

**`scripts/check-no-secrets.mjs` has the same shape of limit, and it is worth knowing exactly.** It
compares against the values in local `.env` files *on the machine running it*, over two surfaces:
`out/` and the committed files under `imagery/`. A credential belonging to another account, typed by
hand into a prompt and committed to the ledger, matches nothing and would pass. It is a backstop under
the likely mistake — a mis-prefixed `NEXT_PUBLIC_` variable, or a key pasted into a prompt on this
machine — and not a secret scanner. Nothing in this repository is one. Treat the ledger as a public
file, because it is committed.

## Publish

Publishing is manual and deliberately so. No deployment credential exists in this repository or
in its CI, and nothing here can publish on its own.

```bash
npx firebase login     # once per machine
npm run deploy         # builds, then publishes
```

## Troubleshooting

**`npm install` fails with `EBADENGINE`.** The Node version is below the project floor. The
message names what is required and what you have:

```text
npm error notsup Required: {"node":">=22.22.2"}
npm error notsup Actual:   {"npm":"10.9.8","node":"v20.11.0"}
```

Install Node 22.22.2 or later, or run `nvm use`.

**`tsc` complains about `baseUrl` or about non-relative `paths`.** TypeScript 7 removed `baseUrl`
and requires relative path mappings. A `tsconfig.json` copied from a TypeScript 5 or 6 template
will not compile here.

**Next.js rewrites `tsconfig.json` on build.** It sets `jsx` to `react-jsx` and adds its own type
directories to `include`. This is expected; commit the result.

## Dependencies, and why each one is here

Spec 002 added none. A schema validation library was considered and refused: its job is turning
untrusted external input into typed values at runtime, and this content is typed source in this
repository, already checked by the compiler. What remained was referential integrity across a
graph, which no schema library expresses declaratively, so it is written out in `src/core/validation`.


The constitution requires every dependency to be justified.

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | The application framework and its runtime. Static export satisfies the pre-rendering requirement |
| `typescript` | The type gate. Version 7 for the native compiler's speed |
| `@types/node`, `@types/react`, `@types/react-dom` | Type definitions. `@types/node` is pinned to the 22 line to match the runtime, not the newest line |
| `@biomejs/biome` | Linting and formatting in one tool, replacing an ESLint and Prettier stack of ten or more packages. Its `a11y` group covers the accessibility rules this project needs, and Next.js 16 removed `next lint`, so nothing built in conflicts |
| `dependency-cruiser` | Enforces the layer rules. A rule that lives only in a review checklist eventually breaks |
| `vitest`, `vite`, `@vitejs/plugin-react` | The test runner. Documented by Next.js, lighter to configure than Jest |
| `jsdom` | A DOM for component tests. It sets the project's Node floor |
| `@testing-library/react`, `@testing-library/jest-dom` | Component rendering and assertions. Tests written against it move between runners unchanged |
| `firebase-tools` | Publishing and local preview, pinned so the version cannot drift between machines the way a global install does |

### The three `overrides`, and why they are not new dependencies

`package.json` pins `glob`, `minimatch` and `tar` through npm's `overrides`. All three were already
in the tree; none is declared as a dependency and none is imported by any code in this repository.

They exist because `npm audit` reported eight advisories — seven moderate, one low — and **every one
of them reached the tree through `firebase-tools`**, which was already on its latest published
version, 16.0.1. There was nothing to upgrade. The advisories were in packages three and four levels
down (`archiver` → `archiver-utils` → `readdir-glob` → `glob`), and upstream had not released a
release that moved off them.

| Override | Was | Advisory |
| --- | --- | --- |
| `glob: ^15.0.20` | 10.5.0 | AbortSignal cancellation bypass allows filesystem traversal after a timeout; vulnerable 9.0.0 – 13.0.7 |
| `minimatch: ^11.0.31` | 9.0.9 and 11.0.27 | Denial of service via globparts amplification, and `escape()` matching more or less than its literal input; vulnerable 7.0.0 – 11.0.7 |
| `tar: ^8.2.3` | 8.2.1 | On Windows, `extract()` writes through a symbolic link whose target does not exist |

After the overrides, `npm audit` reports **zero** vulnerabilities.

**What this does not establish.** None of these packages is in the application's dependency graph, so
both gates passing says nothing about them either way — `firebase-tools` is a tool the maintainer runs
by hand, and nothing in CI deploys. The checks that were run are that the install resolves without
conflict, that `firebase --version` still reports 16.0.1, and that `glob`, `minimatch` and `tar` now
resolve to one version each across the whole tree. **That a real deployment still works was not
checked and cannot be checked here**, because deploying publishes the site and needs a credential
this repository does not hold. The first `firebase deploy` after this change is the test; if it
fails, remove the `overrides` block and the eight advisories come back with it.

## Internationalisation

Added by spec 003. The interface and the course content both carry English and Spanish.

**No internationalisation library, and no new dependency.** The platform already covers the hard
part: `Intl.PluralRules` knows that Spanish and English pluralise differently, and
`Intl.NumberFormat` knows how each writes a quantity. Both ship in Node 22 and in every browser
this site targets, and the constitution's ordering puts the platform before a package.

What the libraries exist for, this project forbids or does not have: negotiating a locale at request
time, on a site with no server; falling back to another locale, which FR-007 outlaws; and loading
catalogues lazily, when there are two small ones already in the page. `next-intl` was the
strongest candidate and was refused on that balance rather than on any fault of its own. A third
locale, gendered strings, or a need for full ICU message syntax would reverse the decision; see
`specs/003-i18n-en-es/research.md` decision D1.

### Adding a user-facing string

1. Add the key to `MESSAGE_KEYS` in `src/core/i18n/keys.ts`. That list is the authority; neither
   catalogue is checked against the other.
2. Add the value to **both** `src/content/messages/en.ts` and `src/content/messages/es.ts`. The type
   gate refuses a catalogue that is missing a key, and also one that declares a key the list does
   not.
3. Write a whole sentence. A value is never half of one, and a quantity goes inside the sentence
   rather than being joined to it: word order differs between the two languages.

A string that varies by quantity gets one key per plural form, `…​.one` and `…​.other`, and is read
with `messages.count`. `Intl.PluralRules` picks the form.

### Adding a locale's half of a content field

Every user-facing text field of course content is a `LocalisedText` with a required `en` and a
required `es`. Omitting either half does not compile. There is no fallback, for any string: the
resolver is handed one catalogue and cannot reach the other.

### What each gate refuses

| Gate | Refuses |
| --- | --- |
| `npm run typecheck` | A content text field missing a locale. A catalogue missing a key, or declaring one `MESSAGE_KEYS` does not. A hazardous step whose precaution carries one language only |
| `npm run lint` | A user-facing string not resolved through the i18n layer. A translated string concatenated with anything, or two of them separated only by a literal |
| `npm run test` | A blank translation. A module other than the dispatcher reaching both catalogues. A page rendering the other locale's text |
| `npm run check:built` | Unequal page counts per locale. A page whose declared language does not match its text. A page carrying the other language's prose. An entry page carrying course text |

`npm run check:built` builds first, because `tests/built` reads the emitted `out/` directory. It is
a separate gate from `npm run check` and CI runs both.

### Safety strings

A precaution, and the labels stating a decoration's material and edibility, are subject to
completeness and to the no-substitution rule without exception. A precaution that exists in English
and not in Spanish is a safety defect and not a translation gap: the build refuses it, and no code
path can show a Spanish reader the English one.

`edibilityKey` and `hazardKey` in `src/core/content/labels.ts` map a structured fact to one key.
Never build such a label from pieces: "no comestible" is not "not" plus "comestible" in the order an
English-shaped template would assume.

## The lesson player

Added by spec 004. Two more things the platform already does, so again no dependency:

- **Styling is plain CSS and CSS Modules**, both built into Next.js. One global stylesheet carries the
  reset and the custom properties, including the minimum touch size, declared once so the number in
  FR-004 exists in a single place. Components use CSS Modules, which are scoped and need no naming
  discipline. A utility framework would be a large dependency for a handful of pages, and runtime
  CSS-in-JS would ship a runtime to a static site.
- **Keeping the screen awake is the Screen Wake Lock API.** It is feature-detected, off unless the
  learner asks, released when they leave a lesson, and re-acquired when the page becomes visible
  again, because browsers drop the lock on a hidden tab. When the device will not honour it the
  learner is told, rather than shown a control that claims to be on.

### How the player divides the work

| Layer | What it decides |
| --- | --- |
| `src/engine` | Which step, in what order, and what finishing means |
| `src/ui` | How it looks and what a screen reader hears |
| `src/app` | What the addresses are, and resolving references against the catalogue |

Addresses are `/{locale}/lesson/{lessonId}` and `/{locale}/lesson/{lessonId}/step/{position}`,
with no unit segment: a lesson identifier is unique within its kind, and an address carrying the
unit would break every bookmark the day a lesson moves between units.

### What each gate refuses, and what none of them does

- `npm run typecheck` refuses a step image with no `alt`.
- `npm run test` refuses an `alt` that is blank in either language, a precaution rendered after
  its instruction, a collapsed or hidden precaution, a tip in a precaution's place, an engine with
  nothing in it, and a component added to `src/ui` without somebody looking at the list.
- `npm run check:built` refuses a built step page whose precaution arrives after its instruction in
  the bytes, and a build whose page count is not `2 × (1 + lessons + steps)`.
- **Nothing refuses a control smaller than 44 by 44 pixels.** jsdom does no layout, so the gates check
  that every control carries the shared class and that the class sets the minimum; the rendered size
  is checked by hand. See `specs/004-lesson-player/contracts/player.md`.
