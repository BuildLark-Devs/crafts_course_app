# Which stage each worked example shows

**This is a shortlist, not a decision.** FR-002b requires the choice to be recorded before any
prompt exists, and to be the maintainer's. Nothing here has been chosen; nothing has been spent.
`prompts.md` does not exist yet and must not, until the answer in §3 is given.

Spec 006's, spec 009's and spec 010's `faults.md` are the precedent: the candidates are drawn from
what the lessons actually teach, the shortlist is put in front of the maintainer, and the choice is
recorded with its date before a prompt is written.

## 1. What the project is

`celebration-set` asks a learner to make three pieces for a celebration of their choosing: a cut
flower, the five basic shapes in a colour they mixed themselves, and a standing figure. It declares
`edible: true` and draws on all six lessons.

Four worked examples show **stages along the way**, not four finished projects. A learner looking at
them should be able to tell where they are.

## 2. The candidates

Each row names the lesson it comes out of and the step that teaches it. Four will be chosen; eleven
are offered, so that the four are a choice and not a formality.

| # | Candidate stage | Out of | What a learner would see |
| --- | --- | --- | --- |
| A | Paste kneaded until no streak shows, cut in half to prove it | `colour-basics` 4 | A ball of coloured paste cut open, the cut face even right through |
| B | The whole range of shades wrapped side by side | `colour-basics` 7 | Three or four wrapped shades of one colour family, together |
| C | Paste rolled thin enough to move when breathed on | `cutting-cleanly` 2 | A thin even sheet on the board, tools laid out beside it |
| D | The cutter twisted and lifted, the shape freed cleanly | `cutting-cleanly` 3 | A cut petal shape lifted away, its edge clean, the sheet behind it |
| E | Veins marked from the centre outward while still soft | `cutting-cleanly` 5 | The flower with its veining done, still soft and flat |
| F | The flower left to firm up where nothing touches it | `cutting-cleanly` 7 | The finished flower alone, holding its shape |
| G | All five basic shapes side by side | `basic-shapes` 8 | Ball, teardrop, log, disc and cone in a row, in the mixed colour |
| H | The body as a cone, firmed up before anything is attached | `simple-figure` 1 | A single cone standing on its base, nothing attached yet |
| I | The head checked against the body before it is fixed | `simple-figure` 3 | A ball held beside the cone for size, not yet joined |
| J | Legs and arms attached, the figure standing | `simple-figure` 6 | The figure with limbs on, before the face |
| K | The three pieces together, the set complete | the project itself | Flower, shapes and figure arranged as one set |

**A note on K.** The fifth picture — the project's own, not a worked example — already shows the
finished set. Choosing K as a worked example as well would spend $0.01 on a second photograph of the
same thing.

## 3. What is being asked

Four of A to K, and whether the fifth picture should show the set arranged for a celebration or
simply the three pieces together.

A reasonable four, if the maintainer wants one proposed: **A, G, J, F** — one stage from each of the
four lessons the project leans on hardest, in the order a learner would meet them: the colour mixed
and proved, the five shapes made, the figure standing, the flower finished.

## 4. The cost

| | |
| --- | --- |
| Pictures | **5** — the finished project, and four worked examples |
| Cost | **$0.05** |
| Declared in | `imagery/budgets.json` and `docs/ROADMAP.md`, both unchanged |
| Course total | **140 images, $1.40** — unchanged |

Nothing is spent until the maintainer answers §3. `imagery:generate` quotes the cost again at the
moment of the run and spends only on an explicit yes.

## 5. The choice

**Chosen by the maintainer on 2026-12-31**, in chat, in these words: *"Sí, genera las cinco con A, G,
J y F"* — yes, generate the five with A, G, J and F. That is the authorisation for the five pictures
and the $0.05, and the authority for the `y` the generator's confirmation reads.

Recorded here **before `prompts.md` was written**, which is what FR-002b requires.

| Example | Stage | Out of | Identifier |
| --- | --- | --- | --- |
| 1 | **A** — paste kneaded until no streak shows, cut in half to prove it | `colour-basics` 4 | `coloured-paste` |
| 2 | **G** — all five basic shapes side by side | `basic-shapes` 8 | `shape-set` |
| 3 | **J** — legs and arms attached, the figure standing | `simple-figure` 6 | `figure-assembled` |
| 4 | **F** — the flower left to firm up where nothing touches it | `cutting-cleanly` 7 | `cut-flower` |

The order is the order a learner meets them, which is the order phase 1 already declared the four
worked examples in. No identifier changes, so nothing in `src/content/course.ts` moves but the asset
each one names.

**One thing the answer did not settle, and the assumption made in its place.** §3 also asked whether
the project's own picture shows the set arranged for a celebration or simply the three pieces
together. The answer named the four stages and not this, so the plainer reading is taken: **the three
pieces together, on a neutral surface, with no occasion staged around them**. The reasons are that the
course does not know which celebration a learner chose — the brief says *the celebration you choose* —
and that spec 009 settled the neutral background for the design catalogue's pictures for the same
reason. If that is wrong it is one picture and $0.01, and a replacement is a new quote and a new yes.
