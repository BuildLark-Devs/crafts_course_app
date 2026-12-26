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

## Before asking for review

```bash
npm run check
```

Lint, format, types and tests. All four must pass. They also run on every pull request.

## Toolchain facts that are easy to get wrong

- **Node 22.22.2 is the floor**, set by jsdom 31 and not by Next.js. `engine-strict` enforces it.
- **TypeScript 7 removed `baseUrl`** and requires relative `paths` entries. A `tsconfig.json`
  copied from a TypeScript 5 or 6 template will not compile here.
- **`@types/node` must stay on the 22 line.** npm resolves it to a newer major by default, which
  would describe APIs this runtime does not have.
- **Next.js rewrites `tsconfig.json`** on build. That is expected; commit the result.
- **Next.js loads `.env` and inlines `NEXT_PUBLIC_` variables into the browser bundle.**
  `scripts/check-no-secrets.mjs` runs after every build and fails it if a local env value reaches
  `out/`. Do not weaken it.
- **Biome is scoped to `src`, `tests`, `scripts` and root config.** It is kept away from
  documentation and from Spec Kit's own files, whose YAML frontmatter it corrupted.
- **The site is fully pre-rendered.** There is no server at runtime, so there is nowhere to hide a
  secret and no request-time code.

## Where things are

| Path | What |
| --- | --- |
| `.specify/memory/constitution.md` | The rules. Read first |
| `docs/ROADMAP.md` | Every planned spec, in order, with its image budget |
| `docs/DEVELOPMENT.md` | Setup, the gates, publishing, dependency justifications |
| `specs/<nnn>-<slug>/` | One spec: spec, plan, research, tasks, contracts |
| `galeria.html`, `generar.ps1`, `actualizar-galeria.ps1` | The Spanish prototype that predates the constitution. Retired by spec 005. Do not extend it |
