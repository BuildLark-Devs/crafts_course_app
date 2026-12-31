# The fault each comparison shows

**Branch**: `010-practice-checkpoints` · Written **before** any prompt, as FR-036a requires.

The maintainer was shown the shortlist this specification drew from each lesson's own steps and tips,
together with the cost, and chose. This file records that choice. It exists because **a picture of
the wrong fault passes every automated check there is** — the build can confirm the file is there,
declared, described in both languages and the right shape, and nothing more. What is in the frame is
settled here, by a person, in advance, and never by whoever writes the prompts.

Authorised in chat on 2026-12-30: the six recommended faults, and **twelve pictures at $0.12**.

## What the maintainer was also told

Every candidate on the shortlist overlaps a text question already written for the same checkpoint,
because the shortlist and the twelve questions came from the same source: what each lesson's steps
and tips already warn about. In lessons 5 and 6 the overlap is total. The maintainer was told this
before choosing, and chose the recommendations as they stood. The consequence is recorded here rather
than discovered later: in those two checkpoints a learner meets the same fault twice, once in words
and once in a picture. That is reinforcement rather than an error, and it is the maintainer's call.

## The six

| Lesson | Step | The wrong half | The correct half |
| --- | --- | --- | --- |
| `fondant-conditioning` | 3 | Fondant stiff and cracking at the fold from too much cornstarch | Fondant that takes a thumb dent and holds it, edges unbroken |
| `cold-porcelain-making` | 6 | Cold porcelain still sticky, clinging to the hand in strings | Cold porcelain coming away from the hand clean, surface even |
| `colour-basics` | 4 | Paste kneaded with the gel on the outside: streaked, and colour on the hands | Paste kneaded through, one even colour, hands clean |
| `cutting-cleanly` | 8 | A cut edge dragged and ragged, from a cutter with dried paste in it | A cut edge clean and sharp, from a washed cutter |
| `basic-shapes` | 2 | A ball with a crease left across it | A ball rolled smooth, no crease anywhere |
| `simple-figure` | 1 | A head set on a body still soft, the figure leaning as it slumps | A head set on a body left to firm, the figure upright |

## What the build can establish about these, and what it cannot

| The build checks | A person checks |
| --- | --- |
| Twelve files exist and are served at the manifest's paths | That each pair shows **the fault named above** and not another |
| Each is declared in `imagery/origins.json` with its origin | That the two halves are a **matched pair**: same subject, framing and distance |
| Each has alternative text in both languages, neither blank | That neither looks framed to illustrate an instruction rather than to be compared |
| Each shares an aspect ratio with the other eleven | |
| Exactly one comparison exists per checkpoint | |

The right-hand column is quickstart.md §8 and a row in the plan's honest table. It is not an
oversight; there is no gate that could do it.
