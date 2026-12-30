import { describe, expect, it } from 'vitest';
import { ASSETS } from '../../src/content/assets';
import { catalogue } from '../../src/content/index';

/**
 * The six pictures the design library shows.
 *
 * **Read the second test's comment before trusting this file.** What a gate can establish about a
 * photograph is very nearly nothing, and the point of these assertions is to be precise about which
 * nearly-nothing they cover.
 */

const pictures = catalogue.decorations.map((decoration) => {
  const entry = ASSETS.find((asset) => asset.id === decoration.image.asset);
  return { decoration: decoration.id, asset: decoration.image.asset, entry };
});

describe('every design has a declared picture', () => {
  it('finds pictures to examine at all', () => {
    // The coverage guard, before any property is asserted over the list. A suite that walked an
    // empty list would look exactly like one that passed.
    expect(pictures.length).toBeGreaterThan(0);
    expect(pictures.length).toBe(catalogue.decorations.length);
  });

  it('declares each one in the manifest, with a stated origin', () => {
    for (const { decoration, asset, entry } of pictures) {
      expect(
        entry,
        `decoration "${decoration}" names asset "${asset}", which is in no manifest entry`,
      ).toBeDefined();
      expect(entry?.origin).toBe('generated');
    }
  });

  it('gives each one alternative text in both languages', () => {
    for (const decoration of catalogue.decorations) {
      expect(decoration.image.alt.en.trim().length).toBeGreaterThan(0);
      expect(decoration.image.alt.es.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('the six share one shape', () => {
  it('has them all at the same aspect ratio', () => {
    /*
     * **This assertion is necessary and nowhere near sufficient, and saying so is the point.**
     *
     * FR-002a asks for the finished piece alone, on a plain background, at a consistent distance
     * across every design. A shared aspect ratio is a *necessary* condition of that — six pictures
     * in a grid at different shapes would read as six different things — and it is the only part of
     * FR-002a any gate can reach.
     *
     * It says nothing whatever about what is in the frame. **A picture of the wrong decoration
     * passes this test. So does the right decoration photographed on a cake, in a hand, or as a
     * group of eight.** Those are FR-002b, they are the maintainer's eye, and they are a row in
     * spec 009's honest table — recorded there rather than left for a green gate to imply.
     *
     * If somebody later widens this test to "check the framing", they have not: there is no way to
     * check it here, and a test that claimed to would be worse than this one.
     */
    const ratios = pictures.map(({ entry }) =>
      entry === undefined ? 0 : Number((entry.width / entry.height).toFixed(3)),
    );
    expect(
      new Set(ratios).size,
      `the six pictures have ${new Set(ratios).size} different shapes`,
    ).toBe(1);
  });
});
