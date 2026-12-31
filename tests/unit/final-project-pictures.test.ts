import { describe, expect, it } from 'vitest';
import { ASSETS } from '../../src/content/assets';
import { course } from '../../src/content/index';
import { LOCALE_CODES } from '../../src/core/index';

const PROJECT = course.finalProject;

/** Every picture this feature declares: the project's own, then its four worked examples. */
const PICTURES = [
  { where: 'the final project', image: PROJECT.image },
  ...PROJECT.examples.map((example) => ({
    where: `worked example "${example.id}"`,
    image: example.image,
  })),
];

/**
 * The count guard, before anything is asserted about any picture.
 *
 * Specs 008, 009 and 010 each put a guard like this before asserting a property, because a per-item
 * assertion over a list that has lost an item is the one failure those assertions cannot see: every
 * item they do examine can be perfectly correct. If the examples ever stopped being declared, every
 * assertion below would examine nothing and still pass.
 */
describe('the coverage guard', () => {
  it('declares five pictures, four of which belong to worked examples', () => {
    expect(PICTURES).toHaveLength(5);
    expect(PROJECT.examples).toHaveLength(4);
  });
});

describe('every picture is a real asset, declared', () => {
  it('names an asset the manifest holds, with its origin declared and never inferred', () => {
    for (const { where, image } of PICTURES) {
      const entry = ASSETS.find((asset) => asset.id === image.asset);
      expect(
        entry,
        `${where} names "${image.asset}", which is in no manifest entry`,
      ).toBeDefined();
      // Origin is declared in imagery/origins.json and written by the generator itself. The old
      // inference — paid for means generated — could not tell a shipped picture from a fixture.
      expect(entry?.origin, `${where} must declare where its picture came from`).toBe(
        'generated',
      );
      expect(entry?.kind).toBe('photograph');
    }
  });

  it('carries alternative text in BOTH languages, neither of them blank', () => {
    for (const { where, image } of PICTURES) {
      for (const locale of LOCALE_CODES) {
        const alt = image.alt[locale];
        expect(alt, `${where} must have ${locale} alternative text`).toBeTruthy();
        expect(
          alt.trim().length,
          `${where}'s ${locale} alternative text must not be blank`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it('uses no asset twice, and reuses no step photograph', () => {
    const used = PICTURES.map(({ image }) => image.asset);
    expect(new Set(used).size, 'each picture must be its own asset').toBe(used.length);

    // A stage framed to show where a learner has got to and a step framed to illustrate an
    // instruction answer different questions, which is spec 010's finding about its comparisons.
    for (const asset of used) {
      expect(
        asset,
        'a worked example must not reuse a numbered step photograph',
      ).not.toMatch(/-\d+$/);
      expect(asset, 'a worked example must not reuse a lesson cover').not.toMatch(
        /-cover$/,
      );
    }
  });

  it('shares its square frame with the rest of the library', () => {
    for (const { where, image } of PICTURES) {
      const entry = ASSETS.find((asset) => asset.id === image.asset);
      expect(entry?.width, `${where} must be square, like the other eighty`).toBe(
        entry?.height,
      );
    }
  });
});

describe('what no gate here establishes', () => {
  it('cannot tell whether a picture shows the stage stages.md names', () => {
    // Said plainly rather than dressed up as coverage. Everything above would pass if all five
    // pictures showed the same thing, or the wrong thing, or nothing recognisable at all. The frame
    // is the maintainer's eye: quickstart §9, and a row in the plan's honest table.
    expect(PICTURES).toHaveLength(5);
  });
});
