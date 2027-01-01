# Contract: Installable application

**Feature**: 015 · Installable application

Six contracts, and **seventeen numbered refusals**. A refusal is not paperwork: each one breaks a
guarantee on purpose, confirms the failure arrives where this contract promises, is restored from a
backup copy, and **reports what it printed**.

**Never restore with `git checkout -- <file>` while a phase is uncommitted.** Twice in this project
that destroyed uncommitted work, because it restores to `HEAD` and not to what was there a moment
ago. Copy back from a backup and verify with `git diff --stat`.

---

## C1 · Two manifests exist, and they are not the same installation

**Guarantee.** The build emits `out/en/manifest.webmanifest` and `out/es/manifest.webmanifest`.
Each declares its own `name`, `short_name`, `description`, `lang`, `id` and `start_url` in its own
language, and the two `id` values differ.

Checked by `tests/built/manifest.test.ts` and `tests/unit/manifest-values.test.ts`.

| # | Refusal | Must fail with |
| --- | --- | --- |
| **1** | Give both manifests the same `id` | The identity assertion, **naming both values and saying they must differ**. This is the failure that, absent, lets installing Spanish silently replace English |
| **2** | Emit only one manifest, by removing `generateStaticParams` from the route | The built assertion, **naming the locale whose manifest is missing**, never a count |
| **3** | Put the English name in the Spanish manifest | The cross-locale assertion. Note that `built-pages` already refuses a value from the other catalogue appearing in a page, and a manifest is not a page, so **this needs its own assertion** — confirm that `built-pages` stays green while this one goes red, because if both fail the new one has proven nothing |

---

## C2 · The icon set is what the manifest says it is

**Guarantee.** Four PNGs exist under `public/icons/`, each with exactly the pixel dimensions the
manifest declares for it, and the maskable one is a separate file from the plain one.

| # | Refusal | Must fail with |
| --- | --- | --- |
| **4** | Rasterise `icon-512.png` at 256 × 256 | The dimension assertion, **naming the file, the declared size and the size found** — in one assertion, because "mismatch" leaves an author guessing |
| **5** | Declare an icon the manifest names but no file provides | The existence assertion, naming the missing path. A browser fails this silently, which is why a gate must not |
| **6** | Point `purpose: "maskable"` at the plain 512 | The assertion that the two are different files. Inset artwork and full-bleed artwork cannot be one file |

---

## C3 · `public/` still holds nothing nobody declared

**Guarantee.** `scripts/check-public-shipped.mjs` passes exactly three kinds of file: a declared
course asset, the pinned service worker, and the four icons pinned **by exact name**. Anything else
fails, naming itself.

| # | Refusal | Must fail with |
| --- | --- | --- |
| **7** | Add `public/icons/stray.png` | `public/icons/stray.png ships from public/ but src/content/assets.ts declares no such asset.` **This is the guarantee FR-015 exists to protect** and the whole reason the pin is a name list rather than a directory or an extension |
| **8** | Add a second `fetch(` to `public/sw.js` | The worker's count pin, at two of one permitted. Proves the pin this specification adds did not disturb the pin spec 012 added |
| **9** | Declare an icon as a course asset in `src/content/assets.ts` | `imagery:check`, because the ledger has no entry for it. Confirms FR-014 is closed from both sides, not just one |

---

## C4 · No page is a dead end

**Guarantee.** Every built page except the framework's own two carries at least one anchor to
another page of this course. With `display: standalone` there is no browser back button, so this is
the only thing between a learner and a page they cannot leave.

Checked by `tests/built/no-dead-ends.test.ts`, walking all 403 pages.

| # | Refusal | Must fail with |
| --- | --- | --- |
| **10** | Remove the back link from a lesson step page | The walk, **naming the pages**. A step page carries no section navigation by spec 014's design, so it is the thinnest case and the one that must be named |
| **11** | Exclude `out/404.html` by pattern instead of by name | Nothing — **and that is the finding.** The exclusion must be by name, as `accessibility.test.ts` does it, because a pattern quietly grows. Record that this refusal does not fail and why the shape is still right |

---

## C5 · What is refused stays refused

**Guarantee.** No push code, no custom install control, no new dependency, no stored record, no
motion, and no change to the service worker.

| # | Refusal | Must fail with |
| --- | --- | --- |
| **12** | Add `Notification.requestPermission()` or a push subscription anywhere in `src/` | The exfiltration and network-prohibition scans. **If nothing fails, that is a finding about the checks, not a pass** — say so and add the assertion, the way spec 014 did when a second `localStorage` reader passed the whole gate |
| **13** | Add a `transition` declaration to `global.css` | `check-focus-indicator.mjs`'s motion count, **with comments stripped**. Spec 012 recorded that the words in a comment counted as motion; the refusal must be a real declaration or it proves nothing |
| **14** | Install any package | `git diff --stat main -- package.json package-lock.json` must be **EMPTY**, checked with a diff rather than reviewed as unchanged |
| **15** | Write a key to `localStorage` from the manifest work | `storage-single-reader` naming **the file**, and `storage-keys-known` naming **the key**. These are spec 014's two new checks and this is the first specification since to lean on them |

---

## C6 · Every user-facing string goes through the catalogue

**Guarantee.** `app.title`, `app.name`, `app.shortName` and `app.description` are declared in
`MESSAGE_KEYS` with a required half in both catalogues. No page carries an untranslated title.

| # | Refusal | Must fail with |
| --- | --- | --- |
| **16** | Remove the Spanish half of `app.shortName` | The type gate, at compile time. A missing half is a compile error and a blank half is what the validator catches |
| **17** | Restore the hardcoded English title in the localised layout | The built assertion that no page declares the other locale's title. **Note what this exposes**: `check-no-hardcoded-text.mjs` does **not** catch it, because it examines visible text in markup, and that is exactly how the defect survived fourteen specifications |

---

## What no contract here establishes

No gate in this project installs anything. There is no manifest parser, no install flow, no home
screen, no Cache Storage and no layout engine in the test environment. Whether a browser offers the
install, whether the blossom and the cutter both survive at 48 pixels, whether iOS honours what was
declared, whether `short_name` truncates, and whether any of this is worth a learner's home screen
are in `quickstart.md` and in the honest tables, stated rather than implied.
