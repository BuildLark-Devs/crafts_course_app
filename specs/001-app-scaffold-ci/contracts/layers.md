# Contract: Layer Boundaries

The machine-checked form of principle I. Rules R1–R5 are stated in
[data-model.md](../data-model.md); this file defines how they are enforced and what a violation
looks like.

## Enforcement

`.dependency-cruiser.cjs` declares one forbidden rule per boundary, each with a `comment`
explaining the architecture in words rather than naming only the rule id. The check runs inside
`npm run lint`, so a violation fails the same gate as a lint error, locally and in CI.

## Expected behaviour

| Scenario | Expected result |
| --- | --- |
| `src/engine/progress.ts` imports `src/content/fondant/unit-1` | `npm run lint` fails, naming both files and quoting the rule's comment |
| `src/core/types.ts` imports `src/engine/progress.ts` | `npm run lint` fails |
| `src/ui/StepCard.tsx` imports `src/engine/progress.ts` | passes |
| `src/app/page.tsx` imports `src/content/...` | passes; `app` is the composition root |
| `src/engine/progress.ts` imports `tests/helpers` | `npm run lint` fails |
| A relative import such as `../../content/x` is used to dodge the path alias | `npm run lint` fails; the rules are expressed over resolved paths, not import strings |

The last row is the reason dependency-cruiser was chosen over a string-matching lint rule, and it
MUST be covered by a test that proves the gate fails, as required by SC-005.

## Changing these rules

The layer rules restate a constitutional principle. Loosening one is a constitutional change, not
a configuration change, and requires an amendment pull request before the configuration is
touched.
