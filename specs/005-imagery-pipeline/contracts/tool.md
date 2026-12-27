# Contract: the authoring tool

**Feature**: 005 · Commands exposed to the maintainer. Nothing here is reachable by the application.

## C1 · `npm run imagery:generate -- --spec <n> --asset <id> --prompt <text> [--count <n>]`

1. Resolves the model's rate. **Refuses** if the rate is unknown (FR-002).
2. Reads the credential from the environment. **Refuses** if absent or malformed, without
   disclosing the value (FR-004, FR-005).
3. Reads the budget for `--spec` and what the ledger has already charged to it. **Refuses** if this
   run would exceed it, naming the budget, the spend so far and the overrun (FR-003).
4. Prints the count, the model and the total cost, and **waits for confirmation**. Declining sends
   nothing, writes nothing (FR-001).
5. On confirmation: requests, polls, downloads to `imagery/originals/`, optimises into
   `public/assets/`, appends ledger entries, regenerates `src/content/assets.ts`.
6. Exits non-zero if any output failed, having reported what was produced, what failed, and the cost
   actually incurred (FR-006).

**Refuses to overwrite.** An existing asset identifier is an error, not a silent replacement.

## C2 · `npm run imagery:check`

Reads the manifest, the ledger and `public/assets/`, and enforces the correspondence in research D5.
Run from `lint`, so it needs no build and no credential.

## C3 · `npm run imagery:optimise -- --asset <id>`

Re-runs the optimisation step on an original that is still in `imagery/originals/`, for when the
first result was worse than the input. Spends nothing.

## C4 · What the tool never does

- Print, log or write the credential, in any form, including in an error.
- Write anything to `src/` other than the generated manifest.
- Run as part of `npm run build`, `npm run check`, or any gate. Generation is a command a person
  types.
