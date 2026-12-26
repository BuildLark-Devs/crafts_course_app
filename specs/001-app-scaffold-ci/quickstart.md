# Quickstart: Validating the Scaffold

How to prove this feature works, end to end. Every step maps to an acceptance scenario or a
success criterion in [spec.md](./spec.md). Commands are defined in
[contracts/scripts.md](./contracts/scripts.md).

## Prerequisites

- Node.js 22.22.2 or later (`node --version`)
- A Firebase project, and `firebase login` already run — needed only for the publishing check
- No credential file of any kind; there is nothing to copy into place

## 1 · A clean clone runs (US1, SC-001, SC-002)

```bash
git clone <repository-url>
cd crafts_course_app
npm install
npm run dev
```

**Expected**: the development server starts and `http://localhost:3000` shows the placeholder
page confirming the project runs. Time the whole sequence: SC-001 allows 15 minutes, following
only `docs/DEVELOPMENT.md`.

**Also check**: on a Node older than 22.22.2, `npm install` fails with a message naming the
required range rather than an unrelated error (FR-003).

## 2 · The gates pass (US2, SC-003)

```bash
npm run check
```

**Expected**: lint, format, typecheck and test all report success in under 2 minutes.

## 3 · Each gate can actually fail (US2, SC-005)

This is the part that proves the gates are real. Make each change, run the gate, confirm it
fails and names the file, then revert.

| Break this | Run | Expect |
| --- | --- | --- |
| Add `const x: number = 'text'` to any source file | `npm run typecheck` | fails, naming file and line |
| Reformat a file by hand, e.g. collapse an indent | `npm run format` | fails; `npm run format:fix` restores it |
| Make a test assert something false | `npm run test` | fails, naming the test |
| Import `src/content/...` from inside `src/engine/...` | `npm run lint` | fails, quoting the layer rule |
| Import `src/content/...` from `src/engine/...` using a relative path | `npm run lint` | fails as well |

## 4 · The gates run on a pull request (US3, SC-004)

Push a branch containing one deliberately failing test and open a pull request against `main`.

**Expected**: the workflow runs the four gates, the result appears on the pull request within 5
minutes, the failure is identifiable without leaving the page, and pushing a fix turns it green.
A documentation-only pull request still runs the gates (FR-011).

## 5 · Publishing works (US4, SC-006)

```bash
npm run build
npm run preview      # check the built artefact locally first
npm run deploy
```

**Expected**: the site is reachable at its Firebase Hosting address and opens on a phone. Running
`deploy` again after a change serves the new version.

## 6 · No credential anywhere (SC-007, principle V)

```bash
git grep -nI -E 'api[_-]?key|secret|token|-----BEGIN' -- . ':!specs' ':!docs'
git log --all --oneline -- .env
```

**Expected**: no credential value in tracked files; `.env` appears in no commit. Variable names
and placeholders in documentation are not findings.

## Done when

All six sections pass and the quality checklist in
[checklists/requirements.md](./checklists/requirements.md) is still fully green.
