# Implementation Plan: Reference imagery pipeline

**Branch**: `005-imagery-pipeline` · **Spec**: [spec.md](spec.md) · **Date**: 2026-12-26
**Input**: 28 functional requirements, 9 success criteria, 5 user stories

## Summary

Rewrite the Spanish-named Higgsfield prototype as a Node and TypeScript authoring tool under
`tools/imagery`, with the cost quoted and confirmed before anything is spent, an append-only ledger
recording model, prompt, request identifier and cost, a committed asset manifest that tells the
application which file an identifier resolves to, and an optimisation step using `sharp` — which is
already installed as an optional dependency of Next and is declared here because an optional
dependency may be absent.

The part that matters is not the tool. It is that two constitutional promises stop being true by
accident. No credential is in the repository because nobody has committed one; the application does
not generate images because nobody wrote that code. Three checks and one new layer rule turn both
into something the build refuses — and the plan says plainly, in D4 and in the quickstart, that those
checks are arguments from absence and not behavioural tests.

## Technical Context

**Language**: TypeScript 7.1.2, strict, `noUncheckedIndexedAccess`. Node 22.22.2 floor.
**New dependency**: `sharp@^0.35.6` in `devDependencies` — already on disk as an optional dependency
of `next@16.5.3`, so the install does not grow. Justified in research D2 against the constitution's
own ordering, which prefers a package to a bespoke implementation.
**Provider**: Higgsfield, named in the assumptions and nowhere in the requirements. Not abstracted.
**Storage**: `public/assets/<kind>/<id>.<format>` for what ships; `imagery/ledger.jsonl` and
`imagery/budgets.json` committed; `imagery/originals/` ignored.
**Testing**: Vitest against a stubbed provider. No test and no gate spends money or needs a
credential.
**Target**: unchanged — a fully pre-rendered static export with no server.

## Constitution Check

| Principle | Status | Note |
| --- | --- | --- |
| I · Content-Engine Separation | **Pass** | The manifest is declared in `src/content`, typed in `core`, resolved by `src/app`. A new rule R7 stops `src` reaching `tools`, and `tools` may import `core` only |
| II · English Codebase, Bilingual Interface | **Pass** | The tool, its output and its documentation are English. It produces no user-facing string; an asset's alternative text is content and already bilingual from spec 004 |
| III · Spec-Driven Delivery, One PR per Spec | **Pass** | One branch, one pull request |
| IV · Tested Before Merge | **Pass** | Every gate runs without a credential. The negative checks in quickstart §6 and §7 are tasks, not suggestions |
| V · Secrets Never Enter the Repository | **Strengthened** | This is the feature. The credential is read from the environment by Node's own `--env-file`, never printed or written, and the secret scan gains the committed imagery files as a second surface — it previously looked only at `out/` |
| VI · Honest and Safe Instruction | **Pass** | No learner-facing change beyond images resolving through a manifest. The manifest's dimensions stop a step's instruction moving down the page while a learner reads it with their hands full |

**Image generation is authoring, never a product feature** — the rule this feature exists to enforce.
Four independent barriers (research D2), three checks and one layer rule (research D4).

## Project Structure

```text
tools/imagery/              # new; cruised by depcruise, may import src/core only
  generate.ts               # C1
  check.ts                  # C2
  optimise.ts               # C3
  provider.ts               # the only module that knows the endpoint
  ledger.ts  budgets.ts  rates.ts
imagery/
  ledger.jsonl              # committed, append-only
  budgets.json              # committed, the authority for FR-003
  originals/                # ignored
public/assets/
  photograph/  line-art/
src/core/content/asset.ts   # AssetKind, AssetFormat, AssetEntry, AssetManifest
src/content/assets.ts       # generated, committed
scripts/check-no-generation.mjs
scripts/check-imagery-budgets.mjs
```

## Phases

| Phase | What |
| --- | --- |
| 1 | The asset model in `core`, the manifest in `src/content`, `addresses.ts` resolving through it, the placeholder moved and declared as a fixture |
| 2 | The absence checks: R7, `check-no-generation.mjs`, the dependency-list assertion, and each one proved to fail |
| 3 | The tool: rates, budgets, the cost quote and confirmation, the credential's checks, the stubbed provider |
| 4 | Generation, polling, download, optimisation with `sharp`, ledger append, manifest regeneration |
| 5 | `imagery:check` and the correspondence between manifest, ledger and files, in both directions |
| 6 | The secret scan's second surface, and `.gitignore` |
| 7 | Retire the prototype; correct the constitution, the roadmap and `CLAUDE.md`; documentation |

## Complexity Tracking

| Added | Why it is not avoidable |
| --- | --- |
| A declared dependency on `sharp` | Node has no image codec and the constitution prefers a package to a bespoke one. It is already installed; only the declaration is new |
| A generated file committed to `src/content` | The manifest answers four requirements no simpler design answers (research D3). It is regenerated by the gate and compared, so it cannot go stale silently |
| A second machine-readable budget file beside the roadmap's table | The table is prose a person maintains; a gate comparing them, parsing one fixed table between markers, is narrower than a gate parsing a document |

## Deviations

| Deviation | Why | Expires |
| --- | --- | --- |
| SC-003's claim that a learner cannot cause a generation request is supported by absence only — no endpoint, no credential, no import path in the shipped bytes — and by no behavioural test. **Confirmed in implementation (T024 to T028)**: all three checks were made to fail, and the fourth case, a scan with no output to scan, was made to say so rather than pass silently. The quickstart records what each printed | The checks examine what was shipped. A behavioural test would have to enumerate what a learner might do, which proves nothing about a route nobody thought of. The absence is what is actually checkable | Never. This is the honest limit of the approach, not a gap to close |
| The specification's ten validation images are not produced during implementation | A cost-confirmation step whose first real use is by its own author, on the maintainer's account, is a step nobody has checked. Everything is proved against a stubbed provider; the maintainer generates when they choose | When the maintainer runs the tool after review. The ledger will record it |
| `check-no-secrets.mjs` compares against values in local env files only | A credential from another account typed by hand matches nothing. It is a backstop against the likely mistake, not a secret scanner | When a real secret scanner is worth its own specification. Not planned |

## Measurements

Filled during implementation.

| Gate | Before | After |
| --- | --- | --- |
| Baseline, before this feature (T001) | 8706 ms | 4696 ms |

### Gate timings after implementation (T082)

| Gate | T001 baseline | After | Change |
| --- | ---: | ---: | ---: |
| `npm run check` | 8,706 ms | 11,408 ms | +2,702 ms |
| `npm run check:built` | 4,696 ms | 3,936 ms | −760 ms |

`check` grew by about a third. It now runs three more things: the generation check, the budget
check and `imagery:check`, and the suite gained 68 tests. None of the three needs a network or a
credential, and `imagery:check` reads three files and compares them, so the cost is the extra Node
startups more than the work. `check:built` did not grow; it was measured on a warm build both times
and the difference is noise.
