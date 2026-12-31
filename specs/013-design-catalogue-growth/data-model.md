# Data model: Design catalogue growth

**No field is added to `src/core/content`.** This document declares content, not types. It is the
authority every later phase reads: the prompts, the checkpoint questions, the occasion floors and the
coverage test are all derived from the tables below, and where a later artefact disagrees with this
one, this one is wrong and says so rather than both drifting.

---

## 1 · Vocabulary added to `src/content/catalogue/items.ts`

### Occasions — four new, six in all

| Id | English | Spanish |
| --- | --- | --- |
| `birthday` | Birthday | Cumpleaños | *(existing)* |
| `wedding` | Wedding | Boda | *(existing)* |
| `christening` | Christening | Bautizo |
| `christmas` | Christmas | Navidad |
| `baby-shower` | Baby shower | Baby shower |
| `graduation` | Graduation | Graduación |

`Baby shower` is the same in both halves and is **still stated twice**, exactly as `Fondant` is:
inferring a translation from a match would make a forgotten field look finished (spec 003, FR-005).

### Materials — two new, nine in all

| Id | English | Spanish | Edible | Used by |
| --- | --- | --- | --- | --- |
| `floral-wire` | Floral wire | Alambre de floristería | **false** | L12 |
| `acrylic-paint` | Acrylic paint | Pintura acrílica | **false** | L13 |

**The wire is why three fondant decorations are inedible.** Edibility is declared on the material and
restated by the decoration; `R-EDIBLE-FROM-INEDIBLE` fails the build if a decoration made with
`floral-wire` claims `edible: true`. A learner is told that a wired spray is not to be eaten, in both
languages, which is principle VI doing its job rather than an inconvenience to route around.

### Tools — three new, thirteen in all

| Id | English | Spanish | Used by |
| --- | --- | --- | --- |
| `foam-pad` | Foam pad | Almohadilla de gomaespuma | L1, L2, L3, L12 |
| `scissors` | Scissors | Tijeras | L5, L10 |
| `leaf-cutter` | Leaf cutter | Cortador de hoja | L3, L12 |

Every one is used by at least one lesson. `W-UNUSED-DEFINITION` walks materials, tools and templates
and would warn about any that is not — and a warning stops nothing, which is what makes it safe to
declare all of this in phase 1, before the lessons arrive.

---

## 2 · The thirteen lessons

Every lesson: **eight steps**, three checkpoint questions of which exactly one is a comparison,
one cover picture, a craft, a difficulty, an estimated working time, at least one material, its
tools, and three produced decorations.

| # | Id | Unit | Craft | Difficulty | Min | Hazard | Tools |
| ---: | --- | ---: | --- | --- | ---: | --- | --- |
| L1 | `rolled-rose` | 2 | fondant | intermediate | 35 | — | rolling-pin, foam-pad, palette-knife, smoother |
| L2 | `five-petal-blossoms` | 2 | fondant | beginner | 25 | — | rolling-pin, flower-cutter, foam-pad, ball-tool |
| L3 | `leaves-and-tendrils` | 2 | fondant | beginner | 25 | — | rolling-pin, leaf-cutter, veining-tool, foam-pad |
| L4 | `cut-letters-and-numbers` | 3 | fondant | beginner | 30 | **blade** | rolling-pin, craft-knife, palette-knife, smoother |
| L5 | `graduation-set` | 3 | fondant | intermediate | 40 | **blade** | rolling-pin, craft-knife, scissors, small-brush |
| L6 | `bows-and-bands` | 3 | fondant | intermediate | 35 | **blade** | rolling-pin, craft-knife, toothpick, smoother |
| L7 | `porcelain-name-tiles` | 4 | cold-porcelain | beginner | 30 | **blade** | rolling-pin, craft-knife, smoother, veining-tool |
| L8 | `porcelain-baby-booties` | 4 | cold-porcelain | intermediate | 45 | — | ball-tool, palette-knife, small-brush, toothpick |
| L9 | `porcelain-christening-pieces` | 4 | cold-porcelain | intermediate | 40 | — | rolling-pin, palette-knife, veining-tool, small-brush |
| L10 | `porcelain-christmas-greens` | 5 | cold-porcelain | beginner | 30 | — | rolling-pin, leaf-cutter, veining-tool, scissors |
| L11 | `porcelain-christmas-figures` | 5 | cold-porcelain | intermediate | 40 | — | ball-tool, palette-knife, toothpick, small-brush |
| L12 | `wired-flower-spray` | 6 | fondant | **advanced** | 60 | **wire** | foam-pad, leaf-cutter, ball-tool, small-brush |
| L13 | `porcelain-relief-keepsake` | 6 | cold-porcelain | **advanced** | 55 | — | rolling-pin, veining-tool, small-brush, palette-knife |

