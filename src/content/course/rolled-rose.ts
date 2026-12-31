import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 7. The rolled rose, the bud it passes through, and a leaf to set beside it.
 *
 * The first lesson that produces **three** decorations, and the shape of it is the teaching: a
 * rosebud is not a different piece from a rose, it is a rose stopped at step 4. A learner who
 * follows the steps ends up with all three, which is what FR-004 asks of every lesson here and what
 * no gate can check.
 */
export const rolledRose: AuthoredLesson = {
  id: 'rolled-rose',
  title: { en: 'The rolled rose', es: 'La rosa enrollada' },
  objective: {
    en: 'A rose whose centre stays closed and whose outer petals open, the bud it passes through on the way, and a leaf to set beside them.',
    es: 'Una rosa con el centro bien cerrado y los pétalos exteriores abiertos, el capullo por el que pasa de camino y una hoja para ponerla al lado.',
  },
  craft: 'fondant',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  cover: {
    asset: 'rolled-rose-cover',
    alt: {
      en: 'A finished fondant rose, a closed rosebud and a single veined leaf resting together, the rose’s outer petals easing open.',
      es: 'Una rosa de fondant terminada, un capullo cerrado y una hoja con nervaduras juntos, con los pétalos exteriores de la rosa abriéndose poco a poco.',
    },
  },
  materials: [
    {
      material: 'fondant-paste',
      quantity: { amount: 120, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
    { material: 'gel-colour', quantity: { amount: 1, unit: 'unit' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'foam-pad', 'palette-knife', 'veining-tool'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll a ball of conditioned paste between your palms until no crease shows anywhere on it. A crease here becomes a split in a petal later.',
        es: 'Haz una bola con la pasta ya trabajada entre las palmas hasta que no se le vea ningún pliegue. Un pliegue aquí acaba siendo una grieta en un pétalo.',
      },
      hazards: [],
      image: {
        asset: 'rolled-rose-1',
        alt: {
          en: 'A smooth ball of pale fondant with no crease anywhere on its surface.',
          es: 'Una bola lisa de fondant claro, sin un solo pliegue en la superficie.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Roll the ball out into a log about a finger long, keeping it the same thickness from end to end.',
        es: 'Estira la bola hasta formar un cilindro del largo de un dedo, con el mismo grosor de punta a punta.',
      },
      hazards: [],
      durationMinutes: 2,
      image: {
        asset: 'rolled-rose-2',
        alt: {
          en: 'An even log of fondant about a finger long, the same thickness at both ends.',
          es: 'Un cilindro parejo de fondant del largo de un dedo, con el mismo grosor en los dos extremos.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Flatten the log into a long ribbon on the foam pad, then thin one long edge until it is almost see-through. That thin edge is the top of every petal.',
        es: 'Aplasta el cilindro sobre la almohadilla hasta dejar una cinta larga y luego afina uno de los bordes largos hasta que casi se transparente. Ese borde fino es el remate de todos los pétalos.',
      },
      hazards: [],
      image: {
        asset: 'rolled-rose-3',
        alt: {
          en: 'A long fondant ribbon with one long edge thinned until it is almost translucent and slightly frilled.',
          es: 'Una cinta larga de fondant con uno de los bordes largos afinado hasta quedar casi translúcido y algo rizado.',
        },
      },
      tip: {
        en: 'Thin only the one edge. Thinning both leaves nothing to hold the rose together at the base.',
        es: 'Afina solo ese borde. Si afinas los dos no queda nada que sujete la rosa por abajo.',
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Roll the first two turns tightly on themselves, thin edge upward, so the centre closes on itself. Pinch the base and cut it away here and you have a rosebud.',
        es: 'Enrolla las dos primeras vueltas bien apretadas, con el borde fino hacia arriba, para que el centro se cierre sobre sí mismo. Si pellizcas la base y la cortas aquí, ya tienes un capullo.',
      },
      hazards: [],
      image: {
        asset: 'rolled-rose-4',
        alt: {
          en: 'The thinned ribbon rolled tightly for its first two turns, forming a closed cone with the thin edge at the top.',
          es: 'La cinta afinada enrollada bien apretada en sus dos primeras vueltas, formando un cono cerrado con el borde fino arriba.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Stand the bud on its own and check it: tight to the centre, with only the top edge parted. That is the first of the three pieces finished.',
        es: 'Pon el capullo de pie y compruébalo: apretado hasta el centro y con solo el borde de arriba entreabierto. Esa es la primera de las tres piezas, ya terminada.',
      },
      hazards: [],
      image: {
        asset: 'rolled-rose-5',
        alt: {
          en: 'A closed fondant rosebud standing alone, still tight, its top edge barely parted.',
          es: 'Un capullo de rosa de fondant de pie y solo, todavía apretado, con el borde superior apenas entreabierto.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For the rose, carry the ribbon on round in looser turns, easing each one outward as you go. Trim the base flat so it stands.',
        es: 'Para la rosa, sigue dando vueltas con la cinta más sueltas, abriendo cada una un poco hacia fuera. Recorta la base en plano para que se tenga de pie.',
      },
      hazards: [],
      durationMinutes: 6,
      image: {
        asset: 'rolled-rose-6',
        alt: {
          en: 'The ribbon continued around the closed centre in looser turns, the outer petals standing away from it.',
          es: 'La cinta siguiendo alrededor del centro cerrado en vueltas más sueltas, con los pétalos exteriores separándose de él.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Stand the rose square and leave it. The centre should still be closed when the outer petals have opened.',
        es: 'Pon la rosa aplomada y déjala. El centro tiene que seguir cerrado cuando los pétalos exteriores ya se hayan abierto.',
      },
      hazards: [],
      image: {
        asset: 'rolled-rose-7',
        alt: {
          en: 'The finished fondant rose standing square on its trimmed base, its centre closed and its outer petals open.',
          es: 'La rosa de fondant terminada, aplomada sobre su base recortada, con el centro cerrado y los pétalos exteriores abiertos.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Colour a small piece of paste green, shape it into an oval, press veins from the centre outward with the veining tool and curl the tip up. Vein it while it is still soft.',
        es: 'Tiñe de verde un trocito de pasta, dale forma de óvalo, marca las nervaduras desde el centro hacia fuera con el marcador y curva la punta hacia arriba. Márcalas mientras siga blanda.',
      },
      hazards: [],
      image: {
        asset: 'rolled-rose-8',
        alt: {
          en: 'A small green fondant oval with fine veins pressed from the centre outward and the tip curled upward.',
          es: 'Un óvalo pequeño de fondant verde con nervaduras finas marcadas desde el centro hacia fuera y la punta curvada hacia arriba.',
        },
      },
      tip: {
        en: 'In cold porcelain the rose works the same way, but the paste firms faster, so roll the ribbon before you thin it.',
        es: 'En porcelanicrón la rosa sale igual, pero la pasta endurece antes, así que enrolla la cinta antes de afinarla.',
      },
    },
  ],
  produces: ['fondant-rolled-rose', 'fondant-rosebud', 'fondant-rose-leaf'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'how-wide-the-ribbon',
        step: 3,
        prompt: {
          en: 'How wide should the ribbon be before you start rolling?',
          es: '¿Cómo de ancha debe quedar la cinta antes de empezar a enrollar?',
        },
        answer: 'as-tall-as-the-rose',
        options: [
          {
            id: 'as-tall-as-the-rose',
            label: {
              en: 'As wide as the rose is to be tall.',
              es: 'Tan ancha como de alta vaya a ser la rosa.',
            },
            reason: {
              en: 'The ribbon’s width becomes the height of the finished rose, because every petal is the same strip turned round.',
              es: 'El ancho de la cinta se convierte en la altura de la rosa terminada, porque cada pétalo es esa misma tira dando la vuelta.',
            },
          },
          {
            id: 'as-wide-as-possible',
            label: {
              en: 'As wide as the paste will go.',
              es: 'Todo lo ancha que dé la pasta.',
            },
            reason: {
              en: 'A ribbon wider than the rose needs leaves a skirt of paste at the base with nothing to do but tear.',
              es: 'Una cinta más ancha de lo que pide la rosa deja un faldón de pasta en la base que solo sirve para romperse.',
            },
          },
          {
            id: 'narrow',
            label: {
              en: 'Narrow, so the petals stay small.',
              es: 'Estrecha, para que los pétalos queden pequeños.',
            },
            reason: {
              en: 'Too narrow and there is no height to ease outward, so the rose stays a bud whether you want one or not.',
              es: 'Si es demasiado estrecha no hay altura que abrir hacia fuera, así que la rosa se queda en capullo lo quieras o no.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'which-edge-is-thinned',
        step: 3,
        prompt: {
          en: 'Which edge of the ribbon gets thinned?',
          es: '¿Qué borde de la cinta se afina?',
        },
        answer: 'one-long-edge',
        options: [
          {
            id: 'one-long-edge',
            label: {
              en: 'One long edge only.',
              es: 'Solo uno de los bordes largos.',
            },
            reason: {
              en: 'That edge becomes the top of every petal, and the thick edge left opposite it is what holds the rose together at the base.',
              es: 'Ese borde se convierte en el remate de todos los pétalos, y el borde grueso que queda enfrente es lo que sujeta la rosa por abajo.',
            },
          },
          {
            id: 'both-long-edges',
            label: {
              en: 'Both long edges.',
              es: 'Los dos bordes largos.',
            },
            reason: {
              en: 'Thin both and there is nothing left to pinch at the base, so the rose comes apart as you trim it.',
              es: 'Si afinas los dos no queda nada que pellizcar en la base y la rosa se deshace al recortarla.',
            },
          },
          {
            id: 'the-short-ends',
            label: {
              en: 'The two short ends.',
              es: 'Los dos extremos cortos.',
            },
            reason: {
              en: 'The short ends are the start and finish of the spiral; thinning them changes nothing a learner can see.',
              es: 'Los extremos cortos son el principio y el final de la espiral; afinarlos no cambia nada que se note.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-centre',
        step: 4,
        prompt: {
          en: 'Which rose was rolled tightly enough at the centre?',
          es: '¿Cuál de las dos rosas se enrolló con el centro bien apretado?',
        },
        answer: 'tight',
        options: [
          {
            id: 'loose',
            label: {
              en: 'The one with a hole showing down into its middle.',
              es: 'La que deja ver un hueco hasta el centro.',
            },
            reason: {
              en: 'The first two turns were rolled loosely, so the centre never closed on itself and the rose gapes however well the outer petals sit.',
              es: 'Las dos primeras vueltas se enrollaron flojas, así que el centro nunca se cerró sobre sí mismo y la rosa queda abierta por bien que sienten los pétalos exteriores.',
            },
            image: {
              asset: 'checkpoint-rose-loose',
              alt: {
                en: 'A fondant rose whose centre gapes open, a hole showing down into the middle of it.',
                es: 'Una rosa de fondant con el centro abierto, dejando ver un hueco hasta la mitad.',
              },
            },
          },
          {
            id: 'tight',
            label: {
              en: 'The one whose middle is closed.',
              es: 'La que tiene el centro cerrado.',
            },
            reason: {
              en: 'Two tight turns first, looser turns after: that order is the whole of a rose with a closed centre.',
              es: 'Primero dos vueltas apretadas y luego las sueltas: en ese orden está todo lo que hace falta para una rosa con el centro cerrado.',
            },
            image: {
              asset: 'checkpoint-rose-tight',
              alt: {
                en: 'A fondant rose whose innermost turn meets itself with no gap, its outer petals easing open evenly.',
                es: 'Una rosa de fondant cuya vuelta más interior se cierra sobre sí misma sin hueco, con los pétalos exteriores abriéndose de forma pareja.',
              },
            },
          },
        ],
      },
    ],
  },
};
