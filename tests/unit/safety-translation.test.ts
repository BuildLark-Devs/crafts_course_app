import { describe, expect, it } from 'vitest';
import { EN_MESSAGES } from '../../src/content/messages/en';
import { ES_MESSAGES } from '../../src/content/messages/es';
import {
  createMessages,
  edibilityKey,
  type Hazard,
  hazardKey,
  LOCALE_CODES,
  type LocaleCode,
  localise,
} from '../../src/core/index';
import { sampleBundle } from '../fixtures/sample-course';

/**
 * The strings a learner is hurt by not reading.
 *
 * FR-008 puts these beyond both the completeness rule and the no-substitution rule without
 * exception: a half-translated warning is as unpublishable as a missing one, and no code path may
 * show a reader the other language's.
 */

const CATALOGUES = { en: EN_MESSAGES, es: ES_MESSAGES } as const;
const HAZARDS: readonly Hazard[] = ['heat', 'blade', 'wire'];

describe('every safety fact has words in both languages', () => {
  it.each(LOCALE_CODES)(
    '%s states edibility both ways, from a key of its own',
    (locale) => {
      const messages = createMessages(locale, CATALOGUES[locale]);
      const edible = messages.t(edibilityKey(true));
      const notEdible = messages.t(edibilityKey(false));

      expect(edible.trim()).not.toBe('');
      expect(notEdible.trim()).not.toBe('');
      // The two must not be the same sentence, which would make the dangerous case read as the safe
      // one, and must not be one built from the other by adding a word.
      expect(edible).not.toBe(notEdible);
      expect(notEdible).not.toContain(edible);
    },
  );

  it.each(LOCALE_CODES)('%s names every hazard the taxonomy allows', (locale) => {
    const messages = createMessages(locale, CATALOGUES[locale]);
    for (const hazard of HAZARDS) {
      expect(messages.t(hazardKey(hazard)).trim(), `${hazard} in "${locale}"`).not.toBe(
        '',
      );
    }
  });

  it('gives each hazard a key of its own, so none borrows another hazard‘s words', () => {
    const keys = HAZARDS.map(hazardKey);
    expect(new Set(keys).size).toBe(HAZARDS.length);
  });
});

describe('a precaution carried by content says something in both languages', () => {
  const precautions = sampleBundle.course.units
    .flatMap((unit) => unit.lessons)
    .flatMap((lesson) => lesson.steps)
    .filter((step) => step.hazards.length > 0)
    .map((step) => step.precaution);

  it('finds the hazardous steps it claims to check', () => {
    // Two: a blade and a wire. If the fixture ever loses them this test must fail, not pass.
    expect(precautions).toHaveLength(2);
  });

  it.each(LOCALE_CODES)('says something in %s before every hazardous step', (locale) => {
    for (const precaution of precautions) {
      expect(precaution).toBeDefined();
      if (precaution === undefined) continue;
      expect(localise(precaution, locale).trim()).not.toBe('');
    }
  });

  it('does not repeat one language in the other, which would mean one was never written', () => {
    for (const precaution of precautions) {
      if (precaution === undefined) continue;
      const seen = new Set(
        LOCALE_CODES.map((locale: LocaleCode) => localise(precaution, locale)),
      );
      expect(seen.size).toBe(LOCALE_CODES.length);
    }
  });
});
