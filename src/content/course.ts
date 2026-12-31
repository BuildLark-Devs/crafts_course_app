import type { AuthoredCourse } from './authoring';
import { basicShapes } from './course/basic-shapes';
import { bowsAndBands } from './course/bows-and-bands';
import { coldPorcelainMaking } from './course/cold-porcelain-making';
import { colourBasics } from './course/colour-basics';
import { cutLettersAndNumbers } from './course/cut-letters-and-numbers';
import { cuttingCleanly } from './course/cutting-cleanly';
import { fivePetalBlossoms } from './course/five-petal-blossoms';
import { fondantConditioning } from './course/fondant-conditioning';
import { graduationSet } from './course/graduation-set';
import { leavesAndTendrils } from './course/leaves-and-tendrils';
import { porcelainBabyBooties } from './course/porcelain-baby-booties';
import { porcelainChristeningPieces } from './course/porcelain-christening-pieces';
import { porcelainChristmasFigures } from './course/porcelain-christmas-figures';
import { porcelainChristmasGreens } from './course/porcelain-christmas-greens';
import { porcelainNameTiles } from './course/porcelain-name-tiles';
import { porcelainReliefKeepsake } from './course/porcelain-relief-keepsake';
import { rolledRose } from './course/rolled-rose';
import { simpleFigure } from './course/simple-figure';
import { wiredFlowerSpray } from './course/wired-flower-spray';

/**
 * The course.
 *
 * The opening unit: six lessons, forty-eight steps, in two languages. Spec 013 adds units beside
 * it rather than lessons inside it, because "The two pastes" describes conditioning fondant and
 * cooking cold porcelain and cannot honestly hold a lesson on holly or graduation caps. A unit's
 * difficulty is its EASIEST lesson, which is the same answer `designEntries` gives for a design.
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
    {
      id: 'flowers-and-leaves',
      title: { en: 'Flowers and leaves', es: 'Flores y hojas' },
      summary: {
        en: 'A rose and the bud it passes through, blossoms at two sizes, and leaves with veins that hold.',
        es: 'Una rosa y el capullo por el que pasa, flores de dos tamaños y hojas con nervaduras que aguantan.',
      },
      difficulty: 'beginner',
      lessons: [rolledRose, fivePetalBlossoms, leavesAndTendrils],
    },
    {
      id: 'letters-bows-and-signs',
      title: {
        en: 'Letters, bows and small signs',
        es: 'Letras, lazos y carteles',
      },
      summary: {
        en: 'Letters and numbers cut from firmed paste, a graduation set, and bows whose loops stay open.',
        es: 'Letras y números recortados en pasta firme, un juego de graduación y lazos con las lazadas abiertas.',
      },
      difficulty: 'beginner',
      lessons: [cutLettersAndNumbers, graduationSet, bowsAndBands],
    },
    {
      id: 'keepsakes-in-cold-porcelain',
      title: {
        en: 'Keepsakes in cold porcelain',
        es: 'Recuerdos en porcelanicrón',
      },
      summary: {
        en: 'Tiles with square edges, booties that stand, and christening pieces with no joint to crack. Nothing here is edible.',
        es: 'Placas con los cantos en ángulo, patucos que se tienen de pie y piezas de bautizo sin empalmes que se agrieten. Aquí nada se come.',
      },
      difficulty: 'beginner',
      lessons: [porcelainNameTiles, porcelainBabyBooties, porcelainChristeningPieces],
    },
    {
      id: 'pieces-for-christmas',
      title: { en: 'Pieces for Christmas', es: 'Piezas para Navidad' },
      summary: {
        en: 'Holly whose berries sit down into it, a pine sprig, a pinecone, and three figures that stand plumb.',
        es: 'Acebo con las bayas asentadas, una ramita de pino, una piña y tres figuras aplomadas.',
      },
      difficulty: 'beginner',
      lessons: [porcelainChristmasGreens, porcelainChristmasFigures],
    },
    {
      id: 'wire-and-relief',
      title: { en: 'Wire and relief', es: 'Alambre y relieve' },
      summary: {
        en: 'Flowers on wire stems bound into one spray, and relief that takes paint without lifting. Nothing here is edible.',
        es: 'Flores sobre tallos de alambre atadas en un solo ramo, y relieve que admite pintura sin levantarse. Aquí nada se come.',
      },
      // A unit's difficulty is its EASIEST lesson, and both of these are advanced. This is the
      // first advanced anything in the course: on main no lesson was advanced at all, so a
      // learner who filtered the library by advanced was shown the empty result.
      difficulty: 'advanced',
      lessons: [wiredFlowerSpray, porcelainReliefKeepsake],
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
    image: {
      asset: 'celebration-set',
      alt: {
        en: 'The three finished pieces resting together: a veined cut flower, the five basic shapes in a row, and a standing figure, all in one soft colour on a plain surface.',
        es: 'Las tres piezas terminadas juntas: una flor recortada con nervaduras, las cinco formas básicas en fila y una figura de pie, todas en un mismo color suave sobre una superficie lisa.',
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
    /*
     * The four stages, chosen by the maintainer on 2026-12-31 before any prompt was written
     * (FR-002b): A, G, J and F out of the eleven candidates in stages.md, which names the step each
     * one comes from. A picture of the wrong stage passes every automated check there is — the
     * build sees a file, an origin and two alt texts — so the frame is the maintainer's eye, and
     * that is a row in the plan's honest table rather than a test that pretends otherwise.
     *
     * They are in the order a learner meets them, not the order the lessons sit in.
     */
    examples: [
      {
        id: 'coloured-paste',
        stage: {
          en: 'The paste coloured and ready, before any shape is made.',
          es: 'La pasta ya coloreada y lista, antes de hacer ninguna forma.',
        },
        image: {
          asset: 'coloured-paste',
          alt: {
            en: 'A ball of coloured fondant cut in half, both halves cut-face up, the colour even right through with no streak left in it.',
            es: 'Una bola de fondant coloreado cortada por la mitad, las dos mitades con la cara del corte hacia arriba, el color parejo de lado a lado y sin una sola veta.',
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
          asset: 'cut-flower',
          alt: {
            en: 'A single flat fondant flower resting alone, its petal edges unbroken and fine veins pressed from the centre outward across each petal.',
            es: 'Una flor plana de fondant reposando sola, con los bordes de los pétalos sin romper y nervaduras finas marcadas desde el centro hacia afuera en cada pétalo.',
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
          asset: 'shape-set',
          alt: {
            en: 'Five fondant shapes side by side in a row: a round ball, a teardrop drawn to a point, an even log, a flat disc and a cone standing on its base.',
            es: 'Cinco formas de fondant una al lado de otra: una bola redonda, una lágrima terminada en punta, un cilindro parejo, un disco plano y un cono de pie sobre su base.',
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
          asset: 'figure-assembled',
          alt: {
            en: 'A small fondant figure standing square: a cone body, a round head, two tapered arms at the shoulders and two short legs. The face is still blank, with no eyes opened in it.',
            es: 'Una figurita de fondant de pie y aplomada: cuerpo de cono, cabeza redonda, dos brazos afinados en los hombros y dos piernas cortas. La cara sigue en blanco, sin ojos abiertos todavía.',
          },
        },
      },
    ],
  },
};
