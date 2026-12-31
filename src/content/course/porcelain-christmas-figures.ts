import type { AuthoredLesson } from '../authoring';

/** Lesson 17. A snowman, a star and a bell. */
export const porcelainChristmasFigures: AuthoredLesson = {
  id: 'porcelain-christmas-figures',
  title: { en: 'Christmas figures', es: 'Figuras de Navidad' },
  objective: {
    en: 'A snowman whose body stays round, a star with five even points, and a bell that is hollow.',
    es: 'Un muñeco de nieve con el cuerpo redondo, una estrella de cinco puntas parejas y una campana hueca.',
  },
  craft: 'cold-porcelain',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  cover: {
    asset: 'porcelain-christmas-figures-cover',
    alt: {
      en: 'A snowman, a star and a bell resting together in white cold porcelain.',
      es: 'Un muñeco de nieve, una estrella y una campana juntos, en porcelanicrón blanco.',
    },
  },
  materials: [
    {
      material: 'cold-porcelain-paste',
      quantity: { amount: 170, unit: 'g' },
      substitutes: [],
    },
    { material: 'cornstarch', quantity: { amount: 5, unit: 'g' }, substitutes: [] },
  ],
  tools: ['ball-tool', 'palette-knife', 'toothpick', 'small-brush'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Roll three balls in descending sizes and make each one smooth. A crease in a snowman reads as a crack.',
        es: 'Haz tres bolas de tamaños decrecientes y deja cada una lisa. Un pliegue en un muñeco de nieve se lee como una grieta.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-1',
        alt: {
          en: 'Three balls of white cold porcelain paste in descending sizes, each rolled smooth.',
          es: 'Tres bolas de pasta de porcelanicrón blanco de tamaños decrecientes, cada una trabajada hasta quedar lisa.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Set the largest down and leave it until its underside has flattened and firmed. It is about to carry the other two.',
        es: 'Apoya la más grande y déjala hasta que la parte de abajo se aplane y se firme. Va a tener que sostener a las otras dos.',
      },
      hazards: [],
      durationMinutes: 12,
      image: {
        asset: 'porcelain-christmas-figures-2',
        alt: {
          en: 'The largest ball set down and resting, its underside flattened and firmed where it meets the surface.',
          es: 'La bola más grande apoyada y en reposo, con la parte de abajo aplanada y firme donde toca la superficie.',
        },
      },
      tip: {
        en: 'This wait is the whole lesson. A body stacked too wet spreads and never comes back round.',
        es: 'Esta espera es toda la lección. Un cuerpo apilado demasiado húmedo se extiende y ya no vuelve a redondearse.',
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Seat the middle ball on the largest with a wet brush and ease the join closed without leaving a ridge.',
        es: 'Asienta la bola mediana sobre la grande con el pincel mojado y cierra la unión sin dejar un reborde.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-3',
        alt: {
          en: 'The middle ball seated on the largest, the join eased closed without a ridge.',
          es: 'La bola mediana asentada sobre la grande, con la unión cerrada sin reborde.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Add the smallest on top and check the figure is plumb from two sides, not one.',
        es: 'Pon la más pequeña encima y comprueba que la figura está a plomo mirándola desde dos lados, no uno.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-4',
        alt: {
          en: 'Three cold-porcelain balls stacked and plumb, the smallest on top, nothing leaning.',
          es: 'Tres bolas de porcelanicrón apiladas y a plomo, la más pequeña arriba, sin que nada se incline.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Leave the snowman standing square to dry. Put nothing on it and move it as little as you can.',
        es: 'Deja el muñeco aplomado secándose. No le pongas nada encima y muévelo lo menos posible.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-5',
        alt: {
          en: 'A finished cold-porcelain snowman standing square, its joins smooth and its body still round.',
          es: 'Un muñeco de nieve de porcelanicrón terminado y aplomado, con las uniones lisas y el cuerpo todavía redondo.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For the star, cut five even points from a thin slab and draw each one out to a clean tip.',
        es: 'Para la estrella, corta cinco puntas parejas de una plancha fina y afila cada una hasta una punta limpia.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-6',
        alt: {
          en: 'A finished cold-porcelain star, five even points cut from a thin slab with each point drawn to a clean tip.',
          es: 'Una estrella de porcelanicrón terminada, con cinco puntas parejas cortadas de una plancha fina y cada una afilada en punta limpia.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'For the bell, work a dome and hollow it from underneath, keeping the wall the same thickness all round.',
        es: 'Para la campana, forma una cúpula y ahuécala desde abajo, manteniendo la pared del mismo grosor en todo el contorno.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-7',
        alt: {
          en: 'A dome of cold porcelain with the inside worked out, the wall an even thickness all round.',
          es: 'Una cúpula de porcelanicrón con el interior vaciado, con la pared de grosor parejo en todo el contorno.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Stand the bell on its rim and level it. A rim that is not level is a bell that rocks for good.',
        es: 'Pon la campana sobre su borde y nivélalo. Un borde que no está nivelado es una campana que se balancea para siempre.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-figures-8',
        alt: {
          en: 'A finished cold-porcelain bell, hollow and open at the bottom, its rim level and its crown smooth.',
          es: 'Una campana de porcelanicrón terminada, hueca y abierta por abajo, con el borde nivelado y la cúpula lisa.',
        },
      },
      tip: {
        en: 'Hollow it before the dome firms. Cold porcelain carves badly and will chip rather than cut.',
        es: 'Ahuécala antes de que la cúpula se firme. El porcelanicrón se talla mal y salta en vez de cortarse.',
      },
    },
  ],
  produces: ['porcelain-snowman', 'porcelain-star', 'porcelain-bell'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'why-even-wall',
        step: 7,
        prompt: {
          en: 'Why is the bell’s wall kept the same thickness all round?',
          es: '¿Por qué se mantiene la pared de la campana del mismo grosor en todo el contorno?',
        },
        answer: 'dries-evenly',
        options: [
          {
            id: 'dries-evenly',
            label: {
              en: 'So it shrinks evenly and the rim stays level.',
              es: 'Para que encoja parejo y el borde siga nivelado.',
            },
            reason: {
              en: 'Thick and thin parts shrink by different amounts, and the difference shows up as a rim that rocks.',
              es: 'Las partes gruesas y finas encogen distinto, y la diferencia se nota en un borde que se balancea.',
            },
          },
          {
            id: 'to-ring',
            label: {
              en: 'So it rings.',
              es: 'Para que suene.',
            },
            reason: {
              en: 'Nothing made of cold porcelain rings. This is a decoration, and the reason is the shape.',
              es: 'Nada hecho de porcelanicrón suena. Esto es una decoración, y el motivo es la forma.',
            },
          },
          {
            id: 'to-use-less',
            label: {
              en: 'To use less paste.',
              es: 'Para gastar menos pasta.',
            },
            reason: {
              en: 'An even wall uses no less paste than an uneven one of the same weight.',
              es: 'Una pared pareja no gasta menos pasta que una desigual del mismo peso.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'check-plumb',
        step: 4,
        prompt: {
          en: 'From how many sides is the stack checked?',
          es: '¿Desde cuántos lados se comprueba el apilado?',
        },
        answer: 'two',
        options: [
          {
            id: 'two',
            label: {
              en: 'Two, at right angles to each other.',
              es: 'Dos, en ángulo recto uno respecto al otro.',
            },
            reason: {
              en: 'A figure leaning directly away from you looks perfectly straight, which is how a lean survives to the end.',
              es: 'Una figura inclinada justo hacia el lado contrario parece recta del todo, y así es como una inclinación llega hasta el final.',
            },
          },
          {
            id: 'one',
            label: {
              en: 'One is enough.',
              es: 'Con uno basta.',
            },
            reason: {
              en: 'One view hides any lean along the line of sight, and that is exactly the lean nobody catches.',
              es: 'Una sola vista esconde cualquier inclinación en la línea de la mirada, que es justo la que nadie pilla.',
            },
          },
          {
            id: 'from-above',
            label: {
              en: 'From above.',
              es: 'Desde arriba.',
            },
            reason: {
              en: 'From above the three balls are concentric circles whether the figure is plumb or not.',
              es: 'Desde arriba las tres bolas son círculos concéntricos esté la figura a plomo o no.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-snowman',
        step: 2,
        prompt: {
          en: 'Which snowman was stacked once its lowest ball had firmed?',
          es: '¿Qué muñeco de nieve se apiló cuando su bola de abajo ya se había firmado?',
        },
        answer: 'round',
        options: [
          {
            id: 'spread',
            label: {
              en: 'The one whose lower body bulges out.',
              es: 'El que tiene el cuerpo de abajo abombado.',
            },
            reason: {
              en: 'Wet paste has no strength of its own, so the weight of the two balls above pushes the lowest one outward and it dries that way.',
              es: 'La pasta húmeda no tiene fuerza propia, así que el peso de las dos bolas de arriba empuja la de abajo hacia fuera y así se seca.',
            },
            image: {
              asset: 'checkpoint-snowman-spread',
              alt: {
                en: 'A cold-porcelain snowman stacked while the paste was still too wet, the lower body spread wide and bulging under the weight.',
                es: 'Un muñeco de nieve de porcelanicrón apilado con la pasta todavía demasiado húmeda, con el cuerpo de abajo extendido y abombado por el peso.',
              },
            },
          },
          {
            id: 'round',
            label: {
              en: 'The one whose every ball is still round.',
              es: 'El que tiene todas las bolas todavía redondas.',
            },
            reason: {
              en: 'A firmed base carries what is put on it, which is why the waiting is a step of its own and not part of the stacking.',
              es: 'Una base ya firme sostiene lo que se le pone encima, y por eso la espera es un paso propio y no parte del apilado.',
            },
            image: {
              asset: 'checkpoint-snowman-round',
              alt: {
                en: 'A cold-porcelain snowman whose lowest ball was firmed before stacking, every ball still round and the figure plumb.',
                es: 'Un muñeco de nieve de porcelanicrón con la bola de abajo firmada antes de apilar, todas las bolas redondas y la figura a plomo.',
              },
            },
          },
        ],
      },
    ],
  },
};
