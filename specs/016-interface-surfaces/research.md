# Research: Interface surfaces

**Spec**: [spec.md](./spec.md) · **Branch**: `016-interface-surfaces` · **Date**: 2026-12-31

Twelve decisions. **Four of them are findings rather than choices**: the thing the specification
asked to be decided turned out to exist already, or to conflict with something a merged
specification decided on purpose. Those are D3, D4, D7 and D8, and each says what was found and
where.

**The approved mockups ship with a working stylesheet, and this is the first specification in this
project with a reference implementation.** `specs/014-interface-and-momentum/mockups/style.css` is
7.5 KB of hand-written CSS that produced the five pictures the maintainer approved, and
`_tabs.html` holds the hub's four icons as real SVG. Most of what follows was settled by **reading
that**, not by choosing.

---

## D1 · How a circular ring is drawn

**Decision**: Inline SVG — two concentric `<circle>` elements, the second carrying
`stroke-dasharray` set to the circumference and `stroke-dashoffset` set to the unfilled part,
rotated −90° so it starts at the top. **The figure is NOT read from the SVG**: the SVG is
`aria-hidden`, and the proportion is announced by the text beside it.

**Why**: it is what the approved mockup does, exactly:

```html
<svg width="62" height="62" viewBox="0 0 62 62">
  <circle cx="31" cy="31" r="26" fill="none" stroke="#e9ded2" stroke-width="7"/>
  <circle cx="31" cy="31" r="26" fill="none" stroke="#5f7a55" stroke-width="7"
    stroke-linecap="round" stroke-dasharray="163.4" stroke-dashoffset="111.9"
    transform="rotate(-90 31 31)"/>
  <text x="31" y="36" ...>32%</text>
</svg>
```

2π × 26 = 163.36, and (163.4 − 111.9) / 163.4 = 31.5 %, which is the 32 % the picture shows. The
arithmetic is checkable and the technique needs nothing that is not already in a browser.

**One deliberate departure from the mockup**: the mockup puts `32%` inside the SVG as a `<text>`
element. FR-007 requires a ring to carry its figure as text **that says what the proportion is
of**, and a bare `32%` does not. The text beside it already reads *6 de 19 lecciones*, which does.
So the percentage stays drawn inside the ring for the eye, the SVG is `aria-hidden="true"`, and
the announced sentence is the one that names lessons. Nothing is said twice.

**Alternatives**: `conic-gradient` in CSS needs no SVG but cannot carry text inside itself and is
harder to give a rounded cap; a charting library is refused by FR-043 and would be absurd for two
rings.

---

## D2 · How the four hub icons ship — decided on measured bytes

**Decision**: **Inline SVG inside `SiteNavigation`.** No sprite file, nothing added to `public/`,
and **no third pin in `check-public-shipped.mjs`**.

**Measured, not estimated**:

| | |
| --- | --- |
| The four icons | **807 bytes** of markup, together |
| Pages that carry the navigation | 7 today, **19** once the unit pages exist |
| Across the whole site | **15.0 KB** of HTML |
| Against the 650 KB code budget | **0 bytes** |

That last row is the one that decides it. `SiteNavigation.tsx` carries **no `'use client'`** — it
is a server component, so its markup is pre-rendered and never enters a script payload. A sprite
in `public/` would ship the paths once but would need a third pin, a new file in the one directory
this project positively allow-lists, and a `<use>` reference that fetches; `mask-image` with a data
URI would ship them once in the stylesheet but loses `currentColor` semantics for a two-path
outline. Inline costs 15 KB of HTML spread over nineteen pages and buys simplicity.

**The icons are already drawn and already approved.** `_tabs.html` holds all four at
`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.8"`: a book for
the course, a sun-like burst for the designs, a house for the workshop, a star for the project.
`stroke="currentColor"` satisfies FR-036c with no work at all.

---

## D3 · The third tint — **A FINDING: it already exists, and it is already used**

**What the specification asked**: FR-002a requires a precaution to have a tint of its own, derived
from the palette without adding a colour, and says it is *"decided here rather than read off a
picture"* because no mockup shows a hazardous step.

**What is actually true**: `src/app/global.css` has declared `--warning-ink: #5a1f12`,
`--warning-paper: #fdeee8` and `--warning-edge: #c2402a` since spec 012, `src/ui/player.module.css`
already renders a precaution with all three, and **`global.css` line 217 already records the
contrast**: 13.50:1 of `--ink` against `--warning-paper`. Confirmed on the live deployment at
`/es/lesson/bows-and-bands/step/1`, which declares a blade: the precaution is already a tinted
panel with a coloured left edge.

