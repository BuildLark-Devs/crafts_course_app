# Image prompts for the practice checkpoints

**Branch**: `010-practice-checkpoints` · Written **after** [faults.md](./faults.md) and **before** any
image is generated.

Twelve pictures, six matched pairs, one pair per lesson, at $0.01 each: **$0.12.**

## What these pictures are, and are not

Each pair answers exactly one question: **which of these two is right?** They sit side by side in one
question, so the only thing that may differ between them is the fault. They sit in the same
repository as sixty step photographs, so they must not look like a different product.

FR-036 requires **a matched pair differing in the fault**: the same subject, the same framing, the
same distance, the same light. FR-037 forbids reusing an existing step photograph as the correct
half, and the reason is the whole point of the pair — a picture framed to illustrate an instruction
and one framed to be compared answer different questions, so placing them side by side would teach
the framing rather than the fault.

Three further prohibitions, each for its own reason:

- **No hand doing the thing, unless both halves have the same hand doing the same thing.** A hand in
  one half and none in the other is a difference a learner will read as the answer.
- **No text, no arrow, no mark.** A picture that labels its own fault is not a comparison; it is a
  caption, and it would also be a thirteenth and fourteenth untranslated string.
- **Nothing in shot that is not in both.** A tool, a crumb or a shadow present in one half only is
  another difference competing with the fault.

**A picture of the wrong fault passes every automated check there is.** The build can confirm each
file exists, is declared with a stated origin, has alternative text in both languages, and shares an
aspect ratio with the other eleven. What is in the frame is the maintainer's eye: quickstart.md §8,
and a row in the plan's honest table.

## Style preamble

Spec 006's own words, with the framing changed to what a comparison needs. A step photograph shows an
action; these show a state, and the two halves show the same state going two ways.

```text
Soft, even daylight from the upper left. Matte pale-grey work surface, shallow depth of field.
Overhead three-quarter view. Muted, natural colour. No text, no watermarks, no brand marks.
One subject, centred, filling roughly two thirds of the frame. Nothing else in shot. Square frame.
```

## Prompts

Each row is one file. The two halves of a pair are adjacent, and their subject lines are deliberately
as nearly identical as the fault allows: every word that is not about the fault is the same word.

| Asset | Pair | Half | Subject line |
| --- | --- | --- | --- |
| `checkpoint-fondant-dry` | fondant-conditioning | wrong | A ball of white fondant folded once, the fold split open into dry cracks along its length, the surface chalky with excess cornstarch. |
| `checkpoint-fondant-ready` | fondant-conditioning | right | A ball of white fondant folded once, the fold smooth and unbroken, the surface matte and barely dusted, a clean thumb dent holding its shape. |
| `checkpoint-porcelain-sticky` | cold-porcelain-making | wrong | A hand lifting away from a mass of white cold porcelain paste, fine strings of it clinging to the palm and fingers, the surface wet-looking and uneven. |
| `checkpoint-porcelain-ready` | cold-porcelain-making | right | A hand lifting away from a mass of white cold porcelain paste, coming away clean with nothing clinging to it, the surface even and matte. |
| `checkpoint-colour-streaked` | colour-basics | wrong | A ball of pink fondant cut in half, the cut face marbled with pale streaks and darker veins running through it, the outside smeared with colour. |
| `checkpoint-colour-even` | colour-basics | right | A ball of pink fondant cut in half, the cut face one even colour all the way through, the outside clean. |
| `checkpoint-edge-dragged` | cutting-cleanly | wrong | A flower shape cut from thin white fondant, its outline dragged and ragged, the petal edges torn and furred where they were lifted. |
| `checkpoint-edge-clean` | cutting-cleanly | right | A flower shape cut from thin white fondant, its outline clean and sharp, the petal edges crisp and unbroken. |
| `checkpoint-ball-creased` | basic-shapes | wrong | A ball of white fondant on a work surface, a single deep crease running across it, the rest of the surface smooth. |
| `checkpoint-ball-smooth` | basic-shapes | right | A ball of white fondant on a work surface, the surface smooth all over with no crease anywhere. |
| `checkpoint-figure-slumped` | simple-figure | wrong | A small white fondant figure of a head on a cone body, leaning hard to one side, the body bulged and compressed where the head sits on it. |
| `checkpoint-figure-upright` | simple-figure | right | A small white fondant figure of a head on a cone body, standing upright and square, the body holding its shape under the head. |

## What the pairs were checked against

Each wrong half names exactly one thing the correct half does not, and the subject lines were written
side by side rather than one after the other, so that the difference is visible as text before any
picture exists. That is the cheapest form of the check FR-036 asks for, and it is not the same as
looking at the pictures.
