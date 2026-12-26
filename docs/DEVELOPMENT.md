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
