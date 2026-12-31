import type { AuthoredLesson } from '../authoring';

/** Lesson 5. The five shapes every figure is built from. */
export const basicShapes: AuthoredLesson = {
  id: 'basic-shapes',
  title: { en: 'The five basic shapes', es: 'Las cinco formas básicas' },
  objective: {
    en: 'Ball, teardrop, log, disc and cone, made well enough that every figure afterwards is just these.',
    es: 'Bola, lágrima, churro, disco y cono, hechos lo bastante bien como para que toda figura posterior sea solo esto.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 35,
  cover: {
    asset: 'basic-shapes-cover',
    alt: {
      en: 'Five fondant shapes in a row: a ball, a teardrop, a log, a disc and a cone.',
      es: 'Cinco formas de fondant en fila: una bola, una lágrima, un churro, un disco y un cono.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 150, unit: 'g' }, substitutes: [] },
  ],
  tools: ['smoother', 'ball-tool'],
  templates: ['fondant-shape-set-template'],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Warm a piece in your hands until it stops resisting. Every shape here starts from a ball, and a ball starts from warm paste.',
        es: 'Calienta un trozo en las manos hasta que deje de resistirse. Todas estas formas empiezan en una bola, y una bola empieza en pasta templada.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-1',
        alt: {
          en: 'A piece of fondant held between two palms, being warmed before shaping.',
          es: 'Un trozo de fondant entre dos palmas, calentándose antes de darle forma.',
        },
      },
    },
    {
      position: 2,
      template: 'fondant-shape-set-template',
      instruction: {
        en: 'Roll a ball between your palms in circles until no crease shows anywhere on it.',
        es: 'Rueda una bola entre las palmas en círculos hasta que no se vea ningún pliegue en ninguna parte.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-2',
        alt: {
          en: 'A smooth ball of fondant resting in an open palm, its surface unbroken.',
          es: 'Una bola lisa de fondant reposando en una palma abierta, con la superficie entera.',
        },
      },
      tip: {
        en: 'A crease left in the ball is a crack later. Every other shape inherits whatever the ball had.',
        es: 'Un pliegue que quede en la bola es una grieta después. Todas las demás formas heredan lo que tuviera la bola.',
      },
    },
    {
      position: 3,
      instruction: {
        en: 'For a teardrop, roll the ball with one palm tilted so one end draws out to a point.',
        es: 'Para la lágrima, rueda la bola con una palma inclinada para que un extremo se estire en punta.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-3',
        alt: {
          en: 'A fondant teardrop with a rounded base and a drawn-out point, lying on a pale board.',
          es: 'Una lágrima de fondant con la base redonda y la punta estirada, sobre una tabla clara.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'For a log, roll the ball under flat fingers, moving your hand along it so it stays even end to end.',
        es: 'Para el churro, rueda la bola bajo los dedos planos, desplazando la mano a lo largo para que quede parejo de punta a punta.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-4',
        alt: {
          en: 'Flat fingers rolling fondant into an even log on a board, the hand mid-travel.',
          es: 'Unos dedos planos rodando el fondant hasta formar un churro parejo sobre una tabla, con la mano a medio recorrido.',
        },
      },
      tip: {
        en: 'Rolling with the hand still is what gives you a log fat in the middle and thin at the ends.',
        es: 'Rodar con la mano quieta es lo que da un churro gordo en el centro y fino en las puntas.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'For a disc, press a ball down with the smoother rather than with your thumb, so the edge stays round.',
        es: 'Para el disco, aplasta una bola con el alisador en vez de con el pulgar, para que el borde quede redondo.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-5',
        alt: {
          en: 'A flat smoother pressing a ball of fondant into an even disc with a rounded edge.',
          es: 'Un alisador plano aplastando una bola de fondant hasta formar un disco parejo de borde redondeado.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For a cone, make a teardrop and then stand it on its wide end and flatten the base against the board.',
        es: 'Para el cono, haz una lágrima, ponla de pie sobre el extremo ancho y aplana la base contra la tabla.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-6',
        alt: {
          en: 'A fondant cone standing upright on a flattened base, its point upwards.',
          es: 'Un cono de fondant de pie sobre una base aplanada, con la punta hacia arriba.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Hollow any of them with the ball tool, pressing straight in and turning rather than digging.',
        es: 'Ahueca cualquiera de ellos con el bolillo, apretando recto y girando en vez de escarbar.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-7',
        alt: {
          en: 'A ball tool pressed into a fondant disc, turning to open a clean round hollow.',
          es: 'Un bolillo hundido en un disco de fondant, girando para abrir un hueco redondo y limpio.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Make all five and keep them side by side. They are the whole vocabulary of the next lesson.',
        es: 'Haz las cinco y guárdalas juntas. Son todo el vocabulario de la lección siguiente.',
      },
      hazards: [],
      image: {
        asset: 'basic-shapes-8',
        alt: {
          en: 'The five finished shapes arranged in a row on a board, each clearly distinct.',
          es: 'Las cinco formas terminadas colocadas en fila sobre una tabla, cada una claramente distinta.',
        },
      },
      tip: {
        en: 'In cold porcelain the same five work, and the paste holds a point better, so a teardrop keeps its tip.',
        es: 'En porcelanicrón las cinco funcionan igual, y la pasta aguanta mejor la punta, así que la lágrima conserva su pico.',
      },
    },
  ],
  produces: ['fondant-shape-set'],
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
        id: 'why-no-crease',
        step: 2,
        prompt: {
          en: 'Why does a crease left in the ball matter?',
          es: '¿Por qué importa una arruga que quede en la bola?',
        },
        answer: 'crack-later',
        options: [
          {
            id: 'crack-later',
            label: {
              en: 'It is a crack later, and every other shape inherits it.',
              es: 'Es una grieta más tarde, y todas las demás formas la heredan.',
            },
            reason: {
              en: 'All five shapes start from the ball, so whatever the ball had, they have.',
              es: 'Las cinco formas salen de la bola, así que lo que tenía la bola lo tienen ellas.',
            },
          },
          {
            id: 'only-looks',
            label: {
              en: 'It only affects how the ball looks now.',
              es: 'Solo afecta a cómo se ve la bola ahora.',
            },
            reason: {
              en: 'It affects what happens to the piece days later, which is when it is least fixable.',
              es: 'Afecta a lo que le pasa a la pieza días después, que es cuando menos arreglo tiene.',
            },
          },
          {
            id: 'dries-faster',
            label: {
              en: 'It makes the ball dry faster.',
              es: 'Hace que la bola se seque más rápido.',
            },
            reason: {
              en: 'Drying is not what a crease changes. Where the paste splits is.',
              es: 'Lo que una arruga cambia no es el secado, sino por dónde se parte la pasta.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'uneven-log',
        step: 4,
        prompt: {
          en: 'A log comes out fat in the middle and thin at the ends. What went wrong?',
          es: 'Un cilindro sale gordo en el centro y fino en las puntas. ¿Qué pasó?',
        },
        answer: 'hand-still',
        options: [
          {
            id: 'hand-still',
            label: {
              en: 'The hand stayed in one place instead of moving along it.',
              es: 'La mano se quedó en un sitio en vez de desplazarse a lo largo.',
            },
            reason: {
              en: 'Rolling with the hand still is exactly what thins the ends and leaves the middle.',
              es: 'Rodar con la mano quieta es justo lo que adelgaza las puntas y deja el centro.',
            },
          },
          {
            id: 'too-much-paste',
            label: {
              en: 'There was too much paste for one log.',
              es: 'Había demasiada pasta para un solo cilindro.',
            },
            reason: {
              en: 'The amount changes how long the log is, not where it is fat.',
              es: 'La cantidad cambia lo largo que sale, no dónde queda gordo.',
            },
          },
          {
            id: 'surface-too-dry',
            label: {
              en: 'The surface was too dry.',
              es: 'La mesa estaba demasiado seca.',
            },
            reason: {
              en: 'A dry surface makes a log stick or tear, not swell in the middle.',
              es: 'Una mesa seca hace que el cilindro se pegue o se rompa, no que engorde en el centro.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-ball',
        step: 2,
        prompt: {
          en: 'Which of these balls is ready to become another shape?',
          es: '¿Cuál de estas bolas está lista para convertirse en otra forma?',
        },
        answer: 'smooth',
        options: [
          {
            id: 'creased',
            label: {
              en: 'The one with a crease across it.',
              es: 'La que tiene una arruga atravesada.',
            },
            reason: {
              en: 'That crease is a crack later, and every shape made from this ball would inherit it.',
              es: 'Esa arruga es una grieta más tarde, y todas las formas hechas con esta bola la heredarían.',
            },
            image: {
              asset: 'checkpoint-ball-creased',
              alt: {
                en: 'A ball of white fondant on a work surface with a single deep crease running across it.',
                es: 'Una bola de fondant blanco sobre la mesa, con una sola arruga profunda que la atraviesa.',
              },
            },
          },
          {
            id: 'smooth',
            label: {
              en: 'The one with no crease anywhere.',
              es: 'La que no tiene ninguna arruga.',
            },
            reason: {
              en: 'Rolled in circles between the palms until nothing shows: this is what the other four shapes start from.',
              es: 'Rodada en círculos entre las palmas hasta que no se ve nada: de aquí salen las otras cuatro formas.',
            },
            image: {
              asset: 'checkpoint-ball-smooth',
              alt: {
                en: 'A ball of white fondant on a work surface, the surface smooth all over with no crease.',
                es: 'Una bola de fondant blanco sobre la mesa, con la superficie lisa por completo y sin arrugas.',
              },
            },
          },
        ],
      },
    ],
  },
};
