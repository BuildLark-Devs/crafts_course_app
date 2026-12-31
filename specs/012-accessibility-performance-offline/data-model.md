# Data model: Accessibility, performance and offline

**This specification adds no field to `src/core/content`.** Nothing here is content: it is checks,
one stylesheet rule, one link, four components and a service worker. So
`specs/002-content-model/data-model.md` needs **no new row**, and
`tests/unit/optional-fields-documented.test.ts` passes untouched with an empty diff — the fifth
consecutive spec for which that is true, after 006, 009, 010 and 011, each because the answer to
*optional or required* was *required* or *not a field at all*.

What this specification declares instead are **figures and names that must not drift from each
other**. Those are below.

## The storage keys — `src/ui/storage-keys.ts`

One declaration, imported by every module that reads or writes, and read by the parity test.

| Key | Written by | Spec |
| --- | --- | --- |
| `crafts-course.progress.v2` | `lesson-progress.ts` | 007 |
| `crafts-course.progress.told` | `lesson-progress.ts` | 007 |
| `crafts-course.checkpoints.v1` | `checkpoint-answers.ts` | 010 |
| `crafts-course.gallery.v1` | `gallery-store.ts` | 011 |
| `crafts-course.locale` | the locale switcher | 003 |

Constraints:

- Every entry MUST be a string literal; the union is derived from the declaration, never declared
  beside it. One place to add a key, one place that could be forgotten — and the parity test is what
  stops it being forgotten.
- The legacy prefix `crafts-course.progress.` is **not** an entry. It is a prefix spec 007 sweeps, not
  a key anything writes, and listing it would make the parity test demand that a prefix be scanned for
  as though it were a key.
- `scripts/check-no-exfiltration.mjs` MUST name every entry in its built-output scan.
  `tests/unit/storage-keys-known.test.ts` fails with **the key that is missing**, not with a count,
  because a count leaves the reader to work out which of five it is.

## The budget figures — `scripts/check-budgets.mjs`

| Figure | Value | Measured over | Today |
| --- | --- | --- | --- |
| The application's own code | **650 KB** | every `.js` under `out/_next/` | 622 KB |
| One lesson step | **700 KB** | its HTML, its stylesheets, the code it references, its one photograph | 680 KB |

Constraints:

- Photographs are **outside both figures**. A budget that fires on content which ought to ship is a
  budget that gets raised without thought, and spec 013 adds thirty-nine images.
- The documented route to raising a figure MUST sit in the same header comment as the figure. Spec
  008's margin and limits are the precedent: one decision in two places, with a test asserting the
  pairing, because changing one alone made the other quietly wrong.
- The script MUST report what it scanned and MUST fail when it scanned nothing — `out/ NOT SCANNED`,
  spec 005's wording.
- The per-step figure MUST be measured on a **real step page**, chosen by walking `out/`, not on a
  path written into the script. A hard-coded path that stops existing makes the check examine nothing
  while reporting success.

## The stored-lesson cache — `public/sw.js`

| Property | Value |
| --- | --- |
| Name | carries the build identifier; one cache per build |
| Strategy | network-first for every request; the cache is the fallback **and** the writer |
| Written | on a successful network response, as a side effect of a learner visiting |
| Evicted | never within a build; every older cache is deleted on activation |
| Ceiling | none — the course is finite at 6.63 MB in both locales |
| Cleared by the reset | **no.** FR-025a: it is the course's content, not the learner's |

Constraints:

- The worker MUST contain no identifier of any storage key, no absolute URL to any host other than the
  one it is served from, and no means of sending anything anywhere. `fetch(` is permitted **in this
  file only**, by name and by count.
- `clearAllProgress` MUST NOT name the cache. The confirmation sentences MUST NOT claim the stored
  lessons are removed.
- A request whose response is not successful MUST NOT be written. A stored error page is worse than no
  stored page, because the fallback would then serve it forever.

## The two message keys

107 → **109**. Both halves required, neither blank, by the rules spec 003 set.

| Key | Where it is shown |
| --- | --- |
| `a11y.skipToContent` | the first focusable element of every page, in both layouts |
| `offline.storedCopy` | on a page served from the store with no connection |

Constraints:

- Neither sentence may be assembled from two translated strings, in a template or in JSX.
- No existing sentence is re-worded. Spec 011 established why: `progress.cannotBeUndone` is passed by
  two controls, so re-wording it for one made it false for the other.
- There is deliberately **no key for a lesson that was never visited**. With no connection and no
  stored copy there is no page on which to render one.

## The four new components — `src/ui`

16 → **20** exported components. `tests/unit/player-surface.test.ts` asserts the exact `.sort()`ed
list and MUST fail **exactly once**, in the phase that adds each component, with the new names in
alphabetical and not chronological position.

| Component | Client? | Receives | Renders before mount |
| --- | --- | --- | --- |
| `SkipLink` | no | the resolved label and the target | everything |
| `OfflineNotice` | yes | the resolved sentence | nothing |
| `ServiceWorkerRegistration` | yes | nothing | nothing |
| `StorageAccessor` — *not a component* | — | — | — |

Constraints:

- `SkipLink` is **not** a client component. It is an anchor with a resolved string; making it one
  would put the first focusable element of all 133 pages behind a script.
- `OfflineNotice` and `ServiceWorkerRegistration` take **plain values only**, by spec 004's rule:
  `Messages` holds functions and cannot cross the boundary.
- Neither `storage.ts` nor `storage-keys.ts` is exported from `src/ui/index.ts`. Spec 011 recorded
  why: `player-surface.test.ts` lists every export beginning with a capital, and a
  SCREAMING_SNAKE constant entered that list as though it rendered something. Import them directly.

## The focus indicator — `src/ui/global.css`

| Property | Value |
| --- | --- |
| Selector | `:focus-visible`, once, for every focusable element |
| Colours | from the seven already declared; **no new colour** |
| Contrast | ≥ 3:1 against every surface it can appear on, including the warning surface |

Constraints:

- Declared **once, globally**. Nine module stylesheets would be nine places to forget, and the tenth
  added later would not have it.
- `scripts/check-focus-indicator.mjs` refuses `outline: none` and `outline: 0` **unless the same rule
  block declares a replacement**. Refusing `outline: none` outright is the version that gets loosened
  by the first person with a legitimate reason.
- The count of `transition`, `animation`, `@keyframes` and `scroll-behavior` in the built CSS MUST
  stay at **zero**, or a `prefers-reduced-motion` block MUST exist. The check names the media query as
  the obligation that arrives with the first animation.

## What is not declared, and why

- **No new content type, field or union.** Hence no row in spec 002's registry.
- **No clock, anywhere.** Spec 007 forbids one in the progress record; nothing here adds one
  elsewhere, and the cache is ordered by build identifier rather than by time.
- **No ceiling on the stored lessons.** The course is bounded; spec 011's gallery was not.
- **No learner-facing control over what is stored.** That is a new control and a redesign, both out of
  scope, and it is recorded as a candidate for a later spec rather than left implied.
