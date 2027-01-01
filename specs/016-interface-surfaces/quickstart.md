# Quickstart: Interface surfaces

**Spec**: [spec.md](./spec.md) · **Plan**: [plan.md](./plan.md) · **Date**: 2026-12-31

**MOST OF THIS SPECIFICATION IS HERE.** Twenty-three rows of the plan's honest table have a person
as their only verifier, because jsdom does no layout, no painting and no canvas. These fourteen
scenarios are that person's work, and they are **the maintainer's**, not the implementation's.

The quickstarts of specs 010, 011, 012, 013, 014 and 015 each found a real defect that every gate
had passed. Expect this one to.

```bash
npm run check && npm run check:built && npm run build && npx serve out
```

---

### 1 · The five screens beside the five pictures — **the central scenario**

Open `specs/014-interface-and-momentum/mockups/*.jpg` beside `/es`, a step, `/es/workshop`,
`/es/designs` and a checkpoint, **at 375 px**. Judge each. Where they differ, say whether the
difference is deliberate — FR-026a's missing *all* chip is the one known departure — or a defect.

### 2 · The tip and the precaution on one screen — **the safety scenario**

`/es/lesson/bows-and-bands/step/1` declares a blade. **Could anybody take the tinted tip for the
tinted warning?** Spec 004 made the tip plain *on purpose* so this could not happen and FR-019
reverses it; D4 rests on three separating signals — hue, the 4 px edge, the uppercase label.
**If the answer is not a clear no, it goes back to the maintainer and a muddle is not shipped.**

### 3 · A ruler on the smallest controls this project has shipped

Measure a filter chip, an occasion chip and a hub destination at 375 px. **44 × 44 px.** No gate
measures this.

### 4 · The chip row that overflows

Scroll both chip rows sideways on a real phone. **Can a learner tell there is more?** This is the
defect most likely to ship unnoticed, because it looks correct on every desktop.

### 5 · 320 px

Every mockup was drawn at 375. Walk all nine areas at 320 and say whether the two-column grid
holds.

### 6 · The ring, twice

Load `/es` and a unit page with a fresh profile, then with progress. **Does the page jump when the
device answers?** Does the arc look like the figure beside it? Does a screen reader say it once?

### 7 · Two steps to a lesson — **the amendment the maintainer chose**

Reach `rolled-rose` from `/es`. Then reach it on a unit you have not begun. **Is a unit page better
than one long page?** Nobody can establish this; it was the maintainer's call against the
recommendation, and this is where they see the result.

### 8 · The four icons

Look at the hub on a phone. **Do the four read as four different things?** Does a house say *my
workshop*? If they do not, the decision goes back to the maintainer.

### 9 · Both languages, every new string

Read all of them in Spanish and in English. Do the halves mean the same thing? Does a pluralised
count read naturally? **Does any number sit beside a word in a way that would break in another
language?**

### 10 · A keyboard alone

Tab through a step, the designs page and a unit page. Is the focus ring always visible? Does the
skip link still come first?

### 11 · Aeroplane mode on a real phone

**Not the browser's offline toggle.** Walk the course. Does it still look right?

### 12 · Installed, from the home screen

The same walk with no browser chrome. The unit page's back link is the thing to check.

### 13 · The sixth difference nobody noticed

**The gap table was compiled at one width, in one language, on one day.** Walk all nine areas in
**English**, including the four that have no mockup — the entry address, a materials page, the
final project, an occasion page. Anything that regressed is not in any table.

### 14 · Is it clearer?

**Nobody here can answer this.** There are no learners, no analytics and no telemetry. Record it
as an impression and never as a finding.
