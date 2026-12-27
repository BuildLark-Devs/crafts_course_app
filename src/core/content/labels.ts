import type { MessageKey } from '../i18n/keys';
import type { Hazard } from './taxonomies';

/**
 * Where a structured fact becomes a sentence.
 *
 * A decoration's edibility is a boolean in the model and a sentence on the page. Spec 002 made the
 * boolean impossible to omit; this is the other half of the same obligation, and it is a single
 * key lookup rather than a sentence built at display time.
 *
 * That matters beyond tidiness. A label assembled from pieces, such as a prefix plus the word
 * "edible", reads naturally in English and puts the negation in the wrong place in Spanish, where
 * "no comestible" is not "not" plus "comestible" in the same order a template would assume
 * (FR-009). One key per fact removes the question.
 *
 * These live in `content` rather than in `i18n` so that `i18n` stays free of the content
 * vocabulary; `content` already depends on `i18n` for `LocalisedText`.
 */

/** The one key that states whether a decoration may be eaten. */
export function edibilityKey(edible: boolean): MessageKey {
  return edible ? 'safety.edible' : 'safety.notEdible';
}

/** The one key that states what a step involves. Total over `Hazard`, so every hazard has words. */
export function hazardKey(hazard: Hazard): MessageKey {
  switch (hazard) {
    case 'heat':
      return 'hazard.heat';
    case 'blade':
      return 'hazard.blade';
    case 'wire':
      return 'hazard.wire';
  }
}
