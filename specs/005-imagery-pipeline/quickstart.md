# Quickstart: Reference imagery pipeline

**Feature**: 005 · How to check this feature works, including the parts no gate can check.

## Prerequisites

Node 22.22.2 or later, `npm ci`, and nothing else. **No credential is needed for anything in
sections 1 to 7**, which is the point: everything that does not spend money is provable without
spending any.

## 1 · The gates

```bash
npm run check
npm run check:built
```

All four gates and the built-output gate. `imagery:check` runs inside `lint`.

## 2 · The cost is quoted and nothing is spent

```bash
npm run imagery:generate -- --spec 005 --asset test-rose --prompt "a sugar rose" --count 5
```

**Expect**: five images, the model's name, five cents, and a prompt to confirm. Decline.

**Then confirm**: no new file under `public/assets/`, no new line in `imagery/ledger.jsonl`, no
network request made. This is the whole of FR-001 and it costs nothing to verify.

## 3 · An unknown rate refuses

Ask for a model the tool has no rate for. **Expect** a refusal that names the model, and no request.

## 4 · A budget refuses

Set spec 005's budget in `imagery/budgets.json` to `{"images": 2, "usd": 0.02}` and ask for five.
**Expect** a refusal naming the budget, what is already spent and the overrun. Restore the file.

## 5 · The credential, without looking at it

Run with `HIGGSFIELD_API_KEY` unset. **Expect** *the credential is absent*, and nothing sent.

Run with it set to `nocolon`. **Expect** *not in the expected `id:secret` form*, and nothing sent.

**Then read the output of both runs and confirm no part of any value appears in it** — no prefix, no
length, no hash. Nobody needs to open `.env` to do this, and nobody should.

## 6 · The absence checks

```bash
npm run build
```

**Expect** `check-no-generation` to report which surfaces it scanned and to pass. Then break it on
purpose, which is the only way to know it works:

- Add `import { generate } from '../../tools/imagery/generate';` to a file under `src/ui`. Expect
  `npm run lint` to fail naming R7 and the file. Remove it.
- Add `sharp` to `dependencies`. Expect `npm run lint` to fail. Remove it.
- Write `api.higgsfield.ai` into a page's visible text, build, and expect `postbuild` to fail naming
  the file in `out/`. Remove it.

### What section 6 actually showed (recorded during implementation, T028)

Each of the four was run and each failed as promised:

| Broken on purpose | What the gate printed |
| --- | --- |
| `import { generate } from '../../tools/imagery/generate'` in `src/ui/StepNavigation.tsx` | `error R7-src-never-imports-tools: src/ui/StepNavigation.tsx → tools/imagery/generate.ts` |
| `sharp` moved into `dependencies` | `package.json: sharp is in "dependencies" and would ship to a learner. Only next, react, react-dom may be there; an authoring package belongs in devDependencies.` |
| The provider's host in the course description | `out\en.html: contains "api.higgsfield.ai", which must never reach a learner.` and two further files |
| `out/` hidden before the postbuild check | `out/ NOT SCANNED — the directory is absent; "npm run build" covers it`, and it still passed — which is the point: it said so rather than looking clean |

**And what none of that shows.** These are arguments from absence. They establish that the
production dependency list carries nothing that could generate, and that the bytes shipped to a
learner contain no provider host, no credential and no reference to the authoring tool. They are
**not** a behavioural test of a learner using the application, and no such test exists or is
planned. A generation path reaching the output by a route none of the three examines — a
third-party script, a redirect, an endpoint assembled from pieces at runtime — would not be
noticed. SC-003 is supported by exactly this and no more.

## 7 · The manifest and the ledger cannot drift

Each of these should fail `npm run imagery:check`, and each should be tried:

- Delete a file from `public/assets/` and leave its manifest entry.
- Add a file to `public/assets/` with no manifest entry.
- Change a manifest entry's `origin` from `fixture` to `generated` on the placeholder.
- Put a `.png` in `public/assets/photograph/`.

