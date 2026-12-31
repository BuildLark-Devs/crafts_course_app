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
    en: 'Make decorations by hand in fondant and cold porcelain: both pastes from scratch, colour, clean cutting, the five shapes every figure is built from, and a figure of your own to finish with.',
    es: 'Haz decoraciones a mano en fondant y porcelanicrón: las dos pastas desde cero, el color, cortar limpio, las cinco formas con las que se construye toda figura y, para terminar, una figura tuya.',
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
  finalProject: {
    id: 'celebration-set',
    title: {
      en: 'A decorated set for one celebration',
      es: 'Un juego de decoraciones para una celebración',
    },
    brief: {
      en: 'Make a set of three pieces for one celebration of your choosing: a cut flower, the five basic shapes in a colour you mixed yourself, and a standing figure. Work at your own pace over as many sittings as you like. Nothing here is timed and nothing is marked.',
      es: 'Haz un juego de tres piezas para la celebración que elijas: una flor recortada, las cinco formas básicas en un color que hayas mezclado tú y una figura de pie. Trabaja a tu ritmo y en tantas sesiones como quieras. Aquí nada se cronometra y nada se califica.',
    },
    // PLACEHOLDER. Replaced in phase 6 by the generated picture of the finished set. Declared with
    // an existing asset so the content compiles before anything is generated or spent.
    image: {
      asset: 'simple-figure-8',
      alt: {
        en: 'Placeholder: the finished figure from the last lesson, standing on its base.',
        es: 'Provisional: la figura terminada de la última lección, de pie sobre su base.',
      },
    },
    produces: ['fondant-cut-flower', 'fondant-shape-set', 'fondant-figure'],
    edible: true,
    checklist: [
      {
        lesson: 'fondant-conditioning',
        contribution: {
          en: 'The paste every piece in the set is made from, worked until it stops tearing.',
          es: 'La pasta con la que está hecha cada pieza del juego, trabajada hasta que deja de romperse.',
        },
      },
      {
        lesson: 'cold-porcelain-making',
        contribution: {
          en: 'The other paste, in case you would rather the set were kept than eaten.',
          es: 'La otra pasta, por si prefieres que el juego se guarde en vez de comerse.',
        },
      },
      {
        lesson: 'colour-basics',
        contribution: {
          en: 'The colour of the shapes, mixed evenly enough that it does not go blotchy.',
          es: 'El color de las formas, mezclado lo bastante parejo como para que no quede a manchas.',
        },
      },
      {
        lesson: 'cutting-cleanly',
        contribution: {
          en: 'The flower, and edges that look cut rather than torn.',
          es: 'La flor, y unos bordes que parezcan cortados y no desgarrados.',
        },
      },
      {
        lesson: 'basic-shapes',
        contribution: {
          en: 'The five shapes themselves, which every piece in the set is built from.',
          es: 'Las cinco formas en sí, con las que está construida cada pieza del juego.',
        },
      },
      {
        lesson: 'simple-figure',
        contribution: {
          en: 'The figure, and how the shapes are joined so it stands up.',
          es: 'La figura, y cómo se unen las formas para que se tenga en pie.',
        },
      },
    ],
    // PLACEHOLDER pictures, all five replaced in phase 6. The stage each one shows is chosen by the
    // maintainer in phase 5 before any prompt is written (FR-002b): a picture of the wrong stage
    // passes every automated check there is, which is what spec 010 learned about its comparisons.
    examples: [
      {
        id: 'coloured-paste',
        stage: {
          en: 'The paste coloured and ready, before any shape is made.',
          es: 'La pasta ya coloreada y lista, antes de hacer ninguna forma.',
        },
        image: {
          asset: 'colour-basics-cover',
          alt: {
            en: 'Placeholder: evenly coloured fondant.',
            es: 'Provisional: fondant coloreado de manera pareja.',
          },
        },
      },
      {
        id: 'cut-flower',
        stage: {
          en: 'The flower cut and lifted, with its edges still clean.',
          es: 'La flor recortada y levantada, con los bordes aún limpios.',
        },
        image: {
          asset: 'cutting-cleanly-cover',
          alt: {
            en: 'Placeholder: a cut fondant flower.',
            es: 'Provisional: una flor recortada en fondant.',
          },
        },
      },
      {
        id: 'shape-set',
        stage: {
          en: 'The five shapes rolled and set out together.',
          es: 'Las cinco formas hechas y dispuestas juntas.',
        },
        image: {
          asset: 'basic-shapes-cover',
          alt: {
            en: 'Placeholder: five fondant shapes in a row.',
            es: 'Provisional: cinco formas de fondant en fila.',
          },
        },
      },
      {
        id: 'figure-assembled',
        stage: {
          en: 'The figure assembled and standing, before the set is arranged.',
          es: 'La figura montada y de pie, antes de componer el juego.',
        },
        image: {
          asset: 'simple-figure-cover',
          alt: {
            en: 'Placeholder: a simple standing fondant figure.',
            es: 'Provisional: una figura sencilla de fondant, de pie.',
          },
        },
      },
    ],
  },
};
