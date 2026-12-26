# Contract: Project Commands

The commands the repository exposes to a contributor. These names are a contract: documentation,
CI and later specs refer to them, so they MUST NOT be renamed without updating this file.

| Command | Does | Exit code |
| --- | --- | --- |
| `npm install` | Installs dependencies. Fails with an explicit message naming the required range if Node is older than 22.22.2 | non-zero on unsupported Node |
| `npm run dev` | Starts the development server on `localhost:3000` | — |
| `npm run build` | Produces the static site in `out/` | non-zero on any build or type error |
| `npm run preview` | Serves the built `out/` locally, so the published artefact can be checked before publishing | — |
| `npm run lint` | Gate 1. Biome lint plus the dependency-cruiser layer rules | non-zero on any violation |
| `npm run format` | Gate 2. Checks formatting without writing | non-zero if any file would change |
| `npm run format:fix` | Rewrites files to the project format. The single documented command required by FR-008 | 0 |
| `npm run typecheck` | Gate 3. `tsc --noEmit` in strict mode | non-zero on any type error |
| `npm run test` | Gate 4. Vitest, single run | non-zero on any failing test |
| `npm run check` | Runs gates 1 to 4 in order. What a contributor runs before requesting review | non-zero if any gate fails |
| `npm run deploy` | Builds, then publishes to Firebase Hosting from the maintainer's machine | non-zero on failure |

## Guarantees

- **C1** Each gate is runnable on its own; `check` is a convenience, never the only way in.
- **C2** A failing gate names the file responsible and, where the tool can, the line.
- **C3** `check` completes in under 2 minutes on a typical laptop (SC-003).
- **C4** No command in this table requires a credential, except `deploy`, which uses the
  maintainer's existing local Firebase login and never reads one from the repository.
- **C5** CI runs gates 1 to 4 and nothing else. It never deploys.
