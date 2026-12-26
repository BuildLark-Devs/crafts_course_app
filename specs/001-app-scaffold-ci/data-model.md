# Data Model: Application Scaffold and Continuous Integration

This feature introduces **no domain entities**. Courses, units, lessons, steps, materials and
templates are defined by spec 002, and nothing here anticipates them.

What this feature does define is structural: the layers the codebase is divided into, and the
configuration that must exist. Both are recorded here because later specs depend on them.

## Structural units

| Layer | Location | May import | Purpose |
| --- | --- | --- | --- |
| `core` | `src/core` | nothing | Types, contracts and pure helpers. The vocabulary every other layer speaks |
| `engine` | `src/engine` | `core` | Craft-agnostic course logic. Knows about teaching, never about fondant |
| `content` | `src/content` | `core` | Course material as data, implementing the contracts in `core` |
| `ui` | `src/ui` | `core`, `engine` | Presentational components. Never reaches into content |
| `app` | `src/app` | all of the above | Next.js App Router. Composition root: the only layer that may wire content in |

### Rules

- **R1** A module in `core` MUST NOT import from `engine`, `content`, `ui` or `app`.
- **R2** A module in `engine` MUST NOT import from `content`, `ui` or `app`.
- **R3** A module in `content` MUST NOT import from `engine`, `ui` or `app`.
- **R4** A module in `ui` MUST NOT import from `content` or `app`.
- **R5** No module under `src` MAY import from `tests`.
- **R6** A violation of R1–R5 MUST fail the lint gate, not merely be noticed in review.

Why `app` is the composition root: something has to connect content to the engine, and if the
engine does the connecting it learns the name of a specific craft, which breaks principle I. The
App Router is the natural place, because it is already where the framework composes the
application.

## Configuration

These are not data in the product sense, but they are the artefacts whose absence breaks the
build, so they are enumerated for the task list.

| Artefact | Holds | Secret? |
| --- | --- | --- |
| `package.json` | Scripts, dependencies, `engines.node` | No |
| `tsconfig.json` | Strict compiler options, path aliases | No |
| `biome.json` | Lint and format rules, including the `a11y` group | No |
| `.dependency-cruiser.cjs` | Rules R1–R5 | No |
| `vitest.config.ts` | jsdom environment, test locations | No |
| `next.config.ts` | `output: 'export'`, `images.unoptimized` | No |
| `firebase.json` | Hosting config pointing at `out/` | No |
| `.firebaserc` | Firebase project id | No — an identifier, not a credential |
| `.nvmrc`, `.npmrc` | Node version pin and `engine-strict` | No |
| `.github/workflows/ci.yml` | The four gates on pull requests | No — and it holds no deployment credential |

No file introduced by this feature may contain a credential. The repository's ignore rules
already exclude `.env` and its variants.