**Why the two advanced lessons earn the word**: L12 is the only lesson in the course that puts a
material through a piece rather than beside it, and a learner who gets the wire wrong has a spray
that falls apart in the hand and a piece that can no longer be eaten. L13 asks a learner to press a
relief deep enough to read and shallow enough not to tear, and then to paint it, which is the first
time anything in this course is judged on a surface rather than on a shape. Whether those are
genuinely harder than assembling a figure is row 5 of the honest table — a gate sees only the word.

---

## 3 · The thirty-nine decorations

`E` is `edible`. Occasions: **B** birthday, **W** wedding, **C** christening, **X** Christmas,
**S** baby shower, **G** graduation.

### Unit 2 · Flowers and leaves — fondant

| Id | English | Spanish | Lesson | Step | E | Occasions |
| --- | --- | --- | ---: | ---: | :-: | --- |
| `fondant-rolled-rose` | Rolled rose | Rosa enrollada | L1 | 6 | yes | W, B |
| `fondant-rosebud` | Rosebud | Capullo de rosa | L1 | 4 | yes | W, S |
| `fondant-rose-leaf` | Rose leaf | Hoja de rosa | L1 | 8 | yes | W, X |
| `fondant-five-petal-blossom` | Five-petal blossom | Flor de cinco pétalos | L2 | 5 | yes | W, C, S |
| `fondant-filler-blossom` | Filler blossom | Flor pequeña de relleno | L2 | 6 | yes | W, C |
| `fondant-blossom-cluster` | Blossom cluster | Ramillete de flores | L2 | 8 | yes | W, C |
| `fondant-pointed-leaf` | Pointed leaf | Hoja apuntada | L3 | 4 | yes | W, X |
| `fondant-veined-leaf` | Veined round leaf | Hoja redonda con nervaduras | L3 | 6 | yes | W, X |
| `fondant-tendril` | Curled tendril | Zarcillo rizado | L3 | 8 | yes | W, B |

### Unit 3 · Letters, bows and small signs — fondant

| Id | English | Spanish | Lesson | Step | E | Occasions |
| --- | --- | --- | ---: | ---: | :-: | --- |
| `fondant-initial` | Cut initial | Inicial recortada | L4 | 4 | yes | B, G, S |
| `fondant-number` | Cut number | Número recortado | L4 | 6 | yes | B, G |
| `fondant-name-plaque` | Name plaque | Cartel con nombre | L4 | 8 | yes | B, G, C, S |
| `fondant-mortarboard` | Mortarboard cap | Birrete | L5 | 5 | yes | G |
| `fondant-diploma-scroll` | Diploma scroll | Diploma enrollado | L5 | 6 | yes | G |
| `fondant-tassel` | Tassel | Borla | L5 | 8 | yes | G |
| `fondant-flat-bow` | Flat bow | Lazo plano | L6 | 4 | yes | B, S, G |
| `fondant-looped-bow` | Looped bow | Lazo de lazadas | L6 | 6 | yes | W, S |
| `fondant-ribbon-band` | Ribbon band | Cinta de borde | L6 | 8 | yes | W, B, G |

### Unit 4 · Keepsakes in cold porcelain

