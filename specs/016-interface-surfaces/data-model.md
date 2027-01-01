# Data model: Interface surfaces

**Spec**: [spec.md](./spec.md) · **Plan**: [plan.md](./plan.md) · **Date**: 2026-12-31

**THIS SPECIFICATION MODELS NO NEW STORED DATA AND ADDS NO FIELD TO ANY CONTENT TYPE.** Like spec
015's, this document is a **declaration design**: it says what the surfaces are made of, where
each value comes from, and which half of each figure is known when.

## 1 · The stored records — four, and NONE is written here

| Key | Shape | Owner | Written by this spec? |
| --- | --- | --- | --- |
| `crafts-course.progress.v2` | Completed steps per lesson, finished flag | Spec 007 | **No** |
| `crafts-course.checkpoints.v1` | Questions answered **correctly** | Spec 010 | **No** |
| `crafts-course.gallery.v1` | The learner's photographs | Spec 011 | **No** |
| Spec 004's legacy keys | Position per lesson | Spec 004, swept by 007 | **No** |

**Every one is read. None is written, none is added, none is cleared.** FR-044 refuses a new
record, and there is therefore **no line in `clearAllProgress`** and nothing for
`storage-keys-known` or `storage-single-reader` to learn.

## 2 · The two halves of every figure

**The split is in the types, and this project has got it wrong four times** — spec 009 put a
derivation needing the learner's record into `src/app`, which runs at build time before any learner
exists, and shipped a flag false for everyone forever; 010, 011 and 014 each recorded it again.

| Figure | Catalogue half — `src/app`, build time | Learner half — the browser, after mount |
| --- | --- | --- |
| Course ring | 19, the lessons the course has | How many are finished |
| Unit ring | How many lessons that unit holds | How many of them are finished |
| Unit card bar | Same | Same |
| Unit card state | The unit's name | Not started · *n* of *m* · finished |

**Before the learner half is known, NOTHING renders — not an empty ring and not a placeholder.**
FR-008. An empty element is a shape that visibly jumps when the device answers.

## 3 · The ring

| Part | Value | Source |
| --- | --- | --- |
| Radius | 26 | The approved mockup |
| Stroke | 7 | The approved mockup |
| Circumference | 2π × 26 = **163.36** | Computed, not written down by hand |
| `stroke-dashoffset` | circumference × (1 − done / total) | Computed |
| Track colour | `--rule` | `global.css` |
| Arc colour | `--sage` | `global.css`, **4.77:1 on `--card`** |
| The percentage | Drawn inside the SVG | For the eye |
| The announced text | *“6 of 19 lessons”* beside it | **FR-007**: a ring must say what it is a proportion of |
| The SVG itself | `aria-hidden="true"` | So nothing is said twice |

## 4 · The palette — **already complete, and that is a finding**

`src/app/global.css` declares every token the mockups use. **Nothing is added.**

| Token | Value | Used by | Contrast of `--ink` on it |
| --- | --- | --- | --- |
| `--ink` | `#2b2420` | Text | — |
| `--paper` | `#fdfbf8` | Page | 14.78:1 |
| `--card` | `#ffffff` | Cards | 15.26:1 |
| `--quiet` | `#6d625a` | Secondary text | — |
| `--rule` | `#e4d9cd` | Hairlines, ring track | — |
| `--clay` | `#a8543c` | Primary control, current step | — |
| `--clay-soft` | `#f6ebe5` | **A tip's panel** | **13.03:1** |
| `--sage` | `#5f7a55` | Bars, ring arc, finished | — |
| `--sage-soft` | `#eef2ea` | **A correct answer** — declared since spec 014 and **used nowhere** | **13.46:1** |
| `--warning-paper` | `#fdeee8` | **A precaution** | **13.50:1** |
| `--warning-ink` | `#5a1f12` | A precaution's text | 11.33:1 on `--warning-paper` |
| `--warning-edge` | `#c2402a` | A precaution's 4 px left edge | — |
| `--radius` / `--radius-small` | 16px / 10px | Cards / panels | — |
| `--touch-min` | 44px | Controls | — |

**`--rule` differs from the mockup** — `#e4d9cd` here, `#e9ded2` there. The application's value
stays: it is in use in thirteen places and the difference is invisible.

**`--paper` MUST NOT MOVE.** `tests/unit/manifest-values.test.ts` pairs it with the installed
application's `theme_color` and `background_color` and names both when they drift.

## 5 · The unit page

| | |
| --- | --- |
| Address | `/{locale}/unit/{unitId}` |
| Parameters | `locale` × `unitId`, enumerated with **no filtering** |
| Pages | 6 units × 2 locales = **12**; built total **403 → 415** |
| Holds | Unit name · ring · lesson rows · navigation · **a link back to the course page** |
| Why the back link is required | `display: standalone` removes the browser's back button, and `no-dead-ends` walks every built page |

The six units: `the-two-pastes`, `flowers-and-leaves`, `letters-bows-and-signs`,
`keepsakes-in-cold-porcelain`, `pieces-for-christmas`, `wire-and-relief`.

## 6 · The four hub icons

Already drawn and already approved, in `specs/014-interface-and-momentum/mockups/_tabs.html`.

| Destination | Figure | Bytes |
| --- | --- | --- |
| Course | An open book | 187 |
| Designs | A burst | 268 |
| Workshop | A house | 161 |
| Project | A star | 191 |
| | **Together** | **807 per page** |

All four: `viewBox="0 0 24 24"`, `fill="none"`, **`stroke="currentColor"`**, `stroke-width="1.8"`.
`currentColor` satisfies FR-036c with no work. Each is `aria-hidden` — FR-036d, because every
destination already says its name in words.

**15.0 KB of HTML across the whole site and 0 bytes against the 650 KB code budget**, because
`SiteNavigation.tsx` carries no `'use client'`.

## 7 · The message keys

Estimate **10 to 14** against the 141 that exist. **The real figure is reported rather than the
estimate met.**

| Group | What |
| --- | --- |
| Unit page | Heading, back link |
| Unit state | Not started · *n* of *m* · finished |
| Ring | What the proportion is of, in words |
| Chips | The two filter group labels |

Each needs a required half per locale. **FR-039: a count never joins a word in a template.** Both
plural forms and the locale cross in the browser, as `ResumeCard` and `ProgressSummary` already do.

## 8 · The two components

| Name | Why not a stylesheet change | Export |
| --- | --- | --- |
| `ProgressRing` | Renders **nothing** until the record is read. A mount-time decision, not an appearance | `src/ui/index.ts` |
| `CourseUnits` | The bars and states depend on the record, like `MomentumPanel` | `src/ui/index.ts` |

24 → **26**. `player-surface.test.ts` will fail with exactly these two names. **A third is a
finding.**
