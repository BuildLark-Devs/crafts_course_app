import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 18. A wired spray, and the first `advanced` lesson this course has ever had.
 *
 * Three things make the word honest rather than decorative: the wire must enter at the BASE of a
 * flower and never through the face of a petal, which cannot be corrected once it is through; the
 * paste is worked onto a wire thin enough to cut a finger; and the three pieces are assembled into
 * one stem, so a mistake in the first is still visible in the last.
 *
 * **Everything this lesson makes is INEDIBLE, and the paste is fondant.** The wire is the reason.
 * Edibility is declared on `floral-wire` and restated by each decoration; nothing infers it.
 */
export const wiredFlowerSpray: AuthoredLesson = {
  id: 'wired-flower-spray',
  title: { en: 'A wired flower spray', es: 'Un ramo de flores con alambre' },
  objective: {
    en: 'A blossom and a leaf on wire stems, with no wire crossing a petal face, bound into one spray.',
    es: 'Una flor y una hoja sobre tallos de alambre, sin que el alambre cruce la cara de ningún pétalo, atadas en un solo ramo.',
  },
  craft: 'fondant',
  difficulty: 'advanced',
  estimatedMinutes: 60,
  cover: {
    asset: 'wired-flower-spray-cover',
    alt: {
      en: 'A wired blossom, a wired leaf and a small bound spray resting together, the wire stems clearly visible below each piece.',
      es: 'Una flor con alambre, una hoja con alambre y un ramo pequeño atado, juntos, con los tallos de alambre bien visibles bajo cada pieza.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 90, unit: 'g' }, substitutes: [] },
    { material: 'floral-wire', quantity: { amount: 6, unit: 'unit' }, substitutes: [] },
    { material: 'gel-colour', quantity: { amount: 2, unit: 'unit' }, substitutes: [] },
  ],
  tools: ['foam-pad', 'leaf-cutter', 'ball-tool', 'small-brush'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Cut a length of fine wire and turn a tiny hook at one end. The hook is what stops the paste sliding off later.',
        es: 'Corta un trozo de alambre fino y haz un ganchito en un extremo. Ese gancho es lo que impide que la pasta se escurra después.',
      },
      hazards: ['wire'],
      precaution: {
        en: 'A cut wire end is sharp and springs as it is cut. Hold both sides of the cut, keep it away from your face, and pick every offcut up at once rather than leaving it loose on the table.',
        es: 'Un extremo de alambre recién cortado está afilado y salta al cortarlo. Sujeta el alambre por los dos lados del corte, mantenlo lejos de la cara y recoge cada recorte en el momento en vez de dejarlo suelto en la mesa.',
      },
      image: {
        asset: 'wired-flower-spray-1',
        alt: {
          en: 'A length of fine floral wire with a tiny hook turned at one end.',
          es: 'Un trozo de alambre floral fino con un ganchito doblado en un extremo.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Thread a small ball of paste onto the wire and work it down until the hook is buried inside it.',
        es: 'Ensarta una bolita de pasta en el alambre y trabájala hacia abajo hasta que el gancho quede enterrado dentro.',
      },
      hazards: [],
      image: {
        asset: 'wired-flower-spray-2',
        alt: {
          en: 'A small ball of fondant threaded onto a hooked wire and worked down so the hook is buried in it.',
          es: 'Una bolita de fondant ensartada en un alambre con gancho y trabajada hacia abajo para que el gancho quede enterrado dentro.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Shape the ball into a blossom on the wire, thinning the petals outward. The wire enters at the base of the flower and must never come through the face of a petal.',
        es: 'Da forma de flor a la bola sobre el alambre, afinando los pétalos hacia fuera. El alambre entra por la base de la flor y no debe asomar nunca por la cara de un pétalo.',
      },
      hazards: ['wire'],
      precaution: {
        en: 'A cut wire end is sharp and springs as it is cut. Hold both sides of the cut, keep it away from your face, and pick every offcut up at once rather than leaving it loose on the table.',
        es: 'Un extremo de alambre recién cortado está afilado y salta al cortarlo. Sujeta el alambre por los dos lados del corte, mantenlo lejos de la cara y recoge cada recorte en el momento en vez de dejarlo suelto en la mesa.',
      },
      image: {
        asset: 'wired-flower-spray-3',
        alt: {
          en: 'A fondant ball shaped into a blossom on its wire, the petals thinned and the wire entering at the base of the flower rather than through a petal.',
          es: 'Una bola de fondant con forma de flor sobre su alambre, con los pétalos afinados y el alambre entrando por la base de la flor y no por un pétalo.',
        },
      },
      tip: {
        en: 'Once the wire is through a petal there is no correcting it: the hole stays and the paste around it will not close.',
        es: 'Cuando el alambre ha atravesado un pétalo no hay arreglo: el agujero se queda y la pasta de alrededor no vuelve a cerrarse.',
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Hold the finished blossom upright by its stem and leave it to firm hanging, so nothing presses a petal flat.',
        es: 'Sujeta la flor terminada de pie por el tallo y déjala firmarse colgando, para que nada aplaste ningún pétalo.',
      },
      hazards: [],
      durationMinutes: 15,
      image: {
        asset: 'wired-flower-spray-4',
        alt: {
          en: 'A finished wired fondant blossom held upright by its stem, the wire entering cleanly at the base.',
          es: 'Una flor de fondant con alambre terminada y sujeta de pie por el tallo, con el alambre entrando limpio por la base.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'For the leaf, lay a wire along the underside of a cut leaf and press a thin strip of paste over it to hold it.',
        es: 'Para la hoja, coloca un alambre a lo largo del envés de una hoja recortada y aprieta una tira fina de pasta encima para sujetarlo.',
      },
      hazards: [],
      image: {
        asset: 'wired-flower-spray-5',
        alt: {
          en: 'A fondant leaf with a wire laid along its underside and a thin strip of paste pressed over the wire to hold it.',
          es: 'Una hoja de fondant con un alambre colocado por el envés y una tira fina de pasta apretada encima para sujetarlo.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Vein the leaf on its face and let the wire emerge as a stem at its base. The face shows no wire at all.',
        es: 'Marca las nervaduras en la cara de la hoja y deja que el alambre salga como tallo por la base. En la cara no se ve nada de alambre.',
      },
      hazards: [],
      image: {
        asset: 'wired-flower-spray-6',
        alt: {
          en: 'A finished wired fondant leaf, veined on its face with the wire hidden beneath and emerging as a stem at its base.',
          es: 'Una hoja de fondant con alambre terminada, con nervaduras en la cara, el alambre oculto por debajo y saliendo como tallo por la base.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Gather three wired pieces and hold their stems together in one hand’s width before binding anything.',
        es: 'Reúne tres piezas con alambre y sujeta los tallos juntos en el ancho de una mano antes de atar nada.',
      },
      hazards: [],
      image: {
        asset: 'wired-flower-spray-7',
        alt: {
          en: 'Three wired fondant pieces gathered, their stems held together in one hand’s width.',
          es: 'Tres piezas de fondant con alambre reunidas, con los tallos sujetos juntos en el ancho de una mano.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Wrap the stems together from the top down into one stem, and trim the ends level.',
        es: 'Envuelve los tallos juntos de arriba hacia abajo hasta formar uno solo, y recorta las puntas a ras.',
      },
      hazards: ['wire'],
      precaution: {
        en: 'A cut wire end is sharp and springs as it is cut. Hold both sides of the cut, keep it away from your face, and pick every offcut up at once rather than leaving it loose on the table.',
        es: 'Un extremo de alambre recién cortado está afilado y salta al cortarlo. Sujeta el alambre por los dos lados del corte, mantenlo lejos de la cara y recoge cada recorte en el momento en vez de dejarlo suelto en la mesa.',
      },
      image: {
        asset: 'wired-flower-spray-8',
        alt: {
          en: 'A finished bound fondant spray, the stems wrapped together from the top down into a single stem.',
          es: 'Un ramo de fondant atado y terminado, con los tallos envueltos de arriba hacia abajo en un solo tallo.',
        },
      },
      tip: {
        en: 'Nothing in this lesson can be eaten. The paste is fondant, and the wire inside it is why.',
        es: 'Nada de esta lección se puede comer. La pasta es fondant, y el alambre que lleva dentro es el motivo.',
      },
    },
  ],
  produces: ['fondant-wired-blossom', 'fondant-wired-leaf', 'fondant-bound-spray'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'what-the-hook-does',
        step: 2,
        prompt: {
          en: 'What is the hook at the end of the wire for?',
          es: '¿Para qué sirve el gancho del extremo del alambre?',
        },
        answer: 'holds-the-paste',
        options: [
          {
            id: 'holds-the-paste',
            label: {
              en: 'It gives the paste something to hold on to.',
              es: 'Le da a la pasta algo a lo que agarrarse.',
            },
            reason: {
              en: 'A straight wire slides out of dried paste, because nothing inside the flower is gripping it.',
              es: 'Un alambre recto se sale de la pasta seca, porque dentro de la flor no hay nada que lo agarre.',
            },
          },
          {
            id: 'marks-the-top',
            label: {
              en: 'It marks which end is the top.',
              es: 'Marca qué extremo es el de arriba.',
            },
            reason: {
              en: 'The hook is buried out of sight in step two, so it marks nothing anybody can see.',
              es: 'El gancho queda enterrado y fuera de la vista en el segundo paso, así que no marca nada que se pueda ver.',
            },
          },
          {
            id: 'blunts-the-end',
            label: {
              en: 'It blunts the cut end.',
              es: 'Despunta el extremo cortado.',
            },
            reason: {
              en: 'A hooked end is still a cut end, and the hook is inside the flower rather than at the end a hand holds.',
              es: 'Un extremo doblado en gancho sigue siendo un extremo cortado, y el gancho queda dentro de la flor y no en la punta que sujeta la mano.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'where-the-leaf-wire-goes',
        step: 5,
        prompt: {
          en: 'Where does the leaf’s wire sit?',
          es: '¿Dónde va el alambre de la hoja?',
        },
        answer: 'along-the-underside',
        options: [
          {
            id: 'along-the-underside',
            label: {
              en: 'Along the underside, covered by a strip of paste.',
              es: 'A lo largo del envés, tapado por una tira de pasta.',
            },
            reason: {
              en: 'The face is the side a learner sees, so the wire goes on the side they do not and is covered so it cannot work loose.',
              es: 'La cara es el lado que se ve, así que el alambre va por el lado que no se ve y se tapa para que no se suelte.',
            },
          },
          {
            id: 'through-the-middle',
            label: {
              en: 'Through the middle of the leaf, inside the paste.',
              es: 'Por el centro de la hoja, dentro de la pasta.',
            },
            reason: {
              en: 'A leaf rolled thin has no middle to thread a wire through; pushing one in splits it along its length.',
              es: 'Una hoja estirada fina no tiene centro por el que pasar un alambre; meter uno la parte a lo largo.',
            },
          },
          {
            id: 'across-the-face',
            label: {
              en: 'Across the face, to hold the veins.',
              es: 'Cruzando la cara, para sujetar las nervaduras.',
            },
            reason: {
              en: 'Nothing holds a vein: a vein is a mark pressed into the paste, and a wire across the face is the one thing this lesson is built to avoid.',
              es: 'Nada sujeta una nervadura: una nervadura es una marca hecha en la pasta, y un alambre cruzando la cara es justo lo que esta lección está hecha para evitar.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-wire',
        step: 3,
        prompt: {
          en: 'Which blossom has its wire entering at the base?',
          es: '¿Qué flor tiene el alambre entrando por la base?',
        },
        answer: 'hidden',
        options: [
          {
            id: 'showing',
            label: {
              en: 'The one with wire crossing the front of a petal.',
              es: 'La que tiene alambre cruzando la cara de un pétalo.',
            },
            reason: {
              en: 'Pushed through the face, the wire leaves a hole the paste will not close, and the flower cannot be corrected afterwards.',
              es: 'Metido por la cara, el alambre deja un agujero que la pasta no vuelve a cerrar, y la flor ya no tiene arreglo.',
            },
            image: {
              asset: 'checkpoint-wire-showing',
              alt: {
                en: 'A wired fondant blossom with the wire pushed through the face of a petal, the wire crossing the petal and visible on the front of the flower.',
                es: 'Una flor de fondant con alambre metido por la cara de un pétalo, cruzándolo y a la vista por el frente de la flor.',
              },
            },
          },
          {
            id: 'hidden',
            label: {
              en: 'The one with nothing crossing any petal.',
              es: 'La que no tiene nada cruzando ningún pétalo.',
            },
            reason: {
              en: 'Entering at the base puts the wire where the stem would be, which is the only place on a flower where a stem belongs.',
              es: 'Entrando por la base, el alambre queda donde estaría el tallo, que es el único sitio de una flor donde un tallo tiene sentido.',
            },
            image: {
              asset: 'checkpoint-wire-hidden',
              alt: {
                en: 'A wired fondant blossom with the wire entering at the base of the flower, nothing of it crossing any petal face.',
                es: 'Una flor de fondant con el alambre entrando por la base de la flor, sin que nada cruce la cara de ningún pétalo.',
              },
            },
          },
        ],
      },
    ],
  },
};
