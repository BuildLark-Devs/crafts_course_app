import type { AuthoredLesson } from '../authoring';

/** Lesson 14. A bootie, a bonnet and a pacifier: three small pieces that stand or slump. */
export const porcelainBabyBooties: AuthoredLesson = {
  id: 'porcelain-baby-booties',
  title: { en: 'Booties, a bonnet and a pacifier', es: 'Patucos, gorrito y chupete' },
  objective: {
    en: 'A bootie that stands on its own sole, a bonnet that holds its dome, and a pacifier with a ring.',
    es: 'Un patuco que se tenga sobre su propia suela, un gorrito que mantenga la cúpula y un chupete con su anilla.',
  },
  craft: 'cold-porcelain',
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  cover: {
    asset: 'porcelain-baby-booties-cover',
    alt: {
      en: 'A pair of tiny booties, a small bonnet and a pacifier resting together in off-white cold porcelain.',
      es: 'Un par de patucos pequeños, un gorrito y un chupete juntos, en porcelanicrón color hueso.',
    },
  },
  materials: [
    {
      material: 'cold-porcelain-paste',
      quantity: { amount: 120, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 5, unit: 'g' }, substitutes: [] },
  ],
  tools: ['ball-tool', 'palette-knife', 'small-brush', 'toothpick'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll a ball no larger than a thumbnail and work it smooth. These pieces are small, and a crack is as wide as the piece is thick.',
        es: 'Haz una bola no mayor que la uña del pulgar y trabájala hasta dejarla lisa. Estas piezas son pequeñas, y una grieta es tan ancha como grueso es el trozo.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-1',
        alt: {
          en: 'A small ball of cold porcelain paste rolled smooth, no larger than a thumbnail.',
          es: 'Una bolita de pasta de porcelanicrón trabajada hasta quedar lisa, no mayor que la uña del pulgar.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Press the ball into a flat oval, thicker at one end than the other. The thick end becomes the ankle.',
        es: 'Aplasta la bola hasta formar un óvalo plano, más grueso por un extremo que por el otro. El extremo grueso será el tobillo.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-2',
        alt: {
          en: 'A ball of cold porcelain pressed into a flat oval, thicker at one end than the other.',
          es: 'Una bola de porcelanicrón aplastada en un óvalo plano, más gruesa por un extremo que por el otro.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Work a round hollow into the thick end with the ball tool, pushing down rather than sideways.',
        es: 'Abre un hueco redondo en el extremo grueso con el bolillo, empujando hacia abajo y no hacia los lados.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-3',
        alt: {
          en: 'A cold-porcelain oval with a round hollow worked into its thicker end, forming the opening of a bootie.',
          es: 'Un óvalo de porcelanicrón con un hueco redondo abierto en el extremo más grueso, formando la abertura de un patuco.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Set it down and leave the sole to firm before you touch it again. Everything after this depends on the sole holding.',
        es: 'Apóyalo y deja que la suela se firme antes de volver a tocarlo. Todo lo que viene depende de que la suela aguante.',
      },
      hazards: [],
      durationMinutes: 12,
      image: {
        asset: 'porcelain-baby-booties-4',
        alt: {
          en: 'A hollowed cold-porcelain bootie set aside, holding its opening and standing on its flat sole.',
          es: 'Un patuco de porcelanicrón ya ahuecado puesto aparte, que mantiene la abertura y se tiene sobre su suela plana.',
        },
      },
      tip: {
        en: 'Firm, not dry: a dry sole will not take the toe, and the toe is the next thing you do.',
        es: 'Firme, no seca: una suela seca no admite la puntera, y la puntera es lo siguiente.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Turn the toe up a little with a fingertip and stand the bootie square. One piece done.',
        es: 'Levanta un poco la puntera con la yema y pon el patuco aplomado. Una pieza lista.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-5',
        alt: {
          en: 'One finished cold-porcelain bootie, its sole flat, its opening round and its toe gently turned up.',
          es: 'Un patuco de porcelanicrón terminado, con la suela plana, la abertura redonda y la puntera algo levantada.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For the bonnet, cup a thin disc over the end of the ball tool and flare its rim slightly.',
        es: 'Para el gorrito, ahueca un disco fino sobre la punta del bolillo y abre un poco el borde.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-6',
        alt: {
          en: 'A thin disc of cold porcelain cupped into a shallow dome, its rim slightly flared.',
          es: 'Un disco fino de porcelanicrón ahuecado en una cúpula baja, con el borde algo abierto.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Join a narrow band around the bonnet’s rim with a wet brush, once the dome has firmed enough to hold.',
        es: 'Une una cinta estrecha alrededor del borde del gorrito con el pincel mojado, cuando la cúpula se haya firmado lo bastante.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-7',
        alt: {
          en: 'A finished cold-porcelain bonnet, its dome holding shape and a narrow band joined around its rim.',
          es: 'Un gorrito de porcelanicrón terminado, con la cúpula firme y una cinta estrecha unida alrededor del borde.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'For the pacifier, make a small round shield, add a short teat on one face and a ring on the other.',
        es: 'Para el chupete, haz un escudo redondo pequeño, ponle una tetina corta en una cara y una anilla en la otra.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-baby-booties-8',
        alt: {
          en: 'A finished cold-porcelain pacifier: a small round shield with a short teat on one face and a ring on the other.',
          es: 'Un chupete de porcelanicrón terminado: un escudo redondo pequeño con una tetina corta en una cara y una anilla en la otra.',
        },
      },
      tip: {
        en: 'This is a keepsake and not a pacifier. Cold porcelain is not food and must never be given to a child to hold.',
        es: 'Esto es un recuerdo y no un chupete. El porcelanicrón no es comida y no debe dársele nunca a un niño para que lo tenga.',
      },
    },
  ],
  produces: ['porcelain-baby-bootie', 'porcelain-baby-bonnet', 'porcelain-pacifier'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'which-end-hollowed',
        step: 3,
        prompt: {
          en: 'Which end of the oval is hollowed?',
          es: '¿Qué extremo del óvalo se ahueca?',
        },
        answer: 'the-thick-end',
        options: [
          {
            id: 'the-thick-end',
            label: {
              en: 'The thicker end.',
              es: 'El extremo más grueso.',
            },
            reason: {
              en: 'The hollow takes paste away, so it has to start where there is paste to spare; the thin end becomes the toe.',
              es: 'El hueco quita pasta, así que tiene que empezar donde sobra pasta; el extremo fino será la puntera.',
            },
          },
          {
            id: 'the-thin-end',
            label: {
              en: 'The thinner end.',
              es: 'El extremo más fino.',
            },
            reason: {
              en: 'Hollowing the thin end goes straight through it, and a bootie with a hole in the toe is a hole in the toe.',
              es: 'Ahuecar el extremo fino lo atraviesa, y un patuco con un agujero en la puntera es un agujero en la puntera.',
            },
          },
          {
            id: 'the-middle',
            label: {
              en: 'The middle.',
              es: 'El centro.',
            },
            reason: {
              en: 'A hollow in the middle gives a dish, not an opening a foot could go into.',
              es: 'Un hueco en el centro da un cuenco, no una abertura por la que entre un pie.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'what-joins',
        step: 7,
        prompt: {
          en: 'What joins the band to the bonnet’s rim?',
          es: '¿Qué une la cinta al borde del gorrito?',
        },
        answer: 'water',
        options: [
          {
            id: 'water',
            label: {
              en: 'Water, brushed on where the two meet.',
              es: 'Agua, pintada donde se encuentran las dos.',
            },
            reason: {
              en: 'Cold porcelain joins to itself when the surface is softened, and water is what softens it without adding anything.',
              es: 'El porcelanicrón se une consigo mismo cuando se ablanda la superficie, y el agua es lo que la ablanda sin añadir nada.',
            },
          },
          {
            id: 'pressure',
            label: {
              en: 'Pressure alone.',
              es: 'Solo la presión.',
            },
            reason: {
              en: 'Pressure on a firmed dome flattens the dome, which is the one thing this piece has to keep.',
              es: 'La presión sobre una cúpula ya firme la aplasta, que es justo lo único que esta pieza tiene que conservar.',
            },
          },
          {
            id: 'drying-together',
            label: {
              en: 'Drying the two touching.',
              es: 'Secarlas en contacto.',
            },
            reason: {
              en: 'Two dry surfaces touching are two dry surfaces, and they come apart the first time the piece is lifted.',
              es: 'Dos superficies secas en contacto son dos superficies secas, y se separan la primera vez que se levanta la pieza.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-bootie',
        step: 4,
        prompt: {
          en: 'Which bootie had its sole set before the toe was turned up?',
          es: '¿A qué patuco se le dejó fraguar la suela antes de levantarle la puntera?',
        },
        answer: 'standing',
        options: [
          {
            id: 'slumped',
            label: {
              en: 'The one that has slumped sideways.',
              es: 'El que se ha caído de lado.',
            },
            reason: {
              en: 'A soft sole carries nothing, so working the toe pushes the whole piece over and closes the opening on the way.',
              es: 'Una suela blanda no aguanta nada, así que trabajar la puntera tumba toda la pieza y de paso cierra la abertura.',
            },
            image: {
              asset: 'checkpoint-bootie-slumped',
              alt: {
                en: 'A cold-porcelain bootie joined before its sole had set, the whole piece slumped sideways and its opening closed over.',
                es: 'Un patuco de porcelanicrón trabajado antes de fraguar la suela, con toda la pieza caída de lado y la abertura cerrada.',
              },
            },
          },
          {
            id: 'standing',
            label: {
              en: 'The one standing square with a round opening.',
              es: 'El que está aplomado y con la abertura redonda.',
            },
            reason: {
              en: 'A set sole is a base to work against, which is why the waiting is its own step rather than part of another.',
              es: 'Una suela ya fraguada es una base contra la que trabajar, y por eso la espera es un paso propio y no parte de otro.',
            },
            image: {
              asset: 'checkpoint-bootie-standing',
              alt: {
                en: 'A cold-porcelain bootie whose sole was set before joining, standing square with its opening still round.',
                es: 'Un patuco de porcelanicrón con la suela fraguada antes de trabajarlo, aplomado y con la abertura todavía redonda.',
              },
            },
          },
        ],
      },
    ],
  },
};