**So the work here is none.** FR-002a and the tint half of FR-020 are satisfied by what ships. The
clarification question asked the maintainer to choose a third tint and the option they chose is
the one already in the code — which nobody knew when the question was written. **Recorded as a
deviation, not absorbed.**

**Contrast, computed here because this is the only place it ever will be:**

| Surface | `--ink` on it | `--quiet` on it |
| --- | --- | --- |
| `--paper` #fdfbf8 | 14.78:1 | 5.74:1 |
| `--card` #ffffff | 15.26:1 | 5.92:1 |
| `--clay-soft` #f6ebe5 | **13.03:1** | 5.06:1 |
| `--sage-soft` #eef2ea | **13.46:1** | 5.23:1 |
| `--warning-paper` #fdeee8 | 13.50:1 | 5.24:1 |

And `--warning-ink` on `--warning-paper` is **11.33:1**; `--sage` on `--card`, which is the ring's
arc and the bars, is **4.77:1** — above the 3:1 a graphical object needs and above 4.5:1 besides.
**No gate will ever check any of these again.**

---

## D4 · The tip's panel — **A FINDING: it contradicts a deliberate spec 004 decision**

**What the specification asks**: FR-019, that a step's tip be rendered inside a tinted panel, which
is what the approved mockup draws — `.tip{background:var(--clay-soft)}`.

**What is actually there**: `src/ui/player.module.css` renders a tip as a quiet italic paragraph
with a hairline left rule, and the comment above it says why:

> *A tip is quiet and plain, so it cannot be mistaken for the box above (FR-007).*

That is spec 004's FR-007, and *the box above* is the precaution. **Spec 004 made the tip plain on
purpose, so that nothing could be confused with a safety panel.** FR-019 reverses that.

**Decision**: take the mockup, and keep three separating signals rather than one. In the approved
design the two are distinguished by hue (`--clay-soft` against `--warning-paper`), by the
precaution's **4 px coloured left edge**, which a tip does not have, and by the precaution's
**uppercase label**, which a tip does not have. FR-004 already requires that colour never carry a
meaning alone, so the second and third survive for a learner who sees no difference between two
pale tints.

**This is a reversal of a merged specification's safety-motivated decision and it is recorded as
one.** It is not smuggled in as styling. The quickstart puts it in front of a person: two panels on
one screen, and the question of whether anybody could take the tip for the warning.

---

## D5 · The unit route

**Decision**: `/{locale}/unit/{unitId}`, statically exported, `generateStaticParams` enumerating
the six units × two locales = **twelve pages**, built page count **403 → 415**.

**Why this address, and why it is not a reversal of spec 004**: spec 004 removed the unit segment
from a **lesson's** address, because a lesson identifier is unique within its kind and a unit in
its address would break every bookmark when a lesson moves between units. Lessons keep
`/{locale}/lesson/{id}` untouched. This is a page **about** a unit, whose segment names the
subject — the shape spec 009 established for `/{locale}/designs/occasion/{id}` and recorded in the
same words.

**What the page holds**: the unit's name, a ring for that unit's lessons, its lessons as rows with
their own state, the shared navigation, and **a link back to the course page**. The back link is a
requirement (FR-014b) rather than a courtesy: `display: standalone` removes the browser's back
button, and `tests/built/no-dead-ends.test.ts` walks every built page and would fail on a page with
no way out — which is how this is held rather than hoped.

**Enumerate every unit, with no filtering.** Spec 009's occasion route needed
`occasionsWithDesigns()` so that an unreferenced occasion got no page; there is no analogue here,
because every unit in the course has lessons by construction.

---

## D6 · What the course page becomes

**Decision**: the entry heading and blurb, the resume card, the ring with its three figures, and
then six unit cards — name, a horizontal bar, and a state — each linking to its unit page. **The
nineteen lesson links leave.**

The unit cards keep **bars, not rings** (FR-010b): that is what the mockup draws, and six rings
stacked under one ring would say six times what the one above already says.

---

## D7 · The chips — **A FINDING about which controls may ship in the markup**

**Decision**: two kinds of chip that look alike and are not alike.

| | Occasion chips | Technique and difficulty chips |
| --- | --- | --- |
| What they are | `<a href>` to the six pages spec 009 built | client-side filters over data already on the page |
| In the built markup | **Yes, and they must be** | **No, and they must not be** |
| Without scripts | They navigate | They are not there |
| An *all* chip | **None**, see FR-026a | Implicit: no chip chosen |

