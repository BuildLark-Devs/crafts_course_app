# Image prompts for the final project

**Branch**: `011-final-project-gallery` · Written **after** [stages.md](./stages.md) recorded the
maintainer's choice, and **before** any image is generated.

Five pictures at $0.01 each: **$0.05.** The finished project, and one per chosen stage — **A, G, J
and F**, authorised on 2026-12-31.

## What these pictures are, and are not

They sit in the same repository as seventy-two step photographs and must not look like a different
product, so the style preamble below is spec 006's own, unchanged.

But they answer a different question from a step photograph. A step photograph shows **an action
being performed**; these show **where a learner has got to**. A learner looking at the four worked
examples should be able to place themselves: *I have done that one, I have not done that one.* So
each shows a **state**, finished and at rest, not a pair of hands mid-motion.

Three prohibitions, each for its own reason:

- **No hands.** A hand doing something turns a stage into a step, which is what the other
  seventy-two pictures already are.
- **No text, no arrow, no mark.** A picture that labels itself would be a sixth and seventh
  untranslated string, and this course puts every user-facing word through the i18n layer.
- **No occasion staged around anything.** No candles, no cake, no banner, no table setting. The brief
  says *the celebration you choose*, so the course does not know which one it is, and staging one
  would make a learner's own choice look like the wrong answer. Spec 009 settled the neutral
  background for the design catalogue for the same reason.

**A picture of the wrong stage passes every automated check there is.** The build can confirm each
file exists, is declared with a stated origin, carries alternative text in both languages, and shares
its aspect ratio with the other eighty. What is in the frame is the maintainer's eye: quickstart §9,
and a row in the plan's honest table.

## Style preamble

Spec 006's words, with the framing changed from an action to a state.

```text
Soft, even daylight from the upper left. Matte pale-grey work surface, shallow depth of field.
Overhead three-quarter view. Muted, natural colour. No text, no watermarks, no brand marks.
One subject, centred, filling roughly two thirds of the frame. Nothing else in shot. Square frame.
```

## Prompts

### 1 · The project itself — `celebration-set`

The three pieces together, on a neutral surface, with no occasion staged around them. The assumption
recorded in stages.md §5, because the answer named the four stages and not this.

```text
<preamble> Three finished fondant pieces resting together on the surface: a flat cut flower with
veined petals, a row of five small basic shapes — a ball, a teardrop, a log, a disc and a cone — and a
small standing figure with a head, two arms and two legs. All in the same soft colour. Nothing else
in shot, no table setting, no decoration around them.
```

### 2 · Stage A — `coloured-paste`

From `colour-basics` step 4: *knead until there is not a streak left; cut the ball in half to check.*

```text
<preamble> A ball of soft pastel fondant cut cleanly in half, both halves resting cut-face up on the
surface. The cut faces are a single even colour right through, with no streak, swirl or paler vein
anywhere in them.
```

### 3 · Stage G — `shape-set`

From `basic-shapes` step 8: *make all five and keep them side by side.*

```text
<preamble> Five small fondant shapes in one soft colour, side by side in a row on the surface: a
smooth round ball, a teardrop drawn to a point at one end, an even log, a flat disc with a rounded
edge, and a cone standing on its flattened base. Each distinct, none touching another.
```

### 4 · Stage J — `figure-assembled`

From `simple-figure` step 6: *two shorter logs for the arms, tapered and attached at the shoulder.*

```text
<preamble> A small fondant figure standing on the surface: a cone body, a round head above it, two
tapered arms attached at the shoulders and two short legs pressed flat where they meet the body. The
face is still blank, with no eyes opened in it. The figure stands square and holds its shape.
```

### 5 · Stage F — `cut-flower`

From `cutting-cleanly` step 7: *leave the piece to firm up somewhere it is not touched.*

```text
<preamble> A single flat fondant flower resting alone on the surface, its petal edges clean and
unbroken, fine veins pressed from the centre outward across each petal. The surface of the piece is
clear of loose cornstarch. Nothing else in shot.
```

## The run

`imagery:generate` has **no `--yes` flag** and its confirmation reads stdin, so each run is made as
`echo y | npm run imagery:generate -- …`. The maintainer's answer in chat is the authority for that
`y`.

**Spec 009 ran it six times in a non-terminal where it read EOF**, printed that it had declined, and
exited 0 — so six runs looked successful while nothing had been generated and nothing spent. The
ledger is the proof, not the exit code.

The credential is read by the tool through Node's own `--env-file`. It is never seen, printed, logged
or committed, and `.env` is never read.
