# Research: Printable templates

**Branch**: `008-printable-templates` · Decisions D1 to D10, each with what it costs.

---

## D1 · Outline and size guide are different shapes, not a flag

**Decision**. `Template` in `src/core` is a discriminated union:

```text
{ kind: 'outline',    id, decoration, widthMm, heightMm, asset }
{ kind: 'size-guide', id, decoration, widthMm, heightMm, asset, figures: [Figure, ...Figure[]] }
```

A size guide carries the names of the silhouettes on it — ball, teardrop, log, disc, cone — and an
outline does not. **And neither carries the sentence telling a learner what to do with the sheet.**
That sentence comes from the kind, out of the message catalogue, so there is no field in which an
author could write *cut around this* on a size guide. FR-003 becomes unwritable rather than
discouraged, which is the same move spec 006 made when it derived the choking warning from edibility
instead of asking authors to remember it.

**Why a closed union in `core` is right here, when spec 002 forbade one for crafts.** The test spec
002 set was whether adding a member needs new code anyway. A new craft needs none: the engine teaches
and knows nothing about fondant. A third template kind would need the UI to do something it does not
currently do — a kind is a *behaviour*, not vocabulary. Crafts stayed open because closing them would
have made every new craft an edit to the shared model; kinds close because opening them would let a
template exist that nothing knows how to present.

**Alternative rejected**: `kind: string` plus an authored instruction. It makes the wrong template
writable, and the wrong template is one that tells a learner to cut around something they should be
rolling.

---

## D2 · Millimetres all the way down, and the SVG proves it

**Decision**. A template declares `widthMm` and `heightMm`. The file it points at MUST declare:

```text
width="<widthMm>mm"  height="<heightMm>mm"  viewBox="0 0 <widthMm> <heightMm>"
```

One user unit is one millimetre. That single constraint does all the work: the drawing is provably
its declared size when rendered at natural size, the 100 mm square is literally `100` wide, and a
template whose declaration and drawing disagree is a string comparison away from being caught.

**Why not reuse `svgDimensions`.** It reads the viewBox first — unitless — and otherwise matches
`width="(\d+)`, which silently drops a suffix: `width="120mm"` reads as `120` with no record of what
120 means. That is correct for its job, which is giving the manifest pixel dimensions so a step image
cannot move the instruction as it loads, and it is useless here. Widening it would change what
`width` means for fifty-four photographs to serve four drawings.

**Where the check lives: a unit test, not a script.** This comparison needs the content and the
filesystem at once. A script under `scripts/` cannot import `src/content` — Node's type stripping
resolves specifiers literally, which is why `check-claims.mjs` parses markdown instead. A tool under
`tools/` may import `src/core` only, by rule R8. A **test** may import both and read the disk, so
`tests/unit/template-files.test.ts` is the honest home. It is in `npm run check` either way.

---

## D3 · The square is drawn into the file

**Decision**. Every template file contains the 100 mm square and its label, as part of the drawing.

FR-035 settles it: both routes must yield the same drawing with the same reference, and a learner who
downloads the file gets the file. Composing the square around the drawing at print time would give
one definition and no duplication, and would hand that learner a sheet with no way to check it.

**The cost, and what pays it.** Four files each repeat the square, and a fifth template could be
drawn without one. `tests/unit/template-files.test.ts` asserts that every template file contains a
`100 × 100` rectangle in user units — which D2 makes mean millimetres — so forgetting it fails a
gate rather than reaching a learner.

**The label is `100 mm` and nothing else.** The drawing is one file serving both locales, so any word
on it would be a translation that cannot happen. A unit symbol is not a word: `mm` is `mm` in both.
The inch equivalent is given in the page text, where it can follow each language's own convention —
Spanish writes `3,94`, English `3.94`, and putting either on the sheet would be wrong for half the
readers. **The limit this leaves**: a learner who downloads only the file sees millimetres alone.
Any ruler that shows inches shows millimetres too, so this is small, and it is stated rather than
hidden.

---

## D4 · A step says which template it uses

**Decision**. `Step.template?: EntityId`, naming a template.

A step does not know about decorations and should not start. It knows what it is asking the learner
to do, and *use this sheet* is part of that. Most steps leave the field empty, which is already true
of `image`, `precaution` and `tip`: the model has optional step fields and this is another.

A new rule, **`R-TEMPLATE-NOT-FOR-LESSON`**, refuses a step naming a template whose decoration the
lesson does not produce. Without it a step could show another lesson's sheet, which the type system
cannot see and which no reader would notice.

**Alternatives rejected**: the template naming its step, which breaks the moment steps are reordered;
and the lesson naming it with the engine choosing a step, which puts a presentation decision in a
place that has no way to make it well.

---

## D5 · Three order checks change, and the fourth must not

The template block is pushed **after the image and before the instruction**, so the order becomes
hazards, precaution, image, template, instruction, tip. Nothing moves above the precaution.

| Check | What happens | Why |
| --- | --- | --- |
| `tests/unit/step-blocks.test.ts` | **Changes.** Learns the new kind and its position | It asserts the exact sequence |
| `tests/unit/step-view.test.tsx` | **Changes.** Renders the new block | It renders every kind |
| The accessibility-tree assertion | **Changes.** The new block appears in it | Same reason |
| `tests/built/precaution-order.test.ts` | **MUST NOT CHANGE** | It asserts, at byte offsets in every built step page in both locales, that the precaution comes before the instruction. Inserting a block *between* them does not move either |

**That fourth one is this phase's own safety check.** If it needs editing, the template did not go
where this plan says: something moved above the precaution, and the right response is to move it
back, never to adjust the test. Spec 004 put the precaution's position under four checks on purpose,
and the one that reads bytes out of built pages is the one that cannot be argued with.

