# Data model: Printable templates

**Branch**: `008-printable-templates`. Shapes and the layer each belongs to. Decisions are in
[research.md](research.md).

## The template

In `src/core/content/template.ts`. A discriminated union, because an outline and a size guide are
different things and not one thing with a flag (D1).

```text
Template =
  | { kind: 'outline'
      id          : EntityId
      decoration  : EntityId
      widthMm     : number
      heightMm    : number
      asset       : EntityId }
  | { kind: 'size-guide'
      id          : EntityId
      decoration  : EntityId
      widthMm     : number
      heightMm    : number
      asset       : EntityId
      figures     : readonly [LocalisedText, ...LocalisedText[]] }
```

**No field holds the sentence telling a learner what to do with the sheet.** It is chosen by `kind`
from the message catalogue, so a size guide cannot be labelled *cut around this* (FR-003). That is
spec 006's move: derive the thing somebody would otherwise get wrong.

`figures` names the silhouettes on a size guide — ball, teardrop, log, disc, cone — so the page can
say what the learner is looking at. Non-empty by its type: a size guide with nothing on it is a blank
sheet.

### Constraints

| Field | Rule | Enforced by |
| --- | --- | --- |
| `kind` | one of two | the type |
| `decoration` | names a decoration that exists | **R-DANGLING-REF** (existing) |
| `widthMm`, `heightMm` | integers > 0 | **R-NONPOSITIVE-SIZE** (new) |
| `widthMm` | ≤ 184 | **R-TEMPLATE-TOO-LARGE** (new) |
| `heightMm` | ≤ 254 | **R-TEMPLATE-TOO-LARGE** (new) |
| `asset` | names a manifest entry | **R-UNKNOWN-ASSET** (existing) |
| the asset | origin is `drawn` | **R-TEMPLATE-NOT-DRAWN** (new) |
| `figures` | every half present and non-blank | **R-EMPTY-TEXT** (existing) |

184 × 254 mm is the common printable area of A4 and US Letter at a 12.7 mm margin; research D6 shows
the arithmetic.

## The step

`Step` gains one optional field:

```text
template?: EntityId
```

Most steps leave it empty, as most leave `image`, `precaution` and `tip` empty. A step knows what it
is asking for, and *use this sheet* is part of that; it still knows nothing about decorations (D4).

**R-TEMPLATE-NOT-FOR-LESSON** (new) refuses a step naming a template whose decoration its lesson does
not produce. The type system cannot see that mismatch and no reader would notice it.

## The asset manifest

`AssetOrigin` gains a third member:

```text
'generated' | 'drawn' | 'fixture'
```

- `generated` — produced by the imagery tool and paid for. Requires a ledger entry.
- `drawn` — made by hand, costs nothing, ships to learners. **Must not** have a ledger entry.
- `fixture` — exists only for tests.

**Origin stops being inferred.** `tools/imagery/manifest.ts` currently derives it from the ledger —
paid for means generated, not paid for means fixture — which cannot tell a shipped drawing from a
test placeholder. It becomes a declaration the generator reads, and the ledger is then checked
against it rather than consulted for it. The existing fifty-four entries are all `generated` and all
have ledger entries, so they are declared as what they already are.

## The file a template points at

A contract on the bytes, checked by `tests/unit/template-files.test.ts`:

| | Required |
| --- | --- |
| `width` | `"<widthMm>mm"` |
| `height` | `"<heightMm>mm"` |
| `viewBox` | `"0 0 <widthMm> <heightMm>"` |
| the square | a `100` × `100` rectangle, which the viewBox makes 100 mm |
| the label | the text `100 mm`, and no other word |
| colour | black and `none` only |

One user unit is one millimetre. Everything else in this feature follows from that line (D2).

## Layers

| Layer | Gains | May not know |
| --- | --- | --- |
| `src/core` | `Template`, the new origin, `Step.template`, four rules | that printing exists |
| `src/engine` | a `template` block kind, pushed after the image | which lessons exist |
| `src/content` | four templates and four drawings | — |
| `src/ui` | `TemplateSheet`, the print stylesheet | anything in `src/content` |
| `src/app` | composition, and the barrier statement derived from edibility | — |

### `src/ui`

One new component. The surface list in `tests/unit/player-surface.test.ts` goes from eleven to
twelve.

| Component | Why it earns its place |
| --- | --- |
| `TemplateSheet` | Renders a template: the drawing at its declared size, what to do with it, how to check the square, and the link to the file. One component used in two places — the materials page and the step — because they differ in nothing but where they sit, and two would be two places for the same sheet to be described differently |

The step's template block is a new case in the existing block renderer, not a component of its own: a
component that rendered one block would be the thing spec 004's surface test exists to prevent.
