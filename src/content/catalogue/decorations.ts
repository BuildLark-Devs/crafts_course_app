import type { AuthoredDecoration } from '../authoring';

/**
 * What a learner ends up with.
 *
 * Ten, where spec 004's placeholder had one, and the shape of the list is the teaching. The four
 * lessons that work with either paste produce a **pair**: the same object in fondant, which is
 * edible, and in cold porcelain, which is not. They appear side by side on one page with opposite
 * `edible` values, which states the distinction this unit exists to teach better than any sentence
 * could — and states it as data the build checks rather than prose an author might forget.
 *
 * Every reference is checked against what this content declares.
 */
export const DECORATIONS = [
  {
    id: 'fondant-disc',
    name: { en: 'Fondant disc', es: 'Disco de fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
    image: {
      asset: 'fondant-disc-design',
      alt: {
        en: 'A smooth, evenly thick disc of white fondant, its edge rounded and unbroken.',
        es: 'Un disco liso de fondant blanco, de grosor parejo, con el canto redondeado y entero.',
      },
    },
  },
  {
    id: 'porcelain-disc',
    name: { en: 'Cold porcelain disc', es: 'Disco de porcelanicrón' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['birthday'],
    edible: false,
    image: {
      asset: 'porcelain-disc-design',
      alt: {
        en: 'A disc of white cold porcelain, denser and cooler in tone than sugar paste, with a faintly satin surface. Not edible.',
        es: 'Un disco de porcelanicrón blanco, más denso y de tono más frío que la pasta de azúcar, con la superficie algo satinada. No comestible.',
      },
    },
  },
  {
    id: 'fondant-colour-strip',
    name: { en: 'Fondant colour strip', es: 'Tira de color en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
    image: {
      asset: 'fondant-colour-strip-design',
      alt: {
        en: 'A strip of fondant graded along its length from pale to deep in one colour, the change even and free of streaks.',
        es: 'Una tira de fondant degradada a lo largo de claro a intenso en un solo color, con el cambio parejo y sin vetas.',
      },
    },
  },

  {
    id: 'fondant-cut-flower',
    name: { en: 'Cut fondant flower', es: 'Flor recortada en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['wedding'],
    edible: true,
    image: {
      asset: 'fondant-cut-flower-design',
      alt: {
        en: 'A five-petal fondant flower cut cleanly, each petal edge sharp and the centre slightly cupped.',
        es: 'Una flor de cinco pétalos recortada en fondant, con los bordes limpios y el centro algo ahuecado.',
      },
    },
  },

  {
    id: 'fondant-shape-set',
    name: { en: 'Set of basic fondant shapes', es: 'Juego de formas básicas en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
    image: {
      asset: 'fondant-shape-set-design',
      alt: {
        en: 'The five basic fondant shapes in a row: a ball, a teardrop, a log, a disc and a cone.',
        es: 'Las cinco formas básicas en fondant, en fila: bola, lágrima, churro, disco y cono.',
      },
    },
  },

  {
    id: 'fondant-figure',
    name: { en: 'Simple fondant figure', es: 'Figura sencilla en fondant' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['birthday'],
    edible: true,
    image: {
      asset: 'fondant-figure-design',
      alt: {
        en: 'A small standing fondant figure, simple and rounded, with no painted detail or facial features.',
        es: 'Una figurita de fondant de pie, sencilla y redondeada, sin detalle pintado ni rasgos de cara.',
      },
    },
  },
] as const satisfies readonly AuthoredDecoration[];
