import type { AuthoredLesson } from '../authoring';

/** Lesson 6. One simple figure, start to finish, from the five shapes of lesson 5. */
export const simpleFigure: AuthoredLesson = {
  id: 'simple-figure',
  title: {
    en: 'One simple figure, start to finish',
    es: 'Una figura sencilla, de principio a fin',
  },
  objective: {
    en: 'A small seated figure assembled from the five shapes, standing up on its own and still standing tomorrow.',
    es: 'Una figurita sentada montada con las cinco formas, que se sostenga sola y siga sosteniéndose mañana.',
  },
  craft: 'fondant',
  difficulty: 'intermediate',
  estimatedMinutes: 55,
  cover: {
    asset: 'simple-figure-cover',
    alt: {
      en: 'A small seated fondant figure finished on a pale board, its head, body and limbs clearly made from basic shapes.',
      es: 'Una figurita de fondant sentada y terminada sobre una tabla clara, con cabeza, cuerpo y extremidades hechas a ojo con formas básicas.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 200, unit: 'g' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 10, unit: 'g' }, substitutes: [] },
  ],
  tools: ['toothpick', 'ball-tool', 'small-brush', 'smoother'],
  templates: [],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Make the body first, as a cone, and let it firm up before anything is attached to it.',
        es: 'Haz primero el cuerpo, en forma de cono, y deja que endurezca antes de pegarle nada.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-1',
        alt: {
          en: 'A fondant cone standing on its flattened base, alone on a board, firming up.',
          es: 'Un cono de fondant de pie sobre su base aplanada, solo en una tabla, endureciendo.',
        },
      },
      tip: {
        en: 'A body still soft under the weight of a head is how a figure slumps while you are not looking.',
        es: 'Un cuerpo todavía blando bajo el peso de una cabeza es lo que hace que una figura se venza mientras no miras.',
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Push a toothpick down through the body, leaving part of it standing proud for the head to sit on.',
        es: 'Clava un palillo por el cuerpo hacia abajo, dejando un trozo fuera para que la cabeza se apoye en él.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-2',
        alt: {
          en: 'A toothpick standing upright out of the top of a fondant cone.',
          es: 'Un palillo de pie saliendo por la parte alta de un cono de fondant.',
        },
      },
      tip: {
        en: 'If anyone may eat this, the toothpick comes out before serving and the figure is told on, not forgotten.',
        es: 'Si alguien se la va a comer, el palillo se saca antes de servir y se avisa, no se olvida.',
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Make the head as a ball and check it against the body before you fix it. A head that looks slightly too big is usually right.',
        es: 'Haz la cabeza como una bola y compárala con el cuerpo antes de fijarla. Una cabeza que parece un poco grande suele ser la correcta.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-3',
        alt: {
          en: 'A ball of fondant held beside a cone body to judge their relative sizes.',
          es: 'Una bola de fondant sostenida junto al cuerpo cónico para juzgar sus tamaños.',
        },
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Brush the joint with a trace of water, not more, and press the head down onto the toothpick.',
        es: 'Pinta la unión con un resto de agua, no más, y aprieta la cabeza sobre el palillo.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-4',
        alt: {
          en: 'A small brush touching water to the top of a cone body, the head ready above it.',
          es: 'Un pincel fino aplicando agua en lo alto del cuerpo cónico, con la cabeza lista encima.',
        },
      },
      tip: {
        en: 'Water is the glue here, and too much of it dissolves the surface into a slick instead of sticking.',
        es: 'El agua es el pegamento, y pasarse disuelve la superficie en una capa resbaladiza en vez de pegar.',
      },
    },
    {
      position: 5,
      instruction: {
        en: 'Make two logs for the legs, lay them in front of the body and press them flat where they meet it.',
        es: 'Haz dos churros para las piernas, colócalos delante del cuerpo y aplástalos donde se junten con él.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-5',
        alt: {
          en: 'Two fondant logs lying in front of a seated body, pressed flat at the join.',
          es: 'Dos churros de fondant tendidos delante de un cuerpo sentado, aplastados en la unión.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Make two shorter logs for the arms, taper one end of each, and attach them at the shoulder with the brush.',
        es: 'Haz dos churros más cortos para los brazos, afina un extremo de cada uno y pégalos en el hombro con el pincel.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-6',
        alt: {
          en: 'A tapered fondant arm being pressed against the shoulder of a seated figure.',
          es: 'Un brazo de fondant afinado apretándose contra el hombro de una figura sentada.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Open the eyes with the small end of the ball tool, pressing twice and no more.',
        es: 'Abre los ojos con el extremo pequeño del bolillo, apretando dos veces y no más.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-7',
        alt: {
          en: 'The small end of a ball tool pressing two round hollows into a fondant head.',
          es: 'El extremo pequeño de un bolillo marcando dos huecos redondos en una cabeza de fondant.',
        },
      },
      tip: {
        en: 'Two presses make a face. A third usually takes the face away again.',
        es: 'Dos presiones hacen una cara. La tercera suele quitarla otra vez.',
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Leave the figure to firm up where nothing will knock it, then keep it sealed and cool like everything else.',
        es: 'Deja la figura endureciendo donde nada la golpee y luego guárdala hermética y fresca, como todo lo demás.',
      },
      hazards: [],
      image: {
        asset: 'simple-figure-8',
        alt: {
          en: 'A finished seated fondant figure alone on a board in a quiet corner of the work surface.',
          es: 'Una figura de fondant sentada y terminada, sola en una tabla en un rincón tranquilo de la mesa.',
        },
      },
      tip: {
        en: 'In cold porcelain the same figure works and dries hard all through, which is why it is not food and must be kept where food is not.',
        es: 'En porcelanicrón la misma figura funciona y seca dura del todo, y por eso no es comida y se guarda donde no haya comida.',
      },
    },
  ],
  produces: ['fondant-figure'],
};
