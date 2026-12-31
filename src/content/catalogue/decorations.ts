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
  {
    id: 'fondant-rolled-rose',
    name: { en: 'Rolled rose', es: 'Rosa enrollada' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['wedding', 'birthday'],
    edible: true,
    image: {
      asset: 'fondant-rolled-rose-design',
      alt: {
        en: 'A fondant rose standing on its trimmed base, its centre closed tight and its outer petals easing open.',
        es: 'Una rosa de fondant de pie sobre su base recortada, con el centro bien cerrado y los pétalos exteriores abriéndose poco a poco.',
      },
    },
  },
  {
    id: 'fondant-rosebud',
    name: { en: 'Rosebud', es: 'Capullo de rosa' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['wedding', 'baby-shower'],
    edible: true,
    image: {
      asset: 'fondant-rosebud-design',
      alt: {
        en: 'A closed fondant rosebud, tight to its centre, with only the top edge of the outer turn parted.',
        es: 'Un capullo de rosa de fondant cerrado, apretado contra el centro, con solo el borde superior de la última vuelta entreabierto.',
      },
    },
  },
  {
    id: 'fondant-rose-leaf',
    name: { en: 'Rose leaf', es: 'Hoja de rosa' },
    craft: 'fondant',
    materials: ['fondant-paste', 'gel-colour'],
    occasions: ['wedding', 'christmas'],
    edible: true,
    image: {
      asset: 'fondant-rose-leaf-design',
      alt: {
        en: 'A single fondant rose leaf, veined from the centre outward, its tip curled upward.',
        es: 'Una hoja de rosa de fondant, con nervaduras marcadas desde el centro hacia fuera y la punta curvada hacia arriba.',
      },
    },
  },
  {
    id: 'fondant-five-petal-blossom',
    name: { en: 'Five-petal blossom', es: 'Flor de cinco pétalos' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['wedding', 'christening', 'baby-shower'],
    edible: true,
    image: {
      asset: 'fondant-five-petal-blossom-design',
      alt: {
        en: 'An open fondant blossom with five petals, the petals cupped upward and a shallow dip pressed into its centre.',
        es: 'Una flor de fondant abierta de cinco pétalos, con los pétalos ahuecados hacia arriba y un hundido suave en el centro.',
      },
    },
  },
  {
    id: 'fondant-filler-blossom',
    name: { en: 'Filler blossom', es: 'Flor pequeña de relleno' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['wedding', 'christening'],
    edible: true,
    image: {
      asset: 'fondant-filler-blossom-design',
      alt: {
        en: 'A very small fondant blossom lying almost flat, its petal rims thinned to a fine edge.',
        es: 'Una flor de fondant muy pequeña, casi plana, con los bordes de los pétalos afinados hasta quedar finos.',
      },
    },
  },
  {
    id: 'fondant-blossom-cluster',
    name: { en: 'Blossom cluster', es: 'Ramillete de flores' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['wedding', 'christening'],
    edible: true,
    image: {
      asset: 'fondant-blossom-cluster-design',
      alt: {
        en: 'A close cluster of fondant blossoms of two sizes, the small ones filling the gaps between the large ones, all facing upward.',
        es: 'Un ramillete apretado de flores de fondant de dos tamaños, con las pequeñas rellenando los huecos entre las grandes y todas mirando hacia arriba.',
      },
    },
  },
  {
    id: 'fondant-pointed-leaf',
    name: { en: 'Pointed leaf', es: 'Hoja apuntada' },
    craft: 'fondant',
    materials: ['fondant-paste', 'gel-colour'],
    occasions: ['wedding', 'christmas'],
    edible: true,
    image: {
      asset: 'fondant-pointed-leaf-design',
      alt: {
        en: 'A pointed fondant leaf with a central vein and side veins pressed into it, its two edges meeting cleanly at the tip.',
        es: 'Una hoja de fondant apuntada con un nervio central y nervios laterales marcados, y los dos bordes uniéndose limpiamente en la punta.',
      },
    },
  },
  {
    id: 'fondant-veined-leaf',
    name: { en: 'Veined round leaf', es: 'Hoja redonda con nervaduras' },
    craft: 'fondant',
    materials: ['fondant-paste', 'gel-colour'],
    occasions: ['wedding', 'christmas'],
    edible: true,
    image: {
      asset: 'fondant-veined-leaf-design',
      alt: {
        en: 'A round fondant leaf, wider than it is long, its veins fanning from the base and its edge gently waved.',
        es: 'Una hoja de fondant redonda, más ancha que larga, con las nervaduras abriéndose desde la base y el borde suavemente ondulado.',
      },
    },
  },
  {
    id: 'fondant-tendril',
    name: { en: 'Curled tendril', es: 'Zarcillo rizado' },
    craft: 'fondant',
    materials: ['fondant-paste', 'gel-colour'],
    occasions: ['wedding', 'birthday'],
    edible: true,
    image: {
      asset: 'fondant-tendril-design',
      alt: {
        en: 'A thin fondant tendril wound into an open spiral, holding its curl without sagging.',
        es: 'Un zarcillo fino de fondant enrollado en espiral abierta, que mantiene el rizo sin caerse.',
      },
    },
  },
] as const satisfies readonly AuthoredDecoration[];
