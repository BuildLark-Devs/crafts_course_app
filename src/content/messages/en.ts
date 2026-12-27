import type { MessageCatalogue } from '../../core/index';

/**
 * The English interface strings.
 *
 * `satisfies Record<MessageKey, string>` catches a key this catalogue is missing, at the type
 * level. A key it has that `MESSAGE_KEYS` does not list is permitted by `satisfies` and caught by
 * the completeness test instead; that split is deliberate (research D3).
 *
 * Each value is a whole sentence. A value is never half of one, and a quantity goes inside the
 * sentence rather than being joined to it, because word order differs between the two languages
 * (FR-009, FR-010).
 */
export const EN_MESSAGES = {
  'home.unitsHeading': 'Units in this course',
  'home.unitCount.one': '{count} unit',
  'home.unitCount.other': '{count} units',
  'home.lessonCount.one': '{count} lesson',
  'home.lessonCount.other': '{count} lessons',
  'switcher.label': 'Language',
  'switcher.changeLanguage': 'Change language',
  'root.chooseLanguage': 'Choose the language you want to read the course in',

  // Safety strings. FR-008 puts these beyond the reach of any substitution: a learner reading one
  // language must never be shown the other language's warning, and a missing half fails the build
  // exactly as a missing precaution does.
  'safety.edible': 'Edible: this decoration is made from food and may be eaten.',
  'safety.notEdible': 'Not edible: this decoration must not be eaten.',
  'safety.keepFromFood':
    'Keep this piece away from food and out of the reach of small children.',
  'safety.precautionHeading': 'Read this before you start the step',
  'hazard.heat': 'This step involves heat.',
  'hazard.blade': 'This step involves a blade.',
  'hazard.wire': 'This step involves wire.',
} as const satisfies MessageCatalogue;
