import type { Catalogue, Course } from '../../src/core/index';

/**
 * The fixture course.
 *
 * Small, complete, and exercising all eleven entity types. It lives here rather than in
 * `src/content` for two reasons: the layer rules make `src/app` the only importer of
 * `src/content`, so a fixture there would be unreachable from tests; and this is not course
 * material, so it must never ship to a learner (research D6).
 *
 * Text is untranslated placeholder until spec 003 decides how strings are carried.
 */

export const catalogue: Catalogue = {
  crafts: [
    { id: 'fondant', name: 'Fondant' },
    { id: 'cold-porcelain', name: 'Cold porcelain' },
  ],
  occasions: [
    { id: 'birthday', name: 'Birthday' },
    { id: 'wedding', name: 'Wedding' },
  ],
  materials: [
    { id: 'fondant-paste', name: 'Fondant paste', edible: true },
    { id: 'gum-paste', name: 'Gum paste', edible: true },
    { id: 'cornstarch', name: 'Cornstarch', edible: true },
    { id: 'cold-porcelain-paste', name: 'Cold porcelain paste', edible: false },
    { id: 'craft-glue', name: 'Craft glue', edible: false },
  ],
  tools: [
    { id: 'rolling-pin', name: 'Rolling pin' },
    { id: 'ball-tool', name: 'Ball tool' },
    { id: 'craft-knife', name: 'Craft knife' },
  ],
  templates: [
    { id: 'petal-template', name: 'Petal outlines', asset: 'petal-outlines-a4' },
  ],
  decorations: [
    {
      id: 'fondant-rose',
      name: 'Fondant rose',
      craft: 'fondant',
      materials: ['fondant-paste', 'cornstarch'],
      occasions: ['birthday', 'wedding'],
      edible: true,
    },
    {
      id: 'porcelain-figure',
      name: 'Cold porcelain figure',
      craft: 'cold-porcelain',
      materials: ['cold-porcelain-paste', 'craft-glue'],
      occasions: ['birthday'],
      edible: false,
    },
  ],
};

export const course: Course = {
  id: 'crafts-course',
  title: 'Crafts course',
  description: 'Placeholder description for the fixture course.',
  units: [
    {
      id: 'first-shapes',
      title: 'First shapes',
      summary: 'Placeholder summary for the fixture unit.',
      difficulty: 'beginner',
      lessons: [
        {
          id: 'fondant-rose-lesson',
          title: 'A fondant rose',
          objective: 'A rose that can sit on a cake and be eaten with it.',
          craft: 'fondant',
          difficulty: 'beginner',
          estimatedMinutes: 45,
          materials: [
            {
              material: 'fondant-paste',
              quantity: { amount: 200, unit: 'g' },
              // Gum paste is also edible, so this substitution does not change what the result is.
              substitutes: ['gum-paste'],
            },
            {
              material: 'cornstarch',
              quantity: { amount: 20, unit: 'g' },
              substitutes: [],
            },
          ],
          tools: ['rolling-pin', 'craft-knife'],
          templates: ['petal-template'],
          steps: [
            {
              position: 1,
              instruction: 'Knead the paste until it stops cracking at the edges.',
              hazards: [],
              durationMinutes: 5,
            },
            {
              position: 2,
              instruction: 'Roll it thin enough to see your hand through it.',
              hazards: [],
              tip: 'Dust the board with cornstarch, not with more paste.',
            },
            {
              position: 3,
              instruction: 'Cut the petals around the template.',
              hazards: ['blade'],
              precaution:
                'The knife is sharp. Cut away from your fingers and onto the board.',
            },
          ],
          produces: ['fondant-rose'],
        },
        {
          id: 'porcelain-figure-lesson',
          title: 'A cold porcelain figure',
          objective: 'A figure that keeps its shape and is never eaten.',
          craft: 'cold-porcelain',
          difficulty: 'intermediate',
          estimatedMinutes: 90,
          materials: [
            {
              material: 'cold-porcelain-paste',
              quantity: { amount: 150, unit: 'g' },
              substitutes: [],
            },
            {
              material: 'craft-glue',
              quantity: { amount: 10, unit: 'ml' },
              substitutes: [],
            },
          ],
          tools: ['ball-tool'],
          templates: [],
          steps: [
            {
              position: 1,
              instruction: 'Shape the body around a length of wire.',
              hazards: ['wire'],
              precaution:
                'Cut the wire before you shape it, and turn the cut ends inwards.',
            },
            {
              position: 2,
              instruction: 'Leave it to dry away from food and out of reach of children.',
              hazards: [],
            },
          ],
          produces: ['porcelain-figure'],
        },
      ],
    },
  ],
};

/** The fixture as the validator takes it. */
export const sampleBundle = { course, catalogue };
