import type { AuthoredLesson } from '../authoring';

/** Lesson 4. Tools, and cutting cleanly. The blade hazard, and the one lesson that uses cutters. */
export const cuttingCleanly: AuthoredLesson = {
  id: 'cutting-cleanly',
  title: { en: 'Tools, and cutting cleanly', es: 'Las herramientas y cortar limpio' },
  objective: {
    en: 'Shapes with edges that look cut rather than torn, and tools that still work next month.',
    es: 'Formas con bordes que parecen cortados y no desgarrados, y herramientas que el mes que viene sigan sirviendo.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 40,
  cover: {
    asset: 'cutting-cleanly-cover',
    alt: {
      en: 'A cut fondant flower beside a flower cutter, a craft knife and a veining tool on a pale board.',
      es: 'Una flor de fondant recortada junto a un cortador de flor, un bisturí y un marcador de nervios sobre una tabla clara.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 150, unit: 'g' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'flower-cutter', 'craft-knife', 'veining-tool', 'small-brush'],
  templates: ['fondant-cut-flower-template'],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Lay your tools out before you roll anything. Paste starts drying the moment it is thin.',
        es: 'Coloca las herramientas antes de estirar nada. La pasta empieza a secarse en cuanto está fina.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-1',
        alt: {
          en: 'A cutter, a craft knife, a veining tool and a brush laid in a row on a pale surface.',
          es: 'Un cortador, un bisturí, un marcador de nervios y un pincel alineados sobre una superficie clara.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Roll the paste thinner than you did for the disc, thin enough that it moves when you breathe on it.',
        es: 'Estira la pasta más fina que para el disco, tanto que se mueva al soplarle.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-2',
        alt: {
          en: 'A very thin sheet of fondant on a dusted board, its edge lifting slightly.',
          es: 'Una lámina de fondant muy fina sobre una tabla espolvoreada, con el borde levantándose un poco.',
        },
      },
    },
    {
      position: 3,
      template: 'fondant-cut-flower-template',
      instruction: {
        en: 'Press the cutter straight down, then twist it a few degrees before lifting. The twist is what frees the edge.',
        es: 'Aprieta el cortador recto hacia abajo y luego gíralo unos pocos grados antes de levantarlo. Ese giro es lo que libera el borde.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-3',
        alt: {
          en: 'A flower cutter pressed into thin paste, a hand twisting it slightly before lifting.',
          es: 'Un cortador de flor hundido en la pasta fina, con una mano girándolo ligeramente antes de levantarlo.',
        },
      },
      tip: {
        en: 'Lifting without the twist is what tears an edge and leaves it looking chewed.',
        es: 'Levantar sin ese giro es lo que desgarra el borde y lo deja con aspecto mordisqueado.',
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Clear anything the cutter missed with the craft knife, resting the blade flat and drawing it once.',
        es: 'Limpia lo que el cortador no haya cortado con el bisturí, apoyando la hoja plana y pasándola una sola vez.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'cutting-cleanly-4',
        alt: {
          en: 'A craft knife held flat against thin paste, trimming a ragged edge, the other hand well clear.',
          es: 'Un bisturí apoyado plano sobre la pasta fina, recortando un borde irregular, con la otra mano bien apartada.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Mark the veins with the veining tool while the piece is still soft, pressing from the centre outwards.',
        es: 'Marca los nervios con el marcador mientras la pieza siga blanda, apretando desde el centro hacia fuera.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-5',
        alt: {
          en: 'A veining tool drawing a line from the centre of a cut petal towards its edge.',
          es: 'Un marcador de nervios trazando una línea desde el centro de un pétalo recortado hacia el borde.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Brush away the loose cornstarch with the dry brush before the piece sets, or it dries into the surface.',
        es: 'Barre la maicena suelta con el pincel seco antes de que la pieza endurezca, o se queda seca en la superficie.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-6',
        alt: {
          en: 'A small dry brush sweeping powder from the surface of a cut flower.',
          es: 'Un pincel fino y seco barriendo el polvo de la superficie de una flor recortada.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Leave the piece to firm up somewhere it is not touched. It holds its shape once it stops yielding to a light press at the edge.',
        es: 'Deja la pieza endureciendo donde nadie la toque. Mantiene la forma cuando deja de ceder a una presión suave en el borde.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-7',
        alt: {
          en: 'A cut flower resting undisturbed on a board, a fingertip testing the firmness of one petal edge.',
          es: 'Una flor recortada reposando sin que nadie la toque, con la yema probando la firmeza del borde de un pétalo.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Wash and dry the cutter and the knife at once. Dried paste in a cutter is what ruins the next clean edge.',
        es: 'Lava y seca el cortador y el bisturí en el acto. La pasta seca dentro de un cortador es lo que arruina el siguiente borde limpio.',
      },
      hazards: [],
      image: {
        asset: 'cutting-cleanly-8',
        alt: {
          en: 'A washed flower cutter and craft knife drying on a cloth, both free of paste.',
          es: 'Un cortador de flor y un bisturí lavados secándose sobre un paño, los dos sin restos de pasta.',
        },
      },
      tip: {
        en: 'In cold porcelain the same cuts work, and the paste firms up harder, so trim before it sets rather than after.',
        es: 'En porcelanicrón los mismos cortes funcionan, y la pasta endurece más, así que recorta antes de que fragüe y no después.',
      },
    },
  ],
  produces: ['fondant-cut-flower'],
  /**
   * The short check for this lesson.
   *
   * Two text questions and one comparison, each naming the step it checks, each option carrying
   * its own reason in both languages. The comparison came two phases later, with its two
   * photographs and with `R-CHECKPOINT-NO-COMPARISON`: until a comparison existed that rule would
   * have failed every build. Which fault it shows was settled by the maintainer before any prompt
   * was written, and is recorded in specs/010-practice-checkpoints/faults.md.
   */
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'what-frees-the-edge',
        step: 3,
        prompt: {
          en: 'What frees the edge when you lift the cutter?',
          es: '¿Qué libera el borde al levantar el cortador?',
        },
        answer: 'the-twist',
        options: [
          {
            id: 'the-twist',
            label: {
              en: 'A twist of a few degrees before you lift.',
              es: 'Un giro de unos pocos grados antes de levantar.',
            },
            reason: {
              en: 'Lifting without the twist is what tears an edge and leaves it looking chewed.',
              es: 'Levantar sin girar es lo que desgarra el borde y lo deja con aspecto mordido.',
            },
          },
          {
            id: 'press-harder',
            label: {
              en: 'Pressing down harder.',
              es: 'Apretar más fuerte.',
            },
            reason: {
              en: 'Pressing harder only drives the paste into the cutter, which is the thing that holds the edge.',
              es: 'Apretar más solo mete la pasta dentro del cortador, que es justo lo que retiene el borde.',
            },
          },
          {
            id: 'lift-straight',
            label: {
              en: 'Lifting straight up in one go.',
              es: 'Levantar recto de una vez.',
            },
            reason: {
              en: 'Straight up is the lift that tears, because nothing has released the edge first.',
              es: 'Levantar recto es el gesto que desgarra, porque nada soltó el borde antes.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'when-to-wash',
        step: 8,
        prompt: {
          en: 'When do the cutter and the knife get washed?',
          es: '¿Cuándo se lavan el cortador y el bisturí?',
        },
        answer: 'at-once',
        options: [
          {
            id: 'at-once',
            label: {
              en: 'At once, before the paste on them dries.',
              es: 'En seguida, antes de que se seque la pasta que llevan.',
            },
            reason: {
              en: 'Dried paste in a cutter is what ruins the next clean edge, and it comes out far harder than it went in.',
              es: 'La pasta seca dentro de un cortador es lo que arruina el siguiente borde limpio, y sale mucho peor de lo que entró.',
            },
          },
          {
            id: 'end-of-day',
            label: {
              en: 'At the end of the session, with everything else.',
              es: 'Al final de la sesión, con todo lo demás.',
            },
            reason: {
              en: 'By then it has dried into the shape of the cutter, which is the one place a brush cannot reach.',
              es: 'Para entonces ya se secó con la forma del cortador, que es justo donde no llega un cepillo.',
            },
          },
          {
            id: 'next-time',
            label: {
              en: 'Next time you use them.',
              es: 'La próxima vez que los uses.',
            },
            reason: {
              en: 'Then the next clean edge is the one that pays for it.',
              es: 'Entonces el que lo paga es el siguiente borde limpio.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-edge',
        step: 8,
        prompt: {
          en: 'Which of these came off a washed cutter?',
          es: '¿Cuál de estas salió de un cortador lavado?',
        },
        answer: 'clean',
        options: [
          {
            id: 'dragged',
            label: {
              en: 'The one with torn, furred petal edges.',
              es: 'La de bordes de pétalo rotos y deshilachados.',
            },
            reason: {
              en: 'Dried paste left in a cutter drags the edge as it lifts, which is why the washing happens at once and not later.',
              es: 'La pasta seca que queda en un cortador arrastra el borde al levantar, y por eso se lava en seguida y no después.',
            },
            image: {
              asset: 'checkpoint-edge-dragged',
              alt: {
                en: 'A flower shape cut from thin white fondant, its outline dragged and ragged, the petal edges torn and furred.',
                es: 'Una flor recortada en fondant blanco fino, con el contorno arrastrado y los bordes de los pétalos rotos y deshilachados.',
              },
            },
          },
          {
            id: 'clean',
            label: {
              en: 'The one with crisp, unbroken edges.',
              es: 'La de bordes nítidos y enteros.',
            },
            reason: {
              en: 'A clean cutter and the twist before lifting: that is the whole of a clean edge.',
              es: 'Un cortador limpio y el giro antes de levantar: en eso consiste un borde limpio.',
            },
            image: {
              asset: 'checkpoint-edge-clean',
              alt: {
                en: 'A flower shape cut from thin white fondant, its outline clean and sharp, the petal edges crisp and unbroken.',
                es: 'Una flor recortada en fondant blanco fino, con el contorno limpio y nítido y los bordes de los pétalos enteros.',
              },
            },
          },
        ],
      },
    ],
  },
};
