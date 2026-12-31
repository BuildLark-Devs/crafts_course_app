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
  {
    id: 'fondant-initial',
    name: { en: 'Cut initial', es: 'Inicial recortada' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['birthday', 'graduation', 'baby-shower'],
    edible: true,
    image: {
      asset: 'fondant-initial-design',
      alt: {
        en: 'A single fondant letter cut from firmed paste, its strokes even and its corners square.',
        es: 'Una letra de fondant recortada en pasta ya firme, con los trazos parejos y las esquinas en ángulo.',
      },
    },
  },
  {
    id: 'fondant-number',
    name: { en: 'Cut number', es: 'Número recortado' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['birthday', 'graduation'],
    edible: true,
    image: {
      asset: 'fondant-number-design',
      alt: {
        en: 'A single fondant number cut from firmed paste, its strokes the same width throughout.',
        es: 'Un número de fondant recortado en pasta ya firme, con los trazos del mismo grosor en todo su recorrido.',
      },
    },
  },
  {
    id: 'fondant-name-plaque',
    name: { en: 'Name plaque', es: 'Cartel con nombre' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['birthday', 'graduation', 'christening', 'baby-shower'],
    edible: true,
    image: {
      asset: 'fondant-name-plaque-design',
      alt: {
        en: 'A rectangular fondant plaque with square corners and a shallow border pressed in just inside its edge.',
        es: 'Un cartel rectangular de fondant con las esquinas en ángulo y un filete suave marcado justo por dentro del borde.',
      },
    },
  },
  {
    id: 'fondant-mortarboard',
    name: { en: 'Mortarboard cap', es: 'Birrete' },
    craft: 'fondant',
    materials: ['fondant-paste', 'gel-colour'],
    occasions: ['graduation'],
    edible: true,
    image: {
      asset: 'fondant-mortarboard-design',
      alt: {
        en: 'A fondant mortarboard standing square, its flat top level and the dome hidden beneath it.',
        es: 'Un birrete de fondant aplomado, con la tapa plana nivelada y la media esfera escondida debajo.',
      },
    },
  },
  {
    id: 'fondant-diploma-scroll',
    name: { en: 'Diploma scroll', es: 'Diploma enrollado' },
    craft: 'fondant',
    materials: ['fondant-paste'],
    occasions: ['graduation'],
    edible: true,
    image: {
      asset: 'fondant-diploma-scroll-design',
      alt: {
        en: 'A fondant scroll rolled from both ends, the two rolls meeting in the middle.',
        es: 'Un diploma de fondant enrollado desde los dos extremos, con los dos rollos juntándose en el centro.',
      },
    },
  },
  {
    id: 'fondant-tassel',
    name: { en: 'Tassel', es: 'Borla' },
    craft: 'fondant',
    materials: ['fondant-paste', 'gel-colour'],
    occasions: ['graduation'],
    edible: true,
    image: {
      asset: 'fondant-tassel-design',
      alt: {
        en: 'A fondant tassel bound at the top, its threads hanging loose and even below the binding.',
        es: 'Una borla de fondant atada por arriba, con los hilos cayendo sueltos y parejos por debajo del atado.',
      },
    },
  },
  {
    id: 'fondant-flat-bow',
    name: { en: 'Flat bow', es: 'Lazo plano' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['birthday', 'baby-shower', 'graduation'],
    edible: true,
    image: {
      asset: 'fondant-flat-bow-design',
      alt: {
        en: 'A flat fondant bow with two loops and two short tails, a narrow band wrapped across its middle.',
        es: 'Un lazo plano de fondant con dos lazadas y dos cabos cortos, con una cinta estrecha cruzada por el centro.',
      },
    },
  },
  {
    id: 'fondant-looped-bow',
    name: { en: 'Looped bow', es: 'Lazo de lazadas' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['wedding', 'baby-shower'],
    edible: true,
    image: {
      asset: 'fondant-looped-bow-design',
      alt: {
        en: 'A fondant bow whose loops stand out in a ring around a filled centre, each loop holding its opening.',
        es: 'Un lazo de fondant con las lazadas abiertas en corona alrededor de un centro relleno, cada una manteniendo su hueco.',
      },
    },
  },
  {
    id: 'fondant-ribbon-band',
    name: { en: 'Ribbon band', es: 'Cinta de borde' },
    craft: 'fondant',
    materials: ['fondant-paste', 'cornstarch'],
    occasions: ['wedding', 'birthday', 'graduation'],
    edible: true,
    image: {
      asset: 'fondant-ribbon-band-design',
      alt: {
        en: 'A fondant ribbon band laid in a shallow curve, both of its cut edges still crisp and straight.',
        es: 'Una cinta de fondant colocada en curva suave, con los dos bordes cortados aún nítidos y rectos.',
      },
    },
  },
] as const satisfies readonly AuthoredDecoration[];
