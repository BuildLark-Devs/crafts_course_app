import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 3. Colour.
 *
 * A fondant lesson that names what changes in cold porcelain rather than pretending to be both.
 * A lesson declares one craft, and research D8's craft-agnostic lesson is not representable; the
 * comment on DECORATIONS records why the unit was reduced instead of the model bent.
 */
export const colourBasics: AuthoredLesson = {
  id: 'colour-basics',
  title: { en: 'Colour', es: 'El color' },
  objective: {
    en: 'An even colour all through the paste, mixed so it does not go blotchy or sticky.',
    es: 'Un color parejo en toda la pasta, mezclado de modo que no quede a manchas ni se ponga pegajosa.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  cover: {
    asset: 'colour-basics-cover',
    alt: {
      en: 'Three balls of fondant in graded shades of the same colour, lined up on a pale board.',
      es: 'Tres bolas de fondant en tonos graduados del mismo color, alineadas sobre una tabla clara.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 200, unit: 'g' }, substitutes: [] },
    { material: 'gel-colour', substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['toothpick', 'smoother'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Knead the paste soft first. Colour will not spread evenly through paste that is still stiff.',
        es: 'Amasa la pasta hasta ablandarla. El color no se reparte parejo en una pasta que sigue dura.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-1',
        alt: {
          en: 'Hands working a ball of white fondant until it gives easily under the fingers.',
          es: 'Unas manos trabajando una bola de fondant blanco hasta que cede con facilidad bajo los dedos.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Dip the tip of a toothpick in the gel and wipe it onto the paste. Use the toothpick once and take a fresh one if you need more.',
        es: 'Moja la punta de un palillo en el gel y límpialo sobre la pasta. Usa el palillo una sola vez y coge otro si necesitas más.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-2',
        alt: {
          en: 'A toothpick tip carrying a small bead of coloured gel, touching the surface of white paste.',
          es: 'La punta de un palillo con una gotita de gel de color, tocando la superficie de la pasta blanca.',
        },
      },
      tip: {
        en: 'Going back into the pot with a used toothpick is how a whole pot of colour gets spoiled.',
        es: 'Volver al bote con un palillo ya usado es la forma de estropear un bote entero de color.',
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Fold the paste over the colour before you knead, so the gel is inside and not on your hands.',
        es: 'Dobla la pasta sobre el color antes de amasar, para que el gel quede dentro y no en tus manos.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-3',
        alt: {
          en: 'A ball of paste folded closed over a streak of coloured gel, hiding it inside.',
          es: 'Una bola de pasta doblada sobre una veta de gel de color, escondiéndola dentro.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Knead until there is not a streak left. Cut the ball in half to check: the cut face shows streaks the outside hides.',
        es: 'Amasa hasta que no quede ni una veta. Corta la bola por la mitad para comprobarlo: la cara del corte enseña las vetas que el exterior esconde.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-4',
        alt: {
          en: 'A ball of coloured paste cut in half, the cut face an even colour with no streaks.',
          es: 'Una bola de pasta de color cortada por la mitad, con la cara del corte de un color parejo y sin vetas.',
        },
      },
      tip: {
        en: 'This is the test worth keeping. A surface can look finished while the middle is still marbled.',
        es: 'Esta es la prueba que vale la pena recordar. La superficie puede parecer terminada mientras el centro sigue veteado.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'If the paste turned sticky, work in a little cornstarch until it stops clinging to your hands.',
        es: 'Si la pasta se ha puesto pegajosa, incorpórale un poco de maicena hasta que deje de pegarse a las manos.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-5',
        alt: {
          en: 'A dusting of cornstarch being worked into a ball of coloured paste that was sticking.',
          es: 'Un poco de maicena incorporándose a una bola de pasta de color que se pegaba.',
        },
      },
      tip: {
        en: 'Gel adds moisture. That is the whole reason a coloured paste behaves differently from the white one you started with.',
        es: 'El gel aporta humedad. Esa es toda la razón de que una pasta de color se comporte distinto de la blanca con la que empezaste.',
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For a lighter shade, knead a piece of the coloured paste into a larger piece of plain paste rather than starting again with less gel.',
        es: 'Para un tono más claro, amasa un trozo de la pasta de color dentro de un trozo mayor de pasta sin teñir, en vez de empezar de nuevo con menos gel.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-6',
        alt: {
          en: 'A small piece of deeply coloured paste being folded into a much larger ball of white paste.',
          es: 'Un trozo pequeño de pasta muy coloreada doblándose dentro de una bola bastante mayor de pasta blanca.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Make the whole range you need in one sitting, from the same coloured batch, so the shades belong to each other.',
        es: 'Prepara de una vez toda la gama que necesites, a partir del mismo lote de color, para que los tonos se correspondan entre sí.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-7',
        alt: {
          en: 'Four balls of paste in a graded range from pale to deep, arranged in order.',
          es: 'Cuatro bolas de pasta en una gama graduada de claro a intenso, ordenadas.',
        },
      },
      tip: {
        en: 'Matching a shade you mixed last week is far harder than mixing the whole range today.',
        es: 'Igualar un tono que mezclaste la semana pasada es mucho más difícil que mezclar hoy la gama entera.',
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Wrap each shade separately and keep them as you kept the plain paste: sealed, cool, dark, out of the fridge.',
        es: 'Envuelve cada tono por separado y guárdalos como guardaste la pasta sin teñir: herméticos, frescos, a oscuras y fuera de la nevera.',
      },
      hazards: [],
      image: {
        asset: 'colour-basics-8',
        alt: {
          en: 'Four wrapped balls of coloured paste in a lidded box, each one wrapped on its own.',
          es: 'Cuatro bolas de pasta de color envueltas en una caja con tapa, cada una envuelta por separado.',
        },
      },
      tip: {
        en: 'In cold porcelain the method is the same but the colourant is not: acrylic paint, not food colour, and it dries a shade darker than it looks wet.',
        es: 'En porcelanicrón el método es el mismo pero el colorante no: pintura acrílica, no colorante alimentario, y seca un tono más oscuro de lo que parece en húmedo.',
      },
    },
  ],
  produces: ['fondant-colour-strip'],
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
        id: 'colour-all-through',
        step: 4,
        prompt: {
          en: 'How do you check the colour has gone all the way through?',
          es: '¿Cómo compruebas que el color llegó hasta el centro?',
        },
        answer: 'cut-in-half',
        options: [
          {
            id: 'cut-in-half',
            label: {
              en: 'Cut the ball in half and look at the cut face.',
              es: 'Corta la bola por la mitad y mira la cara del corte.',
            },
            reason: {
              en: 'The cut face shows the streaks the outside hides. A surface can look finished while the middle is still marbled.',
              es: 'La cara del corte enseña las vetas que el exterior esconde. La superficie puede parecer terminada mientras el centro sigue veteado.',
            },
          },
          {
            id: 'look-at-surface',
            label: {
              en: 'Look at the outside until no streak shows.',
              es: 'Mira el exterior hasta que no se vea ninguna veta.',
            },
            reason: {
              en: 'That is exactly the surface that hides the streaks, which is why the ball gets cut.',
              es: 'Esa es justo la superficie que esconde las vetas, y por eso la bola se corta.',
            },
          },
          {
            id: 'hold-to-light',
            label: {
              en: 'Hold it up to the light.',
              es: 'Ponla a contraluz.',
            },
            reason: {
              en: 'A ball of paste is not translucent enough for light to tell you anything.',
              es: 'Una bola de pasta no es lo bastante translúcida para que la luz diga nada.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'fresh-toothpick',
        step: 2,
        prompt: {
          en: 'You need a little more gel. What do you do with the toothpick?',
          es: 'Hace falta un poco más de gel. ¿Qué haces con el palillo?',
        },
        answer: 'fresh-one',
        options: [
          {
            id: 'fresh-one',
            label: {
              en: 'Take a fresh one.',
              es: 'Coges uno nuevo.',
            },
            reason: {
              en: 'Going back into the pot with a used toothpick is how a whole pot of colour gets spoiled, and the pot outlasts the piece by months.',
              es: 'Volver al bote con un palillo usado es como se estropea un bote entero de color, y el bote dura meses más que la pieza.',
            },
          },
          {
            id: 'same-one',
            label: {
              en: 'Use the same one again.',
              es: 'Usas el mismo otra vez.',
            },
            reason: {
              en: 'It has been in the paste, and whatever is now on it goes into the pot with it.',
              es: 'Ya estuvo en la pasta, y todo lo que lleva encima entra al bote con él.',
            },
          },
          {
            id: 'wipe-and-reuse',
            label: {
              en: 'Wipe it and use it again.',
              es: 'Lo limpias y lo vuelves a usar.',
            },
            reason: {
              en: 'Wiping is not cleaning, and the pot cannot be inspected once it is spoiled.',
              es: 'Limpiar de pasada no es limpiar, y el bote ya no se puede revisar una vez estropeado.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-is-even',
        step: 4,
        prompt: {
          en: 'Which of these is coloured all the way through?',
          es: '¿Cuál de estas tiene el color hasta el centro?',
        },
        answer: 'even',
        options: [
          {
            id: 'streaked',
            label: {
              en: 'The one with veins across the cut face.',
              es: 'La que tiene vetas en la cara del corte.',
            },
            reason: {
              en: 'This is what the cut is for: the outside looked finished and the middle was still marbled.',
              es: 'Para esto sirve el corte: por fuera parecía terminada y el centro seguía veteado.',
            },
            image: {
              asset: 'checkpoint-colour-streaked',
              alt: {
                en: 'A ball of pink fondant cut in half, the cut face marbled with pale streaks and darker veins.',
                es: 'Una bola de fondant rosa cortada por la mitad, con la cara del corte veteada de franjas claras y vetas más oscuras.',
              },
            },
          },
          {
            id: 'even',
            label: {
              en: 'The one that is one colour across the cut.',
              es: 'La que es de un solo color en todo el corte.',
            },
            reason: {
              en: 'One even colour on the cut face, and clean hands: the gel was folded inside before it was kneaded.',
              es: 'Un color parejo en la cara del corte, y las manos limpias: el gel se dobló dentro antes de amasar.',
            },
            image: {
              asset: 'checkpoint-colour-even',
              alt: {
                en: 'A ball of pink fondant cut in half, the cut face one even colour all the way through.',
                es: 'Una bola de fondant rosa cortada por la mitad, con la cara del corte de un color parejo en todo su espesor.',
              },
            },
          },
        ],
      },
    ],
  },
};
