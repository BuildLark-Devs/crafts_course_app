import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 19. Relief, and paint that stays where it is put.
 *
 * The second `advanced` lesson, and the word is earned by two things a beginner cannot judge: how
 * deep a relief can be pressed before the paste tears at the edges of the impression, and when a
 * piece is dry RIGHT THROUGH rather than dry on the surface. Paint on paste that is dry only on top
 * lifts, and there is no second attempt.
 */
export const porcelainReliefKeepsake: AuthoredLesson = {
  id: 'porcelain-relief-keepsake',
  title: { en: 'Relief and paint', es: 'Relieve y pintura' },
  objective: {
    en: 'An ornament with a hole that hangs true, a panel whose relief stays crisp, and paint that sits where it is put.',
    es: 'Un adorno con un agujero que cuelgue recto, un panel con el relieve nítido y pintura que se quede donde se pone.',
  },
  craft: 'cold-porcelain',
  difficulty: 'advanced',
  estimatedMinutes: 55,
  cover: {
    asset: 'porcelain-relief-keepsake-cover',
    alt: {
      en: 'A hanging ornament, a pressed relief panel and a painted keepsake resting together in cold porcelain.',
      es: 'Un adorno colgante, un panel en relieve y un recuerdo pintado juntos, en porcelanicrón.',
    },
  },
  materials: [
    {
      material: 'cold-porcelain-paste',
      quantity: { amount: 200, unit: 'g' },
      substitutes: [],
    },
    { material: 'acrylic-paint', quantity: { amount: 2, unit: 'unit' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 5, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'veining-tool', 'small-brush', 'palette-knife'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll a slab thicker than a tile. A relief takes depth out of the paste, and what is left under it has to hold.',
        es: 'Estira una plancha más gruesa que una placa. Un relieve quita profundidad a la pasta, y lo que queda debajo tiene que aguantar.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-relief-keepsake-1',
        alt: {
          en: 'A slab of cold porcelain rolled thicker than a tile, its surface flat and unmarked.',
          es: 'Una plancha de porcelanicrón estirada más gruesa que una placa, con la superficie plana y sin marcas.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Press a shape in to a middling depth and lift straight up. Deep enough to read, shallow enough that the edges do not tear.',
        es: 'Marca una forma a media profundidad y levanta recto. Lo bastante hondo para que se lea y lo bastante poco para que los bordes no se desgarren.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-relief-keepsake-2',
        alt: {
          en: 'A shape pressed into a cold-porcelain slab to a middling depth, the impression reading clearly without the paste tearing at its edges.',
          es: 'Una forma marcada en una plancha de porcelanicrón a media profundidad, con la huella clara y sin que la pasta se desgarre en los bordes.',
        },
      },
      tip: {
        en: 'Judging that depth is the hardest thing in this lesson and the reason it is called advanced.',
        es: 'Calcular esa profundidad es lo más difícil de esta lección y el motivo de que se llame avanzada.',
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Cut a disc around the impression and pierce a hole near its top edge, well inside the rim.',
        es: 'Recorta un disco alrededor de la huella y haz un agujero cerca del borde de arriba, bien metido hacia dentro.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-relief-keepsake-3',
        alt: {
          en: 'A disc cut from the cold-porcelain slab with a small hole pierced near its top edge.',
          es: 'Un disco recortado de la plancha de porcelanicrón con un agujero pequeño cerca del borde de arriba.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Smooth the hole from both faces. A hole cleaned from one side only pulls the ornament crooked when it hangs.',
        es: 'Alisa el agujero por las dos caras. Un agujero limpiado por un solo lado tuerce el adorno al colgarlo.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-relief-keepsake-4',
        alt: {
          en: 'A pierced cold-porcelain disc resting alone, its hole clean and its faces smooth.',
          es: 'Un disco de porcelanicrón perforado reposando solo, con el agujero limpio y las caras lisas.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Leave the ornament flat to dry through. That is the first piece: a relief on its face and a clean hole at its top.',
        es: 'Deja el adorno plano hasta que seque del todo. Esa es la primera pieza: un relieve en la cara y un agujero limpio arriba.',
      },
      hazards: [],
      durationMinutes: 15,
      image: {
        asset: 'porcelain-relief-keepsake-5',
        alt: {
          en: 'A finished cold-porcelain hanging ornament, a pressed relief on its face and a clean hole at its top.',
          es: 'Un adorno colgante de porcelanicrón terminado, con un relieve marcado en la cara y un agujero limpio arriba.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For the panel, work a deeper relief across a rectangle, keeping the ground between the raised areas even.',
        es: 'Para el panel, trabaja un relieve más profundo a lo ancho de un rectángulo, manteniendo parejo el fondo entre las zonas altas.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-relief-keepsake-6',
        alt: {
          en: 'A rectangular cold-porcelain panel with a deeper relief worked across it, the raised areas crisp and the ground even.',
          es: 'Un panel rectangular de porcelanicrón con un relieve más profundo trabajado a lo ancho, con las zonas altas nítidas y el fondo parejo.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Dry the panel right through before it is touched again. Dry on the surface is not dry, and the difference is what paint finds out.',
        es: 'Seca el panel del todo antes de volver a tocarlo. Seco por fuera no es seco, y esa diferencia es la que descubre la pintura.',
      },
      hazards: [],
      durationMinutes: 20,
      image: {
        asset: 'porcelain-relief-keepsake-7',
        alt: {
          en: 'A finished cold-porcelain relief panel, fully dry, its raised areas sharp and its surface matte.',
          es: 'Un panel en relieve de porcelanicrón terminado y seco del todo, con las zonas altas vivas y la superficie mate.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Brush thinned colour into the low parts of a dry relief and leave the raised parts pale. One pass, and do not go back over it.',
        es: 'Pinta con color diluido las partes bajas de un relieve seco y deja las altas en tono claro. Una sola pasada, y no vuelvas sobre ella.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-relief-keepsake-8',
        alt: {
          en: 'A finished painted keepsake, colour laid thinly into the low parts of a dry relief with the raised parts left pale.',
          es: 'Un recuerdo pintado terminado, con color aplicado en fino en las partes bajas de un relieve seco y las altas en tono claro.',
        },
      },
      tip: {
        en: 'Acrylic paint is not food, and neither is the paste under it. These pieces are kept.',
        es: 'La pintura acrílica no es comida, y la pasta de debajo tampoco. Estas piezas se guardan.',
      },
    },
  ],
  produces: [
    'porcelain-hanging-ornament',
    'porcelain-pressed-relief',
    'porcelain-painted-keepsake',
  ],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'why-smooth-both-faces',
        step: 4,
        prompt: {
          en: 'Why is the hole smoothed from both faces?',
          es: '¿Por qué se alisa el agujero por las dos caras?',
        },
        answer: 'hangs-true',
        options: [
          {
            id: 'hangs-true',
            label: {
              en: 'So the ornament hangs straight rather than crooked.',
              es: 'Para que el adorno cuelgue recto y no torcido.',
            },
            reason: {
              en: 'Piercing pushes a burr out of the far face, and a thread resting against a burr pulls the whole piece to one side.',
              es: 'Al perforar sale una rebaba por la cara opuesta, y un hilo apoyado contra una rebaba tira de toda la pieza hacia un lado.',
            },
          },
          {
            id: 'to-widen-it',
            label: {
              en: 'To make the hole wider.',
              es: 'Para ensanchar el agujero.',
            },
            reason: {
              en: 'Width is set by what pierced it. Smoothing takes the burr off and leaves the width alone.',
              es: 'El ancho lo marca lo que perforó. Alisar quita la rebaba y deja el ancho igual.',
            },
          },
          {
            id: 'to-dry-faster',
            label: {
              en: 'So the piece dries faster.',
              es: 'Para que la pieza seque antes.',
            },
            reason: {
              en: 'A hole dries whatever is around it; drying is the step after, and it takes as long as it takes.',
              es: 'Un agujero seca igual con lo que tenga alrededor; el secado es el paso siguiente y tarda lo que tarda.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'one-pass-of-paint',
        step: 8,
        prompt: {
          en: 'How many passes does the colour get?',
          es: '¿Cuántas pasadas lleva el color?',
        },
        answer: 'one',
        options: [
          {
            id: 'one',
            label: {
              en: 'One, without going back over it.',
              es: 'Una, sin volver sobre ella.',
            },
            reason: {
              en: 'A second pass lifts the first while it is still wet, and what lifts settles in a blotch rather than in the low parts.',
              es: 'Una segunda pasada levanta la primera mientras sigue húmeda, y lo que se levanta se queda en mancha y no en las partes bajas.',
            },
          },
          {
            id: 'two',
            label: {
              en: 'Two, for an even colour.',
              es: 'Dos, para un color parejo.',
            },
            reason: {
              en: 'Evenness comes from thinning the colour, not from adding another coat on top of a wet one.',
              es: 'Lo parejo viene de diluir el color, no de añadir otra capa sobre una húmeda.',
            },
          },
          {
            id: 'until-covered',
            label: {
              en: 'As many as it takes to cover the relief.',
              es: 'Las que hagan falta para cubrir el relieve.',
            },
            reason: {
              en: 'Covering the relief is the one thing not wanted: the raised parts stay pale, and that contrast is what makes a relief read.',
              es: 'Cubrir el relieve es justo lo que no se busca: las partes altas se quedan claras, y ese contraste es lo que hace que un relieve se lea.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-paint',
        step: 7,
        prompt: {
          en: 'Which relief was painted after it had dried right through?',
          es: '¿Qué relieve se pintó después de secarse del todo?',
        },
        answer: 'even',
        options: [
          {
            id: 'lifted',
            label: {
              en: 'The one whose colour is blotched and lifted.',
              es: 'El que tiene el color manchado y levantado.',
            },
            reason: {
              en: 'Damp paste gives the brush something to move, so the surface comes away with the colour and takes the relief’s edges with it.',
              es: 'La pasta húmeda le da al pincel algo que mover, así que la superficie se va con el color y se lleva por delante los bordes del relieve.',
            },
            image: {
              asset: 'checkpoint-paint-lifted',
              alt: {
                en: 'A cold-porcelain relief painted while the paste was still damp, the colour lifted and blotched where it was brushed.',
                es: 'Un relieve de porcelanicrón pintado con la pasta todavía húmeda, con el color levantado y manchado por donde pasó el pincel.',
              },
            },
          },
          {
            id: 'even',
            label: {
              en: 'The one whose colour sits in the low parts.',
              es: 'El que tiene el color asentado en las partes bajas.',
            },
            reason: {
              en: 'Dry right through, the surface holds still and the thinned colour runs into the low parts on its own, which is the whole effect.',
              es: 'Seco del todo, la superficie se queda quieta y el color diluido corre solo hacia las partes bajas, y en eso consiste todo el efecto.',
            },
            image: {
              asset: 'checkpoint-paint-even',
              alt: {
                en: 'A cold-porcelain relief painted after the paste had dried through, the colour sitting evenly in the low parts.',
                es: 'Un relieve de porcelanicrón pintado después de secarse del todo, con el color asentado de forma pareja en las partes bajas.',
              },
            },
          },
        ],
      },
    ],
  },
};