---

## D6 · The numbers a sheet is designed to

**Decision**. A4 is 210 × 297 mm. US Letter is 215.9 × 279.4 mm. The common sheet is therefore
**210 × 279.4 mm** — A4's width, Letter's height.

Margins: domestic printers commonly cannot reach within about 6.4 mm (0.25 in) of an edge, and more
at the trailing edge. The stylesheet asks for **12.7 mm (0.5 in)** all round, which is both a common
browser default and comfortably outside the unprintable band.

So the area a template may occupy, and what FR-025 refuses anything larger than:

```text
210 − 25.4 = 184.6 → 184 mm wide
279.4 − 25.4 = 254.0 → 254 mm tall
```

Rounded down, because a template that exactly fills the margin is one driver away from being clipped.

The print stylesheet sets `@page { size: auto; margin: 12.7mm }`, hides everything that is not the
sheet, and renders the drawing at `width: <widthMm>mm; height: <heightMm>mm` — never at a percentage
of anything, which is how a drawing silently becomes the size of its container.

`size: auto` rather than `size: A4`: naming a size makes the browser scale a Letter sheet to fit it,
which is precisely the failure this spec exists to avoid.

---

## D7 · One artifact, two routes

**Decision**. The page embeds the very file the learner can download. The print route renders that
file; the download link points at that file. FR-035 is true because there is one drawing, not because
two drawings are kept in step.

A learner printing from the page needs no download and can send it from a phone. A learner who wants
the file can take it to a copy shop or keep it. Both carry the square, because the square is in the
file (D3).

---

## D8 · The barrier statement is derived, as the choking warning was

**Decision**. Where a template's decoration is declared edible, the sheet's page shows two sentences,
each its own element, each its own key:

- `safety.inkNotFood` — *Printed ink is not food.*
- `safety.useBarrier` — *Put baking paper or a plastic sleeve over the sheet before you put paste on
  it.*

Derived in `src/app` from the decoration's `edible`, because `src/ui` may not read content. The
component receives resolved strings or nothing at all, exactly as `MaterialsView` receives
`producesInedible` from spec 006.

**Two sentences, two elements, two keys.** Spec 006 learned this for real: three warning sentences
joined by literals were refused by `scripts/check-no-hardcoded-text.mjs`. A sentence is one
translatable unit and `useBarrier` names the barrier, which FR-030 requires, rather than leaving a
learner to deduce what one is.

---

## D9 · Eleven message keys, and the one that cannot be a key at all

| Key | English | Note |
| --- | --- | --- |
| `template.heading` | Printable template | |
| `template.outlineUse` | Cut along the line. | Chosen by kind, never authored (D1) |
| `template.sizeGuideUse` | Hold each piece against its outline until it matches. | Chosen by kind |
| `template.print` | Print this template | |
| `template.download` | Get the file | |
| `template.beforePrinting` | Printers usually resize what they print. | |
| `template.checkSquare` | Measure the square on the sheet with your own ruler: it should be {mm} mm, which is {inches} inches. | One sentence, two parameters |
| `template.doNotMeasureOnSheet` | Measure against a ruler, never against anything printed on the sheet. | FR-015's trap, in its own sentence |
| `template.ifWrong` | If it does not measure right, set your printer to print at actual size and print it again. | |
| `safety.inkNotFood` | Printed ink is not food. | Derived from edibility |
| `safety.useBarrier` | Put baking paper or a plastic sleeve over the sheet before you put paste on it. | Names the barrier (FR-030) |

**`template.checkSquare` is the one that would be assembled**, into `100`, `mm`, `which is`, `3.94`,
`inches` — five pieces that do not divide the same way in Spanish. It is one sentence with two
parameters, pluralisation not needed because the number is fixed at one hundred.

**And the label on the sheet is not a key at all.** It reads `100 mm`, drawn into a file that serves
both locales. D3 says why, and what that leaves a downloader without.

---

## D10 · What the build can establish, and what it cannot

This spec needs the longest such table in this repository, because nothing in a gate can measure a
hundred millimetres of paper.

| | The build establishes | It does not establish | Who |
| --- | --- | --- | --- |
| **SC-002**, same size on both papers | That the stylesheet names no paper size, sets one margin, and renders the drawing in millimetres rather than as a proportion of anything | That two physical sheets measure the same | The maintainer, printing both |
| **SC-003**, the square proves the sheet | That every template file contains a 100 × 100 square in units that D2 makes millimetres, and that the page tells the learner to measure it against their own ruler | That a printed square is 100 mm. That is the point: if the build could tell, the learner would not have to | The learner, every time. The maintainer once, in the quickstart |
| **SC-004**, no claim of scale | That no string this spec adds asserts a sheet is to scale, and that nothing is withheld until a learner confirms | That the Spanish carries the same care as the English | The maintainer, reading both |
| **SC-008**, black-and-white legibility | That the drawing declares no colour other than black and `none` | That a human can tell five silhouettes apart on a draft-quality mono print | The maintainer, printing one |
| **FR-007**, declared size matches drawing | That the file's `width`, `height` and `viewBox` agree with the declaration, exactly | That the drawing *within* that box is drawn to the size it claims — a flower drawn at half scale inside a correct box would pass | The person who draws it |
| **FR-003**, a size guide is not cut around | That the sentence comes from the kind and no author can write it | That a learner will not cut around a silhouette anyway | Nobody. Recorded |

The last two rows are the uncomfortable ones and they stay in. A check that appeared to cover them
would be worse than their absence: spec 005's `out/ NOT SCANNED` exists because a green gate that
examined nothing looks exactly like a real pass.