| Id | English | Spanish | Lesson | Step | E | Occasions |
| --- | --- | --- | ---: | ---: | :-: | --- |
| `porcelain-plain-tile` | Plain keepsake tile | Placa lisa de recuerdo | L7 | 4 | no | C, S, G |
| `porcelain-initial-tile` | Initial tile | Placa con inicial | L7 | 6 | no | C, S, G |
| `porcelain-bordered-tile` | Bordered tile | Placa con borde | L7 | 8 | no | C, W, G |
| `porcelain-baby-bootie` | Baby bootie | Patuco | L8 | 5 | no | S, C |
| `porcelain-baby-bonnet` | Baby bonnet | Gorrito de bebé | L8 | 7 | no | S, C |
| `porcelain-pacifier` | Pacifier | Chupete | L8 | 8 | no | S |
| `porcelain-cross` | Small cross | Cruz pequeña | L9 | 4 | no | C |
| `porcelain-dove` | Dove | Paloma | L9 | 6 | no | C, W |
| `porcelain-open-book` | Open book | Libro abierto | L9 | 8 | no | C, G |

### Unit 5 · Pieces for Christmas — cold porcelain

| Id | English | Spanish | Lesson | Step | E | Occasions |
| --- | --- | --- | ---: | ---: | :-: | --- |
| `porcelain-holly-sprig` | Holly sprig | Ramita de acebo | L10 | 5 | no | X |
| `porcelain-pine-sprig` | Pine sprig | Ramita de pino | L10 | 6 | no | X |
| `porcelain-pinecone` | Pinecone | Piña | L10 | 8 | no | X |
| `porcelain-snowman` | Snowman | Muñeco de nieve | L11 | 5 | no | X |
| `porcelain-star` | Star | Estrella | L11 | 6 | no | X, G |
| `porcelain-bell` | Bell | Campana | L11 | 8 | no | X, W |

### Unit 6 · Wire and relief — advanced

| Id | English | Spanish | Lesson | Step | E | Occasions |
| --- | --- | --- | ---: | ---: | :-: | --- |
| `fondant-wired-blossom` | Wired blossom | Flor con alambre | L12 | 4 | **no** | W, C |
| `fondant-wired-leaf` | Wired leaf | Hoja con alambre | L12 | 6 | **no** | W, X |
| `fondant-bound-spray` | Bound spray | Ramo atado | L12 | 8 | **no** | W |
| `porcelain-hanging-ornament` | Hanging ornament | Adorno colgante | L13 | 5 | no | X, C |
| `porcelain-pressed-relief` | Pressed relief panel | Panel en relieve | L13 | 7 | no | C, W |
| `porcelain-painted-keepsake` | Painted keepsake | Recuerdo pintado | L13 | 8 | no | C, S |

**The three `no` in bold are fondant.** They are inedible because of the wire, not because of the
paste, and that is the whole reason `floral-wire` is declared as a material rather than only as a
tool.

---

## 4 · The arithmetic, checked here rather than assumed

### Every occasion is above its floor of five (FR-011)

| Occasion | Existing | New | Total |
| --- | ---: | ---: | ---: |
| birthday | 5 | 7 | **12** |
| wedding | 1 | 17 | **18** |
| christening | 0 | 16 | **16** |
| Christmas | 0 | 11 | **11** |
| baby shower | 0 | 12 | **12** |
| graduation | 0 | 13 | **13** |

The totals exceed forty-five because a decoration may declare several occasions. The sum of the
*design-occasion pairs* is 82 across 45 designs.

### Every difficulty is served (FR-013a), difficulty derived per D1

| Difficulty | Existing designs | New designs | Total |
| --- | ---: | ---: | ---: |
| beginner | 4 | 15 | **19** |
| intermediate | 2 | 18 | **20** |
| advanced | 0 | 6 | **6** |
| | **6** | **39** | **45** |

### No craft below ten (FR-013b)

| Craft | Existing | New | Total | Lessons |
| --- | ---: | ---: | ---: | ---: |
| fondant | 5 | 21 | **26** | 7 new (L1–L6, L12) |
| cold porcelain | 1 | 18 | **19** | 6 new (L7–L11, L13) |

### The pictures

| Unit | Lessons | 11 per lesson | Decorations | Pictures |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 3 | 33 | 9 | **42** |
| 3 | 3 | 33 | 9 | **42** |
| 4 | 3 | 33 | 9 | **42** |
| 5 | 2 | 22 | 6 | **28** |
| 6 | 2 | 22 | 6 | **28** |
| | **13** | **143** | **39** | **182** |

