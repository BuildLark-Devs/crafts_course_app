import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 13. Keepsake tiles in cold porcelain.
 *
 * The first lesson of the course whose pieces are KEPT rather than eaten, and every decoration it
 * produces declares `edible: false` because `cold-porcelain-paste` does. Edibility is declared on the
 * material and restated by the decoration; nothing here infers it.
 */
export const porcelainNameTiles: AuthoredLesson = {
  id: 'porcelain-name-tiles',
  title: { en: 'Keepsake tiles', es: 'Placas de recuerdo' },
  objective: {
    en: 'Tiles whose cut edges stay square, one plain, one with an initial and one with a border.',
    es: 'Placas con los cantos cortados en ángulo: una lisa, otra con una inicial y otra con un borde.',
  },
  craft: 'cold-porcelain',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  cover: {
    asset: 'porcelain-name-tiles-cover',
    alt: {
      en: 'A plain tile, a tile with a pressed initial and a bordered tile resting together, all in off-white cold porcelain.',
      es: 'Una placa lisa, una placa con una inicial marcada y una placa con borde, juntas, todas en porcelanicrón color hueso.',
    },
  },
  materials: [
    {
      material: 'cold-porcelain-paste',
      quantity: { amount: 160, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'craft-knife', 'smoother', 'veining-tool'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Knead the paste until no crack shows when you fold it. Cold porcelain cracks where it was not worked, and a tile shows every one.',
        es: 'Amasa la pasta hasta que no se agriete al doblarla. El porcelanicrón se agrieta donde no se trabajó, y una placa delata todas las grietas.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-name-tiles-1',
        alt: {
          en: 'A ball of off-white cold porcelain paste, kneaded smooth and showing no crack on its surface.',
          es: 'Una bola de pasta de porcelanicrón color hueso, amasada hasta quedar lisa y sin una sola grieta en la superficie.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Roll it into a slab of the same thickness corner to corner. A tile thicker at one end dries bowed.',
        es: 'Estírala en una plancha del mismo grosor de esquina a esquina. Una placa más gruesa por un lado seca combada.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-name-tiles-2',
        alt: {
          en: 'Cold porcelain rolled into an even slab, the same thickness corner to corner.',
          es: 'Porcelanicrón estirado en una plancha pareja, del mismo grosor de esquina a esquina.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Turn the slab over and roll it again, so both faces are smooth. Only one face will show, and you cannot tell which yet.',
        es: 'Dale la vuelta a la plancha y estírala otra vez, para que las dos caras queden lisas. Solo se verá una, y todavía no sabes cuál.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-name-tiles-3',
        alt: {
          en: 'A cold porcelain slab turned over and rolled again, both of its faces smooth and flat.',
          es: 'Una plancha de porcelanicrón volteada y estirada de nuevo, con las dos caras lisas y planas.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Cut the tile in two passes: score the line first, then go through it. One pass drags the paste along the cut.',
        es: 'Corta la placa en dos pasadas: marca primero la línea y luego atraviésala. De una sola pasada la pasta se arrastra a lo largo del corte.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'porcelain-name-tiles-4',
        alt: {
          en: 'A rectangular cold-porcelain tile cut from the slab in two passes, its cut edges square and undragged.',
          es: 'Una placa rectangular de porcelanicrón recortada de la plancha en dos pasadas, con los cantos cortados en ángulo y sin arrastre.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Ease the four corners with a fingertip, just enough that they stop being sharp. The plain tile is finished.',
        es: 'Suaviza las cuatro esquinas con la yema, lo justo para que dejen de pinchar. La placa lisa ya está terminada.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-name-tiles-5',
        alt: {
          en: 'A cut cold-porcelain tile resting alone, its corners eased just enough to lose their sharpness.',
          es: 'Una placa de porcelanicrón ya cortada reposando sola, con las esquinas suavizadas lo justo para no pinchar.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'On a second tile, press an initial in to an even depth. Press once and lift straight: a second press never lands in the first.',
        es: 'En una segunda placa, marca una inicial a profundidad pareja. Aprieta una vez y levanta recto: una segunda vez nunca cae sobre la primera.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-name-tiles-6',
        alt: {
          en: 'A cold-porcelain tile with a single initial pressed into its face, the impression clean and even in depth.',
          es: 'Una placa de porcelanicrón con una inicial marcada en la cara, con la huella limpia y de profundidad pareja.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'On a third tile, run a shallow groove parallel to each of the four edges with the veining tool.',
        es: 'En una tercera placa, traza con el marcador un surco suave paralelo a cada uno de los cuatro cantos.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-name-tiles-7',
        alt: {
          en: 'A cold-porcelain tile with a shallow groove run parallel to all four of its edges.',
          es: 'Una placa de porcelanicrón con un surco suave trazado paralelo a sus cuatro cantos.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Leave all three flat on a hard surface to dry. Cold porcelain shrinks as it dries, and anything dried on a curve keeps the curve.',
        es: 'Deja las tres planas sobre una superficie dura para que sequen. El porcelanicrón encoge al secar, y lo que seca en curva se queda en curva.',
      },
      hazards: [],
      durationMinutes: 10,
      image: {
        asset: 'porcelain-name-tiles-8',
        alt: {
          en: 'A finished bordered cold-porcelain tile, its groove even all the way round and its surface otherwise plain.',
          es: 'Una placa de porcelanicrón con borde terminada, con el surco parejo en todo el contorno y el resto de la superficie lisa.',
        },
      },
      tip: {
        en: 'These pieces are kept, not eaten. Cold porcelain is not food, whatever it looks like when it dries.',
        es: 'Estas piezas se guardan, no se comen. El porcelanicrón no es comida, por mucho que lo parezca al secarse.',
      },
    },
  ],
  produces: ['porcelain-plain-tile', 'porcelain-initial-tile', 'porcelain-bordered-tile'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'why-both-faces',
        step: 3,
        prompt: {
          en: 'Why is the slab rolled on both faces?',
          es: '¿Por qué se estira la plancha por las dos caras?',
        },
        answer: 'either-may-show',
        options: [
          {
            id: 'either-may-show',
            label: {
              en: 'Because either face may end up being the one that shows.',
              es: 'Porque cualquiera de las dos caras puede acabar siendo la que se ve.',
            },
            reason: {
              en: 'A tile gets turned over more than once before it is finished, and the face that was against the board is the one nobody smoothed.',
              es: 'Una placa se voltea más de una vez antes de terminarse, y la cara que estaba contra la tabla es la que nadie alisó.',
            },
          },
          {
            id: 'to-thin-it',
            label: {
              en: 'To make it thinner.',
              es: 'Para dejarla más fina.',
            },
            reason: {
              en: 'Thickness is set by how hard you roll, not by which side is up.',
              es: 'El grosor lo marca cuánto aprietas al estirar, no qué cara queda arriba.',
            },
          },
          {
            id: 'to-dry-faster',
            label: {
              en: 'So it dries faster.',
              es: 'Para que seque antes.',
            },
            reason: {
              en: 'Drying is the last step and takes as long as it takes; this step is about the surface.',
              es: 'El secado es el último paso y tarda lo que tarda; este paso va de la superficie.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'why-flat-to-dry',
        step: 8,
        prompt: {
          en: 'Why do the tiles dry flat on a hard surface?',
          es: '¿Por qué secan las placas planas sobre una superficie dura?',
        },
        answer: 'shrinks',
        options: [
          {
            id: 'shrinks',
            label: {
              en: 'Because cold porcelain shrinks as it dries and keeps whatever shape it dried in.',
              es: 'Porque el porcelanicrón encoge al secar y conserva la forma en la que secó.',
            },
            reason: {
              en: 'Shrinkage is what sets the final shape, so a tile dried on a curve is a curved tile for good.',
              es: 'El encogimiento es lo que fija la forma final, así que una placa secada en curva es una placa curva para siempre.',
            },
          },
          {
            id: 'to-stay-clean',
            label: {
              en: 'To keep dust off them.',
              es: 'Para que no se les pose el polvo.',
            },
            reason: {
              en: 'A hard surface collects as much dust as a soft one. The reason is the shape, not the dust.',
              es: 'Una superficie dura recoge tanto polvo como una blanda. El motivo es la forma, no el polvo.',
            },
          },
          {
            id: 'to-press-them',
            label: {
              en: 'So something can be put on top to press them.',
              es: 'Para poder ponerles algo encima que las prense.',
            },
            reason: {
              en: 'Nothing goes on top: a weight would print its own edge into a face that was just smoothed.',
              es: 'No se les pone nada encima: un peso dejaría su propio canto marcado en una cara recién alisada.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-edge',
        step: 4,
        prompt: {
          en: 'Which tile was cut in two passes?',
          es: '¿Qué placa se cortó en dos pasadas?',
        },
        answer: 'square',
        options: [
          {
            id: 'dragged',
            label: {
              en: 'The one whose edge is torn and leaning.',
              es: 'La que tiene el canto desgarrado y caído.',
            },
            reason: {
              en: 'Asking one pass to score and sever at once drags the paste along the cut, and cold porcelain drags further than fondant does.',
              es: 'Pedirle a una sola pasada que marque y atraviese a la vez arrastra la pasta a lo largo del corte, y el porcelanicrón arrastra más que el fondant.',
            },
            image: {
              asset: 'checkpoint-tile-dragged',
              alt: {
                en: 'A cold-porcelain tile cut in one pass, the paste dragged along the cut so the edge is torn and leaning.',
                es: 'Una placa de porcelanicrón cortada de una sola pasada, con la pasta arrastrada a lo largo del corte y el canto desgarrado y caído.',
              },
            },
          },
          {
            id: 'square',
            label: {
              en: 'The one whose edge is square.',
              es: 'La que tiene el canto en ángulo.',
            },
            reason: {
              en: 'The scored line gives the blade somewhere to sit on the second pass, which is the whole of a square edge in this paste.',
              es: 'La línea marcada le da a la hoja dónde apoyarse en la segunda pasada, y en eso consiste todo un canto en ángulo con esta pasta.',
            },
            image: {
              asset: 'checkpoint-tile-square',
              alt: {
                en: 'A cold-porcelain tile cut in two passes, the edge square and clean with no drag along it.',
                es: 'Una placa de porcelanicrón cortada en dos pasadas, con el canto en ángulo y limpio, sin arrastre.',
              },
            },
          },
        ],
      },
    ],
  },
};
