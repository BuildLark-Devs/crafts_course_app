import { describe, expect, it } from 'vitest';
import { catalogue, course } from '../../src/content/index';
import { DIFFICULTY_ORDER } from '../../src/core/index';
import { designEntries } from '../../src/engine/index';

/**
 * The three floors, and the value that is short.
 *
 * **This is the only new check spec 013 adds, and it exists because no rule could carry it.**
 * `W-UNUSED-DEFINITION` has three reporting loops and they walk materials, tools and templates; it
 * has never walked occasions, and spec 013 proved that by declaring four unreferenced occasions and
 * watching the gate stay silent while five unreferenced materials and tools turned it red. An
 * occasion nothing serves is therefore reported by nothing at all — it simply gets no page — which
 * is why FR-011 had to be a test rather than a rule.
 *
 * Every assertion here NAMES THE VALUE THAT IS SHORT rather than failing on a total. A total tells
 * an author that something is wrong; a name tells them what to go and author.
 *
 * What these floors cannot establish: whether five designs for an occasion read as a SET or as five
 * things that happen to share a tag, and whether `advanced` is a word the content earns. Both are
 * rows in the plan's honest table and are walked by a person in the quickstart.
 */

const entries = designEntries(course, catalogue);

/** FR-012: every declared occasion is served by at least this many designs. */
const OCCASION_FLOOR = 5;
/** FR-016: neither craft is left with a filter value that is barely worth offering. */
const CRAFT_FLOOR = 10;

describe('the catalogue has entries to count at all', () => {
  it('derives one entry per decoration', () => {
    // The coverage guard, in the shape spec 009 used for the same function: the count against the
    // catalogue, before any property is asserted over the list. `designEntries` omits a decoration
    // nothing produces SILENTLY, so a missing rule shows up here and nowhere else.
    expect(entries.length).toBe(catalogue.decorations.length);
    expect(entries.length).toBeGreaterThan(0);
  });
});

describe('FR-012: every occasion is worth opening', () => {
  it('serves each declared occasion with at least five designs, naming any that is short', () => {
    const short = catalogue.occasions
      .map((occasion) => ({
        id: occasion.id,
        count: entries.filter((entry) => entry.decoration.occasions.includes(occasion.id))
          .length,
      }))
      .filter((each) => each.count < OCCASION_FLOOR);
    expect(short, `occasions below ${OCCASION_FLOOR} designs`).toEqual([]);
  });
});

describe('FR-013a: every declared difficulty is answered', () => {
  it('serves each difficulty with at least one design, naming any that is empty', () => {
    /*
     * **This is the defect spec 013 was written to fix, stated as a check.** On `main` the course
     * had four beginner lessons and two intermediate and NONE advanced, so a learner who filtered
     * the library by advanced was shown the empty result by a control that should never have let
     * them ask. A design has no difficulty of its own: it inherits the EASIEST lesson that teaches
     * it, which is what `designEntries` answers, so this reads the engine rather than the catalogue.
     */
    /*
     * **The first version of this assertion was VACUOUS and the refusal run caught it.** It compared
     * the difficulties some design answers against the difficulties the LESSONS declare — the same
     * source, one step apart — so demoting both advanced lessons to intermediate left nothing
     * "declared" that was unanswered and the check passed. It would have passed on `main` too,
     * against the very defect this specification exists to fix.
     *
     * The floor is `DIFFICULTY_ORDER`, the closed union in `core`: the words the interface has.
     * A difficulty the vocabulary names and no design answers is the hole, whether or not a lesson
     * happens to use the word.
     */
    const difficulties = new Set(entries.map((entry) => entry.difficulty));
    const empty = DIFFICULTY_ORDER.filter((each) => !difficulties.has(each));
    expect(empty, 'difficulties the vocabulary names and no design answers').toEqual([]);
  });
});

describe('FR-016: neither craft is a near-empty filter value', () => {
  it('gives each craft at least ten designs, naming any that is short', () => {
    // Cold porcelain had ONE design of six when this specification was written, which made half the
    // craft filter very nearly useless: a learner choosing it saw a library of one.
    const short = catalogue.crafts
      .map((craft) => ({
        id: craft.id,
        count: entries.filter((entry) => entry.decoration.craft === craft.id).length,
      }))
      .filter((each) => each.count < CRAFT_FLOOR);
    expect(short, `crafts below ${CRAFT_FLOOR} designs`).toEqual([]);
  });
});
