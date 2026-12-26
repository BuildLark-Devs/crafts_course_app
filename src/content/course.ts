import type { AuthoredCourse } from './authoring';

/**
 * The course.
 *
 * A seed, not the curriculum: spec 006 brings the first real unit. It exists now so that the
 * validator has something to validate and the build has something to refuse.
 *
 * `craft` is typed against the declared crafts rather than against `core`'s open identifier, so a
 * typo here is a compile error rather than a diagnostic (research D1).
 */
export const course: AuthoredCourse = {
  id: 'crafts-course',
  title: 'Fondant and cold porcelain',
  description: 'Placeholder description. The first real unit arrives with spec 006.',
  units: [
    {
      id: 'getting-started',
      title: 'Getting started',
      summary: 'Placeholder summary. The first real unit arrives with spec 006.',
      difficulty: 'beginner',
      lessons: [
        {
          id: 'fondant-disc-lesson',
          title: 'A fondant disc',
          objective: 'A smooth, even disc to sit on top of a cake.',
          craft: 'fondant',
          difficulty: 'beginner',
          estimatedMinutes: 20,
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
              instruction: 'Knead the paste until it stops cracking at the edges.',
              hazards: [],
              durationMinutes: 5,
            },
            {
              position: 2,
              instruction: 'Roll it out to an even thickness, dusting with cornstarch.',
              hazards: [],
              tip: 'Turn the paste a quarter turn between rolls so it stays round.',
            },
            {
              position: 3,
              instruction: 'Trim the disc to size.',
              hazards: ['blade'],
              precaution:
                'The knife is sharp. Cut away from your fingers and onto the board.',
            },
          ],
          produces: ['fondant-disc'],
        },
      ],
    },
  ],
};
