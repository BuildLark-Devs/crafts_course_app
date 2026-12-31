import { describe, expect, it } from 'vitest';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import { LOCALE_CODES } from '../../src/core/index';

const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;

/**
 * Every refusal a learner can meet has its own sentence, and each is true of what happened.
 *
 * **This file exists because the quickstart found a false one.** A photograph the browser had opened
 * perfectly well and then could not shrink under the limit was refused with *that file is not a
 * picture this browser can open*. Both failures of the reducer returned `undefined`, so the caller
 * could not tell them apart, and there was no sentence in either catalogue for *this picture will
 * not fit*.
 *
 * **No gate caught it, and no gate here could have.** A test can establish that four distinct
 * sentences exist, that they are distinct, and that the code has four distinct states to map onto
 * them. It cannot read a sentence and decide whether it is true of the case that shows it. That is
 * why the walkthrough is in the plan, and the row stays in the honest table.
 */

const REFUSALS = [
  'gallery.refused.notAnImage',
  'gallery.refused.tooLarge',
  'gallery.refused.full',
  'gallery.refused.storage',
] as const;

describe('every refusal has its own sentence', () => {
  it('declares four, and they are four different sentences in each language', () => {
    for (const locale of LOCALE_CODES) {
      const sentences = REFUSALS.map((key) => CATALOGUES[locale][key]);
      expect(sentences.filter(Boolean)).toHaveLength(REFUSALS.length);
      expect(
        new Set(sentences).size,
        `${locale} must not use one sentence for two different refusals`,
      ).toBe(REFUSALS.length);
    }
  });

  it('never tells a learner their picture is not a picture when it is merely too large', () => {
    // The exact defect, pinned. `tooLarge` must not be the `notAnImage` sentence, in either
    // language, and must not claim the browser could not open the file.
    for (const locale of LOCALE_CODES) {
      const tooLarge = CATALOGUES[locale]['gallery.refused.tooLarge'];
      expect(tooLarge).not.toBe(CATALOGUES[locale]['gallery.refused.notAnImage']);
      expect(
        /not a picture|no es una imagen|cannot open|pueda abrir/i.test(tooLarge),
        `${locale}'s too-large sentence must not say the file is not a picture`,
      ).toBe(false);
    }
  });

  it('contains no digit in any refusal, so none can read as a score', () => {
    for (const locale of LOCALE_CODES) {
      for (const key of REFUSALS) {
        expect(
          /\d/.test(CATALOGUES[locale][key]),
          `${locale} ${key} must carry no digit`,
        ).toBe(false);
      }
    }
  });

  it('says what a learner can do about it, for the two they can act on', () => {
    // A refusal that only says no is a dead end. "Full" and "too large" each name a next step;
    // "not an image" and "storage refused" have none to offer, and do not pretend otherwise.
    expect(EN_MESSAGES['gallery.refused.full']).toMatch(/Remove a photograph/);
    expect(EN_MESSAGES['gallery.refused.tooLarge']).toMatch(/will fit/);
    expect(ES_MESSAGES['gallery.refused.full']).toMatch(/Quita una fotografía/);
    expect(ES_MESSAGES['gallery.refused.tooLarge']).toMatch(/sí cabrá/);
  });
});
