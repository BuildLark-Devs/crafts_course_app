import type { AuthoredCourse } from './authoring';
import { basicShapes } from './course/basic-shapes';
import { coldPorcelainMaking } from './course/cold-porcelain-making';
import { colourBasics } from './course/colour-basics';
import { cuttingCleanly } from './course/cutting-cleanly';
import { fondantConditioning } from './course/fondant-conditioning';
import { simpleFigure } from './course/simple-figure';

/**
 * The course.
 *
 * The opening unit: six lessons, forty-eight steps, in two languages.
 *
 * The placeholder that spec 002 planted and specs 003 to 005 built on is gone, and it left in the
 * order research D9 set out — content first, then the asset, then the manifest. Both other orders
 * were tried and both fail loudly: taking the asset out of the manifest while a step still names it
 * fails the build with R-UNKNOWN-ASSET, and deleting the file without regenerating the manifest
 * fails imagery:check with "declared at assets/line-art/placeholder-step.svg, where there is no
 * file". Neither can pass unnoticed, which is what made the order safe to follow.
 *
 * `craft` is typed against the declared crafts rather than against `core`'s open identifier, so a
 * typo here is a compile error rather than a diagnostic (research D1).
 *
 * Every text field carries both languages, and the Spanish was authored first rather than translated
 * from the English (research D7). Omitting either half does not compile.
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
      id: 'the-two-pastes',
      title: { en: 'The two pastes', es: 'Las dos pastas' },
      summary: {
        en: 'Both pastes from scratch, colour, clean cutting, the five shapes, and a figure made of them.',
        es: 'Las dos pastas desde cero, el color, cortar limpio, las cinco formas y una figura hecha con ellas.',
      },
      difficulty: 'beginner',
      lessons: [
        fondantConditioning,
        coldPorcelainMaking,
        colourBasics,
        cuttingCleanly,
        basicShapes,
        simpleFigure,
      ],
    },
  ],
};
