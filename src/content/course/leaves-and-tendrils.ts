import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 9. Two leaves and the tendril that goes between them.
 *
 * The one lesson in this unit where the comparison fault is about **timing** rather than pressure:
 * veins pressed into dried paste crack, and nothing about the finished piece says when they were
 * pressed. That is why the fault is worth a picture.
 */
export const leavesAndTendrils: AuthoredLesson = {
  id: 'leaves-and-tendrils',
  title: { en: 'Leaves and tendrils', es: 'Hojas y zarcillos' },
  objective: {
    en: 'A pointed leaf, a round one with veins that fan from its base, and a tendril that holds its curl.',
    es: 'Una hoja apuntada, otra redonda con nervaduras que se abren desde la base y un zarcillo que aguanta el rizo.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  cover: {
    asset: 'leaves-and-tendrils-cover',
    alt: {
      en: 'A pointed leaf, a round veined leaf and a curled tendril laid side by side, all in one soft green.',
      es: 'Una hoja apuntada, una hoja redonda con nervaduras y un zarcillo rizado puestos uno al lado del otro, todos en un mismo verde suave.',
    },
  },
  materials: [
    {
      material: 'fondant-paste',
      quantity: { amount: 70, unit: 'g' },
      substitutes: [],
    },
    { material: 'gel-colour', quantity: { amount: 1, unit: 'unit' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 5, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'leaf-cutter', 'veining-tool', 'foam-pad'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Colour the paste green and roll it thin, leaving a line down the middle a little thicker. That thicker line becomes the spine of each leaf.',
        es: 'Tiñe la pasta de verde y estírala fina, dejando una línea por el centro algo más gruesa. Esa línea más gruesa será el nervio de cada hoja.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-1',
        alt: {
          en: 'A sheet of pale green fondant rolled thin, slightly thicker down a line through its middle.',
          es: 'Una lámina de fondant verde claro estirada fina, algo más gruesa en una línea que la cruza por el centro.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Cut a pointed leaf with the thicker line running down it, so the two edges meet cleanly at the tip.',
        es: 'Corta una hoja apuntada con esa línea más gruesa a lo largo, para que los dos bordes se junten limpios en la punta.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-2',
        alt: {
          en: 'A pointed leaf shape cut from the sheet, its two edges meeting cleanly at the tip.',
          es: 'Una hoja apuntada recortada de la lámina, con los dos bordes uniéndose limpiamente en la punta.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'On the pad, thin the two edges until they ripple very slightly. Leave the spine alone.',
        es: 'Sobre la almohadilla, afina los dos bordes hasta que se ricen muy poco. No toques el nervio.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-3',
        alt: {
          en: 'A cut leaf on a soft pad, its edges thinned so they ripple very slightly.',
          es: 'Una hoja recortada sobre una almohadilla blanda, con los bordes afinados de modo que se rizan muy poco.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Press the central vein first and the side veins out from it, then turn the tip up. Do all of it while the paste is still soft.',
        es: 'Marca primero el nervio central y luego los laterales hacia fuera, y después levanta la punta. Hazlo todo mientras la pasta siga blanda.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-4',
        alt: {
          en: 'A finished pointed leaf with a central vein and side veins pressed from the middle outward, its tip turned up.',
          es: 'Una hoja apuntada terminada con un nervio central y nervios laterales marcados desde el centro hacia fuera, con la punta levantada.',
        },
      },
      tip: {
        en: 'If the paste has already firmed, roll a fresh piece. Veins pressed into dry paste crack along their length and cannot be mended.',
        es: 'Si la pasta ya ha endurecido, estira un trozo nuevo. Las nervaduras marcadas en pasta seca se agrietan a lo largo y no tienen arreglo.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Cut a round leaf from the same sheet, wider than it is long, and thin its edge the same way.',
        es: 'Corta de la misma lámina una hoja redonda, más ancha que larga, y afínale el borde igual.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-5',
        alt: {
          en: 'A round leaf shape cut from the same sheet, wider than it is long, lying flat.',
          es: 'Una hoja redonda recortada de la misma lámina, más ancha que larga, tumbada en plano.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Fan the veins of the round leaf out from its base rather than down its middle, and wave the edge gently with a fingertip.',
        es: 'Abre las nervaduras de la hoja redonda desde la base en abanico, no por el centro, y ondula el borde con la yema del dedo.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-6',
        alt: {
          en: 'A finished round leaf with veins fanning from its base and its edge gently waved.',
          es: 'Una hoja redonda terminada con las nervaduras abriéndose desde la base y el borde suavemente ondulado.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Roll a thread of the same paste long and even, as thin as you can keep it whole.',
        es: 'Haz un hilo de esa misma pasta largo y parejo, tan fino como puedas sin que se rompa.',
      },
      hazards: [],
      image: {
        asset: 'leaves-and-tendrils-7',
        alt: {
          en: 'A thin thread of green fondant rolled out long and even, lying straight.',
          es: 'Un hilo fino de fondant verde estirado largo y parejo, recto sobre la superficie.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Wind the thread around something narrow, let it firm, then slide it off. It should hold the spiral without sagging.',
        es: 'Enrolla el hilo alrededor de algo estrecho, deja que endurezca y luego sácalo. Tiene que mantener la espiral sin caerse.',
      },
      hazards: [],
      durationMinutes: 6,
      image: {
        asset: 'leaves-and-tendrils-8',
        alt: {
          en: 'A fondant thread wound into an open spiral and lifted away, holding its curl without sagging.',
          es: 'Un hilo de fondant enrollado en espiral abierta y ya suelto, que mantiene el rizo sin caerse.',
        },
      },
      tip: {
        en: 'Slide it off too early and it straightens in your hand; leave it too long and it snaps coming off.',
        es: 'Si lo sacas demasiado pronto se endereza en la mano; si lo dejas de más se parte al salir.',
      },
    },
  ],
  produces: ['fondant-pointed-leaf', 'fondant-veined-leaf', 'fondant-tendril'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'which-way-the-veins',
        step: 6,
        prompt: {
          en: 'Which way do the veins of the round leaf run?',
          es: '¿En qué dirección van las nervaduras de la hoja redonda?',
        },
        answer: 'from-the-base',
        options: [
          {
            id: 'from-the-base',
            label: {
              en: 'Fanning out from its base.',
              es: 'Abriéndose en abanico desde la base.',
            },
            reason: {
              en: 'A round leaf has no long spine to run veins along, so they fan from where the stem would be.',
              es: 'Una hoja redonda no tiene un nervio largo por el que ir, así que se abren desde donde estaría el tallo.',
            },
          },
          {
            id: 'down-the-middle',
            label: {
              en: 'Down the middle, as on the pointed leaf.',
              es: 'Por el centro, como en la hoja apuntada.',
            },
            reason: {
              en: 'That is the pointed leaf’s pattern. On a round one it reads as a crease rather than a vein.',
              es: 'Ese es el patrón de la hoja apuntada. En una redonda se lee como un pliegue y no como un nervio.',
            },
          },
          {
            id: 'across',
            label: {
              en: 'Across it, side to side.',
              es: 'De lado a lado, cruzándola.',
            },
            reason: {
              en: 'Nothing in a leaf runs across it, and the eye knows that even when the maker does not.',
              es: 'En una hoja nada va de lado a lado, y el ojo lo sabe aunque quien la hace no.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'when-a-tendril-holds',
        step: 8,
        prompt: {
          en: 'When can the tendril be slid off what it was wound around?',
          es: '¿Cuándo se puede sacar el zarcillo de aquello en lo que se enrolló?',
        },
        answer: 'once-firm',
        options: [
          {
            id: 'once-firm',
            label: {
              en: 'Once it has firmed but before it is brittle.',
              es: 'Cuando ha endurecido pero antes de que esté quebradizo.',
            },
            reason: {
              en: 'Firm enough to keep the spiral, soft enough to come off in one piece: that window is the whole step.',
              es: 'Lo bastante firme para mantener la espiral y lo bastante blando para salir de una pieza: esa ventana es todo el paso.',
            },
          },
          {
            id: 'at-once',
            label: {
              en: 'Straight away, while it is still soft.',
              es: 'En seguida, mientras siga blando.',
            },
            reason: {
              en: 'Soft paste straightens in your hand, so the curl you wound is the curl you lose.',
              es: 'La pasta blanda se endereza en la mano, así que el rizo que enrollaste es el que pierdes.',
            },
          },
          {
            id: 'fully-dry',
            label: {
              en: 'Once it is dry right through.',
              es: 'Cuando está seco del todo.',
            },
            reason: {
              en: 'Dry right through it snaps as it comes off, usually at the tightest turn.',
              es: 'Seco del todo se parte al salir, casi siempre por la vuelta más cerrada.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-veins',
        step: 4,
        prompt: {
          en: 'Which leaf was veined while the paste was still soft?',
          es: '¿A qué hoja se le marcaron las nervaduras con la pasta todavía blanda?',
        },
        answer: 'clean',
        options: [
          {
            id: 'cracked',
            label: {
              en: 'The one whose lines are broken open.',
              es: 'La que tiene las líneas abiertas y rotas.',
            },
            reason: {
              en: 'Paste that has set has nowhere to move, so the tool splits it instead of pressing it, and a split vein cannot be mended.',
              es: 'La pasta ya fraguada no tiene a dónde moverse, así que la herramienta la parte en vez de marcarla, y un nervio partido no tiene arreglo.',
            },
            image: {
              asset: 'checkpoint-vein-cracked',
              alt: {
                en: 'A fondant leaf veined after the paste had dried, the pressed lines broken and cracked open along their length.',
                es: 'Una hoja de fondant con las nervaduras marcadas después de secarse la pasta, con las líneas agrietadas y abiertas a lo largo.',
              },
            },
          },
          {
            id: 'clean',
            label: {
              en: 'The one whose lines are unbroken.',
              es: 'La que tiene las líneas enteras.',
            },
            reason: {
              en: 'Soft paste moves aside and closes behind the tool, which is why the step says to do it while it is still soft.',
              es: 'La pasta blanda se aparta y se vuelve a cerrar tras la herramienta, y por eso el paso dice que se haga mientras siga blanda.',
            },
            image: {
              asset: 'checkpoint-vein-clean',
              alt: {
                en: 'A fondant leaf veined while the paste was still soft, the lines pressed smooth and unbroken from the middle outward.',
                es: 'Una hoja de fondant con las nervaduras marcadas con la pasta aún blanda, con las líneas lisas y enteras desde el centro hacia fuera.',
              },
            },
          },
        ],
      },
    ],
  },
};
