# Claims register

**Branch**: `006-course-content` · Checked structurally by `scripts/check-claims.mjs`, in `npm run lint`.

Every verifiable claim the opening unit makes, recorded once, with where it appears, whether it is
safety-critical, what backs it and what was done when nothing did.

**This file never reaches a learner.** It is the maintainer's review surface (FR-014). Nothing in
`src/` imports it and no page renders it.

## Tiers

| Tier | What it means |
| --- | --- |
| `measured` | A manufacturer specification, a standards body, a food-safety publication, or peer-reviewed work |
| `corroborated` | Two independent craft or trade publications that agree and share no source |
| `unsupported` | One blog, one forum answer, or craft consensus nobody tested |

An `unsupported` row must say in `resolution` what was done about it: dropped, or rewritten as
something the learner can observe. A `safety` = `yes` row may never be `unsupported` (check 10).

## Columns

`id` · `claim` · `where` (`lesson:<id>#<position>` or `decoration:<id>`) · `safety` (`yes`/`no`) ·
`tier` · `source` · `checked` (ISO date) · `resolution`

<!-- CLAIMS TABLE -->

| id | claim | where | safety | tier | source | checked | resolution |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | A cake-top disc is rolled to about 3 mm | lesson:fondant-conditioning#4 | no | unsupported | Craft consensus; no measurement found | 2026-12-27 | Kept only as a landmark. The step's own test does not depend on it: the sheet is thin enough when the surface shows faintly through it |
| F2 | Below a water activity of 0.6 no microorganism grows, which is why fondant keeps without preservatives | lesson:fondant-conditioning#8 | yes | measured | Eurofins, *Microbiological Shelf-life and Product Spoilage*; Aqualab, *Water Activity for Food Safety*; confectionery packaging text, growth-threshold table | 2026-12-27 | — |
| F3 | Fondant should not be refrigerated: it comes out colder than the room, water condenses on it and the surface turns sticky | lesson:fondant-conditioning#8 | no | corroborated | craftcompany.co.uk and istbea.com, agreeing and citing no common source; the mechanism itself is condensation, not craft lore | 2026-12-27 | — |
| P1 | Heating white PVA glue hard or dry breaks it down, and the vapour it gives off irritates eyes and airways | lesson:cold-porcelain-making#3 | yes | measured | Manufacturers' safety data sheets for PVA glue (J. Burrows; 151 Products; Carriage House Paper), which agree that it decomposes only on strong or dry heating and that combustion releases irritating vapours | 2026-12-27 | — |
| P2 | A paste containing white PVA glue is not food, even though cornstarch and lemon juice are | decoration:porcelain-disc | yes | measured | The same safety data sheets: PVA glue is not a food ingredient and lists residual vinyl acetate monomer below 0.5%, classified a suspected carcinogen | 2026-12-27 | — |
| P3 | Small dried pieces are a choking hazard to a child under three | decoration:porcelain-disc | yes | measured | 16 CFR 1501.4: a small part is one that fits entirely inside a cylinder 2.25 in long and 1.25 in wide, which approximates the throat of a child under three | 2026-12-27 | — |
| P4 | Cold porcelain should be kept at room temperature, not in the fridge or the freezer | lesson:cold-porcelain-making#8 | no | unsupported | Hobbyist blogs and forum answers only; the usual explanation is that cold affects the PVA, and no measurement of that was found | 2026-12-27 | Instruction kept, explanation dropped. The step says where to keep it and does not claim why, because the mechanism could not be sourced |
| P5 | Cold porcelain must rest for a stated number of hours before it can be worked | lesson:cold-porcelain-making#8 | no | unsupported | Blogs give figures from a few hours to a day and agree on none of them | 2026-12-27 | Dropped. Replaced by the test in step 8, which the learner can perform: it is ready when it gives under the thumb without cracking |
| P6 | Cold porcelain is done cooking after a stated time on the hob | lesson:cold-porcelain-making#4 | no | unsupported | Craft recipes give times that assume one hob and one pan | 2026-12-27 | Dropped. Replaced by the test in step 4: the mass pulls away from the sides and follows the spoon as one piece |
| C7 | Gel colour adds moisture, so a coloured paste is softer and stickier than the plain paste it came from | lesson:colour-basics#5 | no | unsupported | Craft consensus; no measurement of the water a gel adds was found | 2026-12-27 | Kept as the reason for a remedy the learner can judge: work in cornstarch until it stops clinging to the hands. No quantity is claimed |
| C8 | Cold porcelain is coloured with acrylic paint rather than food colour, and dries a shade darker than it looks wet | lesson:colour-basics#8 | no | unsupported | Craft practice, consistent across sources but tested by none | 2026-12-27 | Stated as what is done rather than as fact, in a tip. The lesson is a fondant lesson and nothing in it depends on this |
| C9 | Cold porcelain dries hard all the way through, and is not food | lesson:simple-figure#8 | yes | measured | The PVA safety data sheets behind row P2: white glue is not a food ingredient and carries residual vinyl acetate monomer | 2026-12-27 | — |

<!-- END CLAIMS TABLE -->
