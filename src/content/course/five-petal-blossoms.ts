import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 8. The five-petal blossom, the small one that fills the gaps, and the cluster they make.
 *
 * The three pieces are one shape at two sizes and then both together, which is why one lesson
 * honestly produces three decorations rather than three lessons producing one each.
 */
export const fivePetalBlossoms: AuthoredLesson = {
  id: 'five-petal-blossoms',
  title: { en: 'Five-petal blossoms', es: 'Flores de cinco pétalos' },
  objective: {
    en: 'An open blossom with a dipped centre, a smaller one to fill the gaps, and a cluster that reads as one piece.',
    es: 'Una flor abierta con el centro hundido, otra más pequeña para rellenar los huecos y un ramillete que se lea como una sola pieza.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  cover: {
    asset: 'five-petal-blossoms-cover',
    alt: {
      en: 'Three small fondant blossoms together: one open five-petal flower, one smaller filler flower and a loose cluster of both.',
      es: 'Tres flores pequeñas de fondant juntas: una flor abierta de cinco pétalos, otra más pequeña de relleno y un ramillete suelto con las dos.',
    },
  },
  materials: [
    {
      material: 'fondant-paste',
      quantity: { amount: 80, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'flower-cutter', 'foam-pad', 'ball-tool'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll the paste thin and even, then brush the loose cornstarch off the top. Powder left on now dries into the finished petal.',
        es: 'Estira la pasta fina y pareja y luego quita la maicena suelta de encima. El polvo que quede ahora se seca dentro del pétalo terminado.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-1',
        alt: {
          en: 'A sheet of pale fondant rolled thin and even, its surface clear of loose cornstarch.',
          es: 'Una lámina de fondant claro estirada fina y pareja, con la superficie limpia de maicena suelta.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Cut a blossom with the cutter, pressing straight down and twisting a few degrees before you lift.',
        es: 'Corta una flor con el cortador, apretando recto hacia abajo y girando unos pocos grados antes de levantar.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-2',
        alt: {
          en: 'A single five-petal blossom cut cleanly from the sheet, lying flat with every petal edge unbroken.',
          es: 'Una flor de cinco pétalos recortada limpiamente de la lámina, plana y con todos los bordes de los pétalos enteros.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Move it onto the foam pad and work each petal rim with the ball tool until the edge thins and ripples very slightly.',
        es: 'Pásala a la almohadilla y trabaja el borde de cada pétalo con el bolillo hasta que se afine y se rice muy ligeramente.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-3',
        alt: {
          en: 'A cut blossom resting on a soft pad, its petal edges thinned and very slightly frilled.',
          es: 'Una flor recortada sobre una almohadilla blanda, con los bordes de los pétalos afinados y algo rizados.',
        },
      },
      tip: {
        en: 'Work from the petal’s edge inward, not from the middle out: the middle is what holds the flower.',
        es: 'Trabaja desde el borde del pétalo hacia dentro, no del centro hacia fuera: el centro es lo que sujeta la flor.',
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Press a shallow round dip into the centre with the small end of the ball tool. The petals lift a little as it goes in.',
        es: 'Hunde un poco el centro con la punta pequeña del bolillo. Los pétalos se levantan un poco al entrar.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-4',
        alt: {
          en: 'A fondant blossom with a shallow round dip pressed into its centre, the petals lifting around it.',
          es: 'Una flor de fondant con un hundido suave y redondo en el centro y los pétalos levantándose alrededor.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Leave it cupped until it firms. A blossom that dries flat reads as a sticker; one that dries cupped reads as a flower.',
        es: 'Déjala ahuecada hasta que endurezca. Una flor que seca plana parece una pegatina; una que seca ahuecada parece una flor.',
      },
      hazards: [],
      durationMinutes: 5,
      image: {
        asset: 'five-petal-blossoms-5',
        alt: {
          en: 'The finished five-petal blossom cupped, its petals raised and its centre dipped, standing as a flower rather than lying flat.',
          es: 'La flor de cinco pétalos terminada y ahuecada, con los pétalos levantados y el centro hundido, de pie como una flor y no tumbada.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Cut a second blossom from the same sheet at about half the size, thin its rims and leave it nearly flat. That is the filler.',
        es: 'Corta de la misma lámina una segunda flor de alrededor de la mitad de tamaño, afínale los bordes y déjala casi plana. Esa es la de relleno.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-6',
        alt: {
          en: 'A much smaller fondant blossom of the same shape, its petals thinned but not cupped.',
          es: 'Una flor de fondant mucho más pequeña con la misma forma, con los pétalos afinados pero sin ahuecar.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Make five or six in both sizes and lay them out loose, none touching, all facing up, until they are firm.',
        es: 'Haz cinco o seis de los dos tamaños y colócalas sueltas, sin que se toquen y todas mirando hacia arriba, hasta que endurezcan.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-7',
        alt: {
          en: 'Five or six fondant blossoms of both sizes laid out loosely, none touching, all facing upward.',
          es: 'Cinco o seis flores de fondant de los dos tamaños colocadas sueltas, sin tocarse y todas mirando hacia arriba.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Gather them into one close cluster, large ones first and small ones into the gaps, so the group reads as a single piece.',
        es: 'Júntalas en un ramillete apretado, primero las grandes y las pequeñas en los huecos, para que el conjunto se lea como una sola pieza.',
      },
      hazards: [],
      image: {
        asset: 'five-petal-blossoms-8',
        alt: {
          en: 'The same blossoms gathered into one close cluster, the small ones filling the gaps between the large ones.',
          es: 'Esas mismas flores reunidas en un ramillete apretado, con las pequeñas rellenando los huecos entre las grandes.',
        },
      },
      tip: {
        en: 'A cluster with no small flowers in it looks like flowers on a plate. The small ones are what make it one thing.',
        es: 'Un ramillete sin flores pequeñas parece flores en un plato. Las pequeñas son lo que lo convierte en una sola cosa.',
      },
    },
  ],
  produces: [
    'fondant-five-petal-blossom',
    'fondant-filler-blossom',
    'fondant-blossom-cluster',
  ],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'how-deep-the-centre',
        step: 4,
        prompt: {
          en: 'How deep is the dip pressed into the centre?',
          es: '¿Cuánto se hunde el centro de la flor?',
        },
        answer: 'shallow',
        options: [
          {
            id: 'shallow',
            label: {
              en: 'Shallow, just enough to lift the petals.',
              es: 'Poco, lo justo para que se levanten los pétalos.',
            },
            reason: {
              en: 'The dip is what cups the flower. Any deeper and it thins the one part that has to hold five petals.',
              es: 'El hundido es lo que ahueca la flor. Más hondo adelgaza justo la parte que tiene que sujetar cinco pétalos.',
            },
          },
          {
            id: 'through',
            label: {
              en: 'All the way through, to make a hole.',
              es: 'Del todo, hasta hacer un agujero.',
            },
            reason: {
              en: 'A hole leaves the petals joined by a rim, and the rim tears the first time the flower is lifted.',
              es: 'Un agujero deja los pétalos unidos solo por un aro, y ese aro se rompe la primera vez que se levanta la flor.',
            },
          },
          {
            id: 'none',
            label: {
              en: 'Not at all; the centre stays flat.',
              es: 'Nada; el centro se queda plano.',
            },
            reason: {
              en: 'A blossom that dries flat reads as a sticker rather than a flower, which is the whole reason the step is there.',
              es: 'Una flor que seca plana parece una pegatina y no una flor, que es justo para lo que está ese paso.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'why-the-pad',
        step: 3,
        prompt: {
          en: 'Why is the blossom moved onto the foam pad before the rims are worked?',
          es: '¿Por qué se pasa la flor a la almohadilla antes de trabajar los bordes?',
        },
        answer: 'gives-way',
        options: [
          {
            id: 'gives-way',
            label: {
              en: 'Because the pad gives way, so the rim thins instead of flattening.',
              es: 'Porque la almohadilla cede, así el borde se afina en vez de aplastarse.',
            },
            reason: {
              en: 'On a hard board the tool has nowhere to push the paste but sideways, which widens the petal instead of thinning its edge.',
              es: 'Sobre una tabla dura la herramienta no tiene a dónde empujar la pasta más que a los lados, lo que ensancha el pétalo en vez de afinarle el borde.',
            },
          },
          {
            id: 'keeps-clean',
            label: {
              en: 'Because it keeps the flower clean.',
              es: 'Porque mantiene la flor limpia.',
            },
            reason: {
              en: 'Cleanliness is the brush’s job, at the start. The pad is there for what it does under pressure.',
              es: 'De la limpieza se encarga el pincel, al principio. La almohadilla está por lo que hace bajo presión.',
            },
          },
          {
            id: 'stops-sticking',
            label: {
              en: 'Because paste does not stick to foam.',
              es: 'Porque la pasta no se pega a la gomaespuma.',
            },
            reason: {
              en: 'It does stick, which is what the cornstarch is for. The pad earns its place by yielding, not by being non-stick.',
              es: 'Sí que se pega, y para eso está la maicena. La almohadilla se gana el sitio por ceder, no por ser antiadherente.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-rim',
        step: 3,
        prompt: {
          en: 'Which blossom had its petal rims thinned?',
          es: '¿A cuál de las dos flores se le afinaron los bordes de los pétalos?',
        },
        answer: 'thin',
        options: [
          {
            id: 'thick',
            label: {
              en: 'The one with blunt edges.',
              es: 'La de bordes romos.',
            },
            reason: {
              en: 'A rim left at the thickness it was cut keeps the edge of the cutter, so the flower looks stamped out rather than grown.',
              es: 'Un borde que se queda con el grosor del corte conserva el filo del cortador, así que la flor parece troquelada en vez de crecida.',
            },
            image: {
              asset: 'checkpoint-petal-thick',
              alt: {
                en: 'A fondant blossom whose petal rims were left thick, the edges blunt and the flower looking stamped out.',
                es: 'Una flor de fondant con los bordes de los pétalos gruesos, romos, y con aspecto de haber sido troquelada.',
              },
            },
          },
          {
            id: 'thin',
            label: {
              en: 'The one whose edges catch the light.',
              es: 'La que tiene los bordes que atrapan la luz.',
            },
            reason: {
              en: 'A thinned rim is what separates a flower from a shape, and it takes a soft surface underneath to get it.',
              es: 'Un borde afinado es lo que distingue una flor de una forma, y para conseguirlo hace falta una superficie blanda debajo.',
            },
            image: {
              asset: 'checkpoint-petal-thin',
              alt: {
                en: 'A fondant blossom whose petal rims are thinned to a fine edge, catching the light along the rim.',
                es: 'Una flor de fondant con los bordes de los pétalos afinados hasta quedar finos, atrapando la luz en el canto.',
              },
            },
          },
        ],
      },
    ],
  },
};
