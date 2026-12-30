# Contract: a template and its sheet

**Branch**: `008-printable-templates`. What this feature promises, and what it refuses.

## C1 · One user unit is one millimetre

Every template file declares `width="<n>mm"`, `height="<m>mm"` and `viewBox="0 0 <n> <m>"`. A file
that does not is refused by `tests/unit/template-files.test.ts`, naming the file and the three values
it found.

This is the whole foundation. The square is `100` wide and is therefore 100 mm; the drawing is its
declared size at natural scale; and the declaration and the drawing agree by string comparison rather
than by anybody's care.

## C2 · The sheet carries its own proof

Every template file contains a 100 × 100 rectangle and the text `100 mm`. Both are asserted on the
file's bytes, because a square composed at print time would be missing from the file a learner
downloads, and FR-035 says both routes give the same drawing.

The sheet carries no other word, in any language. One file serves both locales, so a word on it would
be a translation that cannot happen (research D3).

## C3 · The author cannot write the verb

What a learner is told to do with a sheet comes from its `kind`, out of the message catalogue. There
is no field for it. A size guide therefore cannot say *cut along this line*, which is the mistake
this feature would otherwise make for the five basic shapes — rolled between the palms, not cut from
a sheet.

## C4 · Nine refusals, each one a test

| # | Given | Then |
| --- | --- | --- |
| 1 | a template naming a decoration that does not exist | `R-DANGLING-REF` |
| 2 | a template wider than 184 mm or taller than 254 mm | `R-TEMPLATE-TOO-LARGE`, naming the template and the limit |
| 3 | a template with a zero or negative size | `R-NONPOSITIVE-SIZE` |
| 4 | a template whose asset is `generated` | `R-TEMPLATE-NOT-DRAWN` |
| 5 | a drawn asset carrying a ledger entry | the imagery check refuses it |
| 6 | a step naming a template its lesson does not produce | `R-TEMPLATE-NOT-FOR-LESSON` |
| 7 | a file whose `width`, `height` or `viewBox` disagrees with the declaration | the file test, naming all three |
| 8 | a file with no 100 × 100 square | the file test |
| 9 | a file carrying a colour other than black or `none` | the file test |

## C5 · The block goes between the image and the instruction

`stepBlocks` pushes `template` after `image` and before `instruction`. The precaution still precedes
both.

**`tests/built/precaution-order.test.ts` must pass untouched.** It reads byte offsets out of every
built step page in both locales and asserts the precaution comes before the instruction; inserting a
block between them does not move either. If that test needs editing, the template went somewhere this
contract does not allow, and the fix is the code.

## C6 · Printing claims nothing

The print stylesheet names no paper size, sets one margin, and renders the drawing at its declared
millimetres — never at a proportion of a container. That is everything the build can do about scale.

The course never states that a sheet is to scale. It states how to find out, and it withholds nothing
from a learner who has not checked (FR-020).

## C7 · What this contract does not cover

That a printed square measures 100 mm. **That is the point.** If the build could establish it, the
learner would not need the square. Research D10 lists every such row and who checks it instead.
