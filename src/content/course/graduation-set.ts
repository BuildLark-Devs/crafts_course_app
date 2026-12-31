import type { AuthoredLesson } from '../authoring';

/** Lesson 11. The cap, the scroll and the tassel: three pieces that only make sense together. */
export const graduationSet: AuthoredLesson = {
  id: 'graduation-set',
  title: { en: 'A graduation set', es: 'Un juego de graduación' },
  objective: {
    en: 'A mortarboard whose top stays flat, a scroll that reads as paper, and a tassel that hangs.',
    es: 'Un birrete con la tapa plana, un diploma que parezca papel y una borla que cuelgue.',
  },
  craft: 'fondant',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  cover: {
    asset: 'graduation-set-cover',
    alt: {
      en: 'A fondant mortarboard cap, a rolled diploma and a tassel resting together, the cap sitting square.',
      es: 'Un birrete de fondant, un diploma enrollado y una borla juntos, con el birrete aplomado.',
    },
  },
  materials: [
    {
      material: 'fondant-paste',
      quantity: { amount: 120, unit: 'g' },
      substitutes: [],
    },
    { material: 'gel-colour', quantity: { amount: 1, unit: 'unit' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'craft-knife', 'scissors', 'small-brush'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Colour a piece of paste dark, roll it thin and cut a square with four equal sides.',
        es: 'Tiñe un trozo de pasta de un color oscuro, estíralo fino y corta un cuadrado con los cuatro lados iguales.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'graduation-set-1',
        alt: {
          en: 'A thin square of dark fondant with four equal sides, lying flat.',
          es: 'Un cuadrado fino de fondant oscuro con los cuatro lados iguales, plano sobre la superficie.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Shape a shallow dome from the same paste, about two thirds the square’s width, and smooth it.',
        es: 'Forma una media esfera baja con esa misma pasta, de unos dos tercios del ancho del cuadrado, y alísala.',
      },
      hazards: [],
      image: {
        asset: 'graduation-set-2',
        alt: {
          en: 'A shallow dome of dark fondant, smooth and rounded, resting on a clean surface.',
          es: 'Una media esfera baja de fondant oscuro, lisa y redondeada, sobre una superficie limpia.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Let the square firm before it meets the dome, then lay it on centred, with an equal overhang all round.',
        es: 'Deja que el cuadrado se firme antes de encontrarse con la media esfera y luego apóyalo centrado, con el mismo vuelo por los cuatro lados.',
      },
      hazards: [],
      durationMinutes: 10,
      image: {
        asset: 'graduation-set-3',
        alt: {
          en: 'A firmed fondant square resting centred on a dome, with an equal overhang on every side.',
          es: 'Un cuadrado de fondant ya firme apoyado y centrado sobre una media esfera, con el mismo vuelo por cada lado.',
        },
      },
      tip: {
        en: 'Press it down and the top dishes. Set it on and leave it: the weight is enough.',
        es: 'Si lo aprietas, la tapa se hunde. Apóyalo y déjalo: su propio peso basta.',
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Brush a little water where the two meet and leave them to set without touching the top again.',
        es: 'Pinta con un poco de agua donde se encuentran los dos y déjalos fraguar sin volver a tocar la tapa.',
      },
      hazards: [],
      image: {
        asset: 'graduation-set-4',
        alt: {
          en: 'A fondant square joined to its dome and setting, the square still flat and unbowed where they meet.',
          es: 'Un cuadrado de fondant unido a su media esfera y fraguando, con el cuadrado todavía plano y sin hundirse donde se encuentran.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Stand the cap and look along the top. It should read as a flat plane, not as a lid on a ball.',
        es: 'Pon el birrete de pie y mira la tapa a ras. Tiene que leerse como un plano, no como una tapadera sobre una bola.',
      },
      hazards: [],
      image: {
        asset: 'graduation-set-5',
        alt: {
          en: 'A finished fondant mortarboard standing square, its flat top level and the dome hidden beneath it.',
          es: 'Un birrete de fondant terminado y aplomado, con la tapa plana nivelada y la media esfera escondida debajo.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Roll a small pale sheet, let it firm a little, then roll it in from both short ends until the two rolls meet.',
        es: 'Estira una lámina pequeña y clara, deja que se firme un poco y luego enróllala desde los dos extremos cortos hasta que los dos rollos se junten.',
      },
      hazards: [],
      image: {
        asset: 'graduation-set-6',
        alt: {
          en: 'A small sheet of pale fondant rolled in from both ends into a scroll, the two rolls meeting in the middle.',
          es: 'Una lámina pequeña de fondant claro enrollada desde los dos extremos en forma de diploma, con los dos rollos juntándose en el centro.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Roll several fine threads, lay them together and cut them to one length with the scissors.',
        es: 'Haz varios hilos finos, ponlos juntos y córtalos todos al mismo largo con las tijeras.',
      },
      hazards: [],
      image: {
        asset: 'graduation-set-7',
        alt: {
          en: 'A bundle of fine fondant threads cut to one length and gathered at one end.',
          es: 'Un manojo de hilos finos de fondant cortados al mismo largo y recogidos por un extremo.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Bind the bundle at one end with a narrow band and let the threads hang. Do not press them together below the binding.',
        es: 'Ata el manojo por un extremo con una cinta estrecha y deja que los hilos cuelguen. No los aprietes entre sí por debajo del atado.',
      },
      hazards: [],
      image: {
        asset: 'graduation-set-8',
        alt: {
          en: 'A finished fondant tassel, its threads bound at the top and hanging loose and even below.',
          es: 'Una borla de fondant terminada, con los hilos atados arriba y cayendo sueltos y parejos por debajo.',
        },
      },
      tip: {
        en: 'Threads pressed together read as a cone. Separated, even slightly, they read as a tassel.',
        es: 'Unos hilos apretados entre sí parecen un cono. Separados, aunque sea poco, parecen una borla.',
      },
    },
  ],
  produces: ['fondant-mortarboard', 'fondant-diploma-scroll', 'fondant-tassel'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'when-the-square-goes-on',
        step: 3,
        prompt: {
          en: 'When does the square meet the dome?',
          es: '¿Cuándo se encuentra el cuadrado con la media esfera?',
        },
        answer: 'once-firm',
        options: [
          {
            id: 'once-firm',
            label: {
              en: 'Once the square has firmed.',
              es: 'Cuando el cuadrado ya se ha firmado.',
            },
            reason: {
              en: 'A soft square takes the shape of what is under it, and what is under it is a dome.',
              es: 'Un cuadrado blando toma la forma de lo que tiene debajo, y lo que tiene debajo es una media esfera.',
            },
          },
          {
            id: 'straight-away',
            label: {
              en: 'Straight away, while both are soft.',
              es: 'En seguida, con los dos blandos.',
            },
            reason: {
              en: 'Two soft pieces join better and the top bows, which is the one fault this lesson is built around.',
              es: 'Dos piezas blandas se unen mejor y la tapa se comba, que es justo el fallo sobre el que se construye esta lección.',
            },
          },
          {
            id: 'fully-dry',
            label: {
              en: 'Once the square is dry right through.',
              es: 'Cuando el cuadrado está seco del todo.',
            },
            reason: {
              en: 'Dry right through it will not bond to the dome at all, and the cap comes apart when it is moved.',
              es: 'Seco del todo no se pega a la media esfera, y el birrete se separa en cuanto se mueve.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'why-not-press',
        step: 8,
        prompt: {
          en: 'Why are the tassel’s threads left unpressed below the binding?',
          es: '¿Por qué se dejan sin apretar los hilos de la borla por debajo del atado?',
        },
        answer: 'reads-as-threads',
        options: [
          {
            id: 'reads-as-threads',
            label: {
              en: 'So they still read as separate threads.',
              es: 'Para que sigan leyéndose como hilos sueltos.',
            },
            reason: {
              en: 'Threads pressed together become one cone, and a cone is not a tassel however it is bound at the top.',
              es: 'Unos hilos apretados se convierten en un cono, y un cono no es una borla por mucho que esté atado arriba.',
            },
          },
          {
            id: 'to-dry-faster',
            label: {
              en: 'So they dry faster.',
              es: 'Para que se sequen antes.',
            },
            reason: {
              en: 'They do dry faster apart, but that is a side effect; the reason is what the eye reads.',
              es: 'Sí se secan antes separados, pero eso es un efecto secundario; el motivo es lo que lee el ojo.',
            },
          },
          {
            id: 'to-save-paste',
            label: {
              en: 'To use less paste.',
              es: 'Para gastar menos pasta.',
            },
            reason: {
              en: 'Pressing them changes nothing about how much paste is in them.',
              es: 'Apretarlos no cambia en nada cuánta pasta llevan.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-cap',
        step: 5,
        prompt: {
          en: 'Which cap was set on its dome rather than pressed down onto it?',
          es: '¿Qué birrete se apoyó sobre su media esfera en vez de apretarse contra ella?',
        },
        answer: 'square',
        options: [
          {
            id: 'bowed',
            label: {
              en: 'The one whose top dips in the middle.',
              es: 'El que tiene la tapa hundida por el centro.',
            },
            reason: {
              en: 'Pressing drives the middle of the square down onto the curve, and a dished top reads as a lid on a ball rather than a cap.',
              es: 'Apretar hunde el centro del cuadrado contra la curva, y una tapa ahuecada parece una tapadera sobre una bola y no un birrete.',
            },
            image: {
              asset: 'checkpoint-cap-bowed',
              alt: {
                en: 'A fondant mortarboard pressed down onto its dome, the flat square bowed and dished in the middle.',
                es: 'Un birrete de fondant apretado contra su media esfera, con el cuadrado plano combado y hundido por el centro.',
              },
            },
          },
          {
            id: 'square',
            label: {
              en: 'The one whose top is flat.',
              es: 'El que tiene la tapa plana.',
            },
            reason: {
              en: 'A firmed square set on and left alone keeps its plane, and its own weight is all the join needs.',
              es: 'Un cuadrado ya firme apoyado y sin tocar conserva su plano, y su propio peso es todo lo que la unión necesita.',
            },
            image: {
              asset: 'checkpoint-cap-square',
              alt: {
                en: 'A fondant mortarboard whose square top is flat and level, meeting the dome without sinking into it.',
                es: 'Un birrete de fondant con la tapa cuadrada plana y nivelada, encontrándose con la media esfera sin hundirse en ella.',
              },
            },
          },
        ],
      },
    ],
  },
};
