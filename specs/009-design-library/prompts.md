# Image prompts for the design library

**Branch**: `009-design-library` · Written **before** any image is generated.

Six pictures, one per design the course teaches, at $0.01 each: **$0.06.**

## What these pictures are, and are not

Each answers exactly one question: **what is this thing?** They sit in a grid beside each other, so
they must be comparable, and they sit in the same repository as fifty-four step photographs, so they
must not look like a different product.

FR-002a requires the finished piece **alone, on a plain background, at a consistent distance across
every design.** FR-002b forbids three things specifically, each for its own reason:

- **No cake, no card, nothing the piece decorates.** The course does not teach a learner to make a
  cake, so a cake in the frame promises something that is not inside it.
- **No hand and no object for scale.** Spec 008 answers scale with a 100 mm square printed on paper
  and measured with a ruler, which is verifiable; a hand in a photograph answers it worse and cannot
  be checked at all.
- **No group of pieces.** The lesson teaches one, and a group would be indistinguishable from the
  five-shape set, which genuinely is one.

**A picture of the wrong decoration passes every automated check there is.** The build can confirm
the file exists, is declared with a stated origin, has alternative text in both languages, and shares
an aspect ratio with the other five. What is in the frame is the maintainer's eye, and that is a row
in the plan's honest table, not an oversight.

## Style preamble

The same light and surface as spec 006's fifty-four, so the library does not read as a different
product. The framing differs on purpose: a step photograph shows an action, these show a result.

```text
Soft, even daylight from the upper left. Matte pale-grey work surface, shallow depth of field.
Overhead three-quarter view. Muted, natural colour. No text, no watermarks, no brand marks.
A single finished piece, centred, filling roughly two thirds of the frame, nothing else in shot.
No hands. No cake, board furniture or props. Square frame.
```

## Prompts

| Asset | Design | Edible | Subject line |
| --- | --- | --- | --- |
| `fondant-disc-design` | `fondant-disc` | yes | A single smooth disc of white fondant, matte and evenly thick, its edge rounded and unbroken. |
| `porcelain-disc-design` | `porcelain-disc` | **no** | A single disc of white cold porcelain, slightly denser and cooler in tone than sugar paste, its surface faintly satin. |
| `fondant-colour-strip-design` | `fondant-colour-strip` | yes | A single strip of fondant graded from pale to deep in one colour along its length, the transition even and no streaks. |
| `fondant-cut-flower-design` | `fondant-cut-flower` | yes | A single five-petal fondant flower cut cleanly, each petal edge sharp and the centre slightly cupped. |
| `fondant-shape-set-design` | `fondant-shape-set` | yes | The five basic fondant shapes together as one set — ball, teardrop, log, disc and cone — arranged in a single row, since the design *is* the set. |
| `fondant-figure-design` | `fondant-figure` | yes | A single small standing fondant figure, simple and rounded, with no painted detail or facial features. |

**The fifth is the one exception to "no group", and it is not an exception at all**: the shape set is
one design made of five pieces, and a picture of one of them would be a picture of something the
library does not list.

## Alternative text

Written separately, in both languages, for a reader who cannot see the picture — never the prompt
reworded. It names what the thing is and what it is made of, because the materials are the fact
principle VI requires and a reader who cannot see the image must still get it.

## Cost

| | |
| --- | --- |
| Images | 6 |
| Rate | $0.01 each, the published rate for Muse Image 2.0 |
| **Total** | **$0.06** |

Nothing is generated until the maintainer says so. If a picture is wrong it is regenerated in place,
and **the seventh image is a seventh charge against a budget declared for six** — raising that figure
is a visible edit to `imagery/budgets.json` and `docs/ROADMAP.md` together, and the maintainer's
decision, never something an implementation absorbs quietly.
