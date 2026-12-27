import type { MessageCatalogue } from '../../core/index';

/**
 * The Spanish interface strings.
 *
 * The values are Spanish because they are read by a learner. Everything else about this file is
 * English, as principle II requires: the keys, these comments, and the identifier below.
 *
 * Spanish is the default locale, but it is not the authoritative catalogue. Both answer to
 * `MESSAGE_KEYS`, and neither is checked against the other (FR-001).
 */
export const ES_MESSAGES = {
  'home.unitsHeading': 'Unidades de este curso',
  'home.unitCount.one': '{count} unidad',
  'home.unitCount.other': '{count} unidades',
  'home.lessonCount.one': '{count} lección',
  'home.lessonCount.other': '{count} lecciones',
  'switcher.label': 'Idioma',
  'switcher.changeLanguage': 'Cambiar de idioma',
  'root.chooseLanguage': 'Elige el idioma en el que quieres leer el curso',

  // Safety strings. See the note in en.ts: these are the ones a substitution would endanger.
  'safety.edible':
    'Comestible: esta decoración está hecha con alimentos y se puede comer.',
  'safety.notEdible': 'No comestible: esta decoración no se debe comer.',
  'safety.keepFromFood':
    'Mantén esta pieza lejos de los alimentos y fuera del alcance de los niños pequeños.',
  'safety.precautionHeading': 'Lee esto antes de empezar el paso',
  'hazard.heat': 'Este paso usa calor.',
  'hazard.blade': 'Este paso usa una cuchilla.',
  'hazard.wire': 'Este paso usa alambre.',
} as const satisfies MessageCatalogue;
