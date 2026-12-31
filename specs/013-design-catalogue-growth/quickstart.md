# Quickstart: Design catalogue growth

**What only a person can check.** Everything here is in the plan's honest table, and nothing here is
covered by a gate. The gates are run with `npm run check` and `npm run check:built`; this document
begins where they stop.

```bash
npm run check          # lint, format, types, unit tests
npm run check:built    # build, then the built suite over 401 pages
npm run dev            # http://localhost:3000
```

---

## §1 · Read the hundred and four new steps *(honest table rows 1, 2, 4)*

The largest and least skippable scenario. Open each of the thirteen new lessons in Spanish and in
English and read every step.

For each lesson, answer three questions and write the answer down:

1. **Would somebody following these steps end up with the piece?** Not *is it plausible* — would it
   work. Where it would not, say which step.
2. **Where is each of the three pieces made?** `data-model.md` names a step for each. Check that the
   step it names is the step that makes it. If a piece is not clearly made anywhere, **FR-004 is
   broken** and the lesson is wrong, not the table.
3. **Does the Spanish read as Spanish?** It was authored as Spanish rather than translated. A
   sentence that reads like a translation is a defect even when every word is right.

**Expected**: thirteen lessons × three answers, recorded. If any lesson fails question 1 or 2 it is
rewritten before the pull request, not noted for later.

---

## §2 · Look at all 182 pictures *(rows 3, 8, 9)*

Open `public/assets/photograph/` and go through every new file beside the seventy-seven that already
ship.

- **Is it the piece the alternative text describes?** A picture of a beautiful rose where a rosebud
  was asked for passes every automated check there is.
- **Is it the right stage?** Spec 011 recorded this for four worked examples; here it applies to
  thirteen covers and 104 step photographs. A step that says *before the centre is pressed* needs a
  picture taken before the centre is pressed.
- **Does it sit with the other seventy-seven?** Same light from the upper left, same pale-grey matte
  surface, same distance, one subject, nothing else in shot.
- **Does the comparison pair show the fault named in `data-model.md`**, and is the faulty one
  recognisably faulty rather than merely different?

**Expected**: every picture accepted or discarded by name. A discard costs a cent and is replaced;
the eighteen per cent in the budget is exactly this.

---

## §3 · Open each occasion page *(row 6)*

Visit `/en/designs/occasion/<id>` and `/es/designs/occasion/<id>` for all six.

- Does the page read as a **set** somebody planning that celebration would use, or as the designs
  that happened to be filed there?
- Is any design on a page where it does not belong? **FR-012a forbids giving a design an occasion it
  does not suit in order to reach the floor of five, and nothing can check it but this.**
- Christmas has the fewest at eleven. Does eleven feel like a choice?

**Expected**: six judgements. If a design is on the wrong page it is removed even if that takes an
occasion below five, and then the occasion gets another design that genuinely belongs.

---

## §4 · Look at the library as a whole *(row 7)*

Open `/en/designs` and `/es/designs` with no filter.

- Are forty-five designs **forty-five designs**, or twenty designs and twenty-five variations? Two
  entries that differ only in finish are one design, by FR-006.
- Scroll the whole list on a 375 px viewport. Is one list still the right answer, or has the
  catalogue outgrown the judgement FR-021 recorded? **If it has, say so with the count** — FR-021
  says the decision is reopened by whichever specification grows it, and this is that specification.

**Expected**: a yes or a no to *is one list still right*, with a number.

---

## §5 · Filter every value *(rows 6, 13)*

For each craft, each difficulty and each occasion, apply the filter alone and confirm it returns
designs.

- **Advanced must now return six.** Today it returns nothing, which is the defect FR-013a closes.
- **Cold porcelain must now return nineteen.** Today it returns one.
- Then select a combination no design answers — cold porcelain and a birthday, say — and confirm the
  library says plainly that nothing matches. Spec 009 chose that the lists narrow on their own and
  never in pairs precisely so this state is reachable.

**Expected**: eleven filter values each returning something, and one empty result that explains
itself.

---

## §6 · The two advanced lessons *(row 5)*

Work `wired-flower-spray` and `porcelain-relief-keepsake`, or at least read them against
`simple-figure`, which is the hardest lesson the course had.

- **Is the wired spray harder than assembling a figure?** If it is not, `advanced` is a word the
  content does not earn and the difficulty is wrong — a gate sees only the string.
- Does L12's wire step carry its precaution **before** the instruction, in the language you are
  reading?
- L12's comparison question names a hazardous step. **Do its options restate the precaution?** They
  must not: a precaution is not a quiz, and a learner who gets the question wrong has not been
  warned less.

---

## §7 · Print the letter sheet *(row 15)*

The only new printable sheet.

- Print `/en/lesson/cut-letters-and-numbers` on **A4** and on **US Letter**, from the step that
  offers the sheet.
- Measure the square with a ruler: **100 mm on both**, not 96 and not 104.
- Cut a letter against the outline and check it is the size the lesson says.
- Confirm the printed page carries **only the sheet** — spec 012 found that the first print rule hid
  `main` and would have produced a blank page while every gate stayed green.

---

## §8 · Re-measure the stored course, then fill a phone *(row 10)*

```bash
npm run build
du -sh out
du -sh public/assets
```

Write the measured figure into every place that states 6.63 MB. Then, on a real phone:

- Visit enough of the course to store a large part of it, with the radio on.
- Turn the radio **off** — aeroplane mode, not the browser's offline toggle, because spec 012
  recorded that they are not the same thing.
- Walk a visited lesson's eight steps, its checkpoint and its template.
- **Then decide**: is a learner with a nearly full phone worse off under an unbounded store than they
  would be under a ceiling? FR-018a refused both a ceiling and eviction, and **nothing in this
  project can observe the consequence** — no gate runs the service worker. If the answer is yes, the
  refusal was wrong and is reversed rather than defended.

---

## §9 · A learner on a phone *(row 16)*

At 375 px, in both languages: tab through a new lesson page, a new step page, a new checkpoint and
the library. Every indicator visible, every control at least 44 × 44 px, the skip link reaching
`main`. Spec 012 built all of it; this scenario checks that 104 new steps did not introduce a page
where it fails.

---

## §10 · What the gates cost now *(row 17)*

Record both durations against spec 012's 19,826 ms and 7,474 ms, and the page count against 133.

**Then answer one question honestly**: is `check:built` still fast enough that somebody will run it
before asking for review? If it is not, say so with the figure. A gate too slow to run is a gate
that has stopped protecting anything, and spec 012 set the precedent — *no reduction was attempted,
because the only way to make that number fall would be to change what is measured.*
