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
  {
    id: 'porcelain-plain-tile',
    name: { en: 'Plain keepsake tile', es: 'Placa lisa de recuerdo' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening', 'baby-shower', 'graduation'],
    edible: false,
    image: {
      asset: 'porcelain-plain-tile-design',
      alt: {
        en: 'A plain cold-porcelain tile with square edges, both faces smooth and unmarked.',
        es: 'Una placa lisa de porcelanicrón con los cantos en ángulo y las dos caras lisas y sin marcas.',
      },
    },
  },
  {
    id: 'porcelain-initial-tile',
    name: { en: 'Initial tile', es: 'Placa con inicial' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening', 'baby-shower', 'graduation'],
    edible: false,
    image: {
      asset: 'porcelain-initial-tile-design',
      alt: {
        en: 'A cold-porcelain tile with a single initial pressed cleanly into its face, the impression even in depth.',
        es: 'Una placa de porcelanicrón con una inicial marcada limpiamente en la cara, con la huella de profundidad pareja.',
      },
    },
  },
  {
    id: 'porcelain-bordered-tile',
    name: { en: 'Bordered tile', es: 'Placa con borde' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening', 'wedding', 'graduation'],
    edible: false,
    image: {
      asset: 'porcelain-bordered-tile-design',
      alt: {
        en: 'A cold-porcelain tile with a shallow groove running parallel to all four of its edges.',
        es: 'Una placa de porcelanicrón con un surco suave que recorre paralelo sus cuatro cantos.',
      },
    },
  },
  {
    id: 'porcelain-baby-bootie',
    name: { en: 'Baby bootie', es: 'Patuco' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['baby-shower', 'christening'],
    edible: false,
    image: {
      asset: 'porcelain-baby-bootie-design',
      alt: {
        en: 'A cold-porcelain bootie standing on its flat sole, its opening round and its toe gently turned up.',
        es: 'Un patuco de porcelanicrón de pie sobre su suela plana, con la abertura redonda y la puntera algo levantada.',
      },
    },
  },
  {
    id: 'porcelain-baby-bonnet',
    name: { en: 'Baby bonnet', es: 'Gorrito de bebé' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['baby-shower', 'christening'],
    edible: false,
    image: {
      asset: 'porcelain-baby-bonnet-design',
      alt: {
        en: 'A cold-porcelain bonnet holding its dome, with a narrow band joined around its rim.',
        es: 'Un gorrito de porcelanicrón que mantiene su cúpula, con una cinta estrecha unida alrededor del borde.',
      },
    },
  },
  {
    id: 'porcelain-pacifier',
    name: { en: 'Pacifier', es: 'Chupete' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['baby-shower'],
    edible: false,
    image: {
      asset: 'porcelain-pacifier-design',
      alt: {
        en: 'A cold-porcelain pacifier: a small round shield with a short teat on one face and a ring on the other.',
        es: 'Un chupete de porcelanicrón: un escudo redondo pequeño con una tetina corta en una cara y una anilla en la otra.',
      },
    },
  },
  {
    id: 'porcelain-cross',
    name: { en: 'Small cross', es: 'Cruz pequeña' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening'],
    edible: false,
    image: {
      asset: 'porcelain-cross-design',
      alt: {
        en: 'A small cold-porcelain cross worked from a single piece, its arms meeting with a smooth joint.',
        es: 'Una cruz pequeña de porcelanicrón trabajada de una sola pieza, con los brazos uniéndose en un empalme liso.',
      },
    },
  },
  {
    id: 'porcelain-dove',
    name: { en: 'Dove', es: 'Paloma' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening', 'wedding'],
    edible: false,
    image: {
      asset: 'porcelain-dove-design',
      alt: {
        en: 'A cold-porcelain dove with one wing lifted clear of its side and its tail drawn to a point.',
        es: 'Una paloma de porcelanicrón con un ala separada del costado y la cola terminada en punta.',
      },
    },
  },
  {
    id: 'porcelain-open-book',
    name: { en: 'Open book', es: 'Libro abierto' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening', 'graduation'],
    edible: false,
    image: {
      asset: 'porcelain-open-book-design',
      alt: {
        en: 'A cold-porcelain open book, its two halves lifted from the score so the pages fan slightly apart.',
        es: 'Un libro abierto de porcelanicrón, con las dos mitades levantadas desde la marca para que las páginas se abran un poco.',
      },
    },
  },
  {
    id: 'porcelain-holly-sprig',
    name: { en: 'Holly sprig', es: 'Ramita de acebo' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste', 'gel-colour'],
    occasions: ['christmas'],
    edible: false,
    image: {
      asset: 'porcelain-holly-sprig-design',
      alt: {
        en: 'A cold-porcelain holly sprig: two veined leaves joined at the stem with three dark red berries bedded into the join.',
        es: 'Una ramita de acebo de porcelanicrón: dos hojas con nervaduras unidas por el tallo y tres bayas rojo oscuro asentadas en la unión.',
      },
    },
  },
  {
    id: 'porcelain-pine-sprig',
    name: { en: 'Pine sprig', es: 'Ramita de pino' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste', 'gel-colour'],
    occasions: ['christmas'],
    edible: false,
    image: {
      asset: 'porcelain-pine-sprig-design',
      alt: {
        en: 'A cold-porcelain pine sprig, its needles pressed outward along both sides of the stem and denser at the tip.',
        es: 'Una ramita de pino de porcelanicrón, con las agujas marcadas hacia fuera a los dos lados del tallo y más densas en la punta.',
      },
    },
  },
  {
    id: 'porcelain-pinecone',
    name: { en: 'Pinecone', es: 'Piña' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste', 'gel-colour'],
    occasions: ['christmas'],
    edible: false,
    image: {
      asset: 'porcelain-pinecone-design',
      alt: {
        en: 'A cold-porcelain pinecone, its scales lifted in overlapping rows from base to tip.',
        es: 'Una piña de porcelanicrón, con las escamas levantadas en hileras superpuestas de la base a la punta.',
      },
    },
  },
  {
    id: 'porcelain-snowman',
    name: { en: 'Snowman', es: 'Muñeco de nieve' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christmas'],
    edible: false,
    image: {
      asset: 'porcelain-snowman-design',
      alt: {
        en: 'A cold-porcelain snowman, three rounds stacked plumb with smooth joins between them.',
        es: 'Un muñeco de nieve de porcelanicrón, tres bolas apiladas a plomo con las uniones lisas.',
      },
    },
  },
  {
    id: 'porcelain-star',
    name: { en: 'Star', es: 'Estrella' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christmas', 'graduation'],
    edible: false,
    image: {
      asset: 'porcelain-star-design',
      alt: {
        en: 'A cold-porcelain star with five even points, each drawn to a clean tip.',
        es: 'Una estrella de porcelanicrón de cinco puntas parejas, cada una rematada en punta limpia.',
      },
    },
  },
  {
    id: 'porcelain-bell',
    name: { en: 'Bell', es: 'Campana' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christmas', 'wedding'],
    edible: false,
    image: {
      asset: 'porcelain-bell-design',
      alt: {
        en: 'A cold-porcelain bell, hollow and open at the bottom, its rim level and its crown smooth.',
        es: 'Una campana de porcelanicrón, hueca y abierta por abajo, con el borde nivelado y la cúpula lisa.',
      },
    },
  },
  {
    id: 'fondant-wired-blossom',
    name: { en: 'Wired blossom', es: 'Flor con alambre' },
    craft: 'fondant',
    materials: ['fondant-paste', 'floral-wire'],
    occasions: ['wedding', 'christening'],
    // FONDANT AND NOT EDIBLE, and the wire is the only reason. Edibility is declared on the
    // material and restated here; `floral-wire` is declared inedible, so `true` would be refused by
    // R-EDIBLE-FROM-INEDIBLE naming this decoration and that material. The paste being fondant is
    // exactly what makes a later author reach for `true`.
    edible: false,
    image: {
      asset: 'fondant-wired-blossom-design',
      alt: {
        en: 'A wired fondant blossom held upright by its stem, the wire entering at the base of the flower and visible below it.',
        es: 'Una flor de fondant con alambre sujeta de pie por su tallo, con el alambre entrando por la base de la flor y visible por debajo.',
      },
    },
  },
  {
    id: 'fondant-wired-leaf',
    name: { en: 'Wired leaf', es: 'Hoja con alambre' },
    craft: 'fondant',
    materials: ['fondant-paste', 'floral-wire', 'gel-colour'],
    occasions: ['wedding', 'christmas'],
    edible: false,
    image: {
      asset: 'fondant-wired-leaf-design',
      alt: {
        en: 'A wired fondant leaf, veined on its face with the wire emerging as a stem at its base.',
        es: 'Una hoja de fondant con alambre, con nervaduras marcadas en la cara y el alambre saliendo como tallo por la base.',
      },
    },
  },
  {
    id: 'fondant-bound-spray',
    name: { en: 'Bound spray', es: 'Ramo atado' },
    craft: 'fondant',
    materials: ['fondant-paste', 'floral-wire', 'gel-colour'],
    occasions: ['wedding'],
    edible: false,
    image: {
      asset: 'fondant-bound-spray-design',
      alt: {
        en: 'A bound fondant spray: three wired pieces with their stems wrapped together into a single stem.',
        es: 'Un ramo de fondant atado: tres piezas con alambre con los tallos envueltos juntos en un solo tallo.',
      },
    },
  },
  {
    id: 'porcelain-hanging-ornament',
    name: { en: 'Hanging ornament', es: 'Adorno colgante' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christmas', 'christening'],
    edible: false,
    image: {
      asset: 'porcelain-hanging-ornament-design',
      alt: {
        en: 'A cold-porcelain hanging ornament with a pressed relief on its face and a clean hole at its top.',
        es: 'Un adorno colgante de porcelanicrón con un relieve marcado en la cara y un agujero limpio en la parte de arriba.',
      },
    },
  },
  {
    id: 'porcelain-pressed-relief',
    name: { en: 'Pressed relief panel', es: 'Panel en relieve' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste'],
    occasions: ['christening', 'wedding'],
    edible: false,
    image: {
      asset: 'porcelain-pressed-relief-design',
      alt: {
        en: 'A cold-porcelain relief panel, its raised areas crisp against an even ground.',
        es: 'Un panel en relieve de porcelanicrón, con las zonas altas nítidas sobre un fondo parejo.',
      },
    },
  },
  {
    id: 'porcelain-painted-keepsake',
    name: { en: 'Painted keepsake', es: 'Recuerdo pintado' },
    craft: 'cold-porcelain',
    materials: ['cold-porcelain-paste', 'acrylic-paint'],
    occasions: ['christening', 'baby-shower'],
    edible: false,
    image: {
      asset: 'porcelain-painted-keepsake-design',
      alt: {
        en: 'A painted cold-porcelain keepsake, colour sitting in the low parts of the relief with the raised parts left pale.',
        es: 'Un recuerdo de porcelanicrón pintado, con el color asentado en las partes bajas del relieve y las altas en tono claro.',
      },
    },
  },
] as const satisfies readonly AuthoredDecoration[];