Eleven per lesson is one cover, eight step photographs and two comparison pictures. 182 at $0.01 is
**$1.82 shipped**; at this project's recorded discard rate of eighteen per cent — ninety-one ledger
entries for seventy-seven shipped — about **215 generations and $2.15 spent**.

---

## 5 · The checkpoints

Three questions per lesson: two text, one comparison. The comparison's two pictures are *the piece
done right* and *the piece showing one named fault*, and which one shows the fault is fixed here
before any prompt is written.

**Spec 010's finding, honoured in advance**: that specification discovered after choosing that each
of its comparison faults repeated a text question in the same lesson, so a learner met the same fault
twice. The right-hand column below is the check it lacked.

| Lesson | Text question 1 | Text question 2 | Comparison fault | Overlaps a text question? |
| ---: | --- | --- | --- | --- |
| L1 | When the ribbon is wide enough | Which edge is thinned | **A rose rolled too loose, so the centre gapes** | no |
| L2 | How deep the centre is pressed | Why the pad is used | **Petals left thick at the rim, so they look stamped** | no |
| L3 | Which way the veins run | When a tendril holds its curl | **A leaf veined after it dried, so the lines crack** | no |
| L4 | Why the paste rests before cutting | How the blade is drawn | **A letter cut while soft, so the strokes spread** | no |
| L5 | How the cap sits square | Where the tassel is fixed | **A mortarboard pressed down, so the square bows** | no |
| L6 | How the loops are supported | Which fold is hidden | **A bow tied before the loops dried, so it sags flat** | no |
| L7 | Why the tile is rolled on both faces | How deep the border is pressed | **A tile cut on one pass, so the edge drags** | no |
| L8 | How the sole is shaped | When the bonnet is joined | **A bootie joined before the sole set, so it slumps** | no |
| L9 | How the dove's wing is lifted | Why the book is scored first | **A cross joined end to end, so the arms crack apart** | no |
| L10 | How a holly leaf is pointed | When a sprig is bent | **Berries fixed on dry paste, so they sit proud and fall** | no |
| L11 | How a snowman is balanced | Where a bell is hollowed | **A snowman stacked too wet, so the body spreads** | no |
| L12 | Where the wire enters | How a stem is bound | **Wire pushed through the face of a petal, so it shows** | no |
| L13 | How deep a relief reads | When the paint goes on | **Paint on paste that was still damp, so the colour lifts** | no |

Three lessons declare a hazard — L4, L5, L6 and L7 declare a blade and L12 declares wire, which is
**five**, not three. Of the thirty-nine questions, **L12's comparison names a wired step**, so unlike
spec 010 this specification does have a question touching a hazardous step, and that question's
options must not restate the precaution: a precaution is not a quiz.

---

## 6 · The printable sheet

| Id | Kind | Decoration | Width × height | Asset | Origin |
| --- | --- | --- | --- | --- | --- |
| `fondant-letter-template` | `outline` | `fondant-initial` | 124 × 160 mm | `letter-template` | `drawn` |

Spec 008 governs it unchanged: one user unit is one millimetre, so the file declares
`width="124mm"`, `height="160mm"` and `viewBox="0 0 124 160"`; the 100 mm measuring square with its
locale-neutral `100 mm` label is drawn into the file; the drawing stays inside 184 × 254 mm;
`R-TEMPLATE-NOT-DRAWN` requires the origin to be `drawn`, which also means it costs nothing; and
`tests/unit/template-files.test.ts` gains a case comparing the declaration with the bytes.

Nothing else among the thirteen gets a sheet. FR-013c sets no quota, and a sheet invented to round a
number is a drawing a learner has no use for.

---

## 7 · What the new coverage test asserts

`tests/unit/catalogue-coverage.test.ts`, reading the real content through `designEntries`:

| Assertion | Fails with |
| --- | --- |
| Every declared occasion is served by at least five designs | the occasion's identifier and its count |
| Every declared difficulty is served by at least one design | the difficulty that has none |
| No craft is served by fewer than ten designs | the craft's identifier and its count |

Each names the value that is short, never a count alone, because "two occasions are underserved"
leaves a reader to find which. This is the only thing in this project that examines occasions at all:
`W-UNUSED-DEFINITION`'s three loops walk materials, tools and templates and never walked occasions,
so an unreferenced one has been invisible since spec 009 and merely gets no page.
