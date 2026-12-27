import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 2. Cold porcelain: making it, and keeping it.
 *
 * This lesson introduces the first material in the published course that is not food, and the heat
 * hazard that comes with cooking PVA glue.
 *
 * **Almost nothing here could be sourced, and the prose shows it.** The craft literature for cold
 * porcelain is blogs and forum answers; its resting times, its drying times and its shelf life are
 * numbers nobody measured. So this lesson states no durations at all. Each one became something the
 * learner can see or feel instead, which is FR-010 applied rather than promised, and the register
 * records what each unsupported claim turned into. The one measured fact in it — what heating PVA
 * does — came from manufacturers' safety data sheets, and it is the one that matters most.
 *
 * **Every step points at `placeholder-step`, and that is a gap, not a choice.** The real images could
 * not be generated: spec 005's HTTP provider cannot complete a request against the provider, and
 * four separate faults in it were fixed here without getting an image out. So FR-026, one image per
 * step, and FR-027, a cover per lesson, are **unmet**. The prompts for the eight that belong to
 * lesson 1 are written in specs/006-course-content/prompts.md, and the alternative text below is the
 * real text for the picture that is meant to be there, so only the file is missing.
 */
export const coldPorcelainMaking: AuthoredLesson = {
  id: 'cold-porcelain-making',
  title: {
    en: 'Cold porcelain: making it, and keeping it',
    es: 'El porcelanicrón: prepararlo y conservarlo',
  },
  objective: {
    en: 'A smooth white paste that is not food, made on the hob and put away so it stays workable.',
    es: 'Una pasta blanca y lisa que no es comida, hecha al fuego y guardada de modo que siga siendo manejable.',
  },
  craft: 'cold-porcelain',
  difficulty: 'intermediate',
  estimatedMinutes: 50,
  cover: {
    asset: 'cold-porcelain-cover',
    alt: {
      en: 'A wrapped block of smooth white cold porcelain paste beside a saucepan and a palette knife.',
      es: 'Un bloque envuelto de pasta de porcelanicrón blanca y lisa, junto a un cazo y una espátula.',
    },
  },
  materials: [
    { material: 'cornstarch', quantity: { amount: 200, unit: 'g' }, substitutes: [] },
    { material: 'white-glue', quantity: { amount: 200, unit: 'ml' }, substitutes: [] },
    { material: 'mineral-oil', quantity: { amount: 20, unit: 'ml' }, substitutes: [] },
    { material: 'lemon-juice', quantity: { amount: 10, unit: 'ml' }, substitutes: [] },
  ],
  tools: ['saucepan', 'palette-knife', 'smoother'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Put the cornstarch and the white glue into a cold pan and stir them together before any heat goes near them.',
        es: 'Pon la maicena y la cola blanca en un cazo frío y mézclalas antes de que el fuego se acerque siquiera.',
      },
      hazards: [],
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'Cornstarch and white glue being stirred together in an unheated saucepan with a palette knife.',
          es: 'Maicena y cola blanca mezclándose en un cazo sin calentar con una espátula.',
        },
      },
      tip: {
        en: 'Cornstarch and lemon juice are food. The paste they end up in is not, and nothing in this lesson changes that.',
        es: 'La maicena y el zumo de limón son alimentos. La pasta en la que acaban no lo es, y nada en esta lección cambia eso.',
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Stir in the oil and the lemon juice. Keep stirring until there is not a single lump left, because a lump now is a lump for good.',
        es: 'Incorpora el aceite y el zumo de limón removiendo. Sigue hasta que no quede ni un grumo, porque un grumo ahora es un grumo para siempre.',
      },
      hazards: [],
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'Oil and lemon juice being stirred into a pale mixture in a saucepan, the surface smooth and without lumps.',
          es: 'Aceite y zumo de limón incorporándose a una mezcla clara en un cazo, con la superficie lisa y sin grumos.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Put the pan on a low heat and stir without stopping. Take it off the heat the moment it begins to thicken.',
        es: 'Pon el cazo a fuego bajo y remueve sin parar. Retíralo del fuego en cuanto empiece a espesar.',
      },
      hazards: ['heat'],
      precaution: {
        en: 'Keep the heat low and never leave the pan. White glue is safe to handle cold, but heating it dry or hard breaks it down and the vapour it gives off irritates eyes and airways. Open a window, keep your face away from the pan, and do not let it catch on the bottom.',
        es: 'Mantén el fuego bajo y no dejes el cazo solo. La cola blanca se manipula sin riesgo en frío, pero calentarla en seco o con fuerza la descompone y el vapor que suelta irrita los ojos y las vías respiratorias. Abre una ventana, mantén la cara lejos del cazo y no dejes que se agarre al fondo.',
      },
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A saucepan on a low flame with a hand stirring continuously, a window open behind it.',
          es: 'Un cazo a fuego bajo con una mano removiendo sin parar y una ventana abierta detrás.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'It is done when the mass pulls away from the sides of the pan and follows the spoon as one piece instead of running back.',
        es: 'Está lista cuando la masa se despega de las paredes del cazo y sigue a la cuchara en una sola pieza en vez de volver a escurrirse.',
      },
      hazards: [],
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A pale mass lifted clear of the pan wall by a palette knife, holding together in one piece.',
          es: 'Una masa clara despegada de la pared del cazo con una espátula, aguantando unida en una sola pieza.',
        },
      },
      tip: {
        en: 'This is a test you can see, not a time you have to trust. Hobs and pans differ far more than any recipe admits.',
        es: 'Esto es una prueba que se ve, no un tiempo del que haya que fiarse. Los fuegos y los cazos varían mucho más de lo que admite cualquier receta.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Turn it out onto a surface wiped with oil and let it sit until you can hold it without flinching. Then knead it.',
        es: 'Vuélcala sobre una superficie untada con aceite y déjala hasta que puedas sostenerla sin apartar la mano. Entonces amásala.',
      },
      hazards: ['heat'],
      precaution: {
        en: 'It comes out of the pan hot enough to burn. Test it with the back of a finger first, not your palm, and do not hurry this: a burn on the hand you knead with ends the lesson.',
        es: 'Sale del cazo lo bastante caliente como para quemar. Pruébala primero con el dorso de un dedo, no con la palma, y no tengas prisa: una quemadura en la mano con la que amasas acaba la lección.',
      },
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A warm pale mass turned out onto an oiled surface, with the back of a finger testing its heat.',
          es: 'Una masa clara y caliente volcada sobre una superficie aceitada, con el dorso de un dedo probando su temperatura.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Knead until the surface turns even and stops sticking to your hands. While it still sticks, it is not finished.',
        es: 'Amasa hasta que la superficie quede pareja y deje de pegarse a las manos. Mientras siga pegándose, no está terminada.',
      },
      hazards: [],
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'Hands kneading a smooth white paste on an oiled surface, the paste leaving the hands clean.',
          es: 'Unas manos amasando una pasta blanca y lisa sobre una superficie aceitada, dejando las manos limpias.',
        },
      },
      tip: {
        en: 'If it stays sticky however long you work it, there was too much glue for the cornstarch. Knead a little more cornstarch in rather than starting again.',
        es: 'Si sigue pegajosa por mucho que la trabajes, había demasiada cola para la maicena. Incorpórale un poco más de maicena amasando, en vez de empezar de cero.',
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Wrap it in film while it is still warm, pressing the air out as you go, and then let it come down to room temperature wrapped.',
        es: 'Envuélvela en film mientras siga templada, sacando el aire a medida que lo haces, y deja que baje a temperatura ambiente ya envuelta.',
      },
      hazards: [],
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A warm white paste being wrapped tightly in film, the film pressed flat against it to exclude air.',
          es: 'Una pasta blanca templada envolviéndose bien en film, con el film apretado contra ella para dejar fuera el aire.',
        },
      },
      tip: {
        en: 'Air is what dries it. A skin that forms now never kneads back in.',
        es: 'Lo que la reseca es el aire. Una costra que se forme ahora ya no se reincorpora amasando.',
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Store it wrapped, in a closed container, at room temperature. Keep it out of the fridge and out of the freezer. It is ready to work when it gives under your thumb without cracking.',
        es: 'Guárdala envuelta, en un recipiente cerrado y a temperatura ambiente. Ni nevera ni congelador. Estará lista para trabajar cuando ceda bajo el pulgar sin agrietarse.',
      },
      hazards: [],
      image: {
        asset: 'placeholder-step',
        alt: {
          en: 'A wrapped block of white paste inside a closed box on a shelf, well away from a fridge.',
          es: 'Un bloque de pasta blanca envuelto dentro de una caja cerrada en una estantería, lejos de un frigorífico.',
        },
      },
      tip: {
        en: 'Keep it where food is not. It is not poisonous, and that is exactly why it gets mistaken for food — a white paste in a kitchen container looks like something you could eat.',
        es: 'Guárdala donde no haya comida. No es venenosa, y justamente por eso se confunde con comida: una pasta blanca en un recipiente de cocina parece algo que se puede comer.',
      },
    },
  ],
  produces: ['porcelain-disc'],
};
