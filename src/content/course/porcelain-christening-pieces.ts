import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 15. A cross, a dove and an open book.
 *
 * The comparison here is about a JOIN rather than about timing or pressure: a cross butted together
 * from two strips cracks at the joint as the paste shrinks, and a finished cross says nothing about
 * how it was made until it does.
 */
export const porcelainChristeningPieces: AuthoredLesson = {
  id: 'porcelain-christening-pieces',
  title: { en: 'Christening pieces', es: 'Piezas de bautizo' },
  objective: {
    en: 'A cross with no joint to crack, a dove with one wing lifted, and a book whose pages part.',
    es: 'Una cruz sin empalme que se agriete, una paloma con un ala separada y un libro con las páginas abiertas.',
  },
  craft: 'cold-porcelain',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  cover: {
    asset: 'porcelain-christening-pieces-cover',
    alt: {
      en: 'A small cross, a dove and an open book resting together in off-white cold porcelain.',
      es: 'Una cruz pequeña, una paloma y un libro abierto juntos, en porcelanicrón color hueso.',
    },
  },
  materials: [
    {
      material: 'cold-porcelain-paste',
      quantity: { amount: 140, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 5, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'palette-knife', 'veining-tool', 'small-brush'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll an even slab and leave its surface unmarked. Every piece in this lesson comes out of this one sheet.',
        es: 'Estira una plancha pareja y deja la superficie sin marcas. Todas las piezas de esta lección salen de esta misma lámina.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-1',
        alt: {
          en: 'A slab of cold porcelain rolled even and resting flat, its surface unmarked.',
          es: 'Una plancha de porcelanicrón estirada pareja y en reposo, con la superficie sin marcas.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Cut one long strip with square ends. The cross comes out of this single strip and is never two pieces joined.',
        es: 'Corta una tira larga con los extremos en ángulo. La cruz sale de esta única tira y nunca de dos piezas unidas.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-2',
        alt: {
          en: 'A single strip cut from the cold-porcelain slab, long and straight with square ends.',
          es: 'Una tira única recortada de la plancha de porcelanicrón, larga y recta y con los extremos en ángulo.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Work a shallow notch into each face where the arms will cross, so the arms come out of the strip rather than onto it.',
        es: 'Abre una muesca suave en cada cara donde se crucen los brazos, para que los brazos salgan de la tira y no se le peguen encima.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-3',
        alt: {
          en: 'A cold-porcelain strip with a shallow notch worked into each face where the arms will cross.',
          es: 'Una tira de porcelanicrón con una muesca suave abierta en cada cara donde se cruzarán los brazos.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Draw the arms out from the notches with your fingers and smooth the crossing. The cross is one piece throughout.',
        es: 'Estira los brazos desde las muescas con los dedos y alisa el cruce. La cruz es una sola pieza de principio a fin.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-4',
        alt: {
          en: 'A finished cold-porcelain cross, its arms meeting in a single piece rather than butted together, the joint smooth.',
          es: 'Una cruz de porcelanicrón terminada, con los brazos uniéndose en una sola pieza y no empalmados a tope, con el cruce liso.',
        },
      },
      tip: {
        en: 'Two strips butted together look identical until the paste shrinks, and then they part along the joint.',
        es: 'Dos tiras unidas a tope se ven iguales hasta que la pasta encoge, y entonces se separan por el empalme.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'For the dove, draw a ball of paste out into a teardrop and lay it on its side.',
        es: 'Para la paloma, estira una bola de pasta en forma de lágrima y apóyala de costado.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-5',
        alt: {
          en: 'A teardrop of cold porcelain drawn to a point at one end, lying on its side.',
          es: 'Una lágrima de porcelanicrón terminada en punta por un extremo, apoyada de costado.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Lift one wing clear of the body and draw the tail to a point. Mark the feathers with the veining tool while it is soft.',
        es: 'Separa un ala del cuerpo y afila la cola hasta la punta. Marca las plumas con el marcador mientras siga blanda.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-6',
        alt: {
          en: 'A finished cold-porcelain dove, body smooth, one wing lifted clear of its side and the tail drawn to a point.',
          es: 'Una paloma de porcelanicrón terminada, con el cuerpo liso, un ala separada del costado y la cola afilada en punta.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'For the book, cut a thin rectangle and score it down the middle without cutting through.',
        es: 'Para el libro, corta un rectángulo fino y márcalo por el centro sin llegar a atravesarlo.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-7',
        alt: {
          en: 'A thin cold-porcelain rectangle scored down its middle, both halves still flat.',
          es: 'Un rectángulo fino de porcelanicrón marcado por el centro, con las dos mitades todavía planas.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Lift both halves from the score so the pages fan apart, and prop them until they hold.',
        es: 'Levanta las dos mitades desde la marca para que las páginas se abran, y apóyalas hasta que aguanten.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christening-pieces-8',
        alt: {
          en: 'A finished cold-porcelain open book, its two halves lifted from the score so the pages fan slightly apart.',
          es: 'Un libro abierto de porcelanicrón terminado, con las dos mitades levantadas desde la marca y las páginas algo separadas.',
        },
      },
      tip: {
        en: 'Score too deep and the book becomes two pages; score too shallow and it will not open at all.',
        es: 'Si marcas demasiado hondo el libro se convierte en dos páginas; si marcas demasiado poco no abre nada.',
      },
    },
  ],
  produces: ['porcelain-cross', 'porcelain-dove', 'porcelain-open-book'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'how-deep-the-score',
        step: 7,
        prompt: {
          en: 'How deep is the score down the middle of the book?',
          es: '¿Cómo de honda es la marca del centro del libro?',
        },
        answer: 'part-way',
        options: [
          {
            id: 'part-way',
            label: {
              en: 'Part of the way through, never all of it.',
              es: 'Parte del grosor, nunca todo.',
            },
            reason: {
              en: 'The uncut part is the spine, and the spine is the only thing holding the two halves together.',
              es: 'La parte sin cortar es el lomo, y el lomo es lo único que mantiene unidas las dos mitades.',
            },
          },
          {
            id: 'all-the-way',
            label: {
              en: 'All the way through.',
              es: 'Todo el grosor.',
            },
            reason: {
              en: 'Cut through and there is no book, only two pages that have to be joined back together.',
              es: 'Si lo atraviesas no hay libro, solo dos páginas que luego hay que volver a unir.',
            },
          },
          {
            id: 'just-marked',
            label: {
              en: 'Only marked on the surface.',
              es: 'Solo marcada en la superficie.',
            },
            reason: {
              en: 'A surface mark gives the halves nowhere to hinge, so lifting them cracks the face instead of opening it.',
              es: 'Una marca superficial no deja por dónde abrir, así que al levantar las mitades se agrieta la cara en vez de abrirse.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'when-to-mark-feathers',
        step: 6,
        prompt: {
          en: 'When are the dove’s feathers marked?',
          es: '¿Cuándo se marcan las plumas de la paloma?',
        },
        answer: 'while-soft',
        options: [
          {
            id: 'while-soft',
            label: {
              en: 'While the paste is still soft.',
              es: 'Mientras la pasta sigue blanda.',
            },
            reason: {
              en: 'Soft paste moves aside and closes behind the tool; firmed paste splits along the line instead.',
              es: 'La pasta blanda se aparta y se cierra tras la herramienta; la pasta ya firme se parte por la línea.',
            },
          },
          {
            id: 'once-firm',
            label: {
              en: 'Once it has firmed.',
              es: 'Cuando ya se ha firmado.',
            },
            reason: {
              en: 'That is when a leaf vein cracks, and a feather is the same cut in the same paste.',
              es: 'Es justo cuando se agrieta el nervio de una hoja, y una pluma es el mismo corte en la misma pasta.',
            },
          },
          {
            id: 'after-drying',
            label: {
              en: 'After it is dry, with a finer tool.',
              es: 'Después de secarse, con una herramienta más fina.',
            },
            reason: {
              en: 'Dry cold porcelain is carved, not marked, and carving a wing this thin breaks it off.',
              es: 'El porcelanicrón seco se talla, no se marca, y tallar un ala tan fina la parte.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-cross',
        step: 4,
        prompt: {
          en: 'Which cross was worked from a single strip?',
          es: '¿Qué cruz se trabajó a partir de una sola tira?',
        },
        answer: 'whole',
        options: [
          {
            id: 'cracked',
            label: {
              en: 'The one split open across an arm.',
              es: 'La que está partida a lo ancho de un brazo.',
            },
            reason: {
              en: 'Two strips butted end to end are two pieces that shrink separately, and they part along the joint as they dry.',
              es: 'Dos tiras unidas a tope son dos piezas que encogen por separado, y se separan por el empalme al secar.',
            },
            image: {
              asset: 'checkpoint-cross-cracked',
              alt: {
                en: 'A cold-porcelain cross made from two strips butted end to end, the joint split open and cracked across the arm.',
                es: 'Una cruz de porcelanicrón hecha con dos tiras unidas a tope, con el empalme abierto y agrietado a lo ancho del brazo.',
              },
            },
          },
          {
            id: 'whole',
            label: {
              en: 'The one with no joint in it.',
              es: 'La que no tiene ningún empalme.',
            },
            reason: {
              en: 'One piece shrinks as one piece, which is why the arms are drawn out of the strip rather than added onto it.',
              es: 'Una sola pieza encoge como una sola pieza, y por eso los brazos se estiran desde la tira en vez de pegarse encima.',
            },
            image: {
              asset: 'checkpoint-cross-whole',
              alt: {
                en: 'A cold-porcelain cross worked from one piece, the arms meeting with no joint and no crack.',
                es: 'Una cruz de porcelanicrón trabajada de una sola pieza, con los brazos uniéndose sin empalme y sin grietas.',
              },
            },
          },
        ],
      },
    ],
  },
};
