import type { AuthoredCourse } from './authoring';
import { basicShapes } from './course/basic-shapes';
import { coldPorcelainMaking } from './course/cold-porcelain-making';
import { colourBasics } from './course/colour-basics';
import { cuttingCleanly } from './course/cutting-cleanly';
import { simpleFigure } from './course/simple-figure';
import { fondantConditioning } from './course/fondant-conditioning';

/**
 * The course.
 *
 * A seed, not the curriculum: spec 006 brings the first real unit. It exists now so that the
 * validator has something to validate and the build has something to refuse.
 *
 * `craft` is typed against the declared crafts rather than against `core`'s open identifier, so a
 * typo here is a compile error rather than a diagnostic (research D1).
 *
 * Every text field carries both languages. The text is still placeholder; what spec 003 changes is
 * that it is now placeholder in two languages, and that omitting either half does not compile.
 */
export const course: AuthoredCourse = {
  id: 'crafts-course',
  title: { en: 'Fondant and cold porcelain', es: 'Fondant y porcelanicrón' },
  description: {
    en: 'Placeholder description. The first real unit arrives with spec 006.',
    es: 'Descripción provisional. La primera unidad real llega con la spec 006.',
  },
  units: [
    {
      id: 'getting-started',
      title: { en: 'Getting started', es: 'Para empezar' },
      summary: {
        en: 'Placeholder summary. The first real unit arrives with spec 006.',
        es: 'Resumen provisional. La primera unidad real llega con la spec 006.',
      },
      difficulty: 'beginner',
      lessons: [
        fondantConditioning,
        coldPorcelainMaking,
        colourBasics,
        cuttingCleanly,
        basicShapes,
        simpleFigure,
        {
          id: 'fondant-disc-lesson',
          title: { en: 'A fondant disc', es: 'Un disco de fondant' },
          objective: {
            en: 'A smooth, even disc to sit on top of a cake.',
            es: 'Un disco liso y parejo para poner encima de una torta.',
          },
          craft: 'fondant',
          difficulty: 'beginner',
          estimatedMinutes: 20,
          cover: {
            asset: 'placeholder-step',
            alt: {
              en: 'Placeholder cover. It leaves with the rest of the placeholder unit.',
              es: 'Portada provisional. Se va con el resto de la unidad provisional.',
            },
          },
          materials: [
            {
              material: 'fondant-paste',
              quantity: { amount: 150, unit: 'g' },
              substitutes: [],
            },
            {
              material: 'cornstarch',
              quantity: { amount: 10, unit: 'g' },
              substitutes: [],
            },
          ],
          tools: ['rolling-pin', 'craft-knife'],
          templates: [],
          steps: [
            {
              position: 1,
              instruction: {
                en: 'Knead the paste until it stops cracking at the edges.',
                es: 'Amasa la pasta hasta que deje de agrietarse en los bordes.',
              },
              hazards: [],
              durationMinutes: 5,
            },
            {
              position: 2,
              instruction: {
                en: 'Roll it out to an even thickness, dusting with cornstarch.',
                es: 'Extiéndela con el rodillo a un grosor parejo, espolvoreando maicena.',
              },
              // Points at the committed placeholder. The real images arrive with spec 006, once
              // spec 005 has built the pipeline; what is exercised here is the slot and its text.
              image: {
                asset: 'placeholder-step',
                alt: {
                  en: 'A rolled disc of paste on a dusted board, seen from above.',
                  es: 'Un disco de pasta extendido sobre una tabla espolvoreada, visto desde arriba.',
                },
              },
              hazards: [],
              tip: {
                en: 'Turn the paste a quarter turn between rolls so it stays round.',
                es: 'Gira la pasta un cuarto de vuelta entre pasadas para que quede redonda.',
              },
            },
            {
              position: 3,
              instruction: {
                en: 'Trim the disc to size.',
                es: 'Recorta el disco a la medida.',
              },
              hazards: ['blade'],
              precaution: {
                en: 'The knife is sharp. Cut away from your fingers and onto the board.',
                es: 'La cuchilla está afilada. Corta en dirección contraria a tus dedos y apoyando sobre la tabla.',
              },
            },
          ],
          produces: ['fondant-disc'],
        },
      ],
    },
  ],
};
