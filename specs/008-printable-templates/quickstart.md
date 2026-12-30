# Quickstart: Printable templates

**Branch**: `008-printable-templates`. How to see that this works, and what only paper can show you.

## Both gates

```bash
npm run check
npm run check:built
```

Baselines are recorded in `plan.md`.

## 1 · A template reaches a learner

```bash
npm run dev
```

Open the cutting lesson. Its materials page lists the template beside the tools, says which kind it
is, and offers to print it and to get the file. Open the step that uses it: the sheet is there too,
after the image and before the instruction.

## 2 · It prints at the size it claims

Print the flower outline on A4. Measure the square with a ruler. **This is the whole feature**: if
the square is 100 mm, the sheet is right and the outline is the size it says. If it is not, the page
told you what to change — set the printer to actual size — and you print again.

Print the same template on US Letter. Measure again. The drawing is the same size; only the margins
differ.

## 3 · The square is in the file, not around it

Download the file and open it on its own. The square is there, labelled `100 mm`. If it were composed
at print time this step would fail, and a learner who printed from the file would have no way to
check it.

## 4 · The size guide does not say "cut"

Open the basic-shapes size guide. It tells you to hold each piece against its outline until it
matches. Nothing on the page or the sheet suggests cutting, because a ball is rolled between the
palms. There is no field an author could write *cut* into: it comes from the kind.

## 5 · Ink and food

The flower is edible, so its page says that printed ink is not food and to put baking paper or a
plastic sleeve over the sheet. Open an inedible decoration's template: it says neither, because there
is no food.

## 6 · The refusals, made to fail

Each of contract C4's nine, one at a time. Record what each printed.

```bash
npm run check
```

The ones worth doing carefully:

- Widen a template to 200 mm and watch `R-TEMPLATE-TOO-LARGE` name it and the 184 mm limit.
- Change a file's `viewBox` and watch the file test print the declaration, the file's three values,
  and which disagreed.
- Give a drawn asset a ledger entry and watch the imagery check refuse it.
- Point a step at another lesson's template and watch `R-TEMPLATE-NOT-FOR-LESSON`.

## 7 · The order check that must not change

```bash
npm run check:built
```

`tests/built/precaution-order.test.ts` must pass **untouched**. Then move the template block above
the precaution in `stepBlocks` and run it again: it must fail. Put it back.

If that test ever needs editing to accommodate a template, the template is in the wrong place. Spec
004 put the precaution under four checks precisely so that this one cannot be argued with.

## 8 · Black and white

Print one outline and the size guide on a monochrome printer, in draft. Every line visible, the five
silhouettes distinguishable, nothing lost. Record what you saw.

---

## What no command here can establish

| | Who has to look |
| --- | --- |
| That a printed square measures 100 mm. The build cannot tell, which is why the square exists | The learner, every time; the maintainer once, §2 |
| That two physical sheets measure the same | The maintainer, §2 |
| That a drawing is drawn to the size it claims inside a correct box. A flower at half scale in a right-sized viewBox passes every check here | The person who draws it |
| That the Spanish carries the same care as the English | The maintainer, reading both |
| That five silhouettes are tellable apart on a draft mono print | The maintainer, §8 |
| That a learner will not cut around a size guide anyway | Nobody. Recorded in research D10 |