The filter chips render only after mount, exactly where the two `<select>` elements render today,
because `tests/built/design-library.test.ts` fails when a dropdown reaches the built bytes and a
chip that does nothing is the same defect in a prettier shape. **The occasion chips are the
opposite case and the distinction is the whole of this decision**: they are navigation, they work
with no scripts at all, and leaving them out of the markup would orphan six built pages.

---

## D8 · Which components are added — **A FINDING: fewer than expected**

**Decision**: **two**, taking `src/ui/index.ts` from twenty-four to twenty-six.

| Component | Why it could not be a stylesheet change |
| --- | --- |
| `ProgressRing` | It must render **nothing** until the learner's record has been read (FR-008). That is a mount-time decision, not an appearance |
| `UnitPage`'s lesson rows | **Not a component.** Resolved in `src/app` and rendered by the unit page |
| `CourseUnits` | The unit cards' bars and states depend on the learner's record, so they render after mount like `MomentumPanel` does |

Everything else is styling. The hub icons go inside the existing `SiteNavigation`; the chips go
inside the existing `DesignLibrary`, which is already a client component; the gallery tiles go
inside the existing `PersonalGallery`; the checkpoint cards inside `CheckpointView`; the workshop's
stat cards inside `MomentumPanel`; **every step-page surface is CSS over markup that already
ships**.

`player-surface.test.ts` will therefore fail with exactly two names, which is the check doing its
job rather than an obstacle.

---

## D9 · Where the CSS goes

**Decision**: tokens that the mockups' stylesheet has and `global.css` lacks are added to
`global.css`; everything else stays in the per-component `*.module.css` that already exists.

`global.css` already declares `--ink`, `--paper`, `--card`, `--quiet`, `--rule`, `--clay`,
`--clay-soft`, `--sage`, `--sage-soft`, the three warning tokens, `--radius`, `--radius-small` and
`--touch-min` — **the whole palette is already there**, brought over by spec 014. The only drift is
`--rule`: the mockups say `#e9ded2` and the application says `#e4d9cd`. **The application's value
stays**; it is in use in thirteen places and the difference is invisible.

`--sage-soft` is declared and **used nowhere**, which is a fact worth knowing: the checkpoint's
answer panel is one of the things this specification turns on.

`scripts/check-focus-indicator.mjs` reads the built stylesheet, counts motion declarations with
comments stripped, and refuses `outline: none` without a replacement. FR-005 keeps the motion count
at zero, so that check must stay green with no edit.

---

## D10 · Strings

**Decision**: estimate **10 to 14 new keys** against the 141 that exist — the unit page's heading
and back link, a unit's three states (not started, *n* of *m*, finished), the ring's sentence, and
the chip group labels. **The real figure is reported rather than the estimate met.**

Counts never join a word in a template (FR-039). A unit card's *1 de 3* and the ring's *6 de 19
lecciones* are known only in the browser, so both plural forms and the locale cross there, exactly
as `ResumeCard` and `ProgressSummary` already do.

---

## D11 · The budgets, surface by surface — how FR-023 is kept

**Every step-page surface is CSS, and none needs a component.**

| Surface | Markup | Stylesheet | Payload |
| --- | --- | --- | --- |
| Segmented step bar | No — `StepProgress` already renders position and total | Yes | **0** |
| Tip panel | No | Yes | **0** |
| Precaution tint | No — already done (D3) | No | **0** |
| Paired previous/next | No — both controls already ship | Yes | **0** |
| Back chip | No | Yes | **0** |

Budgets to beat: code **638 KB of 650**, heaviest step **759 KB of 780**. The expectation is that
neither moves, and SC-005 and SC-006 require the figures to be **reported rather than asserted**.

**No gate here can spend.** Nothing in this specification generates, so no check needs a credential
and none can cost anything. Do not add a step that has nothing to gate.

---

## D12 · Which tests change

**One**: `tests/built/site-navigation.test.ts`, which lists the pages that must carry the
navigation and gains the twelve unit pages.

**`tests/built/built-pages.test.ts` does not change, and that is the guard.** It walks
`out/{locale}/lesson` and `out/{locale}.html` only — read rather than assumed — so a page outside
`lesson/` leaves its formula alone, and an unchanged formula is what proves no existing address
moved. The same guard specs 011 and 014 relied on.

`tests/built/accessibility.test.ts` and `tests/built/no-dead-ends.test.ts` walk everything and pick
the twelve new pages up **with no edit**, which is why a unit page without a back link fails
rather than passes.
