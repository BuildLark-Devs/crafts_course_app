import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 12. Two bows and the band that finishes an edge.
 *
 * The lesson where drying is the technique rather than the wait at the end: a loop that holds its
 * opening was dried before it was assembled, and nothing about the finished bow says so, which is
 * why the fault is worth a picture.
 */
export const bowsAndBands: AuthoredLesson = {
  id: 'bows-and-bands',
  title: { en: 'Bows and bands', es: 'Lazos y cintas' },
  objective: {
    en: 'A flat bow, a looped bow whose loops stay open, and a band with edges that stay straight.',
    es: 'Un lazo plano, un lazo de lazadas que mantenga los huecos abiertos y una cinta con los bordes rectos.',
  },
  craft: 'fondant',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  cover: {
    asset: 'bows-and-bands-cover',
    alt: {
      en: 'A flat fondant bow, a looped bow and a straight ribbon band resting together, all in one colour.',
      es: 'Un lazo plano de fondant, un lazo de lazadas y una cinta recta juntos, todos de un mismo color.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 130, unit: 'g' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'craft-knife', 'toothpick', 'smoother'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll the paste thin and cut it into long strips all of the same width. Unequal strips make a bow that looks mended.',
        es: 'Estira la pasta fina y córtala en tiras largas, todas del mismo ancho. Unas tiras desiguales dan un lazo con pinta de remendado.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'bows-and-bands-1',
        alt: {
          en: 'A sheet of fondant rolled thin and cut into long strips of equal width.',
          es: 'Una lámina de fondant estirada fina y cortada en tiras largas del mismo ancho.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Fold two strips back on themselves to make two loops, and pinch each one closed at its open end.',
        es: 'Dobla dos tiras sobre sí mismas para formar dos lazadas y pellizca cada una por el extremo abierto.',
      },
      hazards: [],
      image: {
        asset: 'bows-and-bands-2',
        alt: {
          en: 'Two fondant strips folded back on themselves into two loops, each pinched closed at one end.',
          es: 'Dos tiras de fondant dobladas sobre sí mismas en dos lazadas, cada una pellizcada por un extremo.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Lay the two loops against each other with a short tail each side, so the whole thing sits flat.',
        es: 'Apoya las dos lazadas una contra otra con un cabo corto a cada lado, de forma que el conjunto quede plano.',
      },
      hazards: [],
      image: {
        asset: 'bows-and-bands-3',
        alt: {
          en: 'Two fondant loops laid against each other, forming a flat bow with a short tail each side.',
          es: 'Dos lazadas de fondant apoyadas una contra otra, formando un lazo plano con un cabo corto a cada lado.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Wrap a narrow band over the middle to hide where the loops meet. The flat bow is done.',
        es: 'Pasa una cinta estrecha por el centro para tapar donde se juntan las lazadas. El lazo plano ya está.',
      },
      hazards: [],
      image: {
        asset: 'bows-and-bands-4',
        alt: {
          en: 'A finished flat fondant bow with a narrow band wrapped over its middle, hiding where the loops meet.',
          es: 'Un lazo plano de fondant terminado con una cinta estrecha cruzada por el centro, tapando donde se juntan las lazadas.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'For the looped bow, make six or seven loops and stand each one up on something narrow until it is dry enough to hold its opening.',
        es: 'Para el lazo de lazadas, haz seis o siete y pon cada una de pie sobre algo estrecho hasta que esté lo bastante seca como para mantener el hueco.',
      },
      hazards: [],
      durationMinutes: 12,
      image: {
        asset: 'bows-and-bands-5',
        alt: {
          en: 'Several fondant loops standing upright, each propped so it holds its opening while it dries.',
          es: 'Varias lazadas de fondant de pie, cada una apoyada para que mantenga el hueco mientras se seca.',
        },
      },
      tip: {
        en: 'This wait is the lesson. Assemble them soft and the finished bow sags flat whatever you do next.',
        es: 'Esta espera es la lección. Si las montas blandas, el lazo terminado se cae y se aplana hagas lo que hagas después.',
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Join the dried loops in a ring around a small ball of paste, each one pointing outward, and fill the centre.',
        es: 'Une las lazadas ya secas en corona alrededor de una bolita de pasta, cada una apuntando hacia fuera, y rellena el centro.',
      },
      hazards: [],
      image: {
        asset: 'bows-and-bands-6',
        alt: {
          en: 'A finished looped fondant bow, its loops standing out in a ring around a filled centre.',
          es: 'Un lazo de lazadas de fondant terminado, con las lazadas abiertas en corona alrededor de un centro relleno.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Cut a long strip with both edges straight, drawing the blade once along each edge.',
        es: 'Corta una tira larga con los dos bordes rectos, pasando la hoja una sola vez por cada borde.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'bows-and-bands-7',
        alt: {
          en: 'A long fondant strip cut with both edges straight, lying flat and even.',
          es: 'Una tira larga de fondant cortada con los dos bordes rectos, plana y pareja.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Lay the band in a shallow curve and leave it. Pressing it down is what rounds a cut edge over.',
        es: 'Coloca la cinta en una curva suave y déjala. Apretarla es lo que redondea un borde cortado.',
      },
      hazards: [],
      image: {
        asset: 'bows-and-bands-8',
        alt: {
          en: 'A finished fondant ribbon band laid in a shallow curve, its edges still crisp.',
          es: 'Una cinta de fondant terminada colocada en curva suave, con los bordes todavía nítidos.',
        },
      },
      tip: {
        en: 'In cold porcelain the loops dry harder and faster, so prop fewer at a time than you think you need.',
        es: 'En porcelanicrón las lazadas secan más duras y más rápido, así que apoya menos de las que creas que necesitas a la vez.',
      },
    },
  ],
  produces: ['fondant-flat-bow', 'fondant-looped-bow', 'fondant-ribbon-band'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'why-equal-strips',
        step: 1,
        prompt: {
          en: 'Why are the strips cut to the same width?',
          es: '¿Por qué se cortan las tiras del mismo ancho?',
        },
        answer: 'reads-as-one',
        options: [
          {
            id: 'reads-as-one',
            label: {
              en: 'So the finished bow reads as one ribbon.',
              es: 'Para que el lazo terminado se lea como una sola cinta.',
            },
            reason: {
              en: 'A real bow is one ribbon tied, so loops of different widths read as a bow that was mended rather than tied.',
              es: 'Un lazo de verdad es una sola cinta atada, así que unas lazadas de anchos distintos se leen como un lazo remendado y no atado.',
            },
          },
          {
            id: 'to-dry-evenly',
            label: {
              en: 'So they all dry in the same time.',
              es: 'Para que todas se sequen en el mismo tiempo.',
            },
            reason: {
              en: 'Drying follows thickness, not width, and every strip here is rolled to one thickness already.',
              es: 'El secado depende del grosor, no del ancho, y aquí todas las tiras ya salen del mismo grosor.',
            },
          },
          {
            id: 'to-use-less',
            label: {
              en: 'So less paste is wasted.',
              es: 'Para desperdiciar menos pasta.',
            },
            reason: {
              en: 'Equal strips waste no less than unequal ones; the offcuts are the same either way.',
              es: 'Unas tiras iguales no desperdician menos que unas desiguales; los recortes son los mismos.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'band-curve',
        step: 8,
        prompt: {
          en: 'Why is the band laid in a curve rather than pressed down?',
          es: '¿Por qué se coloca la cinta en curva en vez de apretarla?',
        },
        answer: 'keeps-the-edge',
        options: [
          {
            id: 'keeps-the-edge',
            label: {
              en: 'Because pressing rounds the cut edge over.',
              es: 'Porque apretar redondea el borde cortado.',
            },
            reason: {
              en: 'The straight edge is the whole point of a band, and it is the first thing pressure takes away.',
              es: 'El borde recto es todo el sentido de una cinta, y es lo primero que se lleva la presión.',
            },
          },
          {
            id: 'to-look-longer',
            label: {
              en: 'Because a curve looks longer.',
              es: 'Porque una curva parece más larga.',
            },
            reason: {
              en: 'A curve looks shorter end to end, not longer; the reason is the edge.',
              es: 'Una curva parece más corta de punta a punta, no más larga; el motivo es el borde.',
            },
          },
          {
            id: 'to-stick',
            label: {
              en: 'Because it sticks better curved.',
              es: 'Porque pegada en curva se sujeta mejor.',
            },
            reason: {
              en: 'A curve touches less, not more. What holds a band is water brushed where it sits, not pressure.',
              es: 'Una curva toca menos, no más. Lo que sujeta una cinta es el agua pintada donde se apoya, no la presión.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-bow',
        step: 5,
        prompt: {
          en: 'Which bow had its loops dried before they were joined?',
          es: '¿A qué lazo se le secaron las lazadas antes de unirlas?',
        },
        answer: 'standing',
        options: [
          {
            id: 'sagged',
            label: {
              en: 'The one whose loops have collapsed flat.',
              es: 'El que tiene las lazadas caídas y aplanadas.',
            },
            reason: {
              en: 'A soft loop has nothing to carry its own weight, so it closes as soon as it is joined and no amount of propping afterwards reopens it.',
              es: 'Una lazada blanda no tiene con qué aguantar su propio peso, así que se cierra en cuanto se une y después ya no hay manera de volver a abrirla.',
            },
            image: {
              asset: 'checkpoint-bow-sagged',
              alt: {
                en: 'A fondant bow assembled before its loops had dried, the loops collapsed flat and the bow slumped.',
                es: 'Un lazo de fondant montado antes de secarse las lazadas, con las lazadas aplanadas y el lazo caído.',
              },
            },
          },
          {
            id: 'standing',
            label: {
              en: 'The one whose loops stand open.',
              es: 'El que tiene las lazadas abiertas y de pie.',
            },
            reason: {
              en: 'Each loop was dry enough to hold its own opening before it was asked to hold anything else, which is why the drying is a step and not a wait at the end.',
              es: 'Cada lazada estaba lo bastante seca como para mantener su propio hueco antes de pedirle que sujetara nada más, y por eso el secado es un paso y no una espera del final.',
            },
            image: {
              asset: 'checkpoint-bow-standing',
              alt: {
                en: 'A fondant bow whose loops were dried before assembly, each loop standing open and holding its shape.',
                es: 'Un lazo de fondant con las lazadas secadas antes del montaje, cada una abierta y manteniendo la forma.',
              },
            },
          },
        ],
      },
    ],
  },
};
