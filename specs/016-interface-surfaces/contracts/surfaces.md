# Contract: Interface surfaces

**Spec**: [../spec.md](../spec.md) · **Plan**: [../plan.md](../plan.md) · **Date**: 2026-12-31

Seven contracts, **eighteen numbered refusals**. Each refusal breaks a guarantee, confirms it
fails where this document promises, restores **from a backup copy**, and **reports what it
printed**.

**NEVER RESTORE WITH `git checkout -- <file>` WHILE A PHASE IS UNCOMMITTED.** Twice in this
project that destroyed uncommitted work, because it restores to `HEAD`. Copy back from a backup
and verify with `git diff --stat`.

**A refusal that does not fail is a finding about the CHECK, not a pass.** Spec 015's refusal 12
found that nothing in this project refused push; spec 014's refusal 11 found that nothing refused
a second reader of `localStorage` or an undeclared key, and the entire gate of 1,689 tests stayed
green. Say so, and add the assertion.

---

## C1 · Nothing renders before the learner's record is read

**Guarantee**: no ring, no bar fill and no unit state appears in the built markup.

| # | Refusal | Must print |
| --- | --- | --- |
| **1** | Render `ProgressRing` with a figure resolved in `src/app` | A built assertion naming the percentage found in the pre-rendered bytes |
| **2** | Render the ring's container empty before mount instead of omitting it | The after-mount assertion, naming the container class. **Absent and empty are different**, and spec 014's refusals 8 and 9 failed on different assertions |

## C2 · No dead control ships in the markup

**Guarantee**: a control that does nothing without scripts is not in the built bytes. Three
existing built tests hold this, **scoped by CSS-module class suffix because Next.js hashes the
name**.

| # | Refusal | Must print |
| --- | --- | --- |
| **3** | Render the filter chips the ordinary way instead of after mount | `design-library` failing and naming the chip markup. **Proves the new chips kept the guarantee the `<select>` elements had** |
| **4** | Add an *all* chip beside the occasions | The dead-destination assertion, naming a chip with no `href`. FR-026a |
| **5** | Turn an occasion chip into a `<button>` | The same assertion. **Occasions are links and must ship in the markup** — the opposite case to refusal 3, and the distinction is the whole of C2 |

## C3 · The unit route, and that no existing address moved

| # | Refusal | Must print |
| --- | --- | --- |
| **6** | Drop the back link from the unit page | `no-dead-ends` naming the twelve unit pages |
| **7** | Add a unit segment to a lesson's address | `built-pages` failing. **Expected to fail, and that is the guard that proves the unit page itself left it alone** |
| **8** | Omit one unit from `generateStaticParams` | The page count, naming 413 against 415 |
| **9** | Leave the unit pages out of `site-navigation`'s list | That test failing, naming a page with no navigation. **The one test that legitimately changes, shown to be load-bearing** |

## C4 · The step page gains no executable payload — FR-023

| # | Refusal | Must print |
| --- | --- | --- |
| **10** | Make `StepProgress` a client component that reads the record | `check-budgets.mjs` naming the heaviest step against 780 KB. **If it does NOT fail, report the real figure**: the budget has headroom and the refusal proves only that 21 KB is more than this costs, which is a finding about the margin and not a pass |
| **11** | Add any `'use client'` module to the step page's tree | The same. Record both numbers either way |

## C5 · Nothing moves, and no new colour

| # | Refusal | Must print |
| --- | --- | --- |
| **12** | Add a real `transition` declaration to a module stylesheet | `check-focus-indicator.mjs` naming the file and the declaration. **A real declaration, never a comment** — spec 012 recorded that every counting check here strips comments first |
| **13** | `outline: none` on a chip **with** a replacement indicator | **Expected NOT to fail.** That half is what proves the check is not blunt. Record that it passed |
| **14** | `outline: none` on a chip with **no** replacement | The focus check naming the rule |
| **15** | Change `--paper` | `manifest-values` naming both values and which drifted |

## C6 · No new stored state and no new dependency

| # | Refusal | Must print |
| --- | --- | --- |
| **16** | Write a key recording which unit card was last opened | `storage-keys-known` naming **the key**, and `storage-single-reader` naming **the file**. **If neither fails, that is a finding about the checks** |
| **17** | `git diff --stat <merge-base> -- package.json package-lock.json` | **EMPTY.** Checked with a diff rather than reviewed as unchanged. No script is added either |

## C7 · The components are visible

| # | Refusal | Must print |
| --- | --- | --- |
| **18** | Run `player-surface` after phase 3 | It **fails naming `ProgressRing` and `CourseUnits`**, and the list is then updated to twenty-six. **This refusal is expected to fail and the failure is the check working.** A third name is a finding |
