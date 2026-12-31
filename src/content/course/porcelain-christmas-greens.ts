import type { AuthoredLesson } from '../authoring';

/** Lesson 16. Holly, pine and a pinecone: the greens a Christmas piece is built around. */
export const porcelainChristmasGreens: AuthoredLesson = {
  id: 'porcelain-christmas-greens',
  title: { en: 'Christmas greens', es: 'Verdes de Navidad' },
  objective: {
    en: 'A holly sprig whose berries sit down into it, a pine sprig with needles, and a pinecone in rows.',
    es: 'Una ramita de acebo con las bayas asentadas, una ramita de pino con agujas y una piña por hileras.',
  },
  craft: 'cold-porcelain',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  cover: {
    asset: 'porcelain-christmas-greens-cover',
    alt: {
      en: 'A holly sprig with berries, a pine sprig and a pinecone resting together, the greens deep and the berries dark red.',
      es: 'Una ramita de acebo con bayas, una ramita de pino y una piña juntas, con los verdes intensos y las bayas rojo oscuro.',
    },
  },
  materials: [
    {
      material: 'cold-porcelain-paste',
      quantity: { amount: 150, unit: 'g' },
      substitutes: [],
    },
    { material: 'gel-colour', quantity: { amount: 2, unit: 'unit' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 5, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'leaf-cutter', 'veining-tool', 'scissors'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Knead the colour right through the paste until no streak is left. A streak in cold porcelain darkens as it dries and cannot be fixed after.',
        es: 'Amasa el color por toda la pasta hasta que no quede ni una veta. Una veta en porcelanicrón se oscurece al secar y después no tiene arreglo.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-1',
        alt: {
          en: 'A ball of deep green cold porcelain paste, kneaded until the colour runs right through with no streak.',
          es: 'Una bola de pasta de porcelanicrón verde intenso, amasada hasta que el color la atraviesa sin una sola veta.',
        },
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Roll the green paste into a thin even sheet. Holly leaves are thin, and a thick one reads as a different plant.',
        es: 'Estira la pasta verde en una lámina fina y pareja. Las hojas de acebo son finas, y una gruesa parece de otra planta.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-2',
        alt: {
          en: 'Deep green cold porcelain rolled into a thin, even sheet.',
          es: 'Porcelanicrón verde intenso estirado en una lámina fina y pareja.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Cut a holly leaf with points evenly spaced down both sides. Uneven points are the first thing the eye catches.',
        es: 'Corta una hoja de acebo con las puntas repartidas por igual a los dos lados. Unas puntas desiguales son lo primero que capta el ojo.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-3',
        alt: {
          en: 'A holly leaf shape cut from the green sheet, its points sharp and evenly spaced down both sides.',
          es: 'Una hoja de acebo recortada de la lámina verde, con las puntas vivas y repartidas por igual a los dos lados.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Press a central vein down the leaf and turn each point slightly out of the plane, so it does not read as flat.',
        es: 'Marca un nervio central a lo largo de la hoja y saca cada punta un poco del plano, para que no se lea plana.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-4',
        alt: {
          en: 'A cut holly leaf with a central vein pressed down its length and each point turned slightly out of the plane.',
          es: 'Una hoja de acebo recortada con un nervio central marcado a lo largo y cada punta sacada un poco del plano.',
        },
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Join two leaves at the stem and bed three red berries into the join while the leaves are still damp.',
        es: 'Une dos hojas por el tallo y asienta tres bayas rojas en la unión mientras las hojas sigan húmedas.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-5',
        alt: {
          en: 'A finished holly sprig: two veined leaves joined at the stem with three dark red berries set where they meet.',
          es: 'Una ramita de acebo terminada: dos hojas con nervaduras unidas por el tallo y tres bayas rojo oscuro puestas donde se juntan.',
        },
      },
      tip: {
        en: 'Damp, not wet. Berries set on dry leaves sit proud, and anything that sits proud eventually falls off.',
        es: 'Húmedas, no mojadas. Las bayas puestas sobre hojas secas quedan en alto, y lo que queda en alto acaba cayéndose.',
      },
    },
    {
      position: 6,
      instruction: {
        en: 'For the pine, roll a slim stem and press fine needles outward along both sides with the scissors, closer together near the tip.',
        es: 'Para el pino, haz un tallo fino y marca agujas hacia fuera a los dos lados con las tijeras, más juntas hacia la punta.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-6',
        alt: {
          en: 'A finished pine sprig: a slim stem with fine needles pressed outward along both sides, denser at the tip.',
          es: 'Una ramita de pino terminada: un tallo fino con agujas marcadas hacia fuera a los dos lados, más densas en la punta.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'For the cone, shape a brown cone and cut the first row of scales near the base, lifting each one outward.',
        es: 'Para la piña, forma un cono marrón y corta la primera hilera de escamas cerca de la base, levantando cada una hacia fuera.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-7',
        alt: {
          en: 'A brown cold-porcelain cone with its first row of scales cut and lifted outward near the base.',
          es: 'Un cono marrón de porcelanicrón con la primera hilera de escamas cortada y levantada hacia fuera cerca de la base.',
        },
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Work up the cone row by row, each row overlapping the one below, until the scales close at the tip.',
        es: 'Sube por el cono hilera a hilera, cada una montando sobre la de abajo, hasta que las escamas se cierren en la punta.',
      },
      hazards: [],
      image: {
        asset: 'porcelain-christmas-greens-8',
        alt: {
          en: 'A finished cold-porcelain pinecone, its scales lifted in overlapping rows from base to tip.',
          es: 'Una piña de porcelanicrón terminada, con las escamas levantadas en hileras superpuestas de la base a la punta.',
        },
      },
      tip: {
        en: 'Work from the base up. Starting at the tip leaves nowhere for the next row to overlap.',
        es: 'Trabaja de la base hacia arriba. Si empiezas por la punta, la hilera siguiente no tiene dónde montar.',
      },
    },
  ],
  produces: ['porcelain-holly-sprig', 'porcelain-pine-sprig', 'porcelain-pinecone'],
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'why-knead-the-colour',
        step: 1,
        prompt: {
          en: 'Why is the colour kneaded right through before anything is rolled?',
          es: '¿Por qué se amasa el color por toda la pasta antes de estirar nada?',
        },
        answer: 'streaks-darken',
        options: [
          {
            id: 'streaks-darken',
            label: {
              en: 'Because a streak darkens as the paste dries and cannot be fixed after.',
              es: 'Porque una veta se oscurece al secar la pasta y después no tiene arreglo.',
            },
            reason: {
              en: 'Cold porcelain deepens in colour as it dries, so a streak that looked faint while wet is obvious when it is finished.',
              es: 'El porcelanicrón intensifica el color al secar, así que una veta que se veía tenue en húmedo salta a la vista al terminarse.',
            },
          },
          {
            id: 'to-soften',
            label: {
              en: 'Because kneading softens the paste.',
              es: 'Porque amasar ablanda la pasta.',
            },
            reason: {
              en: 'It does soften it, and that is a side effect. A streak is the thing this step exists to prevent.',
              es: 'Sí la ablanda, y eso es un efecto secundario. La veta es lo que este paso existe para evitar.',
            },
          },
          {
            id: 'to-use-less-colour',
            label: {
              en: 'To need less colour.',
              es: 'Para necesitar menos color.',
            },
            reason: {
              en: 'The amount of colour is whatever the shade needs, whether it is mixed in well or badly.',
              es: 'La cantidad de color es la que pida el tono, se mezcle bien o mal.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'which-way-the-cone',
        step: 8,
        prompt: {
          en: 'Which way is a pinecone worked?',
          es: '¿En qué sentido se trabaja una piña?',
        },
        answer: 'base-up',
        options: [
          {
            id: 'base-up',
            label: {
              en: 'From the base upward.',
              es: 'De la base hacia arriba.',
            },
            reason: {
              en: 'Each row overlaps the one below it, so the one below has to exist first.',
              es: 'Cada hilera monta sobre la de abajo, así que la de abajo tiene que existir antes.',
            },
          },
          {
            id: 'tip-down',
            label: {
              en: 'From the tip downward.',
              es: 'De la punta hacia abajo.',
            },
            reason: {
              en: 'Starting at the tip leaves each new row with nothing to overlap, so the scales sit flat against the cone.',
              es: 'Si empiezas por la punta, cada hilera nueva no tiene sobre qué montar y las escamas quedan pegadas al cono.',
            },
          },
          {
            id: 'both-ends',
            label: {
              en: 'From both ends towards the middle.',
              es: 'Desde los dos extremos hacia el centro.',
            },
            reason: {
              en: 'The two directions meet in the middle facing opposite ways, which is a seam no real cone has.',
              es: 'Las dos direcciones se encuentran en el centro mirando al revés, y eso es una junta que ninguna piña de verdad tiene.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-berries',
        step: 5,
        prompt: {
          en: 'Which sprig had its berries set while the leaves were still damp?',
          es: '¿A qué ramita se le pusieron las bayas con las hojas aún húmedas?',
        },
        answer: 'seated',
        options: [
          {
            id: 'proud',
            label: {
              en: 'The one whose berries sit on top with a gap beneath.',
              es: 'La que tiene las bayas encima y con hueco por debajo.',
            },
            reason: {
              en: 'A dry leaf gives a berry nothing to bed into, so it rests on the surface and comes away as the paste shrinks.',
              es: 'Una hoja seca no le da a la baya dónde asentarse, así que queda apoyada en la superficie y se suelta al encoger la pasta.',
            },
            image: {
              asset: 'checkpoint-berry-proud',
              alt: {
                en: 'Cold-porcelain berries set onto a holly sprig after the leaves had dried, sitting proud of the surface with a visible gap beneath each one.',
                es: 'Bayas de porcelanicrón puestas sobre una ramita de acebo con las hojas ya secas, en alto sobre la superficie y con un hueco visible bajo cada una.',
              },
            },
          },
          {
            id: 'seated',
            label: {
              en: 'The one whose berries are bedded into the join.',
              es: 'La que tiene las bayas asentadas en la unión.',
            },
            reason: {
              en: 'Damp paste takes the berry into itself, so the two shrink as one and there is nothing to come apart.',
              es: 'La pasta húmeda acoge la baya dentro de sí, así que las dos encogen como una y no hay nada que se separe.',
            },
            image: {
              asset: 'checkpoint-berry-seated',
              alt: {
                en: 'Cold-porcelain berries set while the leaves were still damp, bedded into the join with no gap under them.',
                es: 'Bayas de porcelanicrón puestas con las hojas todavía húmedas, asentadas en la unión y sin hueco debajo.',
              },
            },
          },
        ],
      },
    ],
  },
};