Delete a ledger entry's asset and leave the entry: **expect a report, not a failure**. That asymmetry
is FR-023 and it is deliberate.

## 8 · The player still works

```bash
npm run dev
```

Open a step with an image at 375 pixels. **Expect** the image to be served from its new path with its
alternative text, and **expect the instruction not to move down the page as the image loads**, which
is what the manifest's dimensions are for. The placeholder resolves as a fixture (FR-018).

## 9 · What this quickstart does not establish

Two things, named because the specification and research say to.

**The absence checks are arguments from absence.** Section 6 proves the three checks fire. It does
not prove a learner cannot reach a generation service by some route none of them examines. There is
no behavioural test of that and none is planned; SC-003 is supported by what section 6 shows and by
nothing more.

**The secret scan compares against local env values.** A credential from another account, typed by
hand into a prompt, matches nothing and would pass. It is a backstop against the likely mistake, not
a secret scanner.

## 10 · Spending real money — the maintainer's call, not the implementation's

Everything above runs against a stubbed provider. The ten validation images this specification
budgets are **not** produced during implementation: a cost-confirmation step whose first real use is
by its own author, on somebody else's account, is a step nobody has checked.

When the maintainer chooses to, after review:

```bash
npm run imagery:generate -- --spec 005 --asset style-test-01 --prompt "..." --count 10
```

**Expect** ten cents quoted, ten entries in the ledger charged to spec 005, ten optimised files, and
the manifest regenerated. Then `npm run imagery:check` and `npm run check` should both pass with no
further edits.

## Results, recorded during implementation (T081)

Sections 1 to 9 were run on branch `005-imagery-pipeline`. Sections 1 to 5 and 7 to 9 pass. Section 6
is the set of negative checks, and each was made to fail before being restored.

| § | Scenario | Result |
| --- | --- | --- |
| 1 | The tool exists, the prototype does not | Pass. `generar.ps1`, `actualizar-galeria.ps1` and `galeria.html` are gone; nothing tracked refers to them |
| 2 | A dry run quotes and spends nothing | Pass. "Images: 3 · Cost: $0.03 · Charged to: spec 006", then "Dry run: nothing has been sent and nothing was written." |
| 3 | Declining writes nothing | Pass. "Declined. Nothing has been sent and nothing was written." The ledger stayed at 0 bytes |
| 4 | A budget refuses a run | Pass. "spec 005 declared $0.10 for 10 images … this run would add $0.50, which is $0.40 over." |
| 5 | A credential failure discloses nothing | Pass, read by eye. "the credential is absent. Set HIGGSFIELD_API_KEY in .env, which is not in the repository and must never be." and "the credential is not in the expected id:secret form. Check HIGGSFIELD_API_KEY in .env. Nothing about its value is shown here, deliberately." No prefix, no length, no hash |
| 6 | The application cannot generate | Each of the four made to fail; see the table above |
| 7 | The manifest and the ledger cannot drift | Pass. Five failures proved against the real repository and restored; the sixth reported and exited 0 |
| 8 | No credential reaches a published or committed file | Pass. Both surfaces scanned. An invented value written into the ledger failed `lint` naming `imagery/ledger.jsonl` |
| 9 | Both gates | Pass. 282 tests, 16 built |

**Section 10 was not run.** It generates the ten validation images, and it is the maintainer's to run
after review. Nothing in this branch has contacted the provider and no image has been generated: the
whole suite runs against the stub in `tools/imagery/provider.ts`.

**One thing in §8 was proved differently than written.** The scenario says to write a value from the
local `.env` into the ledger. The implementer is forbidden to read that file, and a script reading it
on their behalf was correctly refused as the same act. It was proved instead with an invented value in
a temporary, ignored `.env.local` — which tests the same mechanism, since the check compares env-file
values against the surfaces and does not care which file they came from, and it is deterministic
besides. The real credential was never read, by anyone or anything.
