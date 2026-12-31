import { describe, expect, it } from 'vitest';
import {
  MAX_CAPTION_CHARS,
  MAX_GALLERY_CHARS,
  MAX_PHOTOGRAPH_CHARS,
  MAX_PHOTOGRAPHS,
} from '../../src/ui/gallery-limits';

/**
 * FR-018 requires the three figures to agree with each other. This is the test that makes them.
 *
 * The assertion names all three values and which pair disagreed, in one assertion, because
 * "mismatch" would leave an author guessing which of three numbers to change. Spec 008's
 * template-size test names the declaration and all three file values for exactly this reason.
 */
describe('the three declared figures agree', () => {
  it('multiplies the count by the size to give the total, exactly', () => {
    expect(
      MAX_PHOTOGRAPHS * MAX_PHOTOGRAPH_CHARS,
      `FR-018 requires the three figures to agree. MAX_PHOTOGRAPHS is ${MAX_PHOTOGRAPHS} and ` +
        `MAX_PHOTOGRAPH_CHARS is ${MAX_PHOTOGRAPH_CHARS}, which multiply to ` +
        `${MAX_PHOTOGRAPHS * MAX_PHOTOGRAPH_CHARS}, but MAX_GALLERY_CHARS is ${MAX_GALLERY_CHARS}. ` +
        'Change whichever of the three is wrong; they are one decision in three constants.',
    ).toBe(MAX_GALLERY_CHARS);
  });

  it('leaves the progress record room on the smallest ceiling a browser is documented to offer', () => {
    // Safari's documented per-origin limit is about 5 MB. This is not a measurement of Safari — no
    // gate here can measure a browser — it is the arithmetic that the figure above was chosen by,
    // asserted so that raising the total past what the smallest documented ceiling allows fails
    // here rather than on a learner's device.
    const smallestDocumentedCeiling = 5_000_000;
    expect(MAX_GALLERY_CHARS).toBeLessThan(smallestDocumentedCeiling / 2);
  });

  it('keeps a caption short enough to be a caption', () => {
    expect(MAX_CAPTION_CHARS).toBeGreaterThan(0);
    expect(MAX_CAPTION_CHARS).toBeLessThan(MAX_PHOTOGRAPH_CHARS);
  });
});
