# Contract: Accessibility, performance and offline

Eight contracts. Each names what MUST hold, and each refusal is numbered so that a task can point at
it and a reviewer can check it fired.

---

## C1 · The exfiltration check knows every key the course writes

**Holds**: `scripts/check-no-exfiltration.mjs` names all five entries of `src/ui/storage-keys.ts` in
its built-output scan, and `tests/unit/storage-keys-known.test.ts` fails with the name of any entry it
does not.

**Refusal 1** — remove `crafts-course.gallery.v1` from the check's list. The parity test MUST fail
naming **that key**, not a count. *(This is the defect as it exists today: the check knows one key of
four, and the one it does not know holds the photographs.)*

**Refusal 2** — add a sixth key to `storage-keys.ts` and not to the check. The parity test MUST fail
naming the new key.

**What no gate establishes**: that a key near a URL in the built output is actually being sent. It is
an argument from absence, as spec 005's are, and the check's header says so.

---

## C2 · The directory nothing examined is examined

**Holds**: `scripts/check-public-shipped.mjs` refuses executable or markup content under `public/`,
identifies assets **positively** by the content's manifest, and permits `public/sw.js` by name and by
count.

**Refusal 3** — place any `.js` file in `public/` other than `sw.js`. The check MUST name the file.

**Refusal 4** — place a `.webp` in `public/assets/photograph/` that the manifest does not declare. The
check MUST name it. *(An extension allow-list would pass this, which is why assets are identified
positively.)*

**Refusal 5** — add a second `fetch(` to `public/sw.js`. The file check passes; **the count check MUST
fail.** This is spec 011's `download` pin re-used: there, a second anchor in `TemplateSheet.tsx`
passed the file check and was caught by the count alone, and that was found by running a grep rather
than by reasoning about it.

**Refusal 6** — run the check with `public/` absent. It MUST print that it scanned nothing and
**fail**, never pass.

---

## C3 · A learner with a connection is never served a stored lesson

**Holds**: every request is tried on the network first; the store answers only a failure; a response
that is not successful is never written.

**Refusal 7** — invert the order so the store is consulted first. The built test MUST fail naming the
order. *(Cache-first is the fast option and this course gives it up on purpose: three lessons declare
hazards, and a corrected precaution reaching a learner a day late defeats the four separate checks
spec 004 put on precaution order.)*

**Refusal 8** — write a response that is not successful. The test MUST fail: a stored error page would
be served by the fallback forever.

**What no gate establishes**: that a browser honours any of this. jsdom has no Cache Storage and no
network, **so the worker never executes in any gate in this project**. Quickstart §3 and §4 are the
only places it runs.

---

## C4 · The budgets measure something, and say what

**Holds**: `scripts/check-budgets.mjs` measures the application's own code against **650 KB** and one
real lesson step against **700 KB**, prints what it scanned, and fails when it scanned nothing.

**Refusal 9** — lower the code figure below what ships. The failure MUST name the figure, the measured
value, what exceeded it, and the documented route to raising it.

**Refusal 10** — run it with `out/` absent. It MUST print `out/ NOT SCANNED` and **fail**. *(Spec
005's wording. Spec 009 found `engine-craft-free` passing vacuously for three specs; a green gate that
examined nothing looks exactly like a real pass.)*

**Refusal 11** — point the per-step measurement at a path that does not exist. It MUST fail rather
than skip. The step page is found by walking `out/`, never hard-coded.

**What no gate establishes**: whether 650 and 700 are the right numbers, or what a learner on a real
connection waits for.

---

## C5 · No control loses its focus indicator

**Holds**: `:focus-visible` is declared once in `src/ui/global.css` for every focusable element, and
`scripts/check-focus-indicator.mjs` refuses `outline: none` or `outline: 0` unless the same rule block
declares a replacement.

**Refusal 12** — add `outline: none` to any rule with no replacement. The check MUST name the file,
the line and the selector.

**Refusal 13** — add `outline: none` **with** a `box-shadow` in the same block. The check MUST
**accept** it. *(Refusing `outline: none` outright is the version that gets loosened by the first
person with a legitimate reason, and a check loosened once protects nothing.)*

**Refusal 14** — remove the `:focus-visible` rule entirely. The built test MUST fail.

**What no gate establishes**: that the indicator can be seen. jsdom does no layout and no painting —
spec 008 recorded the same for its 44 × 44 touch target and nothing has changed.

---

## C6 · Every page offers a way past the navigation, and no heading level is skipped

**Holds**: both root layouts render the skip link as the first focusable element; each of the eight
pages that renders a `<main>` carries `id="main-content"` on it; every built page carrying the link
also carries the target; and no built page skips a heading level.

**Refusal 15** — remove the link from one layout. The built test MUST fail naming **which tree**, in
both locales.

**Refusal 15a** — remove `id="main-content"` from one page's `<main>` while leaving the link in the
layout. The built test MUST fail **naming that page**. *(This is the failure that matters most here: a
skip link pointing at nothing focuses nothing, so a learner presses a key, is told nothing, and is
worse off than with no link, because it looked like help. The link lives in two files and the target
in eight — spec 008's margin-and-limits shape, and checked the same way.)*

**Refusal 16** — restore `DesignLibrary.tsx`'s heading to `h3`. The built test MUST fail naming
`designs.html` and the levels it found. *(`TemplateSheet.tsx` also renders an `h3`; it is correct and
untouched, sitting beneath an `h2` on a lesson page and carrying `id={template-${id}}` for
`aria-labelledby`, which spec 009 relies on.)*

**What no gate establishes**: whether the headings describe anything useful, or whether the reading
order makes sense to somebody who cannot see the page.

---

## C7 · There is one storage accessor

**Holds**: `storage()` exists in `src/ui/storage.ts` and nowhere else; all three store modules import
it; the parity test that pinned three copies is **deleted**.

**Refusal 17** — reintroduce a second copy in any store module. A test MUST fail naming the file.
*(The copies existed because `clearAllProgress` imports the two clearers and importing back would be a
cycle the dependency gate refuses. A leaf importing nothing is not in that cycle — checked, not
assumed.)*

**Refusal 18** — give the leaf a `localStorage` that throws on the property itself. It MUST answer
`undefined` rather than propagate, exactly as all three copies did.

---

## C8 · Nothing that existed before is quietly changed

**Holds**: these pass **untouched, with an empty `git diff`**:

| Test | Why this spec cannot legitimately need to change it |
| --- | --- |
| `tests/unit/progress-store.test.ts` | Spec 007's record — its key, its shape, its absence of a clock — is out of scope. A failure means something wrote to it |
| `tests/unit/checkpoint-answers.test.ts` | Spec 010's record is not this spec's business |
| `tests/unit/optional-fields-documented.test.ts` | This spec adds no field to `src/core/content`. A failure means something was declared there |
| `tests/built/built-pages.test.ts` | Its `2 × (1 + 2 × lessons + steps)` formula is the guard that **no existing address moved**. This spec adds no address |
| `tests/unit/template-files.test.ts` | Spec 008's millimetres. Lazy loading does not touch a template, and `svgDimensions` is not widened |
| `tests/built/precaution-order.test.ts` | The precaution still precedes the instruction. Nothing here reorders a block |

**Refusal 19** — the parity test of C7 is the **one** existing test deleted, and its honest-table row
**closes** rather than carrying forward. It is the first row in this project closed by making the
problem not exist rather than by checking it.
