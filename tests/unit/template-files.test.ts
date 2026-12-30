import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../../src/content/assets';
import { TEMPLATES } from '../../src/content/catalogue/templates';

/**
 * The contract between a template's declaration and the bytes of its drawing.
 *
 * **Why a test and not a script.** This comparison needs `src/content` and the filesystem at once. A
 * script under `scripts/` cannot import content — Node's type stripping resolves ESM specifiers
 * literally, which is why `check-claims.mjs` parses markdown rather than importing it. A tool under
 * `tools/` may import `src/core` only, by rule R8. A test may do both and reads the disk directly, so
 * this is the only honest home for it. It runs in `npm run check` either way.
 *
 * **Why not `svgDimensions`.** That function reads the `viewBox` first, which is unitless, and
 * otherwise matches `width="(\d+)`, silently dropping any suffix: `width="120mm"` reads as `120` with
 * no record of what 120 means. That is correct for its job — giving the manifest pixel dimensions so
 * a step image cannot move the instruction as it loads — and useless here, where the unit is the
 * whole point. Widening it would change what `width` means for fifty-four photographs in order to
 * serve four drawings.
 */

function fileOf(assetId: string): string {
  const entry = ASSETS.find((asset) => asset.id === assetId);
  if (entry === undefined) throw new Error(`no manifest entry for asset "${assetId}"`);
  return readFileSync(`public/${entry.file}`, 'utf8');
}

/** The three numbers that make one user unit one millimetre, read with their units. */
function dimensionsOf(svg: string): {
  width: string | undefined;
  height: string | undefined;
  viewBox: string | undefined;
} {
  return {
    width: /\bwidth\s*=\s*"([^"]+)"/.exec(svg)?.[1],
    height: /\bheight\s*=\s*"([^"]+)"/.exec(svg)?.[1],
    viewBox: /\bviewBox\s*=\s*"([^"]+)"/.exec(svg)?.[1],
  };
}

describe.each(TEMPLATES.map((template) => [template.id, template] as const))(
  'template %s',
  (_id, template) => {
    const svg = fileOf(template.asset);
    const found = dimensionsOf(svg);
    const expected = {
      width: `${template.widthMm}mm`,
      height: `${template.heightMm}mm`,
      viewBox: `0 0 ${template.widthMm} ${template.heightMm}`,
    };

    /**
     * One assertion for all three, so the failure names every value rather than the first that
     * disagreed. A message saying only "mismatch" would leave an author guessing which of three
     * numbers to change, and the three must agree with each other as well as with the declaration.
     */
    it('declares its size in millimetres, with a viewBox that agrees', () => {
      expect({
        declared: `${template.widthMm} x ${template.heightMm} mm`,
        ...found,
      }).toEqual({
        declared: `${template.widthMm} x ${template.heightMm} mm`,
        ...expected,
      });
    });

    it('carries the 100 mm measuring square', () => {
      // 100 user units, which the viewBox above makes 100 millimetres on paper. Asserted on the
      // bytes because a square composed around the drawing at print time would be missing from the
      // file a learner downloads, and FR-035 says both routes give the same drawing.
      expect(svg).toMatch(/<rect[^>]*\bwidth="100"[^>]*\bheight="100"/);
    });

    it('labels the square with a unit symbol and no word', () => {
      // One file serves both locales, so any word on it would be a translation that cannot happen.
      // `mm` is `mm` in English and in Spanish; the inch equivalent lives in the page text, where it
      // can follow each language's own convention — 3.94 against 3,94.
      expect(svg).toContain('100 mm');
      expect(svg).not.toMatch(
        /\b(?:inch|inches|pulgada|pulgadas|millimetre|mil[ií]metro)s?\b/i,
      );
    });

    it('draws in black and nothing else', () => {
      /*
       * FR-031 and FR-032. Home printers are often monochrome and ink is expensive, so a template
       * drawn in colour would make a distinction a black-and-white print cannot show.
       *
       * This is the half of user story 5 a gate can hold: that no colour is *declared*. Whether a
       * person can tell five silhouettes apart on a draft mono print is quickstart §8, because
       * jsdom does no printing.
       */
      const colours = [...svg.matchAll(/(?:fill|stroke)\s*=\s*"([^"]+)"/g)].map(
        (match) => match[1],
      );
      expect([...new Set(colours)].sort()).toEqual(['#000', 'none']);
    });
  },
);

describe('every template', () => {
  it('names an asset the manifest declares as drawn', () => {
    for (const template of TEMPLATES) {
      const entry = ASSETS.find((asset) => asset.id === template.asset);
      expect(entry?.origin).toBe('drawn');
    }
  });

  it('fits the area printable on both A4 and US Letter', () => {
    // 184 x 254 mm, from research D6. R-TEMPLATE-TOO-LARGE enforces it at validation time; this is
    // the assertion that the four actually shipped are inside it.
    for (const template of TEMPLATES) {
      expect(template.widthMm).toBeLessThanOrEqual(184);
      expect(template.heightMm).toBeLessThanOrEqual(254);
    }
  });
});
